---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["no/index.html"]
---

# Surface brief: the CV page (index.html and no/index.html)

## Scope and mode

The whole site: one CV page with a projects section, in English at `/` and in Norwegian bokmål at `/no/`. Mode: Persuade, tempered by the product principle "confirm, don't sell".

## Audience, job, content, constraints

- Visitor: someone who heard of Lars Erik elsewhere and opens the page to check who he is. Short visit, often on a phone.
- Job: see the name, current role and record, and leave with it confirmed. Contact is available, never pushed.
- Content: the CV facts from the previous index.html and from his Norwegian CV (March 2026), rewritten with his permission (2026-12-06).
- Confirmed misses to avoid: self-promotion, a forgettable résumé template, developer gimmicks, corporate stiffness.
- Constraints: static files on GitHub Pages, no build step. Checkin's licensed typefaces are not used on this personal domain.

## Direction contract

THESIS: The page is the conference badge you would read on his lanyard: name and current role carry the first screen, and the record sits underneath for checking. It refuses the sidebar-photo résumé and the dark developer portfolio.

OWN-WORLD: Checkin's four colours and nothing else: rosa #FE8E9F ground, lilla #4C042D for lanyard, type and role bands, sand #FFF1D1 under the record, white coated cards. Schibsted Grotesk, heavy for badge lettering. White rounded cards that carry a full-width role band. Flat fills, no gradients, no grey, never rosa text.

STORY: The visitor sees who he is and what he does now, reads the roles, talks and education with their dates and names, and leaves with what they heard confirmed. Those who want to reach him use the links on the badge or the close.

FIRST VIEWPORT: Rosa ground edge to edge. Left: a white badge hanging from a lilla lanyard that comes out of the top edge, with the name on two lines at badge scale, a lilla band reading "CTO · Checkin", the portrait and the contact links. Right: navigation with the language switch, the line "Developer at core, leader in practice." and a three-sentence introduction. Primary action: the e-mail link on the badge. Signature interaction: the badge turns over to a QR contact card. Motion grammar: the badge hangs and settles, on load and on turning; nothing else animates.

FORM: The Name Badge, candidate 1 of 7 on the ordered list, shown as the pick card and chosen by the user over two rolled leads, in Checkin's colours at the user's request. seed:7eb117795631cf7f

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Decided after the first build (2026-12-06)

- The family mark is dropped for this site.
- Checkin's colours stay, and must be replaceable in one place when he changes employer (see DESIGN.md).
- No separate CV file: the page prints as the full CV. This was Claude's recommendation at his request; he can overrule it.
- A projects section was added on his request, one card per project, linking out. First project: Kakeetaten.
- Each role card shows the highlights and holds the rest of the CV behind a "more" control.
- Norwegian text follows his own Norwegian CV. The public page is deliberately narrower than that CV; ask before adding to it. Where sources differ, the figures on the published page stand.
- The title stays CTO, and the page says he is responsible for both product and technology.
