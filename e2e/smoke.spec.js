import { test, expect } from '@playwright/test'

// The page must render from the real jar with no console errors. Content-Security-Policy
// violations show up as console errors, so this also catches a CSP that blocks the app.
test('home page renders the profile without console errors', async ({ page }) => {
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(e.message))

  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1 })).not.toBeEmpty()
  await expect(page.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('link', { name: 'Download CV' })).toBeVisible()
  expect(errors).toEqual([])
})

test('the Experience tab shows the work history', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('tab', { name: 'Experience' }).click()
  await expect(page.getByRole('heading', { name: "Where I've worked" })).toBeVisible()
})

test('the CV is served as a PDF', async ({ request }) => {
  const cv = await request.get('/api/cv')
  expect(cv.status()).toBe(200)
  expect(cv.headers()['content-type']).toBe('application/pdf')
})
