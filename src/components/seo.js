import * as React from "react"
import { useStaticQuery, graphql } from "gatsby"
import { getSrc } from "gatsby-plugin-image"
import { buildMetadata, serializeJsonLd } from "../utils/metadata"

const Seo = ({
  pathname = "/",
  type = "WebPage",
  description,
  title,
  keywords,
  datePublished,
  dateModified,
  noIndex = false,
  children,
}) => {
  const { site, socialImage } = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          title
          description
          siteUrl
          author {
            name
            email
          }
          social {
            twitter
            github
            linkedin
            instagram
          }
        }
      }
      socialImage: file(relativePath: { eq: "photo25.jpg" }) {
        childImageSharp {
          gatsbyImageData(
            width: 1200
            height: 630
            layout: FIXED
            formats: [JPG]
            quality: 85
          )
        }
      }
    }
  `)
  const meta = buildMetadata({
    site: site.siteMetadata,
    pathname,
    type,
    description,
    title,
    keywords,
    datePublished,
    dateModified,
    image: getSrc(socialImage),
  })
  return (
    <>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      {meta.keywords && <meta name="keywords" content={meta.keywords} />}
      <link rel="canonical" href={meta.url} />
      {noIndex && <meta name="robots" content="noindex, follow" />}
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={meta.url} />
      <meta property="og:type" content={meta.ogType} />
      <meta property="og:image" content={meta.image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="Kevin Herrarte, software engineer"
      />
      <meta name="twitter:card" content="summary_large_image" />
      <meta
        name="twitter:creator"
        content={`@${site.siteMetadata.social.twitter}`}
      />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={meta.image} />
      {type === "BlogPosting" && datePublished && (
        <meta property="article:published_time" content={datePublished} />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(meta.structuredData),
        }}
      />
      {children}
    </>
  )
}
export default Seo
