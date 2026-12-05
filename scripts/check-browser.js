const { spawn } = require("node:child_process")
const assert = require("node:assert/strict")
const fs = require("node:fs")
const { chromium } = require("playwright")
const AxeBuilder = require("@axe-core/playwright").default

async function checkBrowser() {
  const port = await new Promise((resolve, reject) => {
    const probe = require("node:net").createServer()
    probe.on("error", reject)
    probe.listen(0, "127.0.0.1", () => {
      const selectedPort = probe.address().port
      probe.close(() => resolve(selectedPort))
    })
  })
  const base = `http://127.0.0.1:${port}`
  const server = spawn(
    process.execPath,
    [
      require.resolve("gatsby/cli"),
      "serve",
      "-H",
      "127.0.0.1",
      "-p",
      String(port),
    ],
    {
      env: { ...process.env, GATSBY_TELEMETRY_DISABLED: "1" },
      stdio: ["ignore", "pipe", "pipe"],
      detached: process.platform !== "win32",
    }
  )
  let serverLog = ""
  server.stdout.on("data", data => {
    serverLog += data
  })
  server.stderr.on("data", data => {
    serverLog += data
  })
  let browser
  try {
    let ready = false
    for (let attempt = 0; attempt < 120; attempt++) {
      try {
        if ((await fetch(base)).ok) {
          ready = true
          break
        }
      } catch {}
      if (server.exitCode !== null) throw new Error(serverLog)
      await new Promise(resolve => setTimeout(resolve, 250))
    }
    assert.ok(ready, `Production server did not start: ${serverLog}`)
    browser = await chromium.launch({
      ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE
        ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE }
        : {}),
    })
    const context = await browser.newContext()
    const page = await context.newPage()
    const errors = []
    page.on("pageerror", e => errors.push(e.message))
    await page.goto(base)
    await page.evaluate(() => document.fonts.ready)
    const identity = await page.evaluate(() => {
      const portrait = document
        .querySelector(".profile-frame")
        .getBoundingClientRect()
      const wrapper = document
        .querySelector(".global-wrapper")
        .getBoundingClientRect()
      return {
        background: getComputedStyle(document.body).backgroundImage,
        font: getComputedStyle(document.body).fontFamily,
        portraitOffset: Math.abs(
          portrait.left +
            portrait.width / 2 -
            (wrapper.left + wrapper.width / 2)
        ),
        loadedFont: [...document.fonts].some(
          font => font.family.includes("Montserrat") && font.status === "loaded"
        ),
      }
    })
    assert.match(
      identity.background,
      /radial-gradient/,
      "Retain the original purple gradient identity"
    )
    assert.match(
      identity.font,
      /Montserrat Variable/,
      "Use the intended Montserrat font"
    )
    assert.ok(
      identity.loadedFont,
      "The brand font must load, not silently fall back"
    )
    assert.ok(
      identity.portraitOffset < 2,
      "Keep the portrait centered in the original composition"
    )
    const slugs = fs
      .readdirSync("content/blog")
      .filter(s => fs.existsSync(`content/blog/${s}/index.md`))
    const routes = [
      "/",
      "/blog/",
      "/resume/",
      ...slugs.map(s => `/${s}/`),
      "/missing-page-check/",
    ]
    for (const width of [320, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 })
      for (const route of routes) {
        const response = await page.goto(base + route)
        await page.waitForSelector("main")
        assert.equal(
          response.status(),
          route.includes("missing-page") ? 404 : 200,
          route
        )
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth + 1
        )
        assert.equal(
          overflow,
          false,
          `Horizontal overflow: ${width}px ${route}`
        )
        assert.equal(
          await page.locator("h1").count(),
          1,
          `One visible page title: ${route}`
        )
        if (
          width <= 768 &&
          (route === "/blog/" || slugs.some(slug => route === `/${slug}/`))
        ) {
          const margins = await page.locator("main").evaluate(element => {
            const rect = element.getBoundingClientRect()
            return { left: rect.left, right: window.innerWidth - rect.right }
          })
          if (width <= 672) {
            assert.ok(
              margins.left >= 19 && margins.right >= 19,
              `Mobile reading gutters: ${route}`
            )
          }
        }
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze()
        assert.deepEqual(
          results.violations.map(v => ({
            id: v.id,
            impact: v.impact,
            elements: v.nodes.map(n => n.target),
          })),
          [],
          `Accessibility: ${width}px ${route}`
        )
      }
    }
    await page.setViewportSize({ width: 390, height: 900 })
    await page.goto(base)
    const projectTop = await page
      .locator("#projects-heading")
      .evaluate(element => element.getBoundingClientRect().top)
    assert.ok(
      projectTop < 800,
      `Reach project evidence sooner on mobile (${projectTop}px)`
    )
    assert.equal(await page.locator(".work_experience").count(), 0)
    assert.equal(await page.locator(".education").count(), 0)
    assert.equal(
      await page
        .locator('.primary-actions a[href="mailto:hello@kevintech.ninja"]')
        .count(),
      1
    )
    assert.equal(
      await page.locator('.contact_links a[href^="mailto:"]').count(),
      0
    )
    await page.keyboard.press("Tab")
    assert.equal(await page.locator(":focus").textContent(), "Skip to content")
    await page.keyboard.press("Enter")
    assert.equal(
      await page.locator(":focus").getAttribute("id"),
      "main-content"
    )
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Blog", exact: true })
      .click()
    await page.waitForURL("**/blog/")
    await page.locator(".main-heading").waitFor()
    const orderedPostPaths = await page
      .locator(".post-list-item a")
      .evaluateAll(links => links.map(link => new URL(link.href).pathname))
    await page.locator(".post-list-item a").first().click()
    await page.waitForSelector(".blog-post")
    if (orderedPostPaths.length > 1) {
      assert.equal(
        await page.locator(".blog-post-nav a").first().getAttribute("href"),
        orderedPostPaths[1]
      )
      await page.locator(".blog-post-nav a").first().click()
      await page.waitForURL(new URL(orderedPostPaths[1], base).href)
    }
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Resume", exact: true })
      .click()
    await page.waitForURL("**/resume/")
    await page.locator(".resume .work_experience").waitFor()
    await page.locator(".engagement-details > summary").click()
    const resumeContract = require("../tests/fixtures/resume-contract.json")
    for (const name of resumeContract.engagements) {
      assert.equal(
        await page.getByRole("heading", { name, exact: true }).isVisible(),
        true
      )
    }
    assert.equal(
      await page
        .getByRole("heading", {
          name: "Litigation Management System",
          exact: true,
        })
        .isVisible(),
      true
    )
    assert.match(
      await page.locator(".research-mobile").textContent(),
      /2011.*2016/s
    )
    const expandedResume = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze()
    assert.deepEqual(
      expandedResume.violations.map(violation => violation.id),
      [],
      "Expanded project history remains accessible"
    )
    await page.emulateMedia({ media: "print" })
    assert.equal(await page.locator(".engagement-details").isVisible(), false)
    assert.equal(await page.locator(".technical-tools").isVisible(), true)
    assert.equal(await page.locator(".additional-training").isVisible(), false)
    assert.equal(await page.locator(".print-controls").isVisible(), false)
    assert.equal(await page.locator(".site-nav").isVisible(), false)
    assert.ok((await page.locator(".work_experience > li").count()) >= 5)
    assert.ok(
      await page
        .getByText("Viscosity North America", { exact: true })
        .last()
        .isVisible()
    )
    await page.setViewportSize({ width: 680, height: 900 })
    await page.goto(base + "/oracle-apex-passkeys/")
    const clippedCode = await page
      .locator('pre[class*="language-"]')
      .evaluateAll(blocks =>
        blocks.some(block => block.scrollWidth > block.clientWidth + 1)
      )
    assert.equal(
      clippedCode,
      false,
      "Printed article code must wrap within the page"
    )
    for (const route of ["/", "/blog/"]) {
      await page.goto(base + route)
      assert.equal(
        await page.locator("h1").first().isVisible(),
        true,
        `Printed heading: ${route}`
      )
    }
    await page.emulateMedia({ media: "screen", reducedMotion: "reduce" })
    await page.goto(base + "/lottie-animations-oracle-apex-plugin/")
    assert.equal(
      await page.locator(".blog-post details").getAttribute("open"),
      null
    )
    assert.equal(
      await page.locator(".blog-post details img").isVisible(),
      false
    )
    assert.deepEqual(errors, [], "Browser runtime errors")
    if (process.env.SCREENSHOT_DIR) {
      fs.mkdirSync(process.env.SCREENSHOT_DIR, { recursive: true })
      for (const width of [1280, 390]) {
        await page.setViewportSize({ width, height: 900 })
        await page.goto(base)
        await page.evaluate(() => document.fonts.ready)
        await page.screenshot({
          path: `${process.env.SCREENSHOT_DIR}/home-${width}.png`,
          fullPage: true,
        })
        await page.screenshot({
          path: `${process.env.SCREENSHOT_DIR}/home-${width}-top.png`,
        })
      }
      await page.goto(base)
      await page.screenshot({
        path: `${process.env.SCREENSHOT_DIR}/home.png`,
        fullPage: true,
      })
      for (const [name, route] of [
        ["blog", "/blog/"],
        ["article", "/oracle-apex-passkeys/"],
      ]) {
        await page.setViewportSize({ width: 390, height: 900 })
        await page.goto(base + route)
        await page.screenshot({
          path: `${process.env.SCREENSHOT_DIR}/${name}-mobile.png`,
          fullPage: true,
        })
        await page.screenshot({
          path: `${process.env.SCREENSHOT_DIR}/${name}-mobile-top.png`,
        })
      }
      await page.goto(base + "/resume/")
      await page.emulateMedia({ media: "print" })
      await page.pdf({
        path: `${process.env.SCREENSHOT_DIR}/resume.pdf`,
        format: "A4",
      })
    }
    console.log(
      `Browser checks passed: ${routes.length} routes × 3 widths, WCAG AA checks, keyboard, client navigation, reduced motion, print, and 404.`
    )
  } finally {
    await browser?.close()
    try {
      if (process.platform === "win32") server.kill("SIGTERM")
      else process.kill(-server.pid, "SIGTERM")
    } catch (error) {
      if (error.code !== "ESRCH") throw error
    }
  }
}
checkBrowser().catch(error => {
  console.error(error)
  process.exitCode = 1
})
