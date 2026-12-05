import * as React from "react"
import Layout from "../components/layout"
import Seo from "../components/seo"
import { summary, title } from "../data/resume"
import ContactLinks from "../components/contact-links"
import Skills from "../components/skills"
import WorkExperience from "../components/work-experience"
import Education from "../components/education"
import "../resume.css"

export default function Resume({ location }) {
  return (
    <Layout location={location} title="Kevin Herrarte">
      <div className="resume">
        <h1>Kevin Herrarte</h1>
        <p className="resume-role">{title}</p>
        <ContactLinks />
        <div className="print-controls">
          <button
            className="action-button"
            type="button"
            onClick={() => window.print()}
          >
            Print / save as PDF
          </button>
          <p>
            A concise printable resume, with detailed project engagements
            available below.
          </p>
        </div>
        <section aria-labelledby="summary-heading">
          <h2 id="summary-heading">Summary</h2>
          <p>{summary}</p>
        </section>
        <Skills />
        <WorkExperience />
        <Education />
      </div>
    </Layout>
  )
}
export const Head = () => (
  <Seo pathname="/resume/" type="ProfilePage" title="Resume | Kevin Herrarte" />
)
