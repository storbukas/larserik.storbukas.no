---
name: Lars Erik Storbukås
description: A one-page CV with projects, built as the conference badge you would read on his lanyard, in four colours.
colors:
  ground: "#FE8E9F"
  ink: "#4C042D"
  paper: "#FFF1D1"
  card: "#FFFFFF"
typography:
  display:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "16.4cqw"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 5.25rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  mail:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "clamp(1.5rem, 6.6vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.04em"
  statement:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 4.45vw, 4rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  talk-title:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "clamp(1.625rem, 3.4vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  subhead:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "clamp(1.625rem, 3vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 2.2vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  group:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.35
  body:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.55
  small:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.55
rounded:
  detail: "4px"
  control: "12px"
  card: "16px"
  badge: "3.6cqw"
  slot: "1.5cqw"
spacing:
  card-gap: "20px"
  card-pad: "clamp(24px, 3vw, 40px)"
  page-pad: "clamp(20px, 6.6vw, 96px)"
  section: "clamp(64px, 9vw, 128px)"
  measure: "1248px"
components:
  badge:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.badge}"
    padding: "14.3cqw 8cqw 8cqw"
    width: "clamp(280px, 41.6vw, 600px)"
  band-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
    typography: "{typography.title}"
    padding: "18px clamp(20px, 3vw, 40px)"
  band-past:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: "18px clamp(20px, 3vw, 40px)"
  record-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  project-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  project-mat:
    backgroundColor: "{colors.ground}"
    padding: "clamp(16px, 2.2vw, 28px)"
  disclosure-summary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    padding: "0.9em 0 0"
  button-turn:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.7em 1em"
  button-save:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
    rounded: "{rounded.control}"
    height: "44px"
    padding: "0 1.1em"
  button-turn-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
  skip-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
    rounded: "{rounded.control}"
    padding: "12px 16px"
---

# Design System: Lars Erik Storbukås

## Overview

**Creative North Star: "The Name Badge"**

The page is the conference badge you would read on his lanyard. A white card hangs from a lilla strap on a rosa ground and carries the name at badge scale, a full-width band with the current role, the portrait and the contact links. Everything below is the record behind the badge, laid out for checking: experience cards that repeat the badge's anatomy and keep the long form behind a disclosure, a dark speaking section, project cards with real screenshots, and plain reference rows for competencies, technology, education and languages.

The system is small on purpose. Four flat colours, one typeface, two radii and one moving object. Hierarchy comes from the size and weight of the lettering and from which of the four colours a surface is filled with, never from shadows, gradients, tints or decoration. It refuses the sidebar-photo résumé template and the dark developer portfolio.

The colours are the four brand colours of his current employer, Checkin, used at his request on the condition that they are easy to replace. The stylesheet therefore names them by role (ground, ink, paper, card), and this document uses the role names for rules and the colour names (rosa, lilla, sand, white) for today's values. Checkin's licensed typefaces are deliberately not used on this personal domain; the face is self-hosted Schibsted Grotesk. If the employer changes, the palette is replaced by the checklist under Colors and the rest of the system stands.

**Key Characteristics:**
- Four colours, flat fills, full-bleed sections that change ground colour.
- White rounded cards that carry a full-width colour band.
- Heavy, tightly tracked grotesque lettering; no second typeface.
- One moving object: the badge hangs as a pendulum. It swings on load, when turned over, when the page scrolls past it and when its lanyard is pulled. On a phone or tablet it also follows the device: it leans a little when the device is tilted and swings when it is shaken.
- Highlights on screen, the full CV in print, in either language.

## Colors

Four saturated, flat colours named by role, each with one job as a surface and a fixed set of legal text pairings. The values are today's; the roles are the system.

### Primary
- **Ground** (`--ground`, `colors.ground`; today rosa): the ground of the first and last sections (the badge hero and the contact close), the band on past-role cards, the mat behind project screenshots, the punched slot in the badge, the browser theme colour. Never a text colour.

