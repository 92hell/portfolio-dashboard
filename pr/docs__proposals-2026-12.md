Docs only: adds `docs/proposals-2026-12.md`. **No code or wording changes.** Each item needs your decision.

What's in it:
1. **A "Live demos" strip on Overview.** The demos can only be reached from the Projects tab today.
2. **Library test numbers have drifted.** The card says 272 tests and 16 journeys. The audit reports 275 and 18 in the library repo, which I didn't re-check because this session can only access this repository.
3. **The CV and the site differ:**
   - the title ("Software Engineer" vs "Backend engineer · payments & integrations")
   - the CV has no Projects section
   - the CV has no portfolio or GitHub link
   - **the CV has a phone number and is public at `/api/cv`**
4. **Smaller ideas:** a 1200×630 link-preview image, case-study pages per win, awake/waking badges on demo cards, a CV generated from `portfolio.json`, and an EN/ID toggle.

I checked every fact against this repo: `App.jsx` lines, `portfolio.json`, and the text of `cv.pdf`. The phone number isn't copied into the doc.

Checks (docs only): lint and audit are clean, and `mvn -B -Pfullstack clean verify` gives 10 tests, 0 failures. `render.yaml` ignores `**/*.md`, so merging this wouldn't trigger a deploy.

---
🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_0165NrQWPUb3CrNNxUQBwpnq
