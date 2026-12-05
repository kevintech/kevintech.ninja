import * as React from "react"
import { Link } from "gatsby"
import ProfilePicture from "./profile-picture"

const Layout = ({ location, title, children, pageType = "page" }) => {
  const isRootPath = location.pathname === `${__PATH_PREFIX__}/`
  return (
    <div
      className="global-wrapper"
      data-is-root-path={isRootPath}
      data-page-type={isRootPath ? "home" : pageType}
    >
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
      {isRootPath && (
        <header className="global-header">
          <div className="profile-frame">
            <ProfilePicture />
          </div>
          <h1 className="home-title">{title}</h1>
          <p className="home-role">Software Architect</p>
        </header>
      )}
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