### Secondary
- **Ink** (`--ink`, `colors.ink`; today lilla): all text on ground, paper and card; the lanyard strap and clip; the band for the current role; the ground of the speaking section; 2px divider rules; list markers; focus rings.

### Neutral
- **Paper** (`--paper`, `colors.paper`; today sand): the ground under the record (experience, projects and reference sections) and the placeholder behind the portrait.
- **Card** (`--card`, `colors.card`; today white): the coated card stock of the badge, the experience cards and the project cards, the frame around a project's inset screenshot, and the text colour on ink.

### Derived
One tint is computed from ink in the stylesheet with `color-mix`, so it follows a palette change without being edited. It is not an extra colour and holds no value of its own.
- **Rule** (`--rule`, ink at 24%): 1px hairlines inside a light surface, between the items of the competencies list and above the disclosure in a role card. On the ink ground the hairline above the speaker block is card at 30%, written in place rather than as a token.

### Images
Images of real things keep their own colours: the portrait, project screenshots, and the personal licence plate on the badge. The four colours govern every surface, line and letter the site itself draws.

### Named Rules
**The Four Colours Rule.** Ground, ink, paper and card (today rosa, lilla, sand and white) are the whole palette. No other hue, no grey, no gradient. Secondary information is set apart by size and weight, not by a lighter colour.

**The Never Rosa Text Rule.** The ground colour is a surface, never lettering. Legal text pairings are ink on ground, ink on paper, ink on card, and card on ink. Card-coloured text on ground fails contrast with today's values and is not used.

**The Band Rule.** An ink band means "now": the role on the badge and the current role in Experience. Ground bands are past roles. One ink band per list.

### Changing the palette
The palette belongs to an employer and is built to be swapped. Every place a palette value lives, as a checklist:

1. `css/site.css`, the four tokens at the top of `:root`: `--ground`, `--ink`, `--paper`, `--card`. Everything else in the stylesheet, including `--rule`, reads from these.
2. `index.html`, `no/index.html` and `404.html`: the `theme-color` meta tag (ground).
3. `img/favicon.svg`: ground (tile and slot), ink (straps and band) and card (the badge), written as hex in the file.
4. `img/favicon.png`: a raster render of the SVG; export it again after changing the SVG.
5. `img/contact-qr.svg`: ink for the modules on a card-coloured (white) background. Keep the background light and the modules dark or the code stops scanning.
6. This record: the four `colors` values in the frontmatter above, the colour names in this section, and the fallback hex values and tonal ramps in `.impeccable/design.json`.

Before accepting a new palette, check the four text pairings in the Never Rosa Text Rule for contrast (today: ink on ground about 7:1, ink on paper about 14:1, card on ink about 15:1), and check that ground-coloured bands still print legibly. `img/geek-plate.svg`, the portrait and the screenshots in `img/projects/` are images of real things and are not part of the palette.

## Typography

**Display Font:** Schibsted Grotesk (with Helvetica Neue, Helvetica, Arial, sans-serif)
**Body Font:** Schibsted Grotesk, the same family

**Character:** One variable grotesque, self-hosted as a single latin woff2 (weights 400 to 900 available; 400, 500, 600, 700 and 800 in use). Large lettering is heavy and tight like print on a badge; running text is regular weight and openly leaded.

