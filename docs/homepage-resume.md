# Homepage and resume enhancements

The user approved the five proposed UX improvements and supplied an older PDF
resume as the primary editorial source. Research Mobile's end year is confirmed
as **2016**. Work remains on the existing enhancements branch and PR.

- Keep the violet gradient, centered portrait, typography, and existing routes.
  Use a smaller mobile portrait, less introductory whitespace, and clear email /
  resume actions. Homepage social links become LinkedIn/GitHub only; Instagram
  remains available in the footer and article bio.
- Make home a concise introduction, two public project case studies, writing,
  speaking, and a career overview linked to the full resume. Move the complete
  employment, skill, and education content to `/resume/`.
- Strengthen project copy with the practical capability each plugin provides.
  Link the thumbnail to the existing full implementation guide, where screenshots
  can be inspected. Do not invent client metrics, application screenshots, or
  adoption outcomes.
- Store resume facts in one shared data module: concise summary, grouped tools,
  five employment entries (including the existing INFOM/freelance history), eight
  Viscosity engagements with supplied durations, and the corrected master's and
  bachelor's education. The PDF's years replace conflicting older site years;
  no unprovided months or sequential project chronology are inferred.
- Print a concise professional resume. Keep all eight engagement descriptions
  available in an expandable online section, and keep additional schooling and
  the existing certificate placeholders available online. Preserve certificate
  labels and hrefs. Do not add unsupported certifications or compliance claims.
- Verify homepage/resume separation, approved dates/degrees, all eight engagement
  details, contact links, original brand identity, mobile overflow, keyboard and
  print behavior, articles, canonical metadata, RSS, sitemap, and real HTTP 404s.

Validation completed locally: all eight Node tests, production build, and generated
route/feed/metadata checks pass. Chromium checks cover the seven routes at three
widths, the original visual identity, mobile project placement, expanded project
accessibility, keyboard navigation, and print behavior. All 12 certificate labels
and placeholder URLs match the original rendered site. The PDF is two A4 pages;
its page break falls between employers. A fresh review checked source fidelity
and the print output. Hosted checks are verified after pushing the commit.
