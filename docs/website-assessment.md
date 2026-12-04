# Website assessment and integration plan

Reviewed on 2026-12-04. This records the original assessment before implementation. See the [enhancements implementation record](enhancements.md) for changes, verification, and remaining limits.

## Recommendation

Keep Gatsby for the next maintenance release. Preserve the existing site first, update its dependencies and build configuration, and fix the concrete content and metadata issues below. Consider Astro when doing a portfolio redesign, or if maintaining Gatsby's dependency graph becomes a recurring burden. A framework rewrite is not required to synchronize this fork.

This repository is a small static site: three Markdown articles, a resume homepage, a blog index, and a 404 page. No application backend, authentication, CMS integration, or interactive state was found. Gatsby's GraphQL and React runtime are more machinery than these requirements need, but the existing Markdown, image processing, RSS, syntax highlighting, and page navigation already have implementations worth preserving.

Gatsby is still receiving releases: the official latest release inspected was **5.16.1**, published 2026-02-10. The 5.16.0 release adds Node 24 and React 19 support and permits retaining React 18. The committed lockfile here resolves Gatsby **5.13.5**, React **18.2.0**, and Prism **1.29.0**. A caret range in package.json does not update an existing lockfile when using npm ci. Do not treat a starter merge as proof that the latest framework patches are installed.

Sources:

