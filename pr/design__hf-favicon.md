A separate PR so it's easy to reject if you don't like the design.

## Change
`frontend/public/favicon.svg` was still the Vite logo. It's now an **"HF" monogram**:
- white letters on the light-mode accent `#c2410c` (5.18:1 contrast)
- a rounded square, the same shape on light and dark browser tab bars
- letters drawn as plain rectangles rather than text, so no font is needed and it renders the same everywhere

Only this one file changes, and it's still a 64×64 SVG under 1 kB.

## Preview
Rendered at 16, 32 and 64 px on light and dark tab-bar colours:

![favicon before and after](https://raw.githubusercontent.com/92hell/portfolio-dashboard/pr-screenshots/pr-h-favicon/before-after.png)

## Tests
- Local run of the CI steps:
  - lint: clean
  - audit: clean
  - `mvn -B -Pfullstack clean verify`: **10 tests, 0 failures**
- The built jar serves the new `static/favicon.svg`.

## Note
The new 404 page in the tabs PR links `/favicon.svg` too, so it picks this icon up automatically.

---
🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_0165NrQWPUb3CrNNxUQBwpnq
