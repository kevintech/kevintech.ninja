// Keep page identity consistent across canonical links, social cards, and JSON-LD.
function buildMetadata({
  site,
  pathname = "/",
  title,
  description,
  image,
  type = "WebPage",
  keywords,
  datePublished,
  dateModified,
}) {
  const url = new URL(pathname, site.siteUrl).href
  const pageTitle = title || site.title
  const pageDescription = description || site.description
  const imageUrl = image ? new URL(image, site.siteUrl).href : undefined
  const networks = {
    twitter: "https://x.com/",
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/in/",
    instagram: "https://instagram.com/",
  }
  const author = {
    "@type": "Person",
    "@id": new URL("/#person", site.siteUrl).href,
    name: site.author.name,
    email: site.author.email,
    url: site.siteUrl,
    sameAs: Object.entries(networks)
      .filter(([key]) => site.social?.[key])
      .map(([key, base]) => base + site.social[key]),
  }
  const structuredData = {
    "@context": "https://schema.org",
    "@type": type,
    "@id": url,
    url,
    name: pageTitle,
    description: pageDescription,
  }
  if (type === "ProfilePage") structuredData.mainEntity = author
  if (type === "BlogPosting") {
    Object.assign(structuredData, {
      "@id": `${url}#article`,
      headline: pageTitle,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      author,
      image: imageUrl,
      datePublished,
      ...(dateModified ? { dateModified } : {}),
      ...(keywords?.length ? { keywords: keywords.join(", ") } : {}),
    })
  }
  return {
    title: pageTitle,
    description: pageDescription,
    url,
    image: imageUrl,
    keywords: keywords?.length ? keywords.join(", ") : undefined,
    ogType: type === "BlogPosting" ? "article" : "website",
    structuredData,
  }
}

function serializeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c")
}
module.exports = { buildMetadata, serializeJsonLd }
