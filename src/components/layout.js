import * as React from "react"
import { Link } from "gatsby"
import ProfilePicture from "./profile-picture"

const Layout = ({ location, title, children }) => {
  const isRootPath = location.pathname === `${__PATH_PREFIX__}/`
  const isBlogPath = /^\/blog\/?$/.test(location.pathname)
  return (
    <div className="global-wrapper" data-is-root-path={isRootPath}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <nav className="site-nav" aria-label="Main navigation">
        <Link
          to="/"
          activeClassName="active"
          aria-current={isRootPath ? "page" : undefined}
        >
          Home
        </Link>
        <Link to="/#projects">Projects</Link>
        <Link to="/blog/" activeClassName="active">
          Blog
        </Link>
        <Link to="/resume/" activeClassName="active">
          Resume
        </Link>
      </nav>
      <header className="global-header">
        {isRootPath ? (
          <div>
            <div className="profile-frame">
              <ProfilePicture />
            </div>
            <h1 className="home-title">{title}</h1>
            <p className="home-role">Software Architect</p>
          </div>
        ) : isBlogPath ? (
          <h1 className="main-heading">{title}</h1>
        ) : (
          <Link className="header-link-home" to="/">
            Kevin Herrarte
          </Link>
        )}
      </header>
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <footer className="global-footer">
        <p>
          <Link to="/">Home</Link> · <Link to="/blog/">Blog</Link> ·{" "}
          <Link to="/resume/">Resume</Link> · <a href="/rss.xml">RSS</a> ·{" "}
          <a href="mailto:hello@kevintech.ninja">Email</a> ·{" "}
          <a href="https://instagram.com/kevintech.ninja">Instagram</a>
        </p>
        © {new Date().getFullYear()} Kevin Herrarte. Built with{" "}
        <a href="https://www.gatsbyjs.com">Gatsby</a>.
      </footer>
    </div>
  )
}
export default Layout
