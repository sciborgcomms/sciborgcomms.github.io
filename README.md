# sciborgcomms.github.io

The SciBorg Communications website (sciborgcommunications.com), served by GitHub Pages from `main`.

## Style rule

Avoid styling that looks AI-generated: no middle-dot "·" separators in titles or role lines, no rows of pill-shaped badge callouts, no decorative lines under headings or coloured stripes on card edges. Text people supply (bios, quotes) stays exactly as they wrote it.

## Pages
- `index.html`: homepage, industry first (see "Homepage" below)
- `postgraduate.html`: **Postgraduate Research Support** (registrars, MMed, MSc, Masters, PhD): services, How We Work, testimonials, Refer & Earn. The menu calls it "Postgraduate" (Industry · Postgraduate · Published Work · About, the same order as the homepage); Refer & Earn is only in the footer and on this page. Keep the search terms (postgraduate, registrar, MMed, MSc, Masters, PhD, thesis, dissertation, research protocol, journal publication, South Africa) in its title, description and intro if you rewrite it.
- `industry.html`: industry publication support
- `referral.html`, `review.html`: short links that redirect (Refer & Earn section, Quick-Review form)
- `privacy.html`: POPIA privacy policy, linked from every footer. If you start collecting new kinds of information (e.g. a form or newsletter), update it and its "Last updated" date. Long-form text uses the `.prose` style in `assets/sciborg.css`.
- `terms.html`: website terms of use, linked from every footer. Uses the same `.prose` style.
- `404.html`: shown for any address that doesn't exist. Its links and file paths start with `/` because it can appear at any depth.

## Search engines
- `sitemap.xml` lists the pages search engines should show. When you add a page, add a `<url>` block for it, and update `<lastmod>` when a page changes a lot.
- `robots.txt` lets all search engines and AI assistants read the whole site and points them to the sitemap.
- `llms.txt` is a short plain-text summary of the site for AI assistants. Keep its facts (services, team, contact) in step with the pages.
- The structured data (`application/ld+json` blocks) must match the visible text: when services, contact details, papers or the team change, update it too.
- Google Search Console is verified for the whole domain with a DNS TXT record (`google-site-verification=…`) in Squarespace. Don't delete that record.

## Email footer banners
Gmail footers (Google Workspace Admin console → Gmail → Compliance → Append footer) load these images from fixed addresses on this site. To change a banner, replace the file and keep its name; the footer setting never needs editing.

| Address | What it is |
|---|---|
| `https://sciborgcommunications.com/assets/email/footer-banner.png` | Main banner (1200 × 300; display at 600 × 150). Currently: "Our website has a new look" + Meducation "coming soon". |
| `…/assets/email/footer-banner-left.png`, `…/footer-banner-right.png` | The same banner as two halves, so each side can link to its own site. |
| `…/assets/email/seasonal-banner.png` | Seasonal banner (1584 × 396; display at 600 × 150). Currently: season's greetings and holiday closing dates. |
| `…/footer-banner-600.png`, `…/seasonal-banner-600.png` | Exact 600 × 150 copies, for tools that can't set a display size (the Workspace footer uses these). |
| `…/footer-banner-left-300.png`, `…/footer-banner-right-300.png` | The two halves at exact size, 300 × 150 each. |

When you replace a banner, regenerate its small copies too.

- **Keep the history:** before replacing a banner, save a copy in `assets/email/archive/` named `YYYY-MM Description.png`. WhatsApp and social images go in `assets/social/archive/`.
- **Sources:** `assets/email/source/` and `assets/social/source/` hold the editable HTML. Open one in a browser at the image's size and screenshot it.
- Gmail keeps its own copy of images for a while, so a replaced banner can take a day or so to show in new emails. Emails already sent may keep the old image.
- Keep the older referral banners (`Referral Program Email Banner - … .jpg`) in the root. Past emails load them from those addresses, and moving them would break the images in those emails.

## Email signatures
- `assets/email/signature-badge.png` is the badge image every Gmail signature loads. Gmail keeps its own copy when a signature is saved, so after replacing this file everyone needs to re-run the signature link to pick up the new image.
- `assets/email/source/SignatureTemplate.html` is the signature design, with `{{fullName}}`, `{{jobTitle}}`, `{{email}}`, `{{mobilePhone}}` and `{{cleanPhone}}` placeholders. It's applied by a Google Apps Script web app each person opens once; the script (with the team's names and titles) is kept outside this repo.

## Link previews (WhatsApp, LinkedIn, Facebook)
- The image shown when someone shares the site is `assets/social/link-preview-2026-12.png` (1200 × 630), set in each page's `og:image` and `twitter:image` tags. Its source is `assets/social/source/link-preview.html`: open it in a browser at 1200 × 630 and screenshot it to make a new version.
- Apps keep old previews for weeks. When you change the image, **save it under a new file name** and update the tags, then ask Facebook's Sharing Debugger and LinkedIn's Post Inspector to fetch the page again.
- The old `sciborg-social-preview.png` in the root is no longer used by the pages; it can go in the post-launch cleanup.

