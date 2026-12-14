import { mkdirSync, readFileSync, writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const BASE = (process.env.SITE_URL || 'https://kabaarwala.online').replace(/\/$/, '')

const template = readFileSync(join(dist, 'index.html'), 'utf8')
const { sectors } = JSON.parse(readFileSync(join(dist, 'sectors-index.json'), 'utf8'))

function escAttr(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
}

function escText(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
}

function sectorMeta(sector) {
  return {
    title: `Scrap & Raddi Pickup ${sector.fullName} | Kabaar Wala`,
    description: `Free scrap pickup in ${sector.fullName}. Sell raddi, cardboard, metal & plastic from home — digital weighing, fixed rates, instant payment. Book on WhatsApp.`,
    path: `/scrap-pickup/${sector.slug}`,
    areaName: sector.fullName,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Areas', path: '/areas' },
      { name: sector.name, path: `/scrap-pickup/${sector.slug}` },
    ],
  }
}

function jsonLd({ title, description, path, areaName, breadcrumbs }) {
  const pageUrl = `${BASE}${path}`
  const graph = [
    {
      '@type': 'LocalBusiness',
      '@id': `${BASE}/#business`,
      name: 'Kabaar Wala',
      url: BASE,
      telephone: '+923118203633',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'D-12 Markaz',
        addressLocality: 'Islamabad',
        addressCountry: 'PK',
      },
    },
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      about: { '@type': 'Place', name: areaName || 'Islamabad' },
    },
  ]
  if (breadcrumbs?.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: b.name,
        item: `${BASE}${b.path}`,
      })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

function applyMeta(html, { title, description, path, keywords, robots = 'index, follow', areaName, breadcrumbs }) {
  const canonical = `${BASE}${path}`
  let out = html
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escText(title)}</title>`)
  out = out.replace(
    /<meta\s+name="description"[^>]*>/,
    `<meta name="description" content="${escAttr(description)}" />`,
  )
  if (keywords) {
    if (out.includes('name="keywords"')) {
      out = out.replace(/<meta\s+name="keywords"[^>]*>/, `<meta name="keywords" content="${escAttr(keywords)}" />`)
    }
  }
  out = out.replace(/<meta\s+name="robots"[^>]*>/, `<meta name="robots" content="${robots}" />`)
  out = out.replace(/<link\s+rel="canonical"[^>]*>/, `<link rel="canonical" href="${canonical}" />`)
  out = out.replace(/<meta\s+property="og:url"[^>]*>/, `<meta property="og:url" content="${canonical}" />`)
  out = out.replace(/<meta\s+property="og:title"[^>]*>/, `<meta property="og:title" content="${escAttr(title)}" />`)
  out = out.replace(
    /<meta\s+property="og:description"[^>]*>/,
    `<meta property="og:description" content="${escAttr(description)}" />`,
  )
  out = out.replace(/<meta\s+name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${escAttr(title)}" />`)
  out = out.replace(
    /<meta\s+name="twitter:description"[^>]*>/,
    `<meta name="twitter:description" content="${escAttr(description)}" />`,
  )

  const ld = jsonLd({ title, description, path, areaName, breadcrumbs })
  const ldTag = `<script type="application/ld+json" id="prerender-jsonld">${JSON.stringify(ld)}</script>`
  out = out.replace('</head>', `${ldTag}\n</head>`)
  return out
}

function writeRoute(dir, html) {
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), html, 'utf8')
}

const areasMeta = {
  title: 'Scrap Pickup Areas in Islamabad | All Sectors | Kabaar Wala',
  description:
    'Doorstep scrap & raddi pickup in every major Islamabad sector — D-12, F-series, G-series, Bahria, Blue Area and more. Free pickup, fixed rates, instant payment.',
  path: '/areas',
  keywords: 'scrap pickup Islamabad sectors, raddi wala D-12, kabaria F-10 G-11',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Areas', path: '/areas' },
  ],
  areaName: 'Islamabad',
}

writeRoute(join(dist, 'areas'), applyMeta(template, areasMeta))

let count = 0
for (const sector of sectors) {
  const meta = sectorMeta(sector)
  const html = applyMeta(template, {
    ...meta,
    keywords: `kabaria ${sector.name}, raddi wala ${sector.name}, scrap buyer Islamabad`,
  })
  writeRoute(join(dist, 'scrap-pickup', sector.slug), html)
  count++
}

console.log(`Prerendered SEO HTML: /areas + ${count} sector routes`)