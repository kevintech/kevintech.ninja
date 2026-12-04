import * as React from "react"
import { Link } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Selected projects</h2>
      <p>
        Oracle APEX plugins that connect practical application needs with modern
        web experiences.
      </p>
      <div className="project-grid">
        <article className="project-card">
          <StaticImage
            src="../../content/blog/oracle-apex-passkeys/plugin-enroll.png"
            alt="Oracle APEX passkey enrollment plugin settings"
            width={580}
            formats={["auto", "webp", "avif"]}
          />
          <h3>Passwordless authentication for Oracle APEX</h3>
          <p>
            Co-created with Viscosity North America, this plugin brings
            FIDO2/WebAuthn passkey enrollment and authentication to APEX
            applications.
          </p>
          <p>
            My write-up explains the browser registration and authentication
            flows, PL/SQL integration, and plugin configuration.
          </p>
          <p className="project-tech">
            Oracle APEX · PL/SQL · JavaScript · WebAuthn
          </p>
          <p>
            <Link to="/oracle-apex-passkeys/">
              Read the implementation guide
            </Link>
          </p>
          <a href="https://github.com/viscosityna/apex-biometrics-authentication">
            View the passkey plugin source
          </a>
        </article>
        <article className="project-card">
          <StaticImage
            src="../../content/blog/lottie-animations-oracle-apex-plugin/lottie-region-plugin.png"
            alt="Lottie animation region plugin in Oracle APEX"
            width={580}
            formats={["auto", "webp", "avif"]}
          />
          <h3>Lottie animations in Oracle APEX</h3>
          <p>
            I built region and dynamic action plugins for adding and controlling
            Lottie animations in APEX, including loading indicators and success
            feedback.
          </p>
          <p>
            The guide covers installation, animation configuration, and playback
            control using dynamic actions.
          </p>
          <p className="project-tech">Oracle APEX · JavaScript · Lottie</p>
          <p>
            <Link to="/lottie-animations-oracle-apex-plugin/">
              Explore the plugins and examples
            </Link>
          </p>
          <a href="https://github.com/kevintech/apex_lottie_animations">
            View the Lottie plugin source
          </a>
        </article>
      </div>
    </section>
  )
}
