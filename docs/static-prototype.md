# Prototype: a static build for GitHub Pages

**Status: prototype. Nothing is deployed and the live site is unchanged.**

## Why

The site runs on Render's free plan, which sleeps after about 15 idle minutes. The first visitor
after that (often a recruiter, or a link-preview crawler from LinkedIn or WhatsApp) waits about a
minute or gets nothing. Apart from the GitHub repo list, everything on the page is static, so it
could be served as plain files from GitHub Pages, which never sleeps.

## What the static build does

`cd frontend && npm run build:static` writes `frontend/dist-static/`:

| Normal build (Spring Boot) | Static build |
|---|---|
| `GET /api/profile` | `backend/src/main/resources/portfolio.json` bundled at build time |
| `GET /api/cv` | `cv.pdf` copied next to `index.html` |
| `GET /api/repos` (server calls GitHub, caches 30 min) | the browser calls `api.github.com` directly, with the same filter and order |
| CSP and other headers from `SecurityHeadersFilter` | CSP in a `<meta>` tag, with `connect-src` adding `https://api.github.com` |
| served at `/` | served under `/portfolio-dashboard/` (set `PAGES_BASE=/` for a custom domain) |

The normal `npm run build` and the jar are unchanged. CI builds the static variant and keeps it as
the `static-site-prototype` artifact for 14 days so it can be downloaded and opened.

## Trade-offs

- **No real response headers.** GitHub Pages does not let a site set headers, so:
  - `frame-ancestors` and `X-Frame-Options` are not possible: browsers ignore `frame-ancestors` in a
    `<meta>` CSP, so another site could put the portfolio in a frame (clickjacking risk is low:
    there are no forms or logins).
  - No `Permissions-Policy`, `Referrer-Policy` header (a `<meta name="referrer">` could replace it),
    `X-Content-Type-Options` or own `Cache-Control`. HTTPS and HSTS come from GitHub Pages itself.
- **GitHub rate limit per visitor.** Each visitor's browser calls the GitHub API directly
  (60 requests/hour per IP, no token). Fine for a portfolio, but there is no server-side cache.
  Alternative: fetch the repo list at build time and refresh it with a scheduled workflow.
- **Edits need a rebuild.** `PORTFOLIO_PROFILE=file:...` (editing without a rebuild) does not exist.
- **The CV becomes a public static file** at a fixed URL, as it already is through `/api/cv`.
- **Deep links.** Once tabs have their own paths (`/experience`), Pages needs a `404.html` that
  loads the app, because it has no server-side forwarding.
- **Link previews** would point at the Pages address (`VITE_SITE_URL` in `.env.static`).

## To try it locally

```bash
cd frontend && npm run build:static
mkdir -p /tmp/pages && cp -r dist-static /tmp/pages/portfolio-dashboard
cd /tmp/pages && python3 -m http.server 8000   # open http://localhost:8000/portfolio-dashboard/
```

## To publish it (owner's decision, not done)

Settings, Pages, Source "GitHub Actions", then add a deploy job using `actions/upload-pages-artifact`
and `actions/deploy-pages` on `frontend/dist-static`. Changing which address is shared (CV, LinkedIn)
is a separate step.
