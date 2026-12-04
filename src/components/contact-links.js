import React from "react"
import "./contact-links.css"

function ContactLinks() {
  return (
    <ul className="contact_links">
      <li>
        <span role="img" aria-label="email emoji">
          ✉️
        </span>{" "}
        <a
          href="mailto:hello@kevintech.ninja"
          rel="noopener noreferrer"
          aria-label="Email hello@kevintech.ninja"
        >
          hello@kevintech.ninja
        </a>
      </li>
      <li>
        <a
          href="https://linkedin.com/in/kherrarte"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow me on LinkedIn"
        >
          LinkedIn
        </a>
      </li>
      <li>
        <a
          href="https://github.com/kevintech"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow me on GitHub"
        >
          GitHub
        </a>
      </li>
      <li>
        <a
          href="https://instagram.com/kevintech.ninja"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow me on Instagram"
        >
          Instagram
        </a>
      </li>
      <li>
        <a href="/resume/">Resume</a>
      </li>
    </ul>
  )
}

export default ContactLinks
