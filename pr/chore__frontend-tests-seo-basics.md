## Change
- **Frontend tests:** Vitest 5.1.2 + Testing Library + jsdom, a `npm test` script, and a new CI step "Test frontend". There are 5 render tests in `src/App.test.jsx`:
  1. the profile renders after loading, Overview is selected, and the CV link goes to `/api/cv`
  2. a failed `/api/profile` shows "Couldn't load profile"
  3. the Projects tab shows **Live demo** and **Code** as two separate links
  4. the Experience tab shows the work history
  5. the page title from `index.html` is kept
- **One page title.** `App.jsx` used to switch the tab title to "Helmi Fakhriandi Rachman — Portfolio" after load. It now keeps the `index.html` wording, "Helmi Fakhriandi Rachman — Backend engineer", which matches `og:title`.
- **`robots.txt`** allows everything. It returned 404 before.
- **`<noscript>` summary** for visitors and crawlers without JavaScript, who saw a blank page before. It reuses wording that already exists, the `index.html` title and meta description, and links to the CV PDF, GitHub, LinkedIn and email (the same links the site shows). **No new claims.**

## Tests
- Local run of the CI steps:
  - lint: clean
  - audit: clean
  - `npm test`: **5 passed**
  - `mvn -B -Pfullstack clean verify`: **10 tests, 0 failures**
- The title test fails against `main`'s `App.jsx`, as expected: received "Test Person — Portfolio".
- Against the built jar:
  - `/robots.txt` returns 200 `text/plain`. On main it returns 404.
  - With JavaScript off, the page shows the summary and 4 links. On main it's blank.
  - With JavaScript on, the `<noscript>` content isn't shown, and the title is "… — Backend engineer" on both checks.
- The JS bundle is unchanged at 70.50 kB gzipped. The test libraries are devDependencies only.

## Screenshots
| Before: JavaScript off | After: JavaScript off |
|---|---|
| ![before](https://raw.githubusercontent.com/92hell/portfolio-dashboard/pr-screenshots/pr-g-noscript/before-no-js.png) | ![after](https://raw.githubusercontent.com/92hell/portfolio-dashboard/pr-screenshots/pr-g-noscript/after-no-js.png) |

## Notes
- This touches `App.jsx` like #9, #10 and the tabs PR. Whichever merges later may need a small rebase.
- The `<noscript>` text and the four links are hard-coded in `index.html`, like the existing meta tags. If your name, title, links or that meta description change in `portfolio.json`, update `index.html` too.

---
🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_0165NrQWPUb3CrNNxUQBwpnq
