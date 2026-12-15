# Proposals, December 2026

Ideas from the December audit that change content, wording or the CV. **No code or wording has
been changed for any of these.** Each one needs the owner's decision. Line numbers refer to `main`
at `fb0e2bb`.

## 1. A "Live demos" strip on Overview

**Now:** the two live demos (library app, jastip app) can only be reached from the Projects tab
(`frontend/src/App.jsx:132`), and the site opens on Overview (`App.jsx:212`). A visitor who
never clicks Projects never sees that there is something to try.

**Proposal:** a small row near the top of Overview listing each featured project that has a
`demoUrl`, using the name and demo link already in `portfolio.json`. It would add no new text
beyond a heading such as "Try it live". The demo links already go through the wake-up pages, so
the about-a-minute wait is already explained there.

**Effort:** small (one component, reusing `featuredProjects`).

## 2. Library test numbers have drifted

**Now:** the Library Management System card (`backend/src/main/resources/portfolio.json`,
around line 202) says "272 backend tests … and 16 browser journeys". The audit reports that the
library repository's own `docs/TESTING.md` (line 10) now says 275 and 18. That figure was not
re-checked here, because this working session only has access to this repository.

**Proposal:** confirm the current numbers in the library repo and update the card. Or, so the
numbers can't go stale again, switch to wording without exact counts.
`PortfolioClaimsTest` guards how results are worded (it doesn't check these counts), so any new
wording should still follow its rules.

**Effort:** a one-line JSON edit once the owner confirms the numbers or wording.

## 3. The CV and the site tell different stories

Checked against `backend/src/main/resources/cv.pdf` (1 page, created 3 Nov 2026):

| | Site | CV |
|---|---|---|
| Title | "Backend engineer · payments & integrations" | "Software Engineer" |
| Projects | "Things I've built", with two live demos | no Projects section (sections: Summary, Skills, Experience, Education) |
| Link back | n/a | no link to the portfolio site or GitHub |
| Contact | LinkedIn, email | LinkedIn, email **and a phone number** |

**Proposals:**
- Use one title in both places (owner's choice of wording).
- Add a short Projects section to the CV, or at least the portfolio and GitHub links, so a
  recruiter reading the PDF can find the demos.
- **Privacy:** the CV is served publicly at `/api/cv` with no login, so the phone number is
  public. Anyone, including scrapers, can download it. Consider a public CV without the phone
  number, and give the full one when applying.

**Effort:** CV edits are the owner's. Replacing `cv.pdf` is one file.

## 4. Smaller ideas

- **Link-preview image (1200×630).** `og:image` is currently the square avatar with
  `twitter:card=summary`. A wide image with the name and title would show as a large preview on
  LinkedIn, WhatsApp and Slack (`summary_large_image`).
- **Case-study pages per win.** Each "Recent win" could open a short page (problem, what was
  done, how it was measured). This depth is what technical interviewers ask about. The tabs PR
  already adds real paths, so `/wins/<slug>` would fit.
- **Awake/waking badges on demo cards.** Ping each demo's health endpoint from the browser and
  show "awake" or "waking up (~1 min)". This needs CSP `connect-src` for those hosts and the demos
  to allow it (CORS).
- **CV generated from `portfolio.json`.** It would keep the site and CV in step (see 3)
  automatically, for example a print stylesheet or a build step that renders a PDF. Bigger
  change; worth it if the CV is edited often.
- **Indonesian toggle.** Both featured apps are bilingual. An EN/ID switch would match them and
  suit local recruiters, but all the wording would need an owner-approved translation.

## Related open PRs from the same audit

- #9 GitHub failure handling · #10 CV button without GitHub · #11 dark-mode contrast
- Tabs follow the URL with a real 404; Spring Boot 3.5.16 and Dependabot; Docker build and smoke
  test in CI; frontend tests, `robots.txt` and `<noscript>`; HF favicon. Branches are pushed. See
  the handoff summary for PR links.
- Draft: static build for GitHub Pages (`docs/static-prototype.md`). It addresses the cold-start
  problem behind ideas 1 and 4.
