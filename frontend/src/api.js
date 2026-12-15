// Where the dashboard's data comes from.
//
// Normal build (`npm run build`, served by Spring Boot): the /api endpoints.
// Static build (`npm run build:static`, for GitHub Pages - a prototype): there is no server, so
// the profile is bundled from backend/src/main/resources/portfolio.json at build time, the CV is
// a plain file next to index.html, and the repo list is fetched by the browser from GitHub.

export const STATIC = import.meta.env.VITE_STATIC === 'true'
const BASE = import.meta.env.BASE_URL // "/" normally, e.g. "/portfolio-dashboard/" on GitHub Pages
const GITHUB_USERNAME = import.meta.env.VITE_GITHUB_USERNAME ?? ''
const MAX_REPOS = 9

export const cvUrl = STATIC ? `${BASE}cv.pdf` : '/api/cv'

/** Site-relative paths in portfolio.json (like "/avatar.jpg") must include the Pages sub-path. */
export function asset(url) {
  return STATIC && url?.startsWith('/') && !url.startsWith('//') ? BASE + url.slice(1) : url
}

async function json(url) {
  const r = await fetch(url)
  if (!r.ok) throw new Error(`${r.status} ${r.statusText}`)
  return r.json()
}

export async function loadProfile() {
  if (!STATIC) return json('/api/profile')
  const { default: profile } = await import('../../backend/src/main/resources/portfolio.json')
  return profile
}

/** Same shape as the server's /api/repos: public, non-archived, non-fork repos, most stars first. */
export async function loadRepos() {
  if (!STATIC) return json('/api/repos')
  if (!GITHUB_USERNAME) return { enabled: false, profileUrl: '', hasCv: true, repos: [] }
  const raw = await json(`https://api.github.com/users/${GITHUB_USERNAME}/repos?type=owner&sort=pushed&per_page=100`)
  const repos = raw
    .filter((r) => !r.archived && !r.fork)
    .map((r) => ({
      id: r.id, name: r.name, description: r.description, url: r.html_url, homepage: r.homepage || null,
      language: r.language, stars: r.stargazers_count, forks: r.forks_count, topics: r.topics ?? [], pushedAt: r.pushed_at,
    }))
    .sort((a, b) => b.stars - a.stars || String(b.pushedAt).localeCompare(String(a.pushedAt)))
    .slice(0, MAX_REPOS)
  return { enabled: true, profileUrl: `https://github.com/${GITHUB_USERNAME}`, hasCv: true, repos }
}
