# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

A mix with no single lead group (confirmed 2026-12-06): recruiters and board members weighing Lars Erik for a role, conference organizers considering him as a speaker, and customers, partners, peers and candidates who met him or heard his name. What they share is the situation: they already heard something about him elsewhere (LinkedIn, a talk, a meeting, a search) and open the site to check it. Most visits are short and many happen on a phone.

## Product Purpose

The personal site of Lars Erik Storbukås, CTO at Checkin, at larserik.storbukas.no. It is a CV page: who he is, what he has done, where he has spoken, and how to reach him.

Success is that the visitor leaves trusting what they heard, with an accurate and current picture of him. No action is required of them. Contact details are there for those who want them, but a visit that ends without a message is still a successful one.

## Positioning

From the site's own copy: "Developer at core, leader in practice." The claim is range. He goes deep on architecture, AI, security and platform design, and carries that into strategy, commercial decisions and communication with boards and non-technical stakeholders. The record behind the claim is on the page: national critical infrastructure at Skatteetaten, including COVID-19 crisis systems delivered in three weeks, then CTO of a Nordic SaaS platform with its own payment license.

## Operating Context

- Visitors arrive from LinkedIn, a search on his name, a conference programme or a link in an email signature.
- The page is read once, quickly, to confirm a person. It is not a place visitors return to.
- Search engines and link previews are part of the audience: the page carries a title, description, Open Graph and Twitter tags and schema.org Person data.
- The page prints as a CV, in either language.

## Capabilities and Constraints

- **Scope is the CV plus a projects section** (confirmed 2026-12-06): about, experience, speaking, projects, key competencies, technology, education, languages, contact. Projects are shown as cards that link out to the live project; the first two are Kakeetaten (kakeetaten.no and kakestatus.no), a satire side project he runs as a private person, and Personlig bilskilt, his licence plate generator. More projects are expected. No blog, no articles, no project pages on this site, no talk archive.
- The page shows the highlights of each role and keeps the rest of the CV behind a "more" control in the role card. The printed page opens everything, so print is the full CV.
- **Two languages** (confirmed): English at `/` and Norwegian bokmål at `/no/`, linked to each other. A reader who arrives at `/` from outside with a browser set to Norwegian is sent to `/no/`; a language chosen with the links is remembered and wins. The page never redirects a link straight to `/no/`. The Norwegian text follows the wording of his own Norwegian CV (March 2026), including his terms: AI rather than KI, roadmap, API-first, fullstack-utvikler. The English page carries the same facts.
- **Title and scope** (confirmed 2026-12-06): the title stays CTO. The page says that he is responsible for both product and technology.
- The two pages are separate hand-maintained files, `index.html` and `no/index.html`. A change to the CV has to be made in both. `404.html` sends lost visitors to either one.
- For search engines and AI assistants the site also ships structured data in each page's head (schema.org ProfilePage and Person), `sitemap.xml`, `robots.txt` and a short `llms.txt`. When the role, employer or summary changes, update the structured data and `llms.txt` too, and the dates in `sitemap.xml` and the structured data.
- Static HTML, CSS and JavaScript with no build step, served by GitHub Pages from `github.com/storbukas/larserik.storbukas.no` on the custom domain in `CNAME`. Anything added has to work as static files.
- The badge turns over to a QR code that holds a contact card, and the same card is offered as `lars-erik-storbukas.vcf`. The card also carries his mobile number, which is not shown as text on the page (his choice, 2026-12-06). The file additionally holds his LinkedIn address and a small portrait; the QR code holds the short card without them, to stay scannable. The QR code must be regenerated when the short card changes.
- The 2017 template (Bootstrap, jQuery, blog and project pages, stock images) was removed in the December 2026 redesign.
- **No separate CV file for now.** The page itself prints or saves as a PDF with the full CV, so there is one source to keep current. Lars Erik asked for a recommendation on 2026-12-06 and this was it; he can overrule it. `CV.pdf` stays in `.gitignore`.
- **The family mark is dropped** for this site (decided 2026-12-06). The `logo/` folder is a separate project.
- **The public page is deliberately narrower than the CV he sends directly** (confirmed 2026-12-06). Do not add role details, internal matters or figures from other documents without asking him first. This repository is public, so the same goes for these working files.
- **Figures** (confirmed 2026-12-06): where sources differ, the figures on the published page stand. Claims without a figure he can supply are stated without intensifiers (no "documented", "significant" or "extreme").
- **Links out:** the record links to each employer, to Gårdskart and to the organizer of KI Sør, so a visitor can check it elsewhere. SAFIR links to the public project description at promis.no, the only one he knows of. KI Sør links to the event's page at krslive.no, which is expected to be reused for the 2027 edition, so that link shows the event and not necessarily his 2026 talk.
- **Strategy:** the page says he owns a three-year technology and product strategy that is revised every year, and names the period of the first and the current edition. It does not name phases or other content of the strategy, which is internal to his employer.
- **Technology** is deliberately short: four groups of five, only what a reference would confirm. The fuller list stays in the CV he sends directly.
- **For organizers:** the Speaking section carries a short third-person bio and two portraits for download.

