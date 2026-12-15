## Problem
Render deploys from the `Dockerfile`, but CI only ran the Maven build. A broken Dockerfile would therefore only show up as a failed deploy. Also, nothing ever loaded the built page in a browser, so a blank page or a CSP that blocks the app's own script would pass CI.

## Change
**New `docker` job**, which runs in parallel with `build`:
- `docker build` of the repository's `Dockerfile`, unchanged.
- Starts the container and waits up to 60 s for `/actuator/health` to report `UP`. If it doesn't, the job prints the container logs and fails.

**Browser smoke test** in the `build` job, after `mvn -Pfullstack clean verify`:
- A new `e2e/` folder contains `@playwright/test` pinned to 1.63.0, a config and `smoke.spec.js`.
- Playwright starts the jar that was just built, with GitHub switched off so no outside calls are made. It checks three things:
  1. The home page renders the profile and **logs no console errors**. CSP violations count as console errors.
  2. Clicking the Experience tab shows the work history.
  3. `/api/cv` returns `application/pdf`.
- README has a short "Browser smoke test" section.

**Cost:** the smoke tests take about 4 s. Installing Chromium (`playwright install --with-deps chromium`) adds roughly a minute. The docker job runs in parallel.

## Tests
- Local run of the CI steps:
  - lint: clean
  - audit: clean
  - `mvn -B -Pfullstack clean verify`: **10 tests, 0 failures**
- Smoke test against the built jar: **3 passed**.
- **The smoke test catches a broken CSP.** With `script-src 'none'` set temporarily, tests 1 and 2 failed and the PDF check still passed. I then reverted it.
- **Docker:** this sandbox can't pull from Docker Hub (429 Too Many Requests), and its HTTPS proxy isn't trusted inside build containers. So I did the following:
  - pulled the same base images from `mirror.gcr.io`
  - built a **local, uncommitted** copy of the Dockerfile that only adds the sandbox proxy's truststore and proxy settings to the Maven/Node stages
  - The image built in about 49 s and was healthy 3 s after start.
  - `/`, `/api/profile`, `/api/cv` and `/experience` all returned 200, and the app runs as the non-root `portfolio` user.

  The committed Dockerfile is unchanged. This PR's own CI run is the real test of the new `docker` job.

## Notes
- `render.yaml`'s `buildFilter.ignoredPaths` doesn't list `e2e/**`, so changes there would trigger a Render deploy. I didn't touch `render.yaml` because deploy config is out of scope. Adding `e2e/**` there is a one-line follow-up if you want it.
- Once the tabs PR (`fix/tabs-follow-url`) merges, the smoke test could also open `/experience` directly. It doesn't yet, so this PR passes on today's `main`.

---
🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_0165NrQWPUb3CrNNxUQBwpnq
