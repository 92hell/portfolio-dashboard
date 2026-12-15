import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  // Tabs change the URL; start every test on the home page.
  window.history.replaceState(null, '', '/')
})
