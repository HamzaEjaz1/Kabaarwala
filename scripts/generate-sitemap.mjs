import { writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath, pathToFileURL } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const { SECTORS } = await import(pathToFileURL(join(root, 'src/data/sectors.js')).href)

const base = (process.env.SITE_URL || 'https://kabaarwala.online').replace(/\/$/, '')
const today = new Date().toISOString().slice(0, 10)

const urls = [
  { loc: `${base}/`, changefreq: 'daily', priority: '1.0' },
  { loc: `${base}/areas`, changefreq: 'weekly', priority: '0.95' },
  ...SECTORS.map((s) => ({
    loc: `${base}/scrap-pickup/${s.slug}`,
    changefreq: 'weekly',
    priority: s.featured ? '0.9' : '0.85',
  })),
]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`

writeFileSync(join(root, 'public/sitemap.xml'), xml, 'utf8')
console.log(`Sitemap: ${urls.length} URLs → public/sitemap.xml`)