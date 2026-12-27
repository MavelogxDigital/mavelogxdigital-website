# MavelogxDigital Website Build Bible, v2.2

**Prepared for** Emmanuel Avleshie, Founder, MavelogxDigital
**Date** 28 October 2026
**Supersedes** v2.1 (23 October 2026) in the sections reproduced below. Every
section of v2.1 not reproduced here is unchanged and still governs.
**Status** Approved for build
**Branch** `rebuild/astro`, under PR #1. Not merged to `main`.
**Authority** The governed copy of this document is `docs/BUILD-BIBLE-v2.2.md`
on `rebuild/astro`. It is the only copy `npm run qa` checks. Any other copy,
including the one in the claude.ai Project, is a snapshot that may be behind,
and is resynced at merge rather than continuously. Where a snapshot and the
branch disagree, the branch wins. This rule exists because on 7 November four
sections of this file were still describing a palette that had been replaced
eight days earlier, and nothing was looking.

---

## How to read this version

v2.1 exists as a Word document in the claude.ai Project. This file carries the
sections that have been superseded since it was written, each rewritten in full
rather than annotated. Where this file and the v2.1 document disagree, this file
wins, per 15.1.

The rewritten sections keep their v2.1 numbers, so a build ticket that cites
"5.2" still resolves. One section is new: 13.5, the automated guards.

Nothing here changes the positioning in Section 03, the audiences in Section 04,
the information architecture in 5.1, the type scale in 6.4, the spacing system
in 6.5 or the build sequence in Section 14.

---

## 1.4 (addendum) Version history, v2.2 changes

Changes between 24 October and 8 November 2026. Each decision below
contradicts something in v2.1, or corrects something in this file that went
stale after a later section superseded it, and is recorded here rather than
left in a conversation, per 15.1.

| # | Change | What it supersedes |
|---|---|---|
| 1 | The collapsed menu is a push-down disclosure inside the header, not a slide-in overlay. No focus trap. | Rewrites 5.2. Rewrites the mobile-nav row of 13.1. |
| 2 | Home is a nav item. Six items plus the CTA. | Rewrites 5.2. The ceiling named in 5.1 is now reached, not approached. |
| 3 | The nav collapses below 1000px, not 900px. | Rewrites 5.2. |
| 4 | A full light and dark theme with a visitor-facing toggle, honouring the OS preference until the visitor chooses. | Reverses the Theme row of the 1.4 conflict log and the Technology row of 2.2. |
| 5 | Contrast-safe ink variants, and theme-resolved ink tokens that repoint in any light context. | Extends 6.1. Rewrites the contrast callout in 6.2. |
| 6 | The tagline lockup sets four words in four accents. Documented exception to one-accent-per-section, covering that component and nothing else. | Amends 6.2. New component in Section 07. |
| 7 | The swept brandmark is the second documented exception, and is excluded from the automated contrast check as logotype. | Amends 6.2 and 13.1. |
| 8 | No arrow glyphs anywhere in UI copy. No em dashes. No decorative rule before an eyebrow. Enforced by the build. | Rewrites every CTA label in Section 08, 9.6, Appendix A and components 01 and 03 in Section 07. |
| 9 | Phone and WhatsApp are two separate numbers on two separate channels. The WhatsApp number is never printed. | Rewrites 11.4 contact handling, 9.6, 8.10, Appendix A. Closes and reframes defect 12.2. |
| 10 | Case study copy names what was built, never the plumbing. No repo, stack, host, CMS or form handler in published copy. | New rule in 10.1. Enforced by the build. |
| 11 | A read-aloud player on case studies, articles and legal pages, built on the browser's own speech synthesis. | New block 12 in 10.1. New component in Section 07. |
| 12 | The contact form posts to Formspree, not Netlify Forms. | Rewrites the Backend row of 9.6 and the Netlify Forms line of 11.5. |
| 13 | Case study imagery is WebP only. JPG fallbacks are kept for project cards and the founder portrait. | Narrows 5.5 and 6.7. |
| 14 | An image that changes content must change filename. Enforced by the build. | New rule in 5.5. |
| 15 | The client voice section carries three quotes, no star marks, with the external client leading. | Rewrites 8.7, component 09 in Section 07, and Appendix A section 07. |
| 16 | The Torah Farms quote is withdrawn, not only the project. | Completes the removal begun at 12.1. |
| 17 | The long coral rule on the testimonial is removed. Three shorter vertical rules stay. | Rewrites component 09 in Section 07. |
| 18 | The About stats read six websites shipped and three podcasts built and distributed. | Rewrites the Stats row of 9.3. |
| 19 | Ten industries, four carrying a Proven tag. | Rewrites 9.1 and its callout. |
| 20 | The default tap highlight is removed from every rounded control. | New rule in 6.8. |
| 21 | Podcast building and distribution is shipped work across three ventures, not a Floks Speaks detail. | Amends 10.3. |
| 22 | The automated guards that enforce the above are specified in new section 13.5. | New section. |

### Added 30 October 2026

Eight further decisions, taken after this document was first written. Recorded
here rather than left in a conversation, per 15.1.

