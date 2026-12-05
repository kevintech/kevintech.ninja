import * as React from "react"
import { Link } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import CareerSummary from "../components/career-summary"
import LatestNews from "../components/latest-news"
import ContactLinks from "../components/contact-links"
import Projects from "../components/projects"
import Speaking from "../components/speaking"

export default function Home({ location }) {
  return (
    <Layout location={location} title="Kevin Herrarte">
      <CareerSummary />
      <div className="primary-actions">
        <a className="action-button" href="mailto:hello@kevintech.ninja">
          Get in touch
        </a>
        <Link to="/resume/">View resume</Link>
      </div>
      <ContactLinks compact />
      <Projects />
      <LatestNews />
      <Speaking />
      <section id="career-summary" aria-labelledby="career-heading">
        <h2 id="career-heading">Architecture through delivery</h2>
        <p>
          My experience spans healthcare, finance, energy, and business
          applications—from customer-facing interfaces and system integrations
          to mobile approvals and legacy modernization.
        </p>
        <p>
          At Viscosity North America, I lead Oracle-platform solutions with
          agile teams. Earlier roles at Autoweb and Research Mobile built my
          foundation in web performance, front-end engineering, and end-to-end
          software delivery.
        </p>
        <Link to="/resume/">
          Explore my experience and technical background →
        </Link>
      </section>
    </Layout>
  )
}
export const Head = () => (
  <Seo
    pathname="/"
    type="ProfilePage"
    keywords={[
      "kevintech",
      "javascript",
      "react",
      "plsql",
      "oracle apex",
      "software architect",
    ]}
  />
)
