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
- Dark mode switches on automatically when the visitor's device or browser is set to dark. There's no toggle button. The dark colours are in one block in `assets/sciborg.css`, inside `@media (prefers-color-scheme: dark)`.
- Logos (in `assets/logo/`):
  - `sciborg-logo.svg`: navy artwork, used in the header in light mode.
  - `sciborg-logo-white.svg`: white artwork, used in the header in dark mode and always in the (navy) footer.
  - Replace those two files to update the logo everywhere. The `-original` files are the uncropped exports.

## Published Work
`index.html#work` lists client articles, newest first. To add one, copy an `<article class="card pub">` block:
- `pub__journal`: the journal name (shown first, in capitals).
- `pub__roles`: what SciBorg did on the paper (e.g. Statistics, Writing, Submission). Hidden until filled in; search for `PENDING`.
- `pub__status`: use `pub__status--live` (green) for published papers and `pub__status--soon` for online-first or in-press papers.
- Also add the paper to the "Published work, for search engines" block in the `<head>` of `index.html`, and update the summary line under the heading.

The SAJS paper's DOI isn't active yet, and the South African Orthopaedic Journal paper is in press with no author or link: add these once available.

## Content still to add
These sections are built but switched off with a `hidden` attribute until the content exists. Search the HTML for `PENDING`.
- **Co-founder profile** (`index.html#about`, and a line on `industry.html#team`): name, photo (`assets/team/co-founder.jpg`), title, post-nominals, credentials, bio, LinkedIn.
- **Industry testimonial** (`index.html#testimonials`): quote plus role and company type.
- **Insights** (`index.html#insights`): links to real articles.

After switching a section on, add its link back to the menu (also marked `PENDING` in each page's header).

## Browser-tab icon

`assets/icons/` holds the tab icon, cut from the brain badge in `assets/logo/sciborg-logo.svg`: `favicon.svg` (modern browsers), `favicon-32.png` and `favicon-16.png` (fallbacks), `apple-touch-icon.png` (iPhone home screen, on an off-white square) and `icon-512.png` (large copy for future use). The old `sciborg-favicon.png` is kept in the repo but no longer linked from the main pages.
