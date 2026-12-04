# Enhancements implementation record

This implements the [website assessment](website-assessment.md) on
`kevintech-netlify-release`, using PR #1 as the enhancements PR. The assessment is
retained as the original findings and estimates; this document records the result.

## Implemented

- Merged upstream starter history through `d75052245100ae3c98807c5f38c6e7ec68910e74`.
  Reconciled the dependency manifests/lockfile while retaining the personal site,
  sitemap integration, articles, slugs, and assets.
- Updated Gatsby to 5.16.1 and its compatible 5.16/6.16/7.16 plugin releases,
  React 18.3.1, and Prism 1.30.0. Updated compatible transitive dependencies,
  including msgpackr 1.12.1, to address the Node buffer failure. Pinned Node
  24.20.0 and npm 11.19.0, with explicit versioned native install-script approvals.
- Added canonical URLs, consistent title/description fallbacks, absolute
  1200 × 630 social images, appropriate ProfilePage/Person, CollectionPage,
  BlogPosting, and WebPage structured data, raw ISO article dates, optional genuine
  modification dates, optional keyword schema, and safe JSON-LD serialization.
- Normalized RSS article links and GUIDs. The live feed was read before changing
  the serializer: all three published GUIDs already use the canonical single-slash
  URLs, and the new output preserves them. Removed fabricated sitemap lastmod
  dates and added sitemap discovery to robots.txt.
- Added two project case studies backed by existing articles, local screenshots,
  plugin repository links, and implementation guides. No invented usage metrics,
  client outcomes, demo URLs, slides, or recordings were added.
- Moved Kscope 2025 promotion into dated historical speaking content, with the
  original announcement retained in an expandable section. Removed the upcoming
  banner from article footers.
- Added a shared career introduction based on the existing current Software
  Architect job entry and the recorded 2009 career start. Added a printable
  `/resume/` page sharing employment/education content; it supports browser PDF
  export without pretending an independently maintained PDF exists.
- Prioritized skills with links to project evidence and retained the complete
  skills list in an expandable section.
- Added Home/Projects/Blog/Resume/contact navigation, a skip link, visible keyboard
  focus, explicit links, stronger date/button contrast, mobile code/table overflow
  handling, and print styles. Animated external GIFs are behind user-controlled
  details with descriptive alternatives. Branded favicons come from the Gatsby
  manifest; the original starter favicon.ico was removed.
- Replaced starter README/package ownership metadata, added unit/generated-output
  checks, a Chromium/WCAG AA browser check, GitHub Actions, and Netlify build/runtime
  configuration. Preview/branch deploys receive noindex headers through a generated
  `_headers` file, following Netlify's per-deploy header configuration mechanism.

## Deliberate limits

Certificate links and the certificate component are unchanged at the user's
request. They remain placeholders until proper links are supplied.

The production branch, Netlify account settings, domains/redirects, rollback
permissions, and promotion of a deploy are not changed by this implementation.
A Netlify preview still needs review before merging PR #1. No Astro migration,
CMS, analytics, search, or contact backend was added.

The introduction now agrees with the work history already in the repository;
employment and education facts were not independently verified. Project text uses
only the existing public write-ups. The printable resume should be reviewed before
sending it to employers.

## Verification

- Clean `npm ci` succeeded under Node 24.20.0/npm 11.19.0, including the approved native install scripts.
- Production build succeeds. Generated-output checks pass for seven routes, all three articles, metadata and image files, the manifest/favicon, RSS, sitemap, and robots.txt.
- Eight Node regression tests pass for feed identity, metadata, JSON-LD escaping, keyboard-focusable code, and context-specific deploy headers.
- Chromium checks pass for seven routes at 320, 768, and 1280px with no automated WCAG A/AA violations. They also verify keyboard skip navigation, client-side blog/previous-post/resume navigation, print visibility and code wrapping, opt-in motion, runtime errors, and genuine HTTP 404 responses. Automated checks complement manual review; they do not constitute a complete accessibility certification.
- Compared the generated RSS GUIDs against the live feed: all three match. A committed fixture protects those published paths and identifiers independently of current content discovery.
- A fresh code review identified article identity, post-order assumptions, print handling, and URL-preservation checks; these were corrected with regression checks. Inspected a homepage screenshot and generated a printable resume locally.
- Formatting and whitespace checks pass. The certificate component remains byte-identical to the original release.
- Hosted Netlify preview/HTTP header behavior and GitHub-hosted workflow execution still require verification after push. Local install output retains upstream deprecation/experimental React peer warnings; this machine also emits an optional libvips/OpenSlide warning without blocking the build.

Dependency audit after compatible updates: **60 affected package entries: 35 high, 15 moderate, 10 low, zero critical**, compared with 112 originally. This includes Gatsby/plugin/build-tool chains. Remaining leaf advisories involve GraphQL utilities/Immutable, old pinned Lodash and serializer packages, Sharp/libvips, development-server middleware, and related parsers. npm proposes incompatible Gatsby/plugin downgrades for many entries; those were deliberately not applied. Use only trusted repository content/build inputs, keep development servers local, and reassess Gatsby versus Astro if these inherited dependencies remain unmaintained. This is not a claim that every entry is unreachable or that the site has no vulnerabilities.

## Cached deploy follow-up

Both GitHub Actions runs passed for the enhancements commit, while Netlify's
preview reported failure. The detailed Netlify log was not accessible through the
available connection. A cache-specific failure was independently reproduced:
restoring the previous release's `public/favicon.ico` caused the generated-output
check to fail, even though a clean build passed.

`scripts/prepare-deploy.js` now removes that retired starter asset before checking
the output. A regression test verifies cleanup is repeatable and preserves the
branded PNG. The full build/check pipeline was verified with the old icon seeded
in `public/` and `CONTEXT=deploy-preview`. This confirms the cache bug is fixed;
it does not establish the private deploy log's error until a hosted retry succeeds
or the log is provided.
