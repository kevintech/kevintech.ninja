import * as React from "react"
import { experience } from "../data/resume"
import "./work-experience.css"

export default function WorkExperience() {
  return (
    <section aria-labelledby="experience-heading">
      <h2 id="experience-heading">Professional experience</h2>
      <ul className="work_experience">
        {experience.map(job => (
          <li key={job.id} className={job.id}>
            <header className="employment-header">
              <span className="work_experience__date">{job.period}</span>
              <h3 className="work_experience__position">{job.title}</h3>
              <span className="work_experience__company">{job.company}</span>
            </header>
            <ul className="role-highlights">
              {job.bullets.map(bullet => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            {job.engagements && (
              <details className="engagement-details">
                <summary>
                  Explore {job.engagements.length} project engagements and
                  durations
                </summary>
                <ul className="engagement-list">
                  {job.engagements.map(project => (
                    <li key={project.name}>
                      <h4>{project.name}</h4>
                      <p className="engagement-duration">{project.duration}</p>
                      <ul>
                        {project.bullets.map(bullet => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
