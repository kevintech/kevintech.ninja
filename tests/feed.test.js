const test = require("node:test")
const assert = require("node:assert/strict")
const config = require("../gatsby-config")
const feed = config.plugins.find(p => p.resolve === "gatsby-plugin-feed")
  .options.feeds[0]

test("RSS article links and identifiers match the published canonical URLs", () => {
  const slug = "/oracle-apex-passkeys/"
  const [item] = feed.serialize({
    query: {
      site: { siteMetadata: config.siteMetadata },
      allMarkdownRemark: {
        nodes: [
          {
            fields: { slug },
            frontmatter: {
              title: "Passkeys",
              date: "2025-01-14T20:26:37.121Z",
            },
            excerpt: "Summary",
            html: "<p>Article</p>",
          },
        ],
      },
    },
  })
  assert.equal(item.url, "https://kevintech.ninja/oracle-apex-passkeys/")
  assert.equal(item.guid, item.url)
  assert.equal(item.custom_elements[0]["content:encoded"], "<p>Article</p>")
})