| # | Change | What it supersedes |
|---|---|---|
| 23 | Syndei Embassy blocks 10 and 11 are written. Three of four case studies now carry every written block. | Closes two rows of the pending list in 10.1. |
| 24 | A project that is recaptured ships under a new filename stem, and `ProjectCard` takes an `imgBase` to make that possible. The stem lives in `site.ts` behind a `cardStem` helper. | Extends 5.5. Amends component 05 in Section 07. |
| 25 | The client voice quotes move from markup in `index.astro` to `TESTIMONIALS` in `site.ts`. | Closes the drift note in 8.7. |
| 26 | The client voice arrangement follows the count: a 2 by 2 at four quotes, the featured split below four. | Rewrites the layout half of 8.7. |
| 27 | `site.webmanifest`, `robots.txt` and a 404 page exist. | Closes three rows of 13.4 that had never been true. |
| 28 | The styleguide is excluded from the sitemap. | Amends 11.3. |
| 29 | The retired-phrase guard checks all five words 13.3 names, not three. | Amends 13.5. |
| 30 | The guard suite has been run and passes. | Closes the known gap in 13.5. |
| 31 | Podcast Production & Distribution becomes service 07. | Supersedes the six-service count settled in 8.4 and the conflict log at 1.4. Rewrites 9.1's service list, the homepage heading in 8.4, and Appendix A section 04. |
| 32 | The hero location strip is removed. | Rewrites 8.1 and Appendix A section 01. |
| 33 | The fifteen years claim is cut from six places to three, and says what the years were in. | Rewrites 8.3, 9.3 and Appendix A section 03. |
| 34 | A fourth Insights article ships, on podcast distribution. | Extends 8.8. The homepage still shows three, newest first. |
| 35 | The location claim is split: one base, Toronto, and the markets served stated separately. | Rewrites 9.3, 9.6 and the footer in 8.10. |
| 36 | Reach beyond the two markets is stated wherever the base is, in copy and in areaServed. | Extends 9.3, 9.6, 8.3 and 11.1. |
| 37 | Structured data is restored. The rebuild had none on any page. | Closes 11.1, which had never been built. |
| 38 | A third guard walks the build rather than a route list, covering site-level assets and structured data. | Extends 13.5. |
| 39 | noindex becomes a layout prop. The styleguide's own tag was being discarded at build time, so it was indexable. | Corrects 5.4 and the 13.4 note on the styleguide. |
| 40 | Privacy, Terms and the styleguide gain a BreadcrumbList. | Completes 11.1. |
| 41 | The palette is sampled from the logo. The third accent is blue, not purple, and is renamed. | Rewrites 6.1. Retires `--purple-lt`. |
| 42 | The sweep reads the four accent tokens instead of six hard-coded hexes. | Amends 6.2. Steel Blue and Orange are not in the mark. |
| 43 | The mark joins the wordmark in the header and footer. | New section 5.2 addendum. |
| 44 | The asset guard also reports images nothing references. | Extends 13.5. |
| 45 | Each case study gets a purpose-built share card, PNG at 1200x630, generated from the studio's own type and palette. Case studies previously shared the 1280x720 hero screenshot in WebP, which WhatsApp and LinkedIn render unreliably, so a shared link often arrived with no picture. | Rewrites 11.2. Adds `scripts/build-og-cards.cjs` and `scripts/og-fonts/`. Retires the 1280x720 branch in `BaseLayout`. |
| 46 | `theme-color` and the manifest `theme_color` are repointed from `#3BBFA0` to `#2CD4AD`. Teal was revalued when the palette was sampled from the logo and these two carried the superseded value. | Corrects drift against 6.1. |
| 47 | The asset guard checks share cards by their bytes, not their markup: present, PNG, really 1200x630, declared size matching the file, and each case study sharing its own card. It also checks `theme-color` and the manifest against `--teal`. | Extends 13.5. Both were proven to fail before being relied on. |
| 48 | The legacy single-file site retires its `100% Client Satisfaction` stat for `6 Websites Shipped`. A satisfaction figure with no denominator, method or date is the claim this build already refused on the about page. | Applies the 8.9 verified-claims rule to `legacy/index-hotfix.html`. Not live until the file is published. |
| 49 | The brandmark sweep is dropped from the three footer column headings. It now marks the nav wordmark and the footer wordmark only. Five continuously swept elements put the site's highest motion density in its lowest-attention region. | Rewrites the footer row of 6.2's first documented exception. |
| 50 | Closing 49 also closed a hole in the contrast audit. 13.5 exempts `.sweep` from the contrast check as a logotype treatment under WCAG 1.4.3. That exemption was written two hours after `.sweep` was put on the three footer headings, so it had been covering three navigation headings, which 1.4.3 does not exempt. They are measured for the first time and pass. | Corrects the scope of the 13.5 exemption. No rendered output was failing. |
| 51 | The homepage agency introduction drops two of its three paragraphs. They restated pillars 01, 02 and 04 from the same page, with "the thinking gets the time it deserves" appearing verbatim in both the intro and pillar 02. 94 words to 53. | Rewrites the Section 03 copy in Appendix A. The four pillars are unchanged. |
| 52 | The pillars head becomes "Four reasons to work with us." "Four reasons clients stay." implies a retention record that cannot be evidenced. | Applies the 8.9 verified-claims rule to the homepage. |
| 53 | The client voice head becomes eyebrow "Voices", H2 "In their words." Two of the four quotes are in-house ventures that the portfolio identifies as such, and the old head labelled them clients. Count and external-first order unchanged. | Rewrites the section-head line of 8.7. |
| 54 | Four sections carried the palette as it stood before 41. 2.2 listed Purple as a retained core accent, 6.1 (extended) gave superseded hex values for all four ink variants, 6.2 instructed the reader to use `--purple-lt` eight days after it left the system, and 8.4 gave service 07 a purple accent. 6.2's clamp rationale was also wrong on the facts: amber is the contrast floor, not the third accent. | Corrects 2.2, 6.1 (extended), 6.2 and 8.4 against 6.1 (rewritten). |
| 55 | Every custom property the bible names must be defined in the stylesheet. The check keeps no list of retired tokens, because such a list goes stale the way the bible did. A token may be named without being defined when the surrounding two lines record that it was retired or renamed. | Extends 13.5. Adds `scripts/check-bible-tokens.cjs`. Proven to fail before being relied on. |
| 56 | Mavelogx Enterprise block 07 is written. Palette and type are read off the live stylesheet rather than sampled from screenshots, which put the red at `#CC1211` against a declared `#CC1111`. The block turns on the one fact governing that system: the crimson is a light-ground colour on a dark-dominant site, 5.74 to 1 on the off-white and 3.29 on the near-black. | Closes one row of the pending list in 10.1. |
| 57 | The founder block carries the owner's own bio, six paragraphs, replacing the two that were there. Six Oxford commas were removed to match house style, which runs without them seven instances to one. Nothing else in the supplied copy was altered. | Supersedes the founder-block wording in 8.3. The fifteen-years count stays at three places and still says what the years were in. |
| 58 | Four places that read as a hard limit to Ghana and Canada are broadened to the owner's framing, clients across different markets and industries: the About and Insights meta descriptions, the Insights lead and the homepage insights lead. Four others already carried the reach claim and are untouched. | Amends 9.3 and the Insights copy. 11.1's reach mechanism is unchanged and is what made the other four already correct. |
| 59 | The About stat reads `2 Core markets`, not `2 Markets served`. Once the agency works beyond the two, "served" is inaccurate rather than merely narrow. Two words, so 9.3's label ceiling holds and the row still sets on one line at desktop width. | Rewrites one row of 9.3. |
| 60 | The Built for Two Markets pillar is kept verbatim. Owner decision, 8 November, taken against the option of broadening it. It is the one pillar a competitor cannot copy, and the reach claim already sits wherever the base is stated, so the specificity costs nothing in reach. | Confirms 11.1 rather than superseding it. |
| 61 | The founder portrait is replaced. The new frame ships under the stem `founder-portrait`, and the six `founder-studio` files are deleted rather than left in place. Alt text rewritten to describe the new frame, since it describes a different photograph. | Applies 5.5. Reopens and re-closes the founder photograph row in Appendix F. |
| 62 | The published email address is `projects@mavelogxdigital.com`, not the Gmail address. Three places had the old address hard-coded in copy rather than reading `SITE.email`, in the privacy rights clause, the terms notices clause and a comment on the contact form. All three now read from the source, so the next change is one line. | Rewrites the email row of 9.6 and the contact details in 11.4. Closes a 5.4 drift. |
| 63 | The founder role line reads "Founder, MavelogxDigital". | Rewrites the founder block role line in 8.3. |
| 64 | The founder role line is not uppercased. It carries the brand name, which is cased MavelogxDigital, and the eyebrow treatment was rendering it MAVELOGXDIGITAL. Tracking drops from .12em to .06em, which is what the caps were carrying. | Amends component 03 in Section 07: the eyebrow treatment does not apply where the text carries the brand name. |
| 65 | The brand name reads MavelogxDigital everywhere on the site. No treatment may change its case. The label around it keeps its treatment: the homepage eyebrow reads WHY MavelogxDigital and the founder line reads FOUNDER, MavelogxDigital. `SectionHead` splits the eyebrow at the name and wraps it in `.brand`, which opts out of the case change, so no author has to remember, and a guard fails the build on either failure mode: a case-changing treatment over the name, or a mistyped literal. A block with no lowercase at all is exempt, because that is a deliberate convention, such as the conspicuous all-caps of the liability clause in the Terms. | Amends component 03 in Section 07 and extends 13.5. Owner rule, 8 November 2026. |
| 66 | `scripts/qa.cjs` exits non-zero when it finds failures. It never did. It printed them and exited 0, so every contrast failure, skipped heading, banned glyph, retired phrase and miswired contact link it ever found went green in the chain behind it, and `npm run qa` could not fail a build. Found while proving guard 65. | Corrects 13.5, which described a suite that could not enforce anything it checked. |
| 67 | **DECIDED 27 December 2026.** The About page carries a named competencies list: tool names only, grouped by function, with no project names. This is a single exception to the rule in 10.1 that no published copy names a framework, host, CMS or form handler. Case studies and every other page keep the rule, and the build check in `scripts/qa.cjs` skips the infrastructure-name test on `/about/` only. | Amends 10.1 and 13.5. Adds the stack block to 9.3. |

### Decisions taken and then reversed

Recorded because 15.1 asks for the reasoning, not only the outcome.

- Two additions were made that had not been asked for, and were reverted whole
  in `c2850a6`. Nothing from them survives in the build.
- A rewrite of the Torah Farms testimonial to read more strongly was declined.
  Publishing words a named client did not say is not a copy decision, and no
  version of it belongs in this document.

---

## 2.2 (revised) What is explicitly not changing

