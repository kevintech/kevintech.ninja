# Visual identity refinement

The original design at `41fab54` is the reference: violet radial backdrop,
pink-flamingo color scale, circular centered portrait, Montserrat typography,
gradient buttons, compact contact links, and a restrained reading column.

The maintenance changes intentionally added navigation, projects, speaking history,
resume printing, and accessibility fixes. Removing the backdrop, moving the
portrait left, flattening primary buttons, and adding tall generic cards were
unnecessary visual departures. This refinement corrects those choices.

Approach: evolve the original theme rather than revert the functional improvements.
Keep its colors, portrait, type scale, reading width, contact-link motif, and
button character. Restore the gradient as a bounded background so long articles
remain readable. Use darker shades from the same palette for accessible button
text contrast. Correct the font family to match the installed Montserrat font.

Use quiet, compact navigation with an explicit active state. Keep projects visible
but replace large screenshot-led cards with compact image/text entries and concise
copy linked to the complete write-ups. Improve section spacing and heading order.
Preserve readable inline links, keyboard focus, all routes, blog navigation, SEO,
print behavior, and the certificate placeholders.

Validation: compare original and refined desktop/mobile screenshots, verify the
brand font loads and portrait remains centered, run the production/route checks,
and rerun the existing responsive WCAG/keyboard/print browser checks. Work stays
on the existing enhancements branch and PR.

The local production build and generated-site checks pass. The browser suite
checks all seven routes at 320, 768, and 1280 pixels, including WCAG AA, keyboard,
client navigation, print wrapping, and reduced motion. New identity checks cover
the gradient, centered portrait, and actual font loading. Desktop/mobile
screenshots were compared against a separately built original release.

## Page titles and mobile blog rhythm

Removed the shared non-home title-like header: navigation already supplies the
site context, and each content page now has one owned H1. The blog index owns its
title in main content and uses a short introduction instead of the article-author
bio block. Article author bios remain in their footers; the homepage portrait/name
composition is preserved.

Blog listing entries now use consistent separators and vertical spacing. Mobile
blog/article pages use 20px reading gutters, smaller title scales, bounded heading
and paragraph gaps, outside list markers, comfortable nested indentation, and
compact keyboard-scrollable code blocks. Previous/next links stack on narrow
screens. These screen-only rules preserve print wrapping and resume output.

The production build, generated checks, and seven-route browser suite pass at
320, 768, and 1280px. Added checks for one H1, no extra shared title component on
content pages, and mobile reading gutters. Reviewed mobile blog/article screenshots.
