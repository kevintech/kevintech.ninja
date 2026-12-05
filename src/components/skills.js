import * as React from "react"
import { skills } from "../data/resume"

export default function Skills() {
  return (
    <section aria-labelledby="tools-heading">
      <h2 id="tools-heading">Technical tools</h2>
      <dl className="technical-tools">
        {skills.map(group => (
          <div key={group.category}>
            <dt>{group.category}</dt>
            <dd>{group.tools}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
