const fs = require("node:fs")
const path = require("node:path")
const assert = require("node:assert/strict")
const cheerio = require("cheerio")
const root = path.resolve("public")
const origin = "https://kevintech.ninja"
const publishedPosts = require("../tests/fixtures/published-posts.json")
const posts = fs
  .readdirSync("content/blog")
  .filter(slug => fs.existsSync(`content/blog/${slug}/index.md`))
for (const post of publishedPosts)
  assert.ok(
    posts.includes(post.path.split("/")[1]),
    `Published article removed or renamed: ${post.path}`
  )
const routes = [
  "/",
  "/blog/",
  "/resume/",
  ...posts.map(slug => `/${slug}/`),
  "/404.html",
]
const read = p => fs.readFileSync(path.join(root, p), "utf8")
for (const route of routes) {
  const $ = cheerio.load(
    read(route === "/404.html" ? "404.html" : route + "index.html")
  )
  assert.ok($("title").text(), `Missing title: ${route}`)
  assert.equal(
    $('link[rel="canonical"]').attr("href"),
    origin + route,
    `Canonical: ${route}`
  )
  assert.equal(
    $('meta[property="og:title"]').attr("content"),
    $("title").text()
  )
  assert.equal($('meta[property="og:url"]').attr("content"), origin + route)
  const image = $('meta[property="og:image"]').attr("content")
  assert.ok(image?.startsWith(origin + "/"), `Absolute social image: ${route}`)
  assert.ok(
    fs.existsSync(path.join(root, new URL(image).pathname)),
    `Missing social image: ${route}`
  )
  const schema = JSON.parse($('script[type="application/ld+json"]').html())
  const isPost = posts.some(slug => route === `/${slug}/`)
  const expectedType = isPost
    ? "BlogPosting"
    : ["/", "/resume/"].includes(route)
    ? "ProfilePage"
    : route === "/blog/"
    ? "CollectionPage"
    : "WebPage"
  assert.equal(schema["@type"], expectedType, `Schema type: ${route}`)
  if (route === "/" || schema.keywords)
    assert.ok($("meta[name=keywords]").attr("content"), `Keywords: ${route}`)
  if (isPost) {
    assert.equal(schema.mainEntityOfPage["@id"], origin + route)
    assert.match(schema.datePublished, /^\d{4}-\d\d-\d\dT/)
    assert.ok($("article.blog-post section").text().length > 100)
  }
  assert.equal($("a.skip-link").attr("href"), "#main-content")
  assert.equal($("main#main-content").length, 1)
  assert.ok($('nav[aria-label="Main navigation"] a[href="/resume/"]').length)
  for (const element of $('img[src^="/"]').toArray()) {
    assert.ok(
      fs.existsSync(path.join(root, $(element).attr("src"))),
      `Missing rendered image: ${route}`
    )
  }
}
const feed = cheerio.load(read("rss.xml"), { xmlMode: true })
assert.equal(feed("item").length, posts.length)
for (const slug of posts) {
  const url = `${origin}/${slug}/`
  assert.ok(
    feed("item > link")
      .toArray()
      .some(e => feed(e).text() === url),
    `Feed link: ${slug}`
  )
  assert.ok(
    feed("item > guid")
      .toArray()
      .some(e => feed(e).text() === url),
    `Feed GUID: ${slug}`
  )
}
for (const post of publishedPosts) {
  assert.ok(
    feed("item > guid")
      .toArray()
      .some(item => feed(item).text() === post.guid),
    `Published GUID changed: ${post.guid}`
  )
}
const sitemap = cheerio.load(read("sitemap-index.xml"), { xmlMode: true })
const locations = []
for (const item of sitemap("sitemap > loc").toArray()) {
  const child = cheerio.load(read(new URL(sitemap(item).text()).pathname), {
    xmlMode: true,
  })
  assert.equal(
    child("lastmod").length,
    0,
    "Do not fabricate modification dates"
  )
  locations.push(
    ...child("url > loc")
      .toArray()
      .map(e => child(e).text())
  )
}
for (const route of routes.filter(p => p !== "/404.html"))
  assert.ok(locations.includes(origin + route), `Sitemap: ${route}`)
assert.ok(!locations.includes(origin + "/404.html"))
assert.match(
  read("robots.txt"),
  /Sitemap: https:\/\/kevintech\.ninja\/sitemap-index.xml/
)
const home = cheerio.load(read("index.html"))
assert.equal(home("#projects .project-card").length, 2)
assert.ok(home("#speaking").text().includes("Past event"))
assert.ok(!home("body").text().includes("I'm Speaking at Kscope 2025"))
const manifest = JSON.parse(read("manifest.webmanifest"))
assert.equal(manifest.start_url, "/")
const favicon = home('link[rel="icon"]').attr("href")
assert.ok(favicon, "Manifest must generate a favicon")
assert.ok(
  fs.existsSync(path.join(root, new URL(favicon, origin).pathname)),
  "Generated favicon must exist"
)
assert.ok(
  !fs.existsSync(path.join(root, "favicon.ico")),
  "Starter favicon must not survive the clean build"
)
console.log(
  `Built-site checks passed: ${routes.length} routes, ${posts.length} articles, metadata, images, feed, sitemap, resume, projects, and speaking.`
)
