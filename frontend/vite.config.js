import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The same policy SecurityHeadersFilter sends as a header, plus api.github.com, which the static
// build calls from the browser. A <meta> CSP cannot carry frame-ancestors (browsers ignore it there).
const STATIC_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' https://api.github.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

/** Static build only: CSP as a meta tag, and the CV copied next to index.html. */
function staticSite() {
  let outDir
  return {
    name: 'static-site',
    configResolved(config) { outDir = config.build.outDir },
    transformIndexHtml(html) {
      return html.replace('<meta charset="UTF-8" />',
        `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${STATIC_CSP}" />`)
    },
    closeBundle() {
      copyFileSync(resolve(__dirname, '../backend/src/main/resources/cv.pdf'), resolve(outDir, 'cv.pdf'))
    },
  }
}

// In dev, the Spring Boot API runs on :8080 and Vite proxies /api to it.
// `vite build --mode static` (npm run build:static) makes the GitHub Pages prototype instead.
export default defineConfig(({ mode }) => {
  const isStatic = mode === 'static'
  return {
    plugins: [react(), ...(isStatic ? [staticSite()] : [])],
    base: isStatic ? (process.env.PAGES_BASE ?? '/portfolio-dashboard/') : '/',
    build: isStatic ? { outDir: 'dist-static' } : {},
    server: {
      proxy: {
        '/api': 'http://localhost:8080',
      },
    },
  }
})