The rebuild is a restructure, not a rebrand. The following stay exactly as they
are. The Technology row is amended: the stack changed at v2.1 and the theme
decision changed at v2.2.

| Element | Decision |
|---|---|
| Tagline | "From Idea To Impact" is retained across the site, social and documents. Its typographic treatment is specified in 6.2 and Section 07. |
| Brand palette | All four core accents (Coral, Amber, Blue, Teal) and the dark base are retained. No new brand hues are introduced. The contrast-safe variants in 6.1 are the same hues at different lightness, not new colours. |
| Typefaces | Plus Jakarta Sans and Cormorant Garamond are both retained. Only their usage rules change. |
| Technology | Astro static build, output as plain HTML, CSS and a few KB of JavaScript. Deployment stays GitHub to Netlify. No WordPress, no CMS, no server runtime. |
| Theme | **Changed at v2.2.** Both themes are fully supported, with a visitor-facing toggle. See 6.1. |
| Hero eyebrow | "AI-Augmented. Strategy-Led. Built to Scale." is retained verbatim. |
| Legal pages | The Privacy Policy and Terms of Service text is unchanged. Both now carry a read-aloud control, per 10.1. |

---

## 5.2 (rewritten) Navigation

One header pattern, used on every page without exception.

| Position | Item | Behaviour |
|---|---|---|
| Left | Brandmark, "MavelogxDigital", swept | Links to `/` on every page. Never links to `#`. |
| Centre | Home | Active state on `/` |
| Centre | Work | Active state when the URL starts `/work` |
| Centre | Services | Active state on `/services` |
| Centre | About | Active state on `/about` |
| Centre | Insights | Active state on `/insights` |
| Centre | Contact | Active state on `/contact` |
| Right | Theme toggle | Icon button, labelled. Switches light and dark. |
| Right | Start a Project | Solid button in `--coral-strong`. Links to `/contact/`. |

Six nav items plus a CTA is the ceiling named in 5.1, and it is now reached. A
seventh item does not get added; something comes out first.

### Header behaviour

- Transparent over the hero on Home only. Solid `--bg` with a 1px `--border`
  bottom rule on every other page.
- On scroll past 80px the background becomes `--nav-scrim` with a 12px backdrop
  blur, over 240ms. The scrim is theme-resolved, so it does not stay dark when
  the site is light.
- Sticky on all pages. Height 64px, rising to 72px from 768px up.
- Below 1000px the centre nav and the header CTA are hidden and the control at
  the right becomes a three-line icon with the visible label "Menu".

### The collapsed menu is a disclosure, not an overlay

**This supersedes the slide-in panel specified in v2.1.** The menu expands
inside the header and pushes the page content down. It does not cover it.

| Decision | Reason |
|---|---|
| Expands in the flow of the header | The content beneath stays visible and reachable. A visitor who opens the menu has not lost the page. |
| Animated on a `grid-template-rows` 0fr to 1fr transition | It is what lets an auto height animate. A fixed max-height either clips the panel or overshoots it. |
| The panel clip is `visibility:hidden` while closed | Keeps the links out of the tab order without removing them from the document. |
| Opening returns the page to the top | Once the header is pinned mid-page, pushing down would otherwise shift content the visitor is reading. |
| **No focus trap** | A trap belongs to a modal. This is a disclosure, and the page behind it is not inert. Trapping focus in a non-modal control is a bug, not an accessibility feature. |
| Escape closes it, and focus returns to the control | Expected behaviour for a disclosure. |
| Any link in the panel closes it | Same-page anchors do not reload, so the panel would otherwise stay open behind the target. |
| The CTA sits directly under Contact inside the panel | Full-width, at the end of the list. Not pinned to the bottom of the viewport, which a push-down panel does not have. |

The control is a `<button>` carrying `aria-expanded` and `aria-controls`. It is
never a `<div>`.

---

## 6.1 (extended) Colour

The two neutral sets are unchanged from v2.1. Two additions.

**Superseded in part by 6.1 (rewritten).** The accents were resampled from the
logo on 30 October 2026 and every value in the table below was replaced. The
table is kept for the reasoning about why each variant exists. For any value,
read 6.1 (rewritten). The third accent is blue, not purple.

### Contrast-safe variants

The four accents were validated as text on dark only. They fail in two other
situations: as a fill behind white text, and as text on a light ground. These
variants are the same hues at a different lightness, and they exist so that no
component has to invent a value.

| Token | Hex | Why it exists |
|---|---|---|
| `--coral-strong` | `#E3141C` | Button fill. White on raw Coral is 3.39:1, below AA. White on this is 4.79:1. |
| `--amber-ink` | `#AD8701` | Amber as large text on a light ground: 3.01:1. |
| `--teal-ink` | `#1A7D66` | Teal as text on a light ground: 4.51:1 on `#F2F2F4`. Raw Teal there is 2.20:1. |
| `--blue-ink` | `#3C5FF7` | Blue as text on a light ground: 4.50:1 on `#F2F2F4`. |

### Theme-resolved ink tokens

`--teal-text`, `--amber-text` and `--blue-text` point at the raw accent in a
dark context and at the ink variant in any light one. Light contexts are the
light theme, the OS light preference before the visitor has chosen, and any
`.section--invert` band inside a dark page.

**A component never writes a raw accent where text sits on a ground that can
change.** It writes the `-text` token and lets the stylesheet resolve it. This
is what makes the light-break rhythm of Section 08 survive in both themes
instead of collapsing into the page.

### The theme toggle

v2.0 decided dark-dominant with two light break sections, and rejected a full
second theme on the grounds that it doubles the token and QA surface. That
reasoning held until the ink tokens above existed. With them, the second theme
is a repointing of six neutrals and three inks, and the QA surface is covered by
13.5, which runs every route in both.

The toggle honours the OS preference until the visitor chooses for themselves,
after which the choice persists.

---

## 6.2 (rewritten) Colour rules

- Maximum one accent per section, outside the two documented exceptions below.
  A section may use its assigned accent plus neutrals.
- `--coral-strong` is the only colour permitted on a solid button. Amber, Blue
  and Teal appear as text, rules, icons, numerals and borders only.
- No gradient uses more than two stops outside the exceptions, and both stops
  come from the same accent family or run accent to transparent.
- No accent is used as a large background fill. Accents are 1 to 10 per cent of
  a section's surface, never 50.
- Steel Blue and Orange are removed from the stylesheet entirely.
- Text whose ground can change writes a `-text` token, never a raw accent.

### The two documented exceptions

Both are logotype. Neither is a precedent for anything else, and both are named
in the stylesheet so a later reader can see they were deliberate.

**1. The swept brandmark (`.sweep`).** The gradient sweep across the wordmark is
the only place the two retired accents still appear, and the only multi-hue
gradient on the site. It is excluded from the automated contrast check in 13.5,
because it is a logotype treatment rather than body text, which is the same
exemption WCAG 1.4.3 grants.

**2. The tagline lockup.** Four words in four accents, one per word, in the
order of the four-petal mark in the brand guidelines. Two constraints on it are
not negotiable:

- **Never set below 24px.** Amber is the floor. `--amber-ink` is 3.01:1, AA for
  large text only, so the clamp minimum is 28px. The floor used to be the third
  accent: purple read 4.0:1 on dark and was large-text-only there. Blue reads
  5.74:1 on dark and 4.50:1 as `--blue-ink` on light, clearing normal text in
  both, so it no longer constrains the clamp. Amber does, and 28px stands.
- **Never hard-code the raw accents in it.** Amber and Teal at full strength are
  1.91:1 and 2.20:1 on a light ground, both well below AA. The words read
  `--amber-text` and `--teal-text`.

The lockup holds one line at every width. If it wraps, the size is wrong, not
the breakpoint.

### Contrast is a requirement, not a preference

