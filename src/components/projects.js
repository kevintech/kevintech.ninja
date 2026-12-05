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
          <div className="project-preview">
            <StaticImage
              src="../../content/blog/oracle-apex-passkeys/plugin-enroll.png"
              alt="Oracle APEX passkey enrollment plugin settings"
              width={580}
              sizes="(max-width: 520px) calc(100vw - 5rem), 140px"
              formats={["auto", "webp", "avif"]}
            />
          </div>
          <div className="project-body">
            <h3>Passwordless authentication for Oracle APEX</h3>
            <p>
              Co-created with Viscosity North America, this plugin brings
              FIDO2/WebAuthn passkey enrollment and authentication to APEX
              applications.
            </p>
            <p className="project-tech">
              Oracle APEX · PL/SQL · JavaScript · WebAuthn
            </p>
            <div className="project-links">
              <Link to="/oracle-apex-passkeys/">Implementation guide</Link>
              <a href="https://github.com/viscosityna/apex-biometrics-authentication">
                Passkey source
              </a>
            </div>
          </div>
        </article>
        <article className="project-card">
          <div className="project-preview">
            <StaticImage
              src="../../content/blog/lottie-animations-oracle-apex-plugin/lottie-region-plugin.png"
              alt="Lottie animation region plugin in Oracle APEX"
              width={580}
              sizes="(max-width: 520px) calc(100vw - 5rem), 140px"
              formats={["auto", "webp", "avif"]}
            />
          </div>
          <div className="project-body">
            <h3>Lottie animations in Oracle APEX</h3>
            <p>
              I built region and dynamic action plugins for adding and
              controlling Lottie animations in APEX, including loading
              indicators and success feedback.
            </p>
            <p className="project-tech">Oracle APEX · JavaScript · Lottie</p>
            <div className="project-links">
              <Link to="/lottie-animations-oracle-apex-plugin/">
                Guide and examples
              </Link>
              <a href="https://github.com/kevintech/apex_lottie_animations">
                Lottie source
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