## Brand Commitments

- The name is written in full with its Norwegian letter: Lars Erik Storbukås. The domain spelling `storbukas` is for URLs only.
- Voice, as the current copy has it: first person, plain, specific. Claims come with numbers, names and dates.
- The colours are his current employer's (Checkin), by his choice. They must stay easy to replace when he changes employer: four palette values in one place.
- The surname is never split visually as "stor buk".
- Norwegian names of employers, projects and places stay in Norwegian in the English version (Skatteetaten, Kristiansand, KI Sør).

## Evidence on Hand

- The full CV text in `index.html`: roles at Checkin (May 2024 to present), Skatteetaten (2019 to 2024) and EVRY (2017 to 2019), with named projects and figures (2,000+ business customers, the 616 MNOK SAFIR project, the Business Compensation Scheme built by an 8-person team in three weeks).
- Speaking: KI Sør 2026 (350+ attendees), Checkin Community Dinner and Checkin Day (about 70 attendees, 2025 and 2026).
- Education: MSc Informatics, University of Oslo; BSc Informatics, University of Bergen, with an exchange semester at The University of Queensland.
- Leadership: participant in Unge ledere Agder, Sparebanken Norge's two-year program for young leaders in Agder, from 2026 (both confirmed by him). He does not take part in the study trip, so the page does not mention it. No public page for the Agder edition was found, so the entry carries no link. The intro describes how he leads in his own words (trust, ownership, humor used on purpose). Feedback from colleagues is private and is never quoted on the page.
- Portrait: `img/profile.jpg`. Two portraits from May 2024 are offered for download to organizers and press in `img/press/` (1638 × 2048); the page links to them and does not load them.
- A paper: `nfc-enabled-routing-game.pdf`.
- His personal licence plate reads GEEK. The badge lists it beside the portrait (`img/geek-plate.svg`, drawn by his own project personlig-bilskilt, with the lettering converted to outlines), and the project has its own card under Projects, where he says in his own words that the plate is real, that the fee goes to road safety and that it is a bit tacky. The back of the badge carries one personal line from his GitHub profile.
- Public contact points: email, LinkedIn, GitHub, location Kristiansand.

Absent, and not to be invented: testimonials or quotes from others, talk slides or recordings, customer logos, photos from talks, press coverage.

## Product Principles

1. **Confirm, don't sell.** The visitor arrived with a claim in mind. The page's job is to make it easy to verify.
2. **Facts over adjectives.** Every statement about him is one a reference call could check.
3. **Current or absent.** An out-of-date CV breaks trust faster than a short one. Content that cannot be kept current is left out.
4. **One page, read once.** The whole picture is available without navigating, and the first screen answers who he is and what he does now.
5. **Both languages are first class.** Norwegian and English carry the same facts. Neither is a reduced version of the other.
