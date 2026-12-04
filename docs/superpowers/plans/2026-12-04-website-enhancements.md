# Website enhancements implementation plan

> **For agentic workers:** Use superpowers:executing-plans. The user authorized implementation of the assessment and commit/push to the existing enhancements PR.

**Goal:** Maintain Gatsby, preserve all published content, and improve the website's usefulness as a portfolio and resume.

**Architecture:** Keep static Gatsby/React/Markdown. Share metadata generation between page heads and focused Node tests. Add portfolio and historical speaking sections using existing articles and assets; reuse employment and education components for a printable resume.

**Tech stack:** Gatsby 5, React 18, Node 24 LTS, npm, Netlify.

**Spec:** [Website assessment](../../website-assessment.md), amended by the user's instruction to leave certificate placeholders for proper links later.

## Global constraints

- Work on `kevintech-netlify-release` and keep PR #1 as the enhancements PR.
- Preserve article paths, Markdown content, images, RSS identifiers, and previous/next navigation.
- Do not modify certificate placeholders or invent professional achievements, statistics, credentials, slides, or recordings.
- Keep existing employment facts; align the introduction with the current title already recorded in the work history and use its March 2009 career start.
- Do not migrate frameworks, merge the PR, change the production branch, or publish through a hosting API.
- Leave pre-existing `.gitignore` and `.ignore` edits out of commits.

## Review focus

- Missing optional article keywords/dateModified must not break metadata or builds.
- Published feed GUIDs must remain unchanged after URL normalization.
- Home, blog, resume, articles, and 404 must have appropriate independent metadata.
- Code blocks and images must remain usable on narrow screens and in print.
- Historical speaking content must not imply an upcoming event.

### Task 1: Synchronize dependencies and runtime

- [x] Merge upstream starter master, retaining the sitemap dependency and personal source/content.
- [x] Update Gatsby/plugins/Prism, retain React 18, pin Node 24/npm, and regenerate the lockfile.
- [x] Verify a production build replaces the observed msgpackr/LMDB failure; inspect a fresh audit without forced downgrades.

### Task 2: Correct metadata, feed, and discovery

Files: `gatsby-config.js`, `gatsby-node.js`, `src/components/seo.js`, page/template Head exports, `src/utils/metadata.js`, `tests/metadata.test.js`, `tests/feed.test.js`, `static/robots.txt`.

- [x] Write failing Node tests for canonical feed links/GUIDs and metadata: profile/collection/article types, absolute images, title fallback, ISO dates, optional fields, and safe JSON serialization.
- [x] Implement metadata helpers and connect Gatsby Head exports to the actual paths and raw article dates.
- [x] Correct RSS URL resolution, remove misleading sitemap lastmod, declare optional frontmatter, and verify tests pass.

### Task 3: Improve portfolio, resume, and accessibility

Files: homepage, layout/contact/profile/skills components, new projects and speaking components, `/resume/`, shared CSS.

- [x] Add project cards with existing screenshots, source links, contributions supported by the articles, and links to full write-ups.
- [x] Replace the upcoming-event banner placement with dated historical speaking content. Keep employment and education content, with certificates untouched.
- [x] Add consistent Home/Projects/Blog/Resume/contact navigation, skip link, printable resume, descriptive images, stronger contrast, link/focus visibility, reduced-motion handling, and responsive/print styles.
- [x] Verify built routes and keyboard/mobile behavior; do not create a fictitious downloadable PDF.

### Task 4: Automate checks and finish the enhancements PR

Files: `.github/workflows/ci.yml`, `netlify.toml`, `scripts/check-built-site.js`, README, implementation status documentation.

- [x] Add CI clean install, unit tests, build, and generated-output checks for routes, metadata, RSS, sitemap, images, article content, navigation, and missing-page handling.
- [x] Configure Node/build/publish defaults in Netlify without overriding the selected production branch. Prevent indexing of previews.
- [x] Run clean verification and browser checks, inspect audit results, and obtain a fresh final code review.
- [x] Update docs and PR title/body with final behavior and validation; commit and push only intended files. Keep PR draft pending hosting preview review.
