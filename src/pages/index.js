import * as React from "react"
import { Link } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import CareerSummary from "../components/career-summary"
import LatestNews from "../components/latest-news"
import ContactLinks from "../components/contact-links"
import Skills from "../components/skills"
import WorkExperience from "../components/work-experience"
import Education from "../components/education"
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
        <Link to="/resume/">View printable resume</Link>
      </div>
      <ContactLinks />
      <Projects />
      <LatestNews />
      <Speaking />
      <Skills />
      <WorkExperience />
      <Education />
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
      "software engineer",
    ]}
  />
)
