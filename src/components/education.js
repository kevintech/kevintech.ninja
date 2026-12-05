import * as React from "react"
import { education } from "../data/resume"
import Certificates from "./certificates"
import "./education.css"

export default function Education() {
  return (
    <section aria-labelledby="education-heading">
      <h2 id="education-heading">Education</h2>
      <ul className="education">
        {education.map(item => (
          <li key={item.degree}>
            <span className="education__date">{item.period}</span>
            <h3 className="education__title">{item.degree}</h3>
            <p className="education__entity">{item.institution}</p>
          </li>
        ))}
      </ul>
      <details className="additional-training">
        <summary>Additional education and courses</summary>
        <p>
          <strong>Computer Science Degree</strong> · Colegio Mixto
          Centroamericano · 2008
        </p>
        <Certificates />
      </details>
    </section>
  )
}
