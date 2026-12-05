# sciborgcomms.github.io

The SciBorg Communications website (sciborgcommunications.com), served by GitHub Pages from `main`.

## Pages
- `index.html`: homepage
- `postgraduate.html`: postgraduate (MMed, MSc, PhD) services, How We Work, Refer & Earn
- `industry.html`: industry publication support
- `referral.html`, `review.html`: short links that redirect (Refer & Earn section, Quick-Review form)

## Styles, logo and dark mode
- All colours and fonts are CSS variables at the top of `assets/sciborg.css`. Dark mode follows the visitor's device setting; its colours are in the `prefers-color-scheme: dark` block just below.
- The logo is one file used everywhere: `assets/logo/sciborg-logo-on-dark.svg`. Replace that file to change it on every page. The header and footer are always navy, so use a version made for dark backgrounds.

## Content still to add
These sections are built but switched off with a `hidden` attribute until the content exists. Search the HTML for `PENDING`.
- **Published Work** (`index.html#work`): 3 to 6 articles with title, journal, year and DOI.
- **Co-founder profile** (`index.html#about`, and a line on `industry.html#team`): name, photo (`assets/team/co-founder.jpg`), title, post-nominals, credentials, bio, LinkedIn.
- **Industry testimonial** (`index.html#testimonials`): quote plus role and company type.
- **Insights** (`index.html#insights`): links to real articles.

After switching a section on, add its link back to the menu (also marked `PENDING` in each page's header).