### Hierarchy
- **Display** (800, 16.4% of the badge width, line-height 0.92, tracking -0.04em): the name on the badge, and "404" on the not-found badge. It scales with the badge through container units; the name sits on two lines, broken between "Lars Erik" and "Storbukås".
- **Headline** (800, clamp(2.5rem, 6vw, 5.25rem), 0.95, -0.04em): section titles (Experience, Speaking, Projects, Contact).
- **Mail** (800, clamp(1.5rem, 6.6vw, 4.75rem), 1.1, -0.04em): the e-mail address in the close, and nothing else. It is a link at headline weight, sized so the whole address fits one line on a phone.
- **Statement** (700, clamp(2.25rem, 4.45vw, 4rem), 1, -0.03em): the positioning line beside the badge, held to 13ch.
- **Talk title** (700, clamp(1.625rem, 3.4vw, 3rem), 1.08, -0.025em): the lead talk on the ink-coloured speaking block.
- **Subhead** (800, clamp(1.625rem, 3vw, 2.5rem), 1.05, -0.03em): the headings of the reference rows (competencies, technology, education, languages) and the project name in a project card.
- **Title** (700, clamp(1.25rem, 2.2vw, 1.75rem), 1.15, -0.015em): role and organisation in a band, and the minor talks.
- **Group** (700, 1.5rem, 1.2, -0.015em): the small headings inside a block: technology groups, the groups inside a disclosure, schools, languages, and the two headings of the speaker block.
- **Lead** (1.25rem): the step above body. At 400 / 1.5 for the lead paragraphs in an experience card; at 500 for the competencies list, the contact link row and a project's links. The introduction beside the badge grows into it (clamp(1.125rem, 1.4vw, 1.25rem)).
- **Body** (400, 1.125rem, 1.55): running text and fact lists. Measures are capped between 44ch and 68ch. The badge band and the line on its back never go below this size. Key figures in running text, and the lead-in that opens a fact, are set in 700.
- **Label** (1rem): navigation, dates in bands and a project's kind line at 500; the in-flow section links at 600; technology lists at 400. Sentence case, no tracking, no uppercase. Card text drops to this size below 520px.
- **Small** (500, 0.9375rem): the update stamp with its print control, the footer, the language switch on the narrowest screens and the badge's controls (600). It is also the floor for the place and contact lines on the badge, which otherwise scale with it. Nothing on screen is set smaller.

Print uses its own point sizes (10.5pt body, 30pt name, 17pt section titles, 12pt role, project and row headings, 9pt footer).

### Named Rules
**The One Face Rule.** Schibsted Grotesk carries everything. Checkin's licensed brand faces do not appear on this domain.

**The Weight Not Tint Rule.** Rank is set with size and the 400 / 500 / 600 / 700 / 800 steps. Headings are balanced (`text-wrap: balance`), paragraphs and list items are set pretty.

**The Whole Name Rule.** The surname is never broken or styled so that it reads as "stor buk". The only line break in the name sits between first names and surname.

## Layout

Full-bleed sections stack in a fixed order and change ground colour: hero on ground, experience on paper, speaking on ink, projects and reference on paper (one continuous surface), close on ground. Content sits in one centred column of 1248px with side padding of clamp(20px, 6.6vw, 96px). Sections are padded clamp(64px, 9vw, 128px) top and bottom.

The hero is a two-column grid: the badge at clamp(280px, 41.6vw, 600px), capped so it fits the viewport height, and the statement, introduction and update stamp to its right. The straps run on above the top of the page and the page does not bounce past its top, so their ends are never seen. The navigation is positioned top right over the hero, not in a bar. Experience cards split 5/12 lead and 7/12 facts, with the disclosure across the full width under them (row gap clamp(20px, 2.4vw, 32px)). Project cards sit side by side in a grid that fits as many columns of at least 380px as the width allows, 20px apart. Reference rows split 4/12 heading and 8/12 content. The speaking block splits 7/12 and 5/12 twice: the lead talk beside the other talks, then the short bio beside the portrait downloads. Technology is four columns of groups.

Responsive behaviour:
- Below 1280px the technology grid goes from four columns to two.
- Below 1100px the section links leave the top navigation, which keeps only the language pair, and the same links appear as a row in the flow under the update stamp.
- Below 1000px an experience card becomes one column.
- Below 800px the remaining splits become one column; the badge centres at up to 420px wide with the introduction under it; talks stack; the badge's swings are smaller.
- Below 520px two-column lists become one, and the organisation moves to its own line in the role band.
- The badge interior responds to its own container width, independent of the viewport. Under 520px the portrait narrows from 38% to 30% of the badge, the two profile links show their short names (LinkedIn, GitHub), and each contact link becomes a 40px row. Everything still sits to the right of the portrait.
- On touch screens (`pointer: coarse`) the small links and controls outside the cards get a 44px minimum height.