- [Gatsby 5.16.1 release](https://github.com/gatsbyjs/gatsby/releases/tag/gatsby%405.16.1)
- [Gatsby 5.16.0 release and runtime support](https://github.com/gatsbyjs/gatsby/releases/tag/gatsby%405.16.0)
- [Official Gatsby-to-Astro migration guide](https://docs.astro.build/en/guides/migrate-to-astro/from-gatsby/)

## Branch and upstream facts

GitHub confirms that this is a fork of `gatsbyjs/gatsby-starter-blog`, not a fork of the Gatsby framework monorepo. Only `origin` is configured locally.

| Reference                 | Reviewed commit                            | Relationship                                                                |
| ------------------------- | ------------------------------------------ | --------------------------------------------------------------------------- |
| Fork master               | `8089b658b4b257f4d7d1ac78692da203a937d6c5` | Starter baseline from 2024-05-20; GitHub default branch                     |
| kevintech-netlify-release | `41fab549396e587181fa6344f947d7a6460c8a55` | 11 commits ahead of fork master, zero behind; website customizations        |
| Upstream starter master   | `d75052245100ae3c98807c5f38c6e7ec68910e74` | 16 commits ahead of the shared baseline; latest inspected commit 2026-05-11 |

The release comparison changes 45 files. OCR selected 23 code/config/style files: all 23 were reviewed, with zero skipped (100% of selected files). Its 22 exclusions comprise Markdown, binary assets, the lockfile, and the deleted TypeScript demo. Markdown, dependency versions, removed demo routes, and asset references were inspected separately; binary image appearance was not visually audited. This was a source review, not a full browser or accessibility audit.

Upstream changes only `LICENSE`, `package.json`, and `package-lock.json`. They update Gatsby/plugin versions, Prism, transitive dependencies, and license attribution. They do not replace your homepage, components, images, article content, slugs, sitemap configuration, or SEO implementation.

A real `git merge-tree --write-tree HEAD FETCH_HEAD` simulation returned conflicts in **package.json and package-lock.json only**. This did not change the branch or working files. That makes synchronization a bounded dependency task; it does not prove runtime compatibility. The upstream comparison is available [on GitHub](https://github.com/gatsbyjs/gatsby-starter-blog/compare/8089b658b4b257f4d7d1ac78692da203a937d6c5...d75052245100ae3c98807c5f38c6e7ec68910e74).

## Findings, ordered by release priority

### High: release reproducibility and dependency maintenance

`package.json:48` has a placeholder test command that always exits 1. There is no tracked CI workflow, Node version pin, engines declaration, or Netlify configuration. Hosting settings may exist in Netlify, but they cannot be recovered from this repository. Confirm the production branch, Node/npm versions, build command, publish directory, domain redirects, and deploy-preview settings before changing deployment behavior.

The lockfile-only npm audit on the review date reported **112 affected packages: 4 critical, 64 high, 34 moderate, and 10 low**. The four critical package entries were cross-spawn, form-data, proxy-addr, and shell-quote. These totals include inherited/build-tool dependencies and are not a count of demonstrated vulnerabilities in the deployed static website. Prism 1.29.0 also has a direct [DOM clobbering advisory](https://github.com/advisories/GHSA-x7hr-w5r2-h6wg), fixed in 1.30.0. Review dependency paths, build inputs, and browser usage during remediation. npm audit recommended major-version downgrades for several Gatsby plugins; those are not a safe upgrade plan.

Update Gatsby and maintained plugins together, retaining React 18 initially to limit simultaneous changes. Select and verify a supported Node LTS for the updated Gatsby version; the review environment defaults to Node 26, which is not evidence of support for this old lockfile. Commit the runtime pin and regenerated lockfile together. Add a CI production build and checks of generated routes, feed URLs, and metadata. Do not use npm audit fix --force as a blanket remediation.

### Medium: feed URLs contain a double slash

`gatsby-config.js:88-89` concatenates `https://kevintech.ninja/` with slugs such as `/oracle-apex-passkeys/`, producing `https://kevintech.ninja//oracle-apex-passkeys/` for both RSS links and GUIDs. Use URL resolution, such as `new URL(node.fields.slug, site.siteMetadata.siteUrl).href`. Preserve `/rss.xml`; changing GUIDs can cause feed readers to show old posts again, so check current published feed identifiers before shipping the correction.

### Medium: SEO does not identify individual pages correctly

`src/components/seo.js:48-83` labels every page, including the resume, blog index, and 404, as BlogPosting and points mainEntityOfPage to the site root. There is no canonical link or og:url. Image URLs from Gatsby are site-relative; social metadata should provide absolute URLs. Declared 800x600 dimensions also disagree with the 300px image query. The homepage does not pass title, leaving og:title and twitter:title without the same fallback used by the HTML title.

Use ProfilePage/Person for the resume, an appropriate collection type for the blog index, and BlogPosting only for articles. Pass the actual page path and resolve canonical/social/image URLs against siteUrl. Use the same title fallback throughout. `src/templates/blog-post.js:116` queries the publication date as display text and passes that to JSON-LD: query a separate ISO date for machine metadata. Add dateModified only when a genuine modification date is available. Provide a deliberate social preview image and preserve all article descriptions and keywords.

### Medium: certificate links do not open certificates

`src/components/education.js:15-42` uses href="#" with target="\_blank" for every certificate. These open the current page rather than credentials. Supply verified public credential links or render plain text until the documents exist. There are no corresponding certificate PDFs in static. Do not invent credentials or download links.

### Medium: professional presentation needs current evidence

`src/components/kscope-banner.js:34` promotes “I'm Speaking at Kscope 2025” on the homepage and article footers. It is now historical; move it to a dated speaking entry and add slides/video links if available. The three posts are dated 2024–2025. Publishing less often is acceptable; historical material should look intentionally archived.

The introduction calls the current role “Oracle Application Express Developer,” while `work-experience.js` says “Software Architect.” The experience counter starts at 2010 although the work history starts in March 2009. Confirm the intended professional title and experience baseline rather than automatically rewriting employment facts.

### Medium: accessibility and navigation require a browser pass

`src/style.css:267` removes link underlines globally; `contact-links.css:20` also makes contact links inherit text color. Verify recognizable links and visible keyboard focus. Education/work dates use #999 on a light background; #999 on white is about 2.85:1, below normal-text contrast requirements. Check the actual rendered background and strengthen date colors. Add a skip link and consistent Home/Blog navigation; the post header currently links only to the blog, and the 404 page has no explicit resume recovery link. Test at 320px, 768px, and desktop widths, including code blocks and long article URLs.

### Lower priority: ownership and maintenance cleanup

- README and package metadata still describe Gatsby's starter and Kyle Mathews. Replace the setup instructions with this site's actual runtime, build, deployment, content workflow, and ownership details; retain required license attribution.
- The sitemap marks every page as modified on every build (`gatsby-config.js:123`). Use genuine content dates or omit lastmod. Add a sitemap URL to robots.txt after checking generated output.
- Fix the empty-blog title literal `title={'siteTitle'}` in `src/pages/blog.js:16`. Declare keywords in the explicit frontmatter schema if the build should continue working when no article has keywords.
- Use className in `profile-picture.js` and `kt-icon.js`; remove unused imports and unused default CSS bindings. Prefer ordinary anchors for external/mail links instead of Gatsby Link.
- Keep locally stored article images, responsive image generation, and useful alt text. Review externally hosted GIFs for availability and reduced-motion needs. Do not classify versioned, author-controlled Markdown HTML as an untrusted-user-input vulnerability without an actual input path.

## Portfolio improvements with the highest value

1. Add a visible Projects section before the full employment history. Start with the existing passkey and Lottie plugins: problem, personal contribution, implementation choices, screenshots, source/demo links, and real outcomes. Add metrics only when verified and disclose only publishable client information.
2. Provide a clear primary contact action and a current printable/downloadable resume if a document is available. Keep email, LinkedIn, and GitHub easy to find throughout the site.
3. Turn past conference participation into a Speaking section. Align the introduction, current job title, and project evidence with the work you want to attract.
4. Prioritize a few strongest skills and link them to projects. Keep the complete history available without making a long keyword inventory the main evidence of expertise.

Search, tags, dark mode, a CMS, analytics, and a contact backend are optional. Three articles do not justify adding them before the build, metadata, credentials, and project evidence are addressed.

## Integration sequence that preserves functionality

1. Record the currently deployed Netlify commit and configuration. Preserve a known-good deploy for rollback and capture current public routes/feed GUIDs. Neither repository branch names nor GitHub's default branch prove which branch Netlify deploys.
2. Open a draft PR from `kevintech-netlify-release` to this fork's `master` to make the existing personal site changes reviewable. Do not target the Gatsby upstream repository. Keep it draft until the checks below pass.
3. Perform the upstream sync on a review branch based on `kevintech-netlify-release`. Add the starter as upstream and fetch its master. Merge the inspected upstream commit. Resolve package.json by retaining personal dependencies, especially gatsby-plugin-sitemap, and taking applicable upstream updates. Resolve the lockfile by generating it from the reconciled manifest using the selected Node/npm versions; never hand-edit conflict markers into a usable-looking lockfile.
4. Explicitly update Gatsby to an appropriate current patch (the inspected upstream manifest still declares ^5.14.6), update compatible plugins, and inspect the resolved versions. Keep article content, existing slugs, images, sitemap, feed, fonts, and CSS customizations. Build and audit; classify advisories by actual runtime/build reachability rather than treating every advisory as an exposed public endpoint.
5. Address the release-priority issues above in small changes with focused validation. Make Node/build settings reproducible in CI and Netlify. Compare a deploy preview to the previous deploy before promoting the integration PR.
6. Merge into fork master only after validation. Separately decide whether Netlify should continue deploying the release branch or switch to master; avoid two competing production histories. Promote a checked deploy and retain rollback access.

The fork can remain connected to the starter, but ongoing starter synchronization is optional after this catch-up. Maintain dependency upgrades and your own site instead of repeatedly importing starter branding or demo content.

## Functionality acceptance checklist

| Area               | Required check before integration or migration                                                                                                         |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Routes             | `/`, `/blog/`, `/hello-world/`, `/lottie-animations-oracle-apex-plugin/`, `/oracle-apex-passkeys/`, `/404.html`; direct load and client navigation     |
| Content            | All three articles, code highlighting, inline images, external GIFs/links, descriptions, dates, and keywords                                           |
| Blog navigation    | Date ordering, most recent post on home, previous/next links, blog-to-home recovery                                                                    |
| Resume             | Introduction, contact links, skills, all jobs, education, portraits; historical speaking content retained appropriately                                |
| Metadata           | Per-page canonical URL, stable title/description, correct JSON-LD type and ISO dates, absolute social images/URLs                                      |
| Feed and discovery | `/rss.xml`, existing GUID behavior, sitemap index and child XML, robots.txt, no accidental draft/demo URLs                                             |
| Assets             | Responsive WEBP/AVIF where applicable, no missing image references, branded favicon and manifest; current static/favicon.ico needs visual verification |
| Hosting            | Successful clean build, correct publish directory, HTTPS/domain redirects, genuine 404 status, deploy preview and rollback                             |
| Accessibility      | Keyboard access, focus and link visibility, text contrast, portrait/article alt text, mobile overflow and readable code blocks                         |

The starter-only `/my-second-post/`, `/new-beginnings/`, and `/using-typescript/` routes were intentionally removed by the release branch. Do not resurrect starter demo pages during synchronization. If any were previously public and have valuable inbound links, decide whether to redirect or return 404 using actual deployment evidence.

## Effort estimate

These are engineering estimates for one developer familiar with the site, not measured delivery times. They exclude waiting for credentials, resume assets, verified employment/project facts, and client publishing approvals.

| Work                                                         | Estimate  | Main uncertainty                                                             |
| ------------------------------------------------------------ | --------- | ---------------------------------------------------------------------------- |
| Review and integrate the existing release into fork master   | 0.5–1 day | Build/deploy settings and visual verification; Git ancestry itself is simple |
| Catch up upstream and update dependencies/runtime            | 1–2 days  | Lockfile reconciliation, native image packages, advisory remediation         |
| SEO/feed/credential/navigation fixes and baseline CI         | 1–2 days  | Current published feed behavior and asset availability                       |
| Portfolio case studies, resume, and speaking content         | 2–4 days  | Writing and gathering verified material                                      |
| Optional Astro migration with existing design/content parity | 3–5 days  | Images, routing, feed/metadata parity, deployment/browser QA                 |

The first three rows overlap in verification work: budget roughly **2–4 working days** for a maintained Gatsby release. An Astro redesign plus new portfolio content can exceed a week. Next.js offers little additional value for the static requirements found here; choose it only if actual application requirements emerge.

Astro would replace Gatsby GraphQL with content collections/build-time data, Gatsby Link with anchors, GatsbyImage with Astro image tooling, and Gatsby plugins with explicit RSS/sitemap/Markdown equivalents. Existing React presentation components can be adapted, while static sections need no client hydration. Preserve the route and artifact contract above; changing the framework does not itself fix content or SEO.

## Verification record and limits

- Confirmed local and GitHub branch tips, ancestry, fork parent, current upstream starter SHA, and the 16-commit upstream comparison.
- Ran a non-working-tree merge simulation and recorded its two dependency-file conflicts.
- Read all 23 OCR-selected files and inspected content/dependency/route context beyond its defaults.
- `npm ci` completed successfully (1,494 installed packages, Node 26.8.1/npm 11.19.0); npm warned about Gatsby's experimental React peer dependency and install-script approvals. The committed lockfile was unchanged.
- Lockfile-only `npm audit` completed with exit 1 and the 112 affected-package entries summarized above. This is a dependency inventory, not a penetration test.
- The first build attempt could not write Gatsby's global configuration outside the sandbox. Setting `XDG_CONFIG_HOME=/tmp/kevintech-gatsby-config` allowed initialization. Production builds then failed on both installed Node 26.8.1 and Node 24.20.0 at sourceNodes, with a msgpackr/LMDB `RangeError: "length" is outside of buffer bounds` (Gatsby error #11321). The stack points to msgpackr 1.7.2's encoder calling Buffer.utf8Write with length 0xffffffff. Importing that encoder directly and packing an object with a 200-character string reproduced the exception independently of Gatsby on Node 26. A dependency/runtime compatibility update is required; the available newer runtimes do not establish whether the previous Netlify build environment still works. Do not mark this release ready to merge on the evidence collected here.
- Executed the configured RSS serializer with an existing article slug and reproduced `https://kevintech.ninja//oracle-apex-passkeys/`. Confirmed all three article directory slugs against the acceptance checklist.
- Documentation whitespace validation uses `git diff --check`. A merge simulation alone is not a passing build or a guarantee of zero regressions.
- The live domain and feed could not be opened by the web tool. Netlify account configuration, deployed HTML, browser rendering, Core Web Vitals, and external link destinations were not verified. No Lighthouse score or production performance claim is made.

This documentation leaves runtime source, dependencies, content, and deployment configuration unchanged. Follow the acceptance checklist before treating the site integration as production-ready.
