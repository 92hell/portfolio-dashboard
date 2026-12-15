import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import App from './App.jsx'

// A small stand-in for /api/profile; the real data lives in backend portfolio.json.
const profile = {
  name: 'Test Person',
  // /api/profile carries hasCv (#10); the repos stub keeps it too, for the older shape.
  hasCv: true,
  title: 'Backend engineer',
  location: 'Jakarta, Indonesia',
  summary: 'Builds payment systems.',
  links: [{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/test' }],
  highlights: [{ icon: '💳', title: 'Payments', text: 'ISO 8583 switching.' }],
  wins: [{ title: 'Faster report', before: '10 min', after: '1 min', detail: 'Measured in staging.' }],
  skills: [{ category: 'Backend', items: ['Java', 'Spring Boot'] }],
  experience: [{ company: 'Acme', role: 'Engineer', start: '2020', end: 'now', location: 'Jakarta', bullets: ['Did things'] }],
  education: [{ school: 'Uni', degree: 'BSc', start: '2012', end: '2016' }],
  featuredProjects: [
    { name: 'Demo app', description: 'Has a demo.', url: 'https://github.com/x/demo', demoUrl: 'https://x.github.io/demo/', tags: ['React'] },
  ],
}
const repos = { enabled: true, profileUrl: 'https://github.com/test', hasCv: true, repos: [] }

/** Answers the app's two API calls; `overrides` maps a URL to a Response to send instead. */
function stubApi(overrides = {}) {
  const fetch = vi.fn((url) => Promise.resolve(
    overrides[url] ?? new Response(JSON.stringify(url === '/api/profile' ? profile : repos), { status: 200 })))
  vi.stubGlobal('fetch', fetch)
  return fetch
}

describe('App', () => {
  it('shows the profile once it loads', async () => {
    stubApi()
    render(<App />)

    expect(screen.getByText('Loading…')).toBeInTheDocument()
    expect(await screen.findByRole('heading', { level: 1, name: 'Test Person' })).toBeInTheDocument()
    expect(screen.getByText('Builds payment systems.')).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'true')
    expect(await screen.findByRole('link', { name: 'Download CV' })).toHaveAttribute('href', '/api/cv')
  })

  it('says so when the profile cannot be loaded', async () => {
    stubApi({ '/api/profile': new Response('', { status: 500, statusText: 'Server Error' }) })
    render(<App />)

    expect(await screen.findByText(/Couldn't load profile/)).toBeInTheDocument()
  })

  it('shows a project demo and its code as two links on the Projects tab', async () => {
    stubApi()
    render(<App />)
    fireEvent.click(await screen.findByRole('tab', { name: 'Projects' }))

    expect(screen.getByRole('link', { name: /Live demo/ })).toHaveAttribute('href', 'https://x.github.io/demo/')
    expect(screen.getByRole('link', { name: 'Code' })).toHaveAttribute('href', 'https://github.com/x/demo')
  })

  it('lists the work history on the Experience tab', async () => {
    stubApi()
    render(<App />)
    fireEvent.click(await screen.findByRole('tab', { name: 'Experience' }))

    expect(screen.getByRole('heading', { name: "Where I've worked" })).toBeInTheDocument()
    expect(screen.getByText('Did things')).toBeInTheDocument()
  })

  it('keeps the page title from index.html', async () => {
    document.title = 'Title from index.html'
    stubApi()
    render(<App />)
    await screen.findByRole('heading', { level: 1 })

    expect(document.title).toBe('Title from index.html')
  })
})