Print is part of the layout, not an afterthought. The screen shows the highlights; the printed page is the full CV. It prints on 16mm by 15mm margins at 10.5pt: grounds, lanyard, slot, navigation, section links, badge controls, QR side, licence plate, project screenshots, the speaker block, footer links and the contact close are removed; every disclosure is opened by the script before printing and closed again after; a badge left turned over still prints its front; all text is ink on paper stock; technology stays in four columns; and the role bands keep their fills (`print-color-adjust: exact`) as compact labels with 4px corners. Cards and reference rows do not break across pages.

Under forced colours (Windows high contrast) the shapes that are drawn with fill alone get system colours: straps, clip and list markers take the text colour, and badge, bands, cards and the turn button gain a 1px outline.

## Elevation & Depth

Flat. There are no shadows, gradients, blurs or overlays anywhere in the system. Depth is stated by fill alone: a card on paper or ground, a band on a card, a screenshot on its mat, the strap passing behind the badge. Where one screenshot overlaps another, a 4px card-coloured frame separates them instead of a shadow. The single use of real depth is the badge's 3D turn (perspective 1800px, hidden back faces), which is an action, not a resting state.

### Named Rules
**The Flat Fill Rule.** Every surface is one solid colour from the palette. Nothing lifts, glows or fades; a hover changes fill or underline thickness, never elevation.

## Shapes

Three fixed radii do the work: gently rounded cards (16px), controls, the portrait and project screenshots (12px), and details (4px: focus outlines, the square list markers, the hover outline on the licence plate, and the compact bands and portrait in print). Two shapes are proportional to the badge instead: its corners are 3.6% of its own width, about 15px at phone size and 22px at full desktop size, and the punched slot is 1.5% (half its own height), which makes it a capsule-shaped hole in the card showing the ground behind, not a pill for content. Focus outlines are 3px in the current text colour, offset 3px.

Cards have no borders at all; their edge is the colour change. Lines exist only as horizontal dividers: 2px ink above every reference row and above the footer, and the 1px rule hairline inside a surface (between the items of the competencies list, above the disclosure in a role card, above the speaker block). Two elements carry a full outline: the turn button (2px ink) and a project's inset screenshot (4px card).

### Named Rules
**The No Side Stripe Rule.** A box never carries a border on one side only. Boxes are borderless or outlined all round; a single line is always a full-width divider between rows, never an accent on a card.

## Components

### The Badge
The signature object: a card hanging from two ink straps that leave the top edge of the page, joined by a clip.
- **Front, top to bottom:** punched slot in the ground colour; the name in Display; a full-width ink band with role and employer separated by a middle dot (screen readers hear "at" instead of the dot); then a row with the square portrait on the left and, listed to its right, place, e-mail (600), LinkedIn, GitHub and the personal licence plate, which is pushed to the portrait's lower edge and links to its project. Under that row, centred, the turn button labelled "Contact card".
- **Scale:** every inner measure is in container units, so the badge is the same object at 280px and 600px. Small text has rem floors (Small for place, links and controls; Body for the band) so it never shrinks below legibility.
- **Back:** the contact card. Both faces share one grid cell, so the taller one sets the badge's height and nothing overflows. It carries a one-line personal note, a QR code holding the contact details, "Scan to save my contact details", a link that downloads the same .vcf, and a turn button labelled "Back to badge".
- **Back, under 520px:** nobody can scan their own screen, so the order changes. A filled ink control "Save contact card" (card-coloured text, 12px radius, 44px high) leads, the QR follows with "or scan the code from another device", then the turn button.
- **Access:** the front control carries `aria-expanded` and controls the back; the back is a labelled group that takes focus when opened and is `inert` while hidden; Escape turns the badge back and returns focus to the control.
- **Motion:** the only motion in the system, and one mechanism: the rig is a damped pendulum driven from `js/site.js` (about 0.85 swings a second, at rest again in roughly three seconds, pivot far above the viewport). It gets a push on load (about 2 degrees, about 1 below 800px), a small push each time the card is turned, and a push in step with scrolling while the badge is in view. How far it may swing on its own is read from the layout: never further than the gap between the card and the screen edge or the text beside it, and never more than about 2.5 degrees. On a device with a motion sensor the badge also leans toward the real down when the device is tilted (full lean at about nine degrees of tilt, using half the room) and is set swinging by a shake or a sideways move; this stops when the badge is out of view. iPhone and iPad only report motion after a permission dialog; the page never asks for it, so there the badge moves as it does without a sensor. The straps and clip can be grabbed and pulled sideways (up to 7 degrees, 2.5 below 800px) and let go. Nothing responds to hover, so links never move out from under the pointer. Turning the card rotates it on its vertical axis (0.9s, cubic-bezier(0.16, 1, 0.3, 1)). Under `prefers-reduced-motion` the pendulum does not run at all and the turn is instant.
- **Without JavaScript:** the turn button and back face are not rendered; the front is complete on its own.
- **Not found (404.html):** the same badge centred alone on a full-height ground, with "404" in Display, a two-line band (English, then Norwegian), one sentence in each language and links to both CVs (600). No turn button, no back.

