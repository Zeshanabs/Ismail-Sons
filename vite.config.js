import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import fs from 'node:fs'
import path from 'node:path'

const CMS_FILE = path.resolve('src/data/cms.json')
const UPLOAD_DIR = path.resolve('public/uploads')

function readCms() {
  try {
    return JSON.parse(fs.readFileSync(CMS_FILE, 'utf8'))
  } catch {
    return {}
  }
}

function readBody(req, limit = 25 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0
    const chunks = []
    req.on('data', (c) => {
      size += c.length
      if (size > limit) {
        reject(new Error('Request too large'))
        req.destroy()
      } else chunks.push(c)
    })
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

// Admin portal API, available only on the local dev server (npm run dev).
// Saves edited content to src/data/cms.json and uploaded photos to public/uploads/.
function cmsApi() {
  return {
    name: 'cms-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        // Serve uploaded photos straight from disk (public/uploads is not watched, so Vite doesn't know new files).
        if (req.method === 'GET' && req.url?.startsWith('/uploads/')) {
          const file = path.join(UPLOAD_DIR, path.basename(decodeURIComponent(req.url.split('?')[0])))
          if (!fs.existsSync(file)) return next()
          const type = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml' }[path.extname(file).toLowerCase()]
          if (!type) return next()
          res.setHeader('Content-Type', type)
          res.setHeader('X-Content-Type-Options', 'nosniff')
          return fs.createReadStream(file).pipe(res)
        }
        if (!req.url?.startsWith('/__cms/')) return next()
        const send = (code, body) => {
          res.statusCode = code
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(body))
        }
        // Only this computer may change files (the dev server is also visible on your local network).
        const ip = req.socket.remoteAddress || ''
        if (req.method !== 'GET' && !['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(ip)) {
          return send(403, { error: 'Saving is only allowed from this computer' })
        }
        try {
          if (req.method === 'GET' && req.url.startsWith('/__cms/content')) return send(200, readCms())

          if (req.method === 'POST' && req.url === '/__cms/save') {
            const data = JSON.parse(await readBody(req))
            if (!data || typeof data !== 'object' || Array.isArray(data)) return send(400, { error: 'Invalid content' })
            if (fs.existsSync(CMS_FILE)) fs.copyFileSync(CMS_FILE, `${CMS_FILE}.bak`)
            fs.writeFileSync(CMS_FILE, JSON.stringify(data, null, 2) + '\n')
            return send(200, { ok: true })
          }

          if (req.method === 'POST' && req.url === '/__cms/upload') {
            const { name = 'image', dataUrl = '' } = JSON.parse(await readBody(req))
            const m = /^data:image\/(png|jpe?g|webp|gif|svg\+xml);base64,(.+)$/.exec(dataUrl)
            if (!m) return send(400, { error: 'Only PNG, JPG, WEBP, GIF or SVG images are allowed' })
            const ext = { 'svg+xml': 'svg', jpeg: 'jpg' }[m[1]] || m[1]
            const base = path.basename(name).replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'image'
            fs.mkdirSync(UPLOAD_DIR, { recursive: true })
            const file = `${base}-${Date.now().toString(36)}.${ext}`
            fs.writeFileSync(path.join(UPLOAD_DIR, file), Buffer.from(m[2], 'base64'))
            return send(200, { path: `uploads/${file}` })
          }

          if (req.method === 'GET' && req.url === '/__cms/uploads') {
            const files = fs.existsSync(UPLOAD_DIR) ? fs.readdirSync(UPLOAD_DIR).filter((f) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f)) : []
            return send(200, files.map((f) => `uploads/${f}`))
          }
          send(404, { error: 'Not found' })
        } catch (e) {
          send(500, { error: e.message })
        }
      })
    },
  }
}

// Generates sitemap.xml from the site's content (including admin edits) at build time.
function sitemap() {
  return {
    name: 'sitemap',
    async generateBundle() {
      const cms = readCms()
      const { SITE } = await import('./src/data/site.js')
      const { CONSTRUCTION_SERVICES, REAL_ESTATE_SERVICES } = await import('./src/data/services.js')
      const { PORTFOLIO } = await import('./src/data/portfolio.js')
      const { POSTS } = await import('./src/data/blog.js')
      const { PROPERTIES } = await import('./src/data/properties.js')
      const domain = cms.site?.domain || SITE.domain
      const paths = [
        '/', '/about', '/construction', '/real-estate', '/properties', '/marketing', '/projects', '/projects/government', '/projects/private', '/clients', '/blog', '/contact',
        ...(cms.constructionServices || CONSTRUCTION_SERVICES).map((s) => `/construction/${s.slug}`),
        ...(cms.realEstateServices || REAL_ESTATE_SERVICES).map((s) => `/real-estate/${s.slug}`),
        ...(cms.portfolio || PORTFOLIO).map((p) => `/projects/${p.slug}`),
        ...(cms.posts || POSTS).map((p) => `/blog/${p.slug}`),
        ...(cms.properties || PROPERTIES).map((p) => `/properties/${p.id}`),
      ]
      const today = new Date().toISOString().slice(0, 10)
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
        .map((p) => `  <url><loc>${domain}${p}</loc><lastmod>${today}</lastmod></url>`)
        .join('\n')}\n</urlset>\n`
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml })
    },
  }
}

// `npm run build` produces ONE self-contained dist/index.html (plus sitemap/robots/hosting
// rewrite files and any uploaded photos). It works on any static host AND when double-clicked from disk.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), viteSingleFile(), cmsApi(), sitemap()],
  server: {
    host: true,
    port: 5173,
    // Saving in the admin must not reload the page you are editing.
    watch: { ignored: ['**/src/data/cms.json', '**/src/data/cms.json.bak', '**/public/uploads/**'] },
  },
  preview: { host: true, port: 4173 },
})