Coral on `--bg-d` is roughly 5.1:1, Teal 8.4:1 and Amber 10.2:1, all passing AA
for normal text. Blue on `--bg-d` is 5.74:1 and passes too. That is why
`--purple-lt` was retired rather than renamed: the lightened variant existed
only because purple read 4.0:1 there and failed body text. Nothing needs it now.
Every pair is verified by 13.5 on every route in both themes rather than trusted
from this table.

---

## 6.8 (addendum) Interaction states

Everything in v2.1 stands. One addition.

**Remove the default tap highlight.** Chrome on Android paints a square flash
behind a tapped control and ignores the border radius doing it, so a pill button
flashes as a rectangle. `-webkit-tap-highlight-color: transparent` on every
interactive element, with a real `:active` state defined in its place. A control
with the highlight removed and no `:active` state is worse than leaving the
default alone, so the two always ship together.

---

## 5.5 (addendum) Image rules

The base64 retirement and the export specification in v2.1 stand. Two changes.

### Format

| Where | Format |
|---|---|
| Case study hero and inline captures | WebP only |
| Project card thumbnails | WebP with a JPG fallback in `<picture>` |
| Founder portrait | WebP with a JPG fallback in `<picture>` |
| Logos and marks | SVG where a vector original exists, otherwise WebP with a PNG fallback |

v2.1 required a JPG fallback in every case. Twenty-six of them were never
referenced by any `<picture>` element and were deleted, which removed 3.3MB from
the repo. The fallbacks that remain are the ones actually wired up.

### Renaming is mandatory when content changes

**An image that changes content gets a new filename.** Never replace a picture
under its existing name.

A returning visitor holds the old file in cache, keyed by name. Replacing the
bytes and keeping the name leaves them looking at the old picture however
correct the file on the server is, and the failure is invisible to whoever made
the change, because their own cache was busted by the deploy. This is enforced
by the build, per 13.5.

#### A recapture needs somewhere to put the new name

Most images are named explicitly in content frontmatter, so renaming one is an
edit in two places. The card images are not: `ProjectCard` assembles its srcset
from the project slug, so a renamed card set had nowhere to go and the rule
above could not be obeyed without breaking the component.

`ProjectCard` therefore takes an optional `imgBase`, defaulting to the slug, and
`site.ts` holds the stem per project behind a `cardStem` helper. A project that
has never been recaptured carries no stem and resolves to its slug exactly as
before. Pages read the helper rather than assembling image paths themselves.

Syndei Embassy was recaptured on 29 October and is the first project to carry
one. The stem is `syndei-embassy-v2`; the next recapture takes the next number.
A crop that replaces an older one is measured against the elements it must keep,
not estimated: for that hero the logo starts at y=39, the lower button ends at
y=909 and the floating WhatsApp control runs 922 to 973, which fixes the 16:9
window at y=21 to 921.

---

## 7 (amended) Component inventory

Twelve components in v2.1 are unchanged. Three entries are rewritten and two are
added.

| # | Component | Change |
|---|---|---|
| 01 | Button, primary | Fill is `--coral-strong`, not raw Coral. **No trailing glyph.** The optional trailing arrow glyph in v2.1 is removed site-wide. |
| 03 | Eyebrow label | **No decorative rule before the text.** The optional 24px Teal rule in v2.1 is removed. Colour is `--teal-text`. |
| 09 | Testimonial | **The 2px coral left rule is removed.** At 478px it was the longest line on the site and it earned nothing: the serif italic and the attribution already say testimonial. The attribution sits under a 1px `--border` top rule. **No star marks**, rendered or glyph. |
| 15 | Tagline lockup | New. Four words, four accents. Governed by the exception in 6.2. |
| 16 | Read aloud | New. Specified in 10.1 block 12. |

Three vertical rules remain on the site, at 50 to 151px: the blockquote, the key
decision marker and the process connector. They are short enough to read as
markers. The testimonial rule was not.

---

## 8.7 (rewritten) Client testimonials

Four quotes, which is the ceiling. A fifth means deciding which one comes out.

### Layout follows the count

v2.1 asked for the component to take a count rather than hard-coding the
arrangement, and this is what that means in practice.

| Count | Arrangement |
|---|---|
| Four | An even 2 by 2. No featured quote. |
| Three or fewer | One featured quote in 7 columns, the rest stacked in 5. |

**Why the feature is dropped at four.** A featured quote beside three stacked
ones leaves the left column short by roughly 600px at desktop width, because the
feature runs out level with the second of the three. That reads as a gap rather
than a composition. The 7 by 5 split is right up to three quotes and wrong at
four, which is why the page branches on the count instead of committing to one.

### Layout, both arrangements

- The external clients lead. A third-party voice carries more with a prospect
  than an in-house one, however good the words, so Felix Lokko and Prophet AK
  Lawrence take the first two positions and the two in-house ventures follow.
- Quote text in Cormorant italic at `--fs-quote`, rising on the featured quote.
- Attribution in Plus Jakarta Sans 600, with the project name as a link in
  `--teal-text`.
- **No star marks.** Removed site-wide. A five-star rating an agency awards
  itself on behalf of a client is not evidence, and rendering it as SVG only
  made it render consistently.
- Section head: eyebrow "Voices", H2 "In their words."
  Two of the four quotes are in-house ventures that the portfolio page
  identifies as such. A head reading "What our clients say" labelled them
  as clients, and a prospect who reads both pages sees the contradiction.
  The head now covers a client and a venture equally and claims nothing.
  The quote count and the external-first order are unchanged.

### The four quotes

Held in `TESTIMONIALS` in `src/site.ts`, in display order.

| Position | Attribution |
|---|---|
| 1 | Felix Lokko, Founder and spoken-word artist, Floks Speaks. Carved from his own written answers at intake, using the passage that carries the results. |
| 2 | Prophet AK Lawrence, Founder, Syndei Embassy. His own closing sentence, verbatim. |
| 3 | Mavelogx Enterprise, Brand Identity and Web Design. Trimmed to end at "The quality was outstanding", per the v2.1 edit note. |
| 4 | Mavel's Corner, Brand Voice and Content Strategy. |

**A client who gives two publishable passages does not get both printed.**
Prophet Lawrence supplied a quote written to carry his name and, separately, an
account of what changed after launch. The purpose-written quote is block 11 of
his case study. The homepage takes a sentence from the other passage instead,
because running identical words in two places weakens both.

**Carving is trimming, never assembly.** A passage may be cut down to its
strongest continuous run. It may not be stitched together from separate
sentences, and a bulleted answer is never reflowed into prose: the result would
be words the client did not write, published under their name. Where an answer
arrives as a list, it stays a list, in block 10 where lists belong.

### The Torah Farms quote is withdrawn

v2.1 removed the project at 12.1 and the quote with it. The quote was
subsequently re-added and then withdrawn again on 28 October. It stays out. A
testimonial from a client whose site the agency no longer shows, with no link to
follow, asks the reader to take it on trust and gives them nothing to check.

### The drift noted here is resolved

The quotes were written inline in `src/pages/index.astro` while every other
piece of repeated content was typed data in `src/site.ts`, per 5.4. They moved
to `TESTIMONIALS` on 30 October, at the point the fourth arrived, which is what
this note asked for. A fifth voice is now a data entry plus a decision about
which one comes out, not a markup edit.

---

## 8.4 (amended) Services, now seven

v2.0 settled on six after a specific argument, recorded in the 1.4 conflict log:
the other document wanted five with AI-augmentation listed as a service, and
that was rejected because AI-augmentation is a method rather than a line item.
That reasoning still holds. This is a different case.

**07. Podcast Production & Distribution.** Accent Blue. Proof links to Floks
Speaks.

This was already shipped work with no line on the menu. It is substantive in
three of the four case studies, two of them third-party clients, and it appeared
nowhere on the Services page. A prospect who wanted a podcast built had nothing
to land on, and you cannot be hired for something you do not list.

The test 8.4 applied to E-Commerce applies here and gives the same answer: it is
a package already delivered and absent from the website. The difference from the
rejected AI-augmentation case is that this is a deliverable a client buys, not a
way of working.

Two consequences follow, both now done:

