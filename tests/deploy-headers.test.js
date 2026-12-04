const test = require("node:test")
const assert = require("node:assert/strict")
const fs = require("node:fs")
const os = require("node:os")
const path = require("node:path")
const { spawnSync } = require("node:child_process")

test("only Netlify preview and branch deploys receive a noindex header", () => {
  const output = fs.mkdtempSync(path.join(os.tmpdir(), "website-headers-"))
  try {
    for (const context of [
      "production",
      "deploy-preview",
      "branch-deploy",
      "",
    ]) {
      const result = spawnSync(
        process.execPath,
        [path.resolve("scripts/prepare-deploy.js"), output],
        { env: { ...process.env, CONTEXT: context }, encoding: "utf8" }
      )
      assert.equal(result.status, 0, result.stderr)
      const headers = fs.readFileSync(path.join(output, "_headers"), "utf8")
      assert.equal(
        headers.includes("X-Robots-Tag: noindex, nofollow"),
        ["deploy-preview", "branch-deploy"].includes(context)
      )
    }
  } finally {
    fs.rmSync(output, { recursive: true, force: true })
  }
})