### Experience cards
The badge anatomy reused for the record: a 16px card in the card colour, no border, clipped so a full-width band forms its top edge.
- **Band:** role and organisation in Title at the left, dates and place in Label at the right, wrapping under each other when tight. The organisation is a link with a thin underline. Ink with card-coloured text for the current role, ground with ink text for past roles.
- **Body:** a lead of one or two paragraphs in Lead, with key figures in 700, beside a list of facts in Body with ink square markers. A fact opens with a bold lead-in ending in a full stop ("Strategy."). Padded clamp(24px, 3vw, 40px); a card with only a lead runs it at up to 68ch. One column below 1000px.
- **Disclosure:** optional, across the full width under the body (below).
- **Spacing:** 20px between cards.

### Disclosure
The card shows the highlights; the disclosure holds the rest of the CV for that role. It is a native `details` element, so it works without JavaScript.
- **Closed:** a rule hairline across the card, then a summary row across the full width in Body at 600 weight with an inline SVG plus icon (1.1em) before the label. The label says what is inside ("More about the role"). Hover underlines the label like a link.
- **Open:** the plus loses its vertical stroke and reads as a minus, with no transition, and a grid of groups appears: each group is a Group heading over a fact list, in columns of at least 360px that wrap to one. At the end, a "Show less" text button closes the disclosure and returns focus and scroll to the summary.
- **Print:** every disclosure is opened before printing and restored after; the summary row, hairline and "Show less" are not printed, and the groups run as plain headed lists.
- **Use:** only inside a role card, and only for detail that belongs in the full CV. Nothing a visitor needs to confirm who he is sits behind it.

### Project cards
One card per project, and the pattern to copy for each new one. A 16px card in the card colour, no border, stacked inside: screenshots on top, text below.
- **Mat (top):** a ground-coloured panel padded clamp(16px, 2.2vw, 28px) that holds one real screenshot of the project at full width with 12px corners. An optional second screenshot sits as an inset over the lower right corner at 54% width, with 12px corners and a 4px card-coloured frame.
- **Body (below):** padded clamp(24px, 3vw, 40px): the project name in Subhead, a kind line in Label (500) saying what sort of project it is, with a middle dot between parts, one paragraph in Body at up to 52ch, and a row of links in Lead (500) that read as the bare domains.
- **What a project needs:** a name; a kind line; two or three sentences; one or two links to the live project; one real screenshot at 1200 by 750 with alt text that describes what it shows; optionally a second screenshot for the inset; an `id` so other parts of the page can link to it. No mock-ups, illustrations or logos in place of the screenshot, and no project without something live to link to.
- **Grid:** cards sit side by side in columns of at least 380px, 20px apart, and drop to one column when two no longer fit. Cards in a row are equal height.
- **Print:** the mat is not printed; name, kind, paragraph and links remain, one project under the other.
- **Both languages:** the card exists in both files with the same images; the alt text and copy are translated.