- The homepage heading reads "Seven ways we build your brand." The Services page
  lead and metadata say seven capabilities.
- Two case studies tagged this work "Podcast Infrastructure". They now read
  "Podcast Production & Distribution", so a prospect moving from the service to
  the proof sees the same words. "Infrastructure" also leaned toward naming the
  plumbing, which 10.1 rules out of published copy.

### Email on your own domain is a deliverable, not an eighth service

Asked on 31 October, on the strength of having shipped it for Floks Speaks and
Syndei Embassy. It goes in the Web Design and Development deliverables instead,
and the test that made podcast a service is the same one that keeps this out.

| | Podcast, became service 07 | Email setup, stays a deliverable |
|---|---|---|
| Can a client buy it as a project? | Yes. A show is a thing you commission. | No. Nobody shops for an agency to set up their email; they buy it with the site. |
| Was it sold anywhere? | Nowhere. Not on the site, not priced. | Already priced in the Service Menu as an add-on at GHS 450 or CAD 150. |
| Size | A multi-part engagement | A few hours inside a build |

So the gap was narrower than it looked: not unsold work, just work the site never
mentioned. One line in the deliverables closes it, where a prospect reading the
service will actually see it.

The dilution argument matters too. Eight top-level services against a four
project portfolio starts to read as anyone who will pay, which is the failure
9.1 already warns about for the industries grid. The conflict log at 1.4
rejected AI-augmentation as a service for being a method rather than a line
item; email setup is closer still to a task than a line item.

It also joins the special-features list in the Client Brief, so a client can ask
for it before anyone has to remember to offer it.

### Still open: the podcast line has no price

The Service Menu prices five packages and none of them is a podcast. The service
is now sellable on the website and unpriced in the document a prospect receives.
That is a commercial decision, not a documentation one, and it sits in Appendix F
with the rest of the pricing work.

---

## 8.1 (amended) Hero, the location strip is removed

v2.1 specified a location strip at the foot of the hero, above a 1px rule. It is
removed, by owner decision on 30 October, along with its `.hero__foot` rule.

Nothing is lost. Both locations appear in the footer on every page, which is
where 13.1's consistent-help criterion wants contact details, and the agency
introduction two sections down says the same thing in a sentence rather than a
label. The strip was repeating in the first screen what the page says properly
a moment later.

---

## 8.3 and 9.3 (amended) The fifteen years claim, cut from six to three

"Fifteen years of design practice" appeared six times across the homepage and
About: a section heading, a stat, the story, the founder block, the homepage
agency introduction and the About meta description.

Six instances of one credential across two pages is padding, and 3.6 asks for
economical rather than padded. A claim repeated that often starts to sound like
the only one available. It was cut to three, each doing a different job.

| Where | What it does there |
|---|---|
| The story | The reason the judgement is worth anything. "That judgement comes from somewhere: fifteen years in graphic design, long enough to have seen which decisions hold up and which ones get rebuilt a year later." The number justifies the claim above it rather than standing alone. |
| The founder block | The biography, and the only place that says what the fifteen years actually were. "Emmanuel spent fifteen years in graphic design before founding MavelogxDigital." |
| The stat row | The verifiable fact. `15+ Years in design`. |

Two problems were fixed on the way, and both are worth keeping in mind for any
seniority claim:

- **Say what the years were in.** On a web studio's site a bare "fifteen years"
  reads as fifteen years of building websites. The experience is in graphic
  design. Naming it is both more accurate and more useful, because it explains
  why the work looks the way it does.
- **Reconcile it with "Founded 2026" rather than leaving the reader to.** Those
  two figures sit in the same stat row, and in the one block whose premise is
  "only what can be verified" an unexplained gap is the wrong thing to leave.
  The founder block now carries "before founding MavelogxDigital", which does
  the reconciling in prose, so the stat label can stay short. It has to stay
  short: a label long enough to carry the explanation broke the row onto two
  lines and orphaned the last figure.

What was dropped and stays dropped: the section heading, which read "What
fifteen years taught us to insist on" and is now "What we insist on, every
time", and the homepage mention. A section heading is the weakest possible place
for a credential, and the homepage introduction says what the agency does
without needing to cite seniority to do it.

---

## 9.1 (amended) Services, the industries grid

Ten industries, four carrying a Proven tag that links to a real case study. v2.1
specified eight with three proven.

| Industry | Proof |
|---|---|
| Faith & Community | Syndei Embassy |
| Arts & Creative | Floks Speaks |
| Logistics & Procurement | Mavelogx Enterprise |
| Publishing & Media | Mavel's Corner |
| Technology & SaaS | Reach, not evidence |
| E-Commerce & Retail | Reach, not evidence |
| Real Estate & Property | Reach, not evidence |
| Agriculture & Agribusiness | Reach, not evidence |
| Professional Services | Reach, not evidence |
| Health & Wellness | Reach, not evidence |

Four proven out of ten is a better ratio than three of eight, and the four map
onto the four case studies exactly. The six unproven are reach. If a list of ten
ever starts to read as "anyone who will pay", the fix is to cut the unproven
ones, not to add tags.

---

## 9.3 (amended) About, the stats row

| Figure | Label |
|---|---|
| 2026 | Founded |
| 15+ | Years in design |
| 2 | Markets served |
| 6 | Websites shipped |
| 3 | Podcasts built and distributed |

Five figures fit on one line at desktop width. A sixth, or a label longer than
about three words, wraps the row and orphans the last one.

v2.1 showed four projects shipped. The real figure is nine: six websites and
three podcasts. They are split across two stats rather than merged into one,
because the podcast work is the strongest material in two of the four case
studies and a single "nine projects" would have hidden it.

Torah Farms counts in the six even though it came off the site when its domain
went offline. These figures state what was done, not what is on display.

Still only verifiable facts. No satisfaction percentages, which is also why the
98 per cent figure on the Mavelogx Enterprise site is not carried into its case
study, per 10.1.

---

## 9.6 (amended) Contact

Everything in v2.1 stands except the three rows below.

| Element | Specification |
|---|---|
| Submit | `.btn--primary`, label "Send Enquiry". **No trailing glyph.** |
| Direct channels | The Canadian line as the voice number, shown as text and wired to a matching `tel:`. A "Chat on WhatsApp" control with no number printed in it. The email address. The two locations. Typical response within one business day. |
| Backend | **Formspree**, not Netlify Forms. The honeypot and the time-to-submit check in 11.5 are unchanged, and still no CAPTCHA. |

---

## 10.1 (amended) The case study template

The eleven blocks in v2.1 are unchanged in order and content. One block is added
and one rule now governs the copy in all of them.

### Block 12, read aloud

A control at the head of the body that reads the case study aloud. Specified
once here and reused on articles and legal pages.

| Decision | Reason |
|---|---|
| Built on the browser's own speech synthesis | No third-party script, no hosted audio file, no recurring cost, nothing to break when a vendor changes terms. It is the only way the feature satisfies the no-dependency rule in 11.4. |
| Reads one block at a time, not the page in one piece | Chrome stops a long utterance after roughly fifteen seconds. Block-by-block survives that, and gives a progress position for free. |
| Prefers an en-GB voice, falling back to any English voice | Matches the written voice of the site. |
| Reads the standfirst before the body | It is the paragraph that frames everything after it. |
| Pause and resume are cancel and restart | The API's own `pause()` and `resume()` are unreliable: Android Chrome frequently ignores `resume()`, and desktop Chrome drops a paused utterance after about fifteen seconds. Resume restarts the current paragraph from its first word. |
| Holds its place through a screen lock | A lock arrives as an interrupted utterance, or as a queue that silently empties. Both are caught, and the reader returns paused at its position rather than reset. |
| Removes itself where the API is absent | A dead button is worse than no button. |
| One player per page | The status region carries a fixed id, and a device allows one speech queue. A second player on the same page is a bug. |

Placed on: case studies, Insights articles, Privacy, Terms. Not on the homepage
or any index page.

### The copy rule: what was built, not what it was built on

