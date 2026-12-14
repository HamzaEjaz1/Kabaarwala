import { useEffect } from 'react'
import { buildJsonLd, SITE } from '../config/site'

function upsertMeta(attr, key, content) {
  if (!content) return
  let el = document.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertCanonical(href) {
  let el = document.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * @param {{ title?: string, description?: string, keywords?: string, path?: string, areaName?: string, breadcrumbs?: {name:string, path:string}[] }} meta
 */
export default function Seo({ meta }) {
  const title = meta?.title ?? SITE.title
  const description = meta?.description ?? SITE.description
  const keywords = meta?.keywords ?? SITE.keywords
  const robots = meta?.robots ?? 'index, follow'
  const canonical = `${SITE.url.replace(/\/$/, '')}${meta?.path ?? '/'}`
  const areaName = meta?.areaName ?? SITE.areaServed
  const breadcrumbs = meta?.breadcrumbs
  const breadcrumbsKey = breadcrumbs ? JSON.stringify(breadcrumbs) : ''

  useEffect(() => {
    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'keywords', keywords)
    upsertMeta('name', 'robots', robots)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', canonical)
    upsertMeta('property', 'og:image:alt', 'Kabaar Wala — scrap pickup Islamabad')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertCanonical(canonical)

    const graphs = buildJsonLd({ areaName, pageUrl: canonical, pageTitle: title, pageDescription: description, breadcrumbs })
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = 'kabaarwala-jsonld'
    el.textContent = JSON.stringify(graphs)
    const prev = document.getElementById('kabaarwala-jsonld')
    if (prev) prev.remove()
    const prerenderLd = document.getElementById('prerender-jsonld')
    if (prerenderLd) prerenderLd.remove()
    document.head.appendChild(el)

    return () => el.remove()
  }, [title, description, keywords, robots, canonical, areaName, breadcrumbsKey, breadcrumbs])

  return null
}