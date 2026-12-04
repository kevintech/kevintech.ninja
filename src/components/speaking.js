import * as React from "react"
import { StaticImage } from "gatsby-plugin-image"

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
        <details>
          <summary>View the original speaker announcement</summary>
          <StaticImage
            src="../images/kscope25-banner-speaking.jpg"
            alt="Kevin Herrarte's original Kscope 2025 speaker announcement"
            width={600}
            formats={["auto", "webp", "avif"]}
          />
        </details>
        <p>
          <a href="https://www.odtug.com/kscope25">
            Kscope 2025 event information
          </a>
        </p>
      </article>
    </section>
  )
}