**No published copy names a repository, a framework, a host, a CMS or a form
handler.** This applies to every block of every case study, and to the site
generally.

Naming the plumbing tells a prospect nothing they can act on, helps a competitor
read the delivery model, and gives a reconnaissance scan a starting point on a
client's infrastructure. Describe the capability: "the client publishes episodes
without us" rather than the name of the thing that lets them.

This is enforced by the build, per 13.5.

---

## 10.3 (amended) The portfolio

The four projects and their angles are unchanged. One correction.

**Podcast building and distribution is a service line across three ventures**,
not a Floks Speaks detail. Floks Speaks, Syndei Embassy and Mavel's Corner each
have one, built and distributed in-house. It is the strongest material in two of
the four case studies and it is the clearest evidence that the agency does
content and distribution work rather than websites alone.

---

## 11.4 (amended) Contact details

**Phone and WhatsApp are two different numbers on two different channels.**

| Channel | Number | Where it appears |
|---|---|---|
| Voice | The Canadian line | Shown as text, and wired to a matching `tel:` |
| WhatsApp | The Ghanaian line | **Never printed anywhere on the site.** Reachable only through a "Chat on WhatsApp" control |

Both are held in `SITE` in `src/site.ts`. No page writes either by hand.

Two failure modes, both enforced by the build per 13.5:

- A `tel:` link that points at the Ghanaian number. The voice line is Canadian.
- A WhatsApp link with a number printed in its own label. The control says
  "Chat on WhatsApp" and nothing else.

### This closes and reframes defect 12.2

v2.1 recorded a contact-number mismatch: the Canadian number displayed as text
with a `tel:` beneath it that dialled Ghana. v2.1's instruction was to replace
every displayed Canadian number with the Ghanaian one.

**That instruction is superseded.** The Canadian line is a working voice number
and is the correct one to display. The defect was never that the wrong number
was shown, it was that the two channels had been collapsed into one. The fix is
the split above, not a replacement.

The legacy single-file site still carries the v2.1 arrangement.
`legacy/index-hotfix.html` corrects it and is not yet committed to the live
site. Until it is, the live site and this document disagree.

---

## 13.1 (amended) Accessibility checklist

Every item in v2.1 stands except the mobile-nav row, which is replaced.

| Check |
|---|
| Collapsed menu: `aria-expanded` toggles on the control, Escape closes it, focus returns to the control on close, any link in the panel closes it. **No focus trap**: the menu is a disclosure that pushes content down, not a modal, and the page behind it is not inert. |

Two additions:

| Check |
|---|
| Every tapped control has a real `:active` state, since the default tap highlight is removed per 6.8. |
| The swept brandmark is excluded from the automated contrast check as logotype, per 6.2. Nothing else is excluded, and a new exclusion is a decision that comes back to this document. |

---

## 13.4 (amended) Pre-launch

Every item in v2.1 stands. Four rows had never been true and now are, and one
is recorded as a permitted exception so the next person running the grep does
not re-open it.

| Row | State |
|---|---|
| Favicons and `site.webmanifest` resolving from the root | **Now true.** The manifest was referenced from every page and absent from `public/`, so every page requested a 404 from the day the Astro scaffold went up. Restored with `app-icon-512x512.png`, which it references and which was also missing. Its `theme_color` is Teal, matching the meta tag per 6.1, and its `background_color` is the dark page background rather than white. |
| `sitemap.xml` regenerated | **Now correct.** The styleguide is filtered out: it carries a noindex tag, and listing it asked a crawler to fetch a page it would then be told to ignore. Sixteen real pages. |
| `robots.txt` | **Now exists.** Allows everything and declares the sitemap in the non-www host form. It deliberately does not disallow the styleguide, because blocking a crawl stops the crawler ever seeing the noindex tag it is there to obey. |
| 404 page exists, is branded, offers Home and Work | **Now true.** It leads with the homepage and the portfolio rather than Contact: someone who lands here followed a link that no longer resolves, and a stale project URL is the likeliest candidate. It is in the guard route list and excluded from the sitemap. |

### One permitted instance of a retired word

13.3 says to grep for "budget" and expect nothing. `/styleguide/` contains one
instance, in the annotation on the form-field component reading "No budget
field, see 9.6". It documents the deliberate absence of the thing the word
names, on a page that is noindex and unlinked and never reaches a prospect.

It stays. Rewording it would make an internal annotation vaguer than the
specification it points at. Recorded here so the next grep does not re-litigate
it, and the guard does not check that page because it is not in the route list.

---

## 13.5 (new) Automated guards

The rules in this document are only true if something checks them. Eight guards
run against a built site before anything is committed.

### Where the logic lives

**This section names each guard and the rule it enforces. It does not restate
the logic.** The scripts are the only place the logic lives, so a change to a
script cannot silently contradict this page. If a guard and this document
disagree about what a rule is, that is a defect in one of them and it gets
resolved here, not worked around.

```
npm run qa          runs all four scripts
npm run check:images runs the rename guard alone
```

Four scripts, run in that order, cheapest first.

`scripts/check-bible-tokens.cjs` reads this document and the stylesheet. No
build and no browser, so it runs first. `scripts/check-site-assets.cjs` walks
`dist/` and checks the whole build. No
browser, no route list. `scripts/qa.cjs` drives a real browser over every route
at three widths in dark and at 1440 in light, scrolling first so sticky chrome
is measured in its scrolled state. `scripts/check-image-renames.cjs` compares
tracked images against the previous commit.

### Why the asset guard walks the build rather than a route list

The browser suite passed on every route for six days while four defects sat in
the build: a `site.webmanifest` referenced from every page and absent from
`public/`, the noindex styleguide listed in the sitemap, no `robots.txt`, and no
404 page. A per-page browser check cannot see any of them. A missing asset is
not a broken page, and a file that is absent from the root is not on any route.

It also cannot see a page that was never added to `ROUTES`. That list has been
edited by hand four times, and anything missing from it is simply unchecked.

So this one walks `dist/` instead. Every page is covered the moment it is built,
and the rules are written as what a page must carry rather than as a list of
pages.

### What each guard enforces

| Guard | The rule, and where it is specified |
|---|---|
| Contrast | Every text and background pair meets 4.5:1, or 3:1 at large sizes, on every route in both themes. The swept brandmark is excluded as logotype. 6.1, 6.2, 13.1 |
| Structure | One H1 per page, no skipped heading level, `lang="en"`, a skip link, alt on every image, no broken image, width and height on every image, every form control labelled, no empty or `#` href, no JavaScript error. 7.2, 13.1 |
| Target size | No interactive target under 24px, excluding links inline in prose. WCAG 2.2, 13.1 |
| Banned glyphs | No arrow or dash character in visible text. Owner standing rule, recorded at change 8 in 1.4 |
| Retired language | No instance of budget, affordab, cheap, price tag, "price that works", or "without the premium". 3.2, 13.3 |
| Contact wiring | No digits in the label of a `wa.me` link. No `tel:` pointing at the Ghanaian number. 11.4 |
| Infrastructure names | No host, framework, CMS or form handler named in visible copy. 10.1 |
| Image renames | No tracked image modified in place. A rename or a new file is fine. 5.5 |
| Brand case | The brand name renders as MavelogxDigital. Fails on a case-changing treatment over it or a mistyped literal. A block with no lowercase is exempt as deliberate convention. 6.2, change 65 |
| Bible tokens | Every custom property this document names is defined in the stylesheet. A name may go undefined where the surrounding two lines record it as retired or renamed. 6.1, 6.2 |
| Root assets | `robots.txt`, `sitemap-index.xml`, `site.webmanifest`, `404.html` and `favicon.ico` all exist. 13.4 |
| robots and sitemap | robots declares a sitemap, in the canonical host form, that exists. The sitemap lists no URL without a page, and no page marked noindex. 11.3 |
| The manifest | Parses as JSON, names the site, carries no em dash, and every icon it lists is in the build. 13.4 |
| Dangling references | No page links or sources a local file that is not in the build. This is the general form of the manifest defect. 13.4 |
| Structured data | Exactly one JSON-LD block per page, valid, carrying Organization and WebSite, with BreadcrumbList below the root, CreativeWork on a case study, Article on an article, Service on Services, and a telephone that is not the WhatsApp number. 11.1, 11.4 |

