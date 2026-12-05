import * as React from "react"
import "./contact-links.css"

export default function ContactLinks({ compact = false }) {
  return (
    <ul className="contact_links" aria-label="Professional contact links">
      {!compact && (
        <li>
          <a href="mailto:hello@kevintech.ninja">hello@kevintech.ninja</a>
        </li>
      )}
      <li>
        <a href="https://linkedin.com/in/kherrarte" data-print-url>
          LinkedIn
        </a>
      </li>
      <li>
        <a href="https://github.com/kevintech" data-print-url>
          GitHub
        </a>
      </li>
    </ul>
  )
}
