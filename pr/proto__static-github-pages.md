**Draft, prototype only. Nothing is deployed and no hosting, URLs or `render.yaml` change.** Whether to switch is your call.

## Why
The site sleeps on Render's free plan (`render.yaml`). Recruiters and link-preview crawlers (LinkedIn, WhatsApp) that arrive cold hit a wake-up delay of about a minute. Apart from the GitHub repo list, everything on the page is static, so it could be served as plain files from GitHub Pages, which never sleeps.

## What this adds
`cd frontend && npm run build:static` writes `frontend/dist-static/`. It's a copy of the site with no server:

| Jar (unchanged) | Static build |
|---|---|
| `/api/profile` | `portfolio.json` bundled at build time (one source of truth, still the backend file) |
| `/api/cv` | `cv.pdf` copied next to `index.html` |
| `/api/repos` (server-side, 30-min cache) | the browser calls `api.github.com` with the same filter and order: non-archived, non-fork, most stars, 9 repos |
| CSP and headers from `SecurityHeadersFilter` | CSP in a `<meta>` tag, with `connect-src` adding `https://api.github.com` |
| served at `/` | served under `/portfolio-dashboard/` (`PAGES_BASE=/` for a custom domain) |

Files:
- `src/api.js` is the one place that decides where the data comes from. `App.jsx` now calls `loadProfile` and `loadRepos`, plus `cvUrl` and `asset()` for the avatar path.
- `vite.config.js` has a `static` mode: base path, `dist-static` output, the CSP meta tag and the CV copy.
- `.env.static` holds the prototype's settings.
- The `ci.yml` build job now also builds the static site and uploads it as the **`static-site-prototype`** artifact (14 days), so you can download it and open it. Nothing is deployed.
- `docs/static-prototype.md` covers the trade-offs, how to try it locally and how it could be published.

## Trade-offs (also in the doc)
- **No real response headers on GitHub Pages:**
  - `frame-ancestors` is ignored in a `<meta>` CSP, and there's no `X-Frame-Options`, so the page could be framed by another site. The risk is low because there are no forms or logins.
  - No `Permissions-Policy`, `X-Content-Type-Options`, `Referrer-Policy` header or own `Cache-Control`. HTTPS and HSTS come from GitHub Pages.
- **The GitHub API is called per visitor** (60 requests per hour per IP, no token, no server cache). An alternative is to fetch at build time on a schedule.
- **Edits need a rebuild.** There's no `PORTFOLIO_PROFILE=file:` equivalent.
- **Deep links:** once tabs have paths (tabs PR), Pages needs a `404.html` that loads the app.
- **Link previews** would use the Pages address in `.env.static`.

## Tests
- Local run of the CI steps:
  - lint: clean
  - audit: clean
  - `mvn -B -Pfullstack clean verify`: **10 tests, 0 failures**
  - `npm run build:static`: OK
- **Normal build unchanged:** no bundled profile, no `api.github.com` and no meta CSP in `dist/`. JS is 70.58 kB gzipped against 70.50 kB on main. The jar in a browser: Download CV links to `/api/cv`, no console errors.
- **Static build**, served under `/portfolio-dashboard/` with a plain static server, then checked in Chromium:
  - the profile and avatar render
  - `cv.pdf` is 200 `application/pdf`
  - **no console errors**, so the meta CSP allows everything the page needs
  - the **real** GitHub API (reachable from this sandbox's browser) returned 6 repos
  - with mocked data, a fork is filtered out as on the server

![Static build, Projects tab with live GitHub data](https://raw.githubusercontent.com/92hell/portfolio-dashboard/pr-screenshots/pr-i-static/static-build-projects.png)

## Notes
- This is based on today's `main`. If it goes ahead it'll need small rebases over #9, #10 and the tabs PR. The tabs PR also needs the `404.html` deep-link fallback mentioned above.
- The CV would also be public at a fixed URL, as it already is through `/api/cv`. See the proposals write-up about the phone number in the CV.

---
🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_0165NrQWPUb3CrNNxUQBwpnq
