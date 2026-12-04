import * as React from "react"
import Layout from "../components/layout"
import Seo from "../components/seo"
import CareerSummary from "../components/career-summary"
import ContactLinks from "../components/contact-links"
import Skills from "../components/skills"
import WorkExperience from "../components/work-experience"
import Education from "../components/education"

export default function Resume({ location }) {
  return (
    <Layout location={location} title="Kevin Herrarte">
      <div className="resume">
        <h1>Kevin Herrarte</h1>
        <p className="resume-role">
          Software Architect · Full-stack Software Engineer
        </p>
        <div className="print-controls">
          <button
            className="action-button"
            type="button"
            onClick={() => window.print()}
          >
            Print / save as PDF
          </button>
          <p>
            Use your browser’s print dialog to print this resume or save a PDF.
          </p>
        </div>
        <CareerSummary />
        <ContactLinks />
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
