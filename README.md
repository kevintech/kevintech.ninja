# Kevin Herrarte · kevintech.ninja

Personal website, portfolio, resume, and software development blog built with
Gatsby, React, and Markdown. Site content is on `kevintech-netlify-release`;
PR #1 proposes the enhancements to this fork's `master`.

## Local development

Use **Node 24.20.0** (`.nvmrc` / `.node-version`) and **npm 11.19.0**.

```sh
npm ci
npm start
```

The development site runs at http://localhost:8000. Gatsby's development GraphQL
explorer is at http://localhost:8000/\_\_\_graphql.

```sh
npm test             # Feed, metadata, and deploy-header regression checks
npm run build        # Production output in public/
npm run check:built  # Generated routes, images, metadata, feed, and sitemap
npm run check        # All of the above
npm run serve        # Serve the production build at http://localhost:9000
npm run clean        # Clear Gatsby output/cache after dependency changes
```

Browser checks start their own production server. Install the Chromium test
browser once, then run the responsive, keyboard, print, routing, and accessibility
checks:

```sh
npx playwright install chromium
npm run check:browser
```

## Content and portfolio

- Add articles under `content/blog/<slug>/index.md`. Directory names define public
  URLs; preserve published slugs. Put article images beside the Markdown.
- Frontmatter supports `title`, ISO `date`, optional `description`, `keywords`,
  and an optional genuine ISO `dateModified`. Human-readable dates are separate
  from machine-readable metadata. Articles and their HTML are author-controlled.
- Homepage: `src/pages/index.js`. Projects and speaking history:
  `src/components/projects.js` and `src/components/speaking.js`.
- Home shows a short career overview. The detailed resume uses
  `src/data/resume.js` for employment, grouped technical tools, education, and
  eight Viscosity engagements. Project durations describe involvement and are
  not a sequential timeline. Research Mobile's end year is confirmed as 2016.
- The `/resume/` print button saves a concise professional resume as PDF. Expanded
  engagement details and additional training remain available online and are
  omitted from the concise print layout. Review the output before sharing it.
- Certificate placeholders are intentionally retained for verified links later.
- Update author/domain/social information in `gatsby-config.js`. The portrait
  used for social previews is generated at 1200 × 630 from `photo25.jpg`.
- RSS is `/rss.xml`; sitemap discovery starts at `/sitemap-index.xml`.

## Deployment and checks

`netlify.toml` pins the runtime and runs unit tests, production build, and generated
output checks before publishing `public/`. `scripts/prepare-deploy.js` adds
`X-Robots-Tag: noindex, nofollow` only to Netlify deploy-preview and branch-deploy
contexts, and removes the retired starter favicon from restored build output. Canonical URLs always point to the production domain. Missing routes
use Gatsby's generated `404.html`; no catch-all SPA rewrite is configured.

The production branch, custom domain, HTTPS/domain redirects, environment
variables, deploy previews, and rollback permissions remain Netlify account
settings. This change does not select a production branch. Before promotion,
review a deploy preview, check the final HTML and HTTP statuses, and preserve the
previous known-good deploy for rollback. Pushing a branch configured for automatic
production builds can trigger a Netlify deploy.

GitHub Actions checks clean installs, tests, generated output, and Chromium
accessibility/navigation at mobile and desktop widths. `npm audit` is a separate
maintenance check: review dependency paths and actual exposure, especially for
build/development tools; do not apply forced downgrade suggestions blindly.

## Maintenance

This fork tracks `gatsbyjs/gatsby-starter-blog` history through upstream commit
`d75052245100ae3c98807c5f38c6e7ec68910e74`. Personal source and article content are
preserved. Upgrade Gatsby and related plugins together, retain the lockfile, and
run all checks under the pinned runtime.

See the original [assessment](docs/website-assessment.md) and the
[implementation record](docs/enhancements.md) for decisions, remaining limitations,
and hosting checks. The Gatsby starter's 0BSD license is retained in `LICENSE`.
