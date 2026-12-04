const fs = require("node:fs")
const path = require("node:path")
const preview = ["deploy-preview", "branch-deploy"].includes(
  process.env.CONTEXT
)
const output = process.argv[2] || path.resolve("public")
fs.writeFileSync(
  path.join(output, "_headers"),
  `/*\n  X-Content-Type-Options: nosniff\n${
    preview ? "  X-Robots-Tag: noindex, nofollow\n" : ""
  }`
)
