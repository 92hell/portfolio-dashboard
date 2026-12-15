## Problem
- `SpaForwardController` serves the app at `/experience`, but the app always opened on **Overview**. A shared `/experience` link therefore showed the wrong tab, and the back button didn't move between tabs.
- The tabs weren't the accessible-tabs pattern. They had no `aria-controls` or tabpanel, no arrow-key support, and every tab was a separate Tab stop.
- Any dot-free single-segment path (`/typo`, `/old-link`) returned **200** with a copy of the home page.

## Change
**Tabs follow the URL**
- `/` is Overview, `/projects` is Projects, `/experience` is Experience.
- Clicking a tab or using the keyboard updates the address bar (`pushState`). Back and forward switch tabs.

**WAI-ARIA tabs**
- One tab stop (roving `tabindex`).
- ←/→ move between tabs and wrap around. Home and End jump to the first and last tab. A tab is selected as soon as it gets focus.
- Each tab has `aria-controls`. The content sits in a `role="tabpanel"` with `aria-labelledby`.
- Tabs have a visible focus ring.

**Unknown paths are a real 404**
- The server forwards only `/projects` and `/experience`. Anything else returns 404.
- Browsers get a small "Page not found" page with a link home. It's in `frontend/public/error/404.html`, which is where Spring Boot looks for error pages once it's built into `static/`. It follows the site colours, including dark mode, and is marked `noindex`.
- API clients still get Spring's JSON 404. Security headers are unchanged on 404s.

## Tests
- `PortfolioControllerTest`:
  - `/projects` and `/experience` return 200.
  - New test: `/no-such-page` and `/Experience` return 404.
- Local run of the CI steps:
  - `npm ci && npm run lint`: clean
  - `npm audit --omit=dev --audit-level=high`: clean
  - `mvn -B -Pfullstack clean verify`: **11 tests, 0 failures**
- Playwright against the built jar:

| Check | main | this branch |
|---|---|---|
| open `/experience` | Overview selected | **Experience** selected |
| open `/projects` | Overview selected | **Projects** selected |
| → from Overview | nothing | Projects, URL `/projects`, focus moves |
| End, then → (wrap) / Home, then ← (wrap) | nothing | Experience → Overview / Overview → Experience |
| Back, Back | n/a | `/` Overview, then `/experience` Experience |
| `/no-such-page` | 200 (home page) | **404** "Page not found" |
| axe (WCAG 2 A/AA + best-practice) on the tabs page | n/a | no violations |

## Notes and trade-offs
- Each arrow-key move adds a history entry, like a click does. If you'd rather keyboard moves replace the entry instead, it's a one-line change.
- Only the active panel is rendered, so `aria-controls` on the inactive tabs points to panels that aren't in the DOM. ARIA allows this, and axe doesn't flag it.
- This touches `App.jsx` like #9 and #10, so whichever merges later may need a small rebase.

## Screenshots
| Before: `/experience` opens on Overview | After: `/experience` opens on Experience |
|---|---|
| ![before](https://raw.githubusercontent.com/92hell/portfolio-dashboard/pr-screenshots/pr-tabs/before-experience.png) | ![after](https://raw.githubusercontent.com/92hell/portfolio-dashboard/pr-screenshots/pr-tabs/after-experience.png) |

New 404 page:

![404 page](https://raw.githubusercontent.com/92hell/portfolio-dashboard/pr-screenshots/pr-tabs/after-404.png)

---
🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_0165NrQWPUb3CrNNxUQBwpnq
