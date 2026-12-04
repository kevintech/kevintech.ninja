import * as React from "react"
import { Link, graphql } from "gatsby"

import Layout from "../components/layout"
import Seo from "../components/seo"

const NotFoundPage = ({ data, location }) => {
  const siteTitle = data.site.siteMetadata.title

  return (
    <Layout location={location} title={siteTitle}>
      <h1>404: Not Found</h1>
      <p>This page could not be found.</p>
      <p>
        <Link to="/">Go to the homepage</Link> or{" "}
        <Link to="/blog/">browse the blog</Link>.
      </p>
    </Layout>
  )
}

export const Head = () => (
  <Seo pathname="/404.html" title="Page not found | Kevin Herrarte" noIndex />
)

export default NotFoundPage

export const pageQuery = graphql`
  query {
    site {
      siteMetadata {
        title
      }
    }
  }
`
