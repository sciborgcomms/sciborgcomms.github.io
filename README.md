# sciborgcomms.github.io

The SciBorg Communications website (sciborgcommunications.com), served by GitHub Pages from `main`.

## Pages
- `index.html`: homepage
- `postgraduate.html`: postgraduate (MMed, MSc, PhD) services, How We Work, Refer & Earn
- `industry.html`: industry publication support
- `referral.html`, `review.html`: short links that redirect (Refer & Earn section, Quick-Review form)
- `privacy.html`: POPIA privacy policy, linked from every footer. If you start collecting new kinds of information (e.g. a form or newsletter), update it and its "Last updated" date. Long-form text uses the `.prose` style in `assets/sciborg.css`.
- `terms.html`: website terms of use, linked from every footer. Uses the same `.prose` style.
- `404.html`: shown for any address that doesn't exist. Its links and file paths start with `/` because it can appear at any depth.

## Search engines
- `sitemap.xml` lists the pages search engines should show. When you add a page, add a `<url>` block for it, and update `<lastmod>` when a page changes a lot.
- `robots.txt` lets all search engines and AI assistants read the whole site and points them to the sitemap.
- Google Search Console is verified for the whole domain with a DNS TXT record (`google-site-verification=…`) in Squarespace. Don't delete that record.

## Styles, logo and dark mode
- All colours and fonts are CSS variables at the top of `assets/sciborg.css`. The light theme follows the original design plan; the dark theme uses the navy palette.
- Dark mode follows the visitor's device setting. The moon/sun button in the header lets them override it, and the choice is remembered (`localStorage`, key `sb-theme`). A small script in each page's `<head>` applies the saved choice before the page paints, so there's no flash.
- The dark colours live in two identical blocks in `assets/sciborg.css` (one for the toggle, one for the device setting). Change both together.
- Logos (in `assets/logo/`):
  - `sciborg-logo.svg`: navy artwork, used in the header in light mode.
  - `sciborg-logo-white.svg`: white artwork, used in the header in dark mode and always in the (navy) footer.
  - Replace those two files to update the logo everywhere. The `-original` files are the uncropped exports.

## Published Work
`index.html#work` lists client articles. To add one, copy an `<article>` card. The South African Orthopaedic Journal paper is shown as in press with no author or link: add both once it is published.

## Content still to add
These sections are built but switched off with a `hidden` attribute until the content exists. Search the HTML for `PENDING`.
- **Co-founder profile** (`index.html#about`, and a line on `industry.html#team`): name, photo (`assets/team/co-founder.jpg`), title, post-nominals, credentials, bio, LinkedIn.
- **Industry testimonial** (`index.html#testimonials`): quote plus role and company type.
- **Insights** (`index.html#insights`): links to real articles.

After switching a section on, add its link back to the menu (also marked `PENDING` in each page's header).

## Browser-tab icon

`assets/icons/` holds the tab icon, cut from the brain badge in `assets/logo/sciborg-logo.svg`: `favicon.svg` (modern browsers), `favicon-32.png` and `favicon-16.png` (fallbacks), `apple-touch-icon.png` (iPhone home screen, on an off-white square) and `icon-512.png` (large copy for future use). The old `sciborg-favicon.png` is kept in the repo but no longer linked from the main pages.
