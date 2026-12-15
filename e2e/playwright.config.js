// Starts the fullstack jar built by `mvn -Pfullstack package` and runs the smoke test against it.
// GitHub is switched off (empty GITHUB_USERNAME) so the test never depends on an outside service.
import { defineConfig, devices } from '@playwright/test'

const port = process.env.SMOKE_PORT ?? '8090'

export default defineConfig({
  testDir: '.',
  timeout: 30_000,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['github']] : 'list',
  use: { baseURL: `http://localhost:${port}`, trace: 'off' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'java -jar ../backend/target/portfolio-dashboard-0.1.0.jar',
    url: `http://localhost:${port}/actuator/health`,
    env: { PORT: port, GITHUB_USERNAME: '' },
    timeout: 90_000,
    reuseExistingServer: false,
  },
})