## Styles, logo and dark mode
- Every page loads `assets/sciborg.css?v=…` and `assets/sciborg.js?v=…`. **When you change either file, change the `?v=` date on all pages** (search and replace), so visitors' browsers fetch the new copy instead of reusing an old saved one.
- All colours and fonts are CSS variables at the top of `assets/sciborg.css`. The light theme follows the original design plan; the dark theme uses the navy palette.
- Dark mode switches on automatically when the visitor's device or browser is set to dark. There's no toggle button. The dark colours are in one block in `assets/sciborg.css`, inside `@media (prefers-color-scheme: dark)`.
- Logos (in `assets/logo/`):
  - `sciborg-logo.svg`: navy artwork, used in the header in light mode.
  - `sciborg-logo-white.svg`: white artwork, used in the header in dark mode and always in the (navy) footer. It has **no navy circle** behind the brain, so the brain sits straight on the page background.
  - `sciborg-logo-white-circle.svg`: the same white logo with the navy circle behind the brain (not used on the site; kept in case it's needed).
  - Replace those two files to update the logo everywhere. The `-original` files are the uncropped exports.
  - The navy badge (in `sciborg-logo.svg`, `sciborg-logo-white.svg` and `assets/icons/favicon.svg`) is drawn as a true circle, with the brain optically centred and scaled to 0.88 for even padding (the `<circle>` and `scale(0.88)` near the end of each file). The white logo (`sciborg-logo-white.svg`) has no circle; `sciborg-logo-white-circle.svg` keeps it. The PNG icons, `assets/email/signature-badge.png` and `assets/social/profile-picture-800.png` (for social media profile pictures) are exported from `favicon.svg`; re-export them if the badge changes.

## Homepage
Order: hero → Industry card with a slim Postgraduate Research Support link → trust strip → Published Work → (hidden) Trusted by → About → Meducation → Get in Touch.
- **Rotating audiences** in the hero ("Medical and scientific communications for …"): edit the `rotator__item` spans in `index.html`, and keep the visually hidden sentence just before them listing the same audiences (screen readers and search engines read that one). Visitors who turn off animations see the fixed phrase in `rotator-static`. The cycling code (shared with the Meducation handouts, via `data-cycle`) is at the end of `assets/sciborg.js`.
- **Trusted by** strip: hidden. Only add a client's name or logo with their written permission. Instructions are in the `PENDING` comment above it.
- **Testimonials**: hidden on the homepage until there's an industry quote; the student quotes are on `postgraduate.html`.
- **Meducation** (our GP patient-education product): an "Also by SciBorg Communications" card in Meducation's own brand (forest, mint, Instrument Sans, the mint full stop), the way multi-product companies show sister products. Wording follows meducation.health; the whole card is one link. The handout images (`assets/products/meducation/handout-*.png/.webp`) are the same sample handout in three fictional practices' branding, from the Meducation marketing pack; they cycle every few seconds. To add one, copy a `medu__sheet` block (decorative copies get `alt=""`). Also linked from the footer "Products" column, a line on the postgraduate page, and the structured data in the homepage `<head>`.

## Published Work
`index.html#work` shows each paper as a journal page, newest first. Pages deal in on scroll, get a stamp, tilt towards the mouse on desktop, and open the article when clicked. On phones they become a swipeable row. To add a paper, copy one `<li class="paper">` block:
- Change `--i` to the paper's position (0, 1, 2…). It sets the order of the deal-in animation.
- Stamp: `stamp--live` (Published), `stamp--online` (Online first) or `stamp--press` (In press).
- Papers with a link get the class `paper--linked` and an `<a class="paper__link">` line. Papers without one show "Link soon" and aren't clickable.
- `paper__role`: what SciBorg did on the paper. Hidden until filled in; search for `PENDING`.
- Update the two numbers above the pages (`data-count` and the number itself), and the "Published work, for search engines" block in the `<head>`.
- The interaction code is at the end of `assets/sciborg.js`, and the styles are at the end of `assets/sciborg.css`.

The SAJS paper's DOI isn't active yet, and the South African Orthopaedic Journal paper is in press with no author or link: add these once available.

## Content still to add
These sections are built but switched off with a `hidden` attribute until the content exists. Search the HTML for `PENDING`.
- **Team profile** (`index.html#about`): Wynand van Losenoord, switched on 7 Dec 2026. Photo in `assets/team/wynand-van-losenoord.jpg` and `.webp` (920 × 1150, 4:5), cropped from the originals Wynand supplied. Only Wynand appears publicly; don't add other team members without their consent.
- **Industry testimonial** (`index.html#testimonials`): quote plus role and company type.
- **Insights** (`index.html#insights`): links to real articles.

After switching a section on, add its link back to the menu (also marked `PENDING` in each page's header).

## Browser-tab icon

`assets/icons/` holds the tab icon, cut from the brain badge in `assets/logo/sciborg-logo.svg`: `favicon.svg` (modern browsers), `favicon-32.png` and `favicon-16.png` (fallbacks), `apple-touch-icon.png` (iPhone home screen, on an off-white square) and `icon-512.png` (large copy for future use). The old `sciborg-favicon.png` is kept in the repo but no longer linked from the main pages.