### The suite has been run

Last run 7 November 2026: **19 pages walked, 18 routes, 72 viewport and theme
combinations, 8,468 contrast pairs, all checks pass.** The gap recorded when
this section was written, that the suite had never run and every claim in it was
a specification rather than a result, is closed.

Re-run it before the branch merges and after any batch of content changes:

```
npm run build && npm run preview     # in one shell
npm run qa                           # in another
```

### The checks were proven by breaking the build

A guard that has never failed is a guard nobody has tested. Each class was
confirmed by deliberately reintroducing the defect and watching it fail: the
manifest removed from the root, an icon pointed at a file that does not exist,
the JSON-LD stripped from one page, a stylesheet referenced that was never
built, and the noindex styleguide added back to the sitemap. All five were
caught, including the three that had actually shipped.

On its first real run it found three more: no BreadcrumbList on Privacy, Terms
or the styleguide. Chasing the third one turned up a defect older than any of
this. `BaseLayout` always emitted `index, follow` and had no head slot, so the
`<Fragment slot="head">` carrying the styleguide's noindex tag was discarded at
build time. **That page has been indexable since the scaffold went up**, while
this document, the sitemap filter and the comment at the top of the file all
described it as noindex. It is now a `noindex` prop on the layout rather than a
slot, because two robots tags on one page is a contradiction to resolve rather
than a thing to ship.

### What the guards do not cover

A passing suite is not a passed Section 13. The guards check what someone
remembered to write into them, and a pass means only that those checks found
nothing. Reading Section 13 against the built output on 30 October turned up
four defects the suite had never looked at: a `site.webmanifest` referenced from
every page that did not exist, the noindex styleguide listed in the sitemap, no
`robots.txt` at all, and no 404 page. None of them is subtle. All four had
survived every previous run.

Two of the gaps that allowed this are now closed. The retired-language guard
checked three of the five words 13.3 names, which is how "cheap" reached a
published article; it now checks all five. The 404 joined the route list and
failed on its first run, catching a skipped heading level in itself.

The standing lesson: **when a check is added to Section 13, add it to a guard in
the same change, or it will be true only on the day it was written.** The
remaining manual items are a screen-reader pass, real-device testing, and a
Lighthouse run, and none of them can be automated here.

---

## Appendix A (amended) Homepage copy deck

Three changes across the deck.

- **No arrow glyphs in any CTA label.** "Start a Project", "Explore Our Work",
  "View case study", "All work", "See all services", "Read our story", "See the
  full process", "All insights". None carries a trailing character.
- **No em dashes** in any body copy. Periods, commas or colons instead. The
  paragraphs in sections 03 and 05 of the v2.1 deck are rewritten accordingly.
- **Section 07, Client Testimonials**, is replaced by the four quotes in 8.7.
  The "Incoming" note about collecting two more is closed: both the Floks Speaks
  and the Syndei Embassy quotes arrived on 30 October, and four is the ceiling.
  The section head changed on 7 November, per change 53.

The footer contact line shows the email and the voice number. It does not show
the WhatsApp number, per 11.4.

Three further changes on 30 October: the hero foot strip in section 01 is
removed per 8.1, the services list in section 04 runs to seven, and the
fifteen-years sentence in section 03 is gone per 8.3.

---

## 15.3 (amended) Definition of done

Four items were outstanding on 30 October. The owner confirmed three and the
fourth is now written.

| Item | State |
|---|---|
| Written client permission on file | **Confirmed by the owner, 30 October.** Floks Speaks and Syndei Embassy have both given explicit permission to publish the work, the screenshots and the quotes. Worth keeping the confirmation somewhere you can point at later, a message thread is enough: permission you cannot show anyone is hard to rely on a year from now. |
| Manual QA pass | **Confirmed done by the owner, 30 October.** The screen-reader pass and real-device testing that the automated suite cannot cover. |
| The enquiry form submits and the notification arrives | **Confirmed working by the owner, 30 October.** This is 11.5's test, and the one failure mode nobody discovers on their own: a form that submits cleanly and lands in spam looks identical to a form that works. |
| You can add a case study yourself, and the procedure is written down | **Written, 30 October.** `docs/ADD-A-CASE-STUDY.md`. Verified by following it end to end: a case study built from frontmatter alone, appeared on `/work/`, rendered every block, and was then removed. The guard caught a deliberately half-complete image set during that run, which is now in the document's troubleshooting table. |

What remains outside Phase 2 is the SVG logo sources at Appendix F, and the
commercial decisions listed there.

---

## 11.1 (amended) Structured data was missing entirely

The Astro rebuild shipped with no JSON-LD on any page. The single-file site it
replaces carries a twelve-type graph: Organization, ProfessionalService,
WebSite, SearchAction, Service, OfferCatalog, Offer, Place, PostalAddress,
ContactPoint, EntryPoint and ImageObject. v2.1 called that foundation genuinely
good and said it carries forward. It did not.

Merging in that state would have stripped the live site of every
machine-readable signal it has. Restored on 30 October as
`src/components/StructuredData.astro`, generated per page from `site.ts` rather
than pasted, so it cannot drift from the data the way a hand-maintained block
does.

| Page | Graph |
|---|---|
| Every page | Organization, WebSite |
| Services | Plus one Service per service, seven of them |
| Case study | Plus CreativeWork, with the hero as its image |
| Article | Plus Article, with its publication date |
| Every page below the root | Plus BreadcrumbList |

The Organization entity carries the Canadian voice number, a Toronto postal
address and the logo. This is also where 11.4's split gets its machine-readable
form: one telephone, the voice line, as the earlier graph named the Ghanaian
WhatsApp number as the business phone.

### areaServed, and saying so in copy

`areaServed` names Canada and Ghana as countries and Worldwide alongside them.
The previous graph declared no service area at all, which left a search engine
to infer one from an address in Toronto.

The same claim is made in copy, in `SITE.reach`, wherever the base is stated:
About under the stats, Contact under "Where we are", the homepage introduction
and the FAQ. The wording is **"The work is remote, so where you are is rarely
the constraint."**

It is deliberately not "working with brands worldwide". That phrase fails the
test in 3.6 outright, since any competitor could put their name on it unchanged,
and it would undercut the Built for Two Markets pillar, where the specificity is
the entire point. The claim to make is that two markets are known deeply and
distance is not a barrier, not that everywhere is served equally well.

The FAQ answer carries the honest half: if a market needs knowledge the agency
does not have, it says so rather than guessing. That sentence is what stops the
reach claim from being the usual empty one.

---

## 6.1 (rewritten) Colour, sampled from the logo

Three palettes were in circulation and none of them agreed: the logo artwork,
the Brand Guidelines PDF, and the site. The mark wins, because it is the only
one a client ever sees. Owner decision, 30 October 2026.

### The canonical artwork

Four logo files existed, all raster, none matching the others. The canonical
file is the one with an alpha channel, which is the only one that can sit on
both themes. A logo with white baked in can only ever appear on white, and on a
dark page that means a white pill around the mark, which is the defect v2.1
recorded about the old site.

| File | Role |
|---|---|
| The transparent lockup, 1630x965 | **Canonical.** Mark, wordmark and tagline. The palette is sampled from this file. |
| The mark alone, 1254x1254 | **Kept.** Its white ground was keyed out to produce `mark-petals-*`, used in the header and footer. |
| The two remaining lockups | Redundant. Same artwork, baked backgrounds. |

Appendix F's SVG item stays open. These are rasters and they drift between
generations, which is how three palettes happened. What this decision fixes is
that the drift now has a single reference point.

### The accents

