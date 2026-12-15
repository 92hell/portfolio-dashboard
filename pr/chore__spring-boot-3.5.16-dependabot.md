## Change
- **Spring Boot 3.5.0 → 3.5.16**, the latest 3.5.x on Maven Central on 15 Dec 2026. These are patch releases with no code changes. Versions that actually end up in the jar:

| | 3.5.0 (main) | 3.5.16 (this branch) |
|---|---|---|
| spring-boot | 3.5.0 | 3.5.16 |
| spring-core / spring-webmvc | 6.2.7 | 6.2.19 |
| tomcat-embed-core | 10.1.41 | 10.1.55 |
| jackson-databind | 2.19.0 | 2.21.4 |

- **`.github/dependabot.yml`**, with weekly checks for:
  - maven (`/backend`)
  - npm (`/frontend`)
  - github-actions
  - docker (the `Dockerfile` base images)

  Minor and patch bumps are grouped into one PR per ecosystem. Spring Boot **major** updates are ignored, so 4.x stays a deliberate, separate migration, as asked.

## Tests
- Local run of the CI steps:
  - `npm ci && npm run lint`: clean
  - `npm audit --omit=dev --audit-level=high`: clean
  - `mvn -B -Pfullstack clean verify`: **10 tests, 0 failures**
- Smoke run of the built jar:
  - `/actuator/health` is `UP`
  - `/`, `/api/profile`, `/api/repos`, `/api/cv` and `/experience` all return 200
- `dependabot.yml` parses as YAML. Dependabot only validates it on GitHub after merge.

## Not done
- No Spring Boot 4.x migration, as instructed.

---
🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_0165NrQWPUb3CrNNxUQBwpnq
