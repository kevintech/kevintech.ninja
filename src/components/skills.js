import React from "react"
import "./skills.css"

function Skills() {
  return (
    <div>
      <h2>Skills</h2>
      <ul className="featured-skills">
        <li>
          <a href="/oracle-apex-passkeys/">Oracle APEX, PL/SQL, and WebAuthn</a>{" "}
          — passwordless authentication integration.
        </li>
        <li>
          <a href="/lottie-animations-oracle-apex-plugin/">
            JavaScript and Lottie
          </a>{" "}
          — animation plugins and dynamic actions.
        </li>
        <li>React, React Native, and full-stack web development.</li>
      </ul>
      <details className="additional-skills">
        <summary>View the full skills list</summary>
        <ul className="skills">
          <li>JavaScript</li>
          <li>TypeScript</li>
          <li>Oracle Application Express</li>
          <li>React</li>
          <li>React Native</li>
          <li>HTML5</li>
          <li>CSS</li>
          <li>Sass</li>
          <li>Angular</li>
          <li>JQuery</li>
          <li>C#</li>
          <li>ASP.NET Core</li>
          <li>NodeJS</li>
          <li>ExpressJS</li>
          <li>PL/SQL</li>
          <li>Java</li>
          <li>Spring Framework</li>
          <li>Oracle Database</li>
          <li>MySQL / MariaDB</li>
          <li>Microsoft SQL Server</li>
          <li>Firebase</li>
          <li>MongoDB</li>
          <li>Redis</li>
          <li>Amazon Web Services</li>
          <li>Azure</li>
          <li>OCI</li>
          <li>Jenkins</li>
          <li>Scrum Methodology</li>
          <li>Software Design Patterns</li>
          <li>Clean Code</li>
        </ul>
      </details>
    </div>
  )
}

export default Skills