Sampled from the four petals. The third one is **periwinkle blue**, not purple.
It was carried as `--purple` `#7070BB`, a different hue that appears nowhere in
the logo, and the token is renamed as well as revalued: a token named purple
holding blue is a trap for whoever reads it next.

| Token | Value | Role |
|---|---|---|
| `--coral` | `#FD4950` | Primary action, clickable things only |
| `--amber` | `#FED136` | Emphasis, numerals, stats. Never a button |
| `--blue` | `#6682F9` | Depth, tags, the Two Markets pillar |
| `--teal` | `#2CD4AD` | Eyebrows, progress, success |

### Contrast-safe variants

The logo was drawn for a dark ground. The raw accents clear AA there and half of
them fail on light, so the ink variants hold the same hue and saturation with
lightness walked down until each clears its target.

**The targets differ because the uses differ.** Amber only ever sets large: 44px
service numerals, 40px stat figures, the 28px tagline. It needs 3:1, and forcing
4.5 on it produces an olive that is no longer recognisably the brand. Teal sets
13px eyebrows and needs 4.5.

| Token | Value | Measured |
|---|---|---|
| `--coral-strong` | `#E3141C` | White on it, 4.79:1 |
| `--amber-ink` | `#AD8701` | 3.01:1 on `#F2F2F4`, large text only |
| `--blue-ink` | `#3C5FF7` | 4.50:1 on `#F2F2F4` |
| `--teal-ink` | `#1A7D66` | 4.51:1 on `#F2F2F4` |

The button fill is not the raw accent darkened to the 4.5 floor. At full
saturation that lands on `#EE030C`, which reads as a warning rather than an
invitation. Saturation is pulled back slightly and the result sits at 4.79, with
headroom over the floor rather than exactly on it.

**`--purple-lt` is retired rather than renamed.** It existed because purple read
4.0:1 on dark and failed body text. Blue reads 5.74:1 there, so no lightened
variant is needed and one token leaves the system.

### What this resolves and what it does not

The question that started this was why the site did not seem to use all the
brand colours. Three answers, and only the first was a real defect:

- Two colours, Steel Blue and Orange, were in the Brand Guidelines PDF and in
  the sweep gradient but **not in the logo at all**. The mark has four petals.
  The PDF says the palette derives from a four-petal mark and then lists six,
  which is internally inconsistent. The sweep now reads the four accent tokens
  rather than six hard-coded hexes, so it cannot drift from the palette again.
- Blue was being shown as purple, so the site never quite matched the mark.
- One accent per section (6.2) is unchanged and still correct. The restraint is
  the point, and it is why four accents read premium where eight read busy.

**The Brand Guidelines PDF is now wrong** and needs reissuing at four colours
with these values. It is the document handed to clients, so it is the one place
the old palette still lives.

---

## 5.2 (addendum) The brand lockup

The header and footer carry the mark beside the wordmark. The wordmark stays
live text rather than becoming part of the image: it keeps its edges at any
size, it is selectable, and the swept treatment in 6.2 needs real text to work.

The mark is decorative in that context, so its `alt` is empty. The link already
carries an accessible name.

Adding it made the lockup 33px wider than the wordmark alone, which pushed the
header past the viewport on small screens. **The wordmark is not dropped in
response.** An icon-only header loses the name at exactly the width where a
visitor is least able to guess it. Both parts shrink instead and grow back as
room appears, at 360 and again at 420, with the page gutter stepping down to
16px below 360 and the menu control's side padding tightening there. Its 44px
minimum height is untouched.

Verified at 320, 360, 390, 420, 768 and 1440. 320 is below the floor 13.2 sets
and now has no overflow at all, where it had 2px before this change.

---

## Appendix F (updated) Open decisions

| Question | Status | Owner | Needed by |
|---|---|---|---|
| SVG logo sources | OPEN. Still extracted from a flattened raster. | Owner | Phase 1 |
| Founder photograph | **RESOLVED, replaced 8 November.** A new frame under the stem `founder-portrait`. The previous `founder-studio` set was deleted, not overwritten, per 5.5, and the orphan guard in 13.5 is what forces that rather than leaving six unreferenced files in the build. | Closed | Closed |
| Which three articles launch Insights | **RESOLVED.** All three are written and live: the AI-augmented studio, the Canada to Ghana corridor, and positioning before logo. | Closed | Closed |
| Which industries carry a Proven tag | **RESOLVED.** Four of ten, per 9.1. | Closed | Closed |
| Client quotes | **RESOLVED.** Floks Speaks and Syndei Embassy are both in. Four quotes, which is 8.7's ceiling. | Closed | Closed |
| Mavelogx Enterprise block 10 | OPEN, and blocked on evidence rather than writing. Block 07 was written on 8 November. The analytics property on mavelogx.com is live, so the data exists and is not reachable from the build. Either a sourcing request confirmed as arriving through the form, or the session figures since launch, unblocks it. | Owner | Phase 2 |
| Mavel's Corner app screenshots | OPEN. Waiting on the store build. | Owner | Phase 2 |
| The 98 per cent satisfaction figure on mavelogx.com | **DECIDED 7 November, not yet applied.** It comes off and is replaced by trade corridors served. Blocked: mavelogx.com is a Netlify drop with no git source reachable from here. Two further fixes wait on the same access, a `Quality Control Guaranteed` claim that contradicts Section 8 of its own Terms, and quote turnaround stated five ways, settling at two business days. | Owner | Phase 2 |
| Five swept elements in the footer | **RESOLVED 7 November.** The three headings drop the sweep; the two wordmarks keep it. See change 49. Closing it also closed a contrast-audit hole, change 50. | Closed | Closed |
| Testimonials in `site.ts` | **RESOLVED.** Moved on 30 October, at the point the fourth arrived. | Closed | Closed |
| Run the guard suite | **RESOLVED.** Last run 7 November, all four scripts pass. Re-run before merge. | Closed | Closed |
| Legacy hotfix | **DEFERRED BY DECISION, 28 October.** The hotfix is corrected and on the branch. It will not ship separately: the owner chose to fix the live site by merging the rebuild. Until that merge, the live site displays the Canadian number inside a `tel:` that dials Ghana, and its structured data names the Ghanaian line as the business telephone. | Owner | At merge |
| Pricing page | OPEN. Not specified here. If added it belongs at `/pricing/`, reached from Services and Contact, never from the homepage hero. | Owner | Post-launch |
| Price for the podcast service | OPEN. Service 07 is sellable on the website and absent from the Service Menu's five packages. Needs either a package of its own or an add-on line, and a number. See 8.4. | Owner | Before the docs ship |
| Custom work beyond the ladder | OPEN. A project that fits no tier at the outset, such as e-commerce as the main build, a portal, or more than ten pages, has nowhere to go in the Service Menu. Two decisions needed: a floor for custom engagements, and whether scoping is charged and credited against the build. | Owner | Before the docs ship |
| Which pricing set is current | OPEN. Two overlapping sets were in circulation. The merged ladder is drafted and researched against both markets, and the Canadian column roughly doubles. Unconfirmed, so the four client documents are drafts. | Owner | Before the docs ship |
| Brand palette, four accents or six | **RESOLVED.** Four, sampled from the logo. The Brand Guidelines PDF still says six and needs reissuing: see 6.1. | Owner | PDF reissue |
| Publishing rates on the site | OPEN. Recommendation: keep the menu internal until the new rates have held through several real quotes, then publish floors rather than ranges at `/pricing/`, with the two markets explained rather than left to be worked out. | Owner | Post-launch |
| Host form, www or non-www | RESOLVED: non-www. | Closed | Closed |
| Analytics and consent | RESOLVED: deferred. | Closed | Closed |
| Injected vs hard-coded header | RESOLVED: neither. Astro renders it at build time. | Closed | Closed |
| Theme | **REOPENED AND RESOLVED.** Both themes fully supported with a visitor toggle, per 6.1. | Closed | Closed |

---

*MavelogxDigital, Website Build Bible, v2.2, 28 October 2026, amended 8 November 2026*
*From Idea To Impact*
