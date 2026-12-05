import * as React from "react"

export default function Speaking() {
  return (
    <section id="speaking" aria-labelledby="speaking-heading">
      <h2 id="speaking-heading">Speaking</h2>
      <article className="speaking-entry">
        <p className="eyebrow">Past event · 2025</p>
        <h3>ODTUG Kscope 2025</h3>
        <p>
          Speaker at Kscope 2025, an event for the Oracle development community.
        </p>
        <p>
          <a href="https://www.odtug.com/kscope25">
            Kscope 2025 event information
          </a>
        </p>
      </article>
      <article className="speaking-entry">
        <p className="eyebrow">Past event · 2024</p>
        <h3>ODTUG Kscope 2024</h3>
        <p>
          Speaker at Kscope 2024, an event for the Oracle development community.
        </p>
      </article>
    </section>
  )
}