### Buttons
- **Turn button:** transparent with a 2px ink outline and ink text (Small, 600), 12px radius, an inline SVG rotate icon at 1.15em before the label. Hover fills ink with card-coloured text over 0.2s. Labelled by what it leads to: "Contact card" on the front, "Back to badge" on the back.
- **Save control:** the one filled button, ink with card-coloured text, 12px radius, 44px high; it exists only on the back of the badge at narrow widths.
- **Text button:** "Print or save as PDF" and "Show less" are styled exactly as links. If the browser ignores the print request, a status line under the update stamp says so.

### Links
Always the surrounding text colour, underlined at 0.09em with a 0.2em offset; hover thickens the underline to 0.18em. No colour change on hover. The closing e-mail address is a link in the Mail size. The licence plate is an image link; hover gives it a 2px ink outline. Norwegian proper names on the English page are marked `lang="nb"`.

### Navigation
Plain text links (500, 1rem) top right of the hero with no bar, no background and no underline until hover: four section links from 1100px up, then the language pair, set slightly apart; the current language is bold and underlined. A language link keeps the reader in the section they are in. Below 1100px the section links move into the flow under the update stamp as an underlined row (600, 44px rows). A skip link (ink, card-coloured text, 12px radius) appears on focus. The footer repeats "Back to top", the other language and the print control.

### Reference rows
Unboxed rows on paper for competencies, technology, education and languages: a Subhead at the left, content at the right, a 2px ink divider above every row, including the first, which separates the rows from the projects above. Technology is four groups of five under Group headings, with lists in full ink.

### Speaking
Type only on the ink ground. Three talks: the lead in Talk title spanning the left column and the others in Title stacked beside it. Each has one meta line at 600 weight in a fixed pattern (event or host · place · year) and a short note in the card colour. Under them, above a hairline, the speaker block: a short third-person bio beside the portrait downloads, each under a Group heading. No cards.

## Do's and Don'ts

### Do:
- **Do** fill every surface with exactly one of ground, ink, paper or card, and keep text to ink on ground, paper and card, and card on ink.
- **Do** take every colour from the four tokens at the top of `css/site.css`; when the palette changes, follow the checklist under Colors.
- **Do** build any new card from the badge anatomy: card colour, 16px corners, no border, with a full-width band along the top for a role or a ground-coloured mat for a project.
- **Do** keep the ink band for what is current and use ground bands for what is past.
- **Do** add a project by copying the project card whole: name, kind line, two or three sentences, one or two links, one real screenshot, optional inset. The grid places it.
- **Do** keep highlights in the role card and put the rest of the CV in its disclosure, so the screen stays short and print stays complete.
- **Do** set rank with size and weight in Schibsted Grotesk, with headings tight (-0.015em to -0.04em) and body text at 1.125rem / 1.55.
- **Do** round controls and images at 12px and cards at 16px, and let the badge keep corners proportional to its width.
- **Do** make every change in both `index.html` and `no/index.html`; the two files share one stylesheet and identical class structure and must stay in step.
- **Do** check the print view after any layout change, in both languages, and keep the bands printing in colour.
- **Do** put any new motion behind `prefers-reduced-motion` and keep the page complete without JavaScript.
- **Do** give small links and controls a 44px target on touch screens, and label a control by what it leads to.

### Don't:
- **Don't** set text in the ground colour, or card-coloured text on ground.
- **Don't** introduce a fifth colour, a grey, a gradient, a shadow or a blur, or write a hex value anywhere but the palette tokens.
- **Don't** put a border on one side of a box, or outline a card.
- **Don't** move anything on its own except the badge: no scroll reveals, no hover lifts, no entrance effects on the record. A control may answer hover with a 0.2s change of fill, nothing more.
- **Don't** stand in a mock-up, illustration or stock image for a project's screenshot.
- **Don't** put behind a disclosure anything a visitor needs in order to confirm who he is and what he does now.
- **Don't** use Checkin's licensed typefaces, or add a second typeface.
- **Don't** break or style the surname so that it reads as "stor buk".
- **Don't** let one language file carry content or structure the other lacks.
