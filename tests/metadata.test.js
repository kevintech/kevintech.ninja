const test = require("node:test")
const assert = require("node:assert/strict")
const { buildMetadata, serializeJsonLd } = require("../src/utils/metadata")
const site = {
  title: "Kevin Herrarte",
  description: "Software engineer",
  siteUrl: "https://kevintech.ninja/",
  author: { name: "Kevin Herrarte", email: "hello@kevintech.ninja" },
  social: { github: "kevintech" },
}

test("home metadata uses consistent fallbacks and identifies a person", () => {
  const m = buildMetadata({
    site,
    pathname: "/",
    image: "/social.jpg",
    type: "ProfilePage",
  })
  assert.equal(m.title, site.title)
  assert.equal(m.url, site.siteUrl)
  assert.equal(m.image, "https://kevintech.ninja/social.jpg")
  assert.equal(m.structuredData["@type"], "ProfilePage")
  assert.equal(m.structuredData.mainEntity["@type"], "Person")
  assert.deepEqual(m.structuredData.mainEntity.sameAs, [
    "https://github.com/kevintech",
  ])
  assert.equal(m.structuredData.datePublished, undefined)
})
test("articles identify their actual URL and preserve ISO publication dates", () => {
  const m = buildMetadata({
    site,
    pathname: "/oracle-apex-passkeys/",
    title: "Passkeys",
    type: "BlogPosting",
    datePublished: "2025-01-14T20:26:37.121Z",
    keywords: ["APEX"],
  })
  assert.equal(
    m.structuredData["@id"],
    "https://kevintech.ninja/oracle-apex-passkeys/#article"
  )
  assert.equal(m.keywords, "APEX")
  assert.equal(m.ogType, "article")
  assert.equal(
    m.structuredData.mainEntityOfPage["@id"],
    "https://kevintech.ninja/oracle-apex-passkeys/"
  )
  assert.equal(m.structuredData.datePublished, "2025-01-14T20:26:37.121Z")
  assert.equal(m.structuredData.dateModified, undefined)
  assert.equal(m.structuredData.keywords, "APEX")
})
test("collection and 404 metadata do not invent article fields", () => {
  for (const type of ["CollectionPage", "WebPage"]) {
    const m = buildMetadata({ site, pathname: "/blog/", type })
    assert.equal(m.structuredData["@type"], type)
    assert.equal(m.structuredData.datePublished, undefined)
    assert.equal(m.structuredData.headline, undefined)
    assert.equal(m.ogType, "website")
  }
})
test("JSON-LD cannot terminate its script element", () => {
  const json = serializeJsonLd({
    headline: "</script><script>alert(1)</script>",
  })
  assert.ok(!json.includes("<"))
  assert.equal(JSON.parse(json).headline, "</script><script>alert(1)</script>")
})
