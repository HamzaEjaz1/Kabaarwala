import { useEffect } from 'react'
import { buildJsonLd, SITE } from '../config/site'

export default function Seo() {
  useEffect(() => {
    const graphs = buildJsonLd()
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = 'kabaarwala-jsonld'
    el.textContent = JSON.stringify(graphs)
    const prev = document.getElementById('kabaarwala-jsonld')
    if (prev) prev.remove()
    document.head.appendChild(el)

    document.title = SITE.title

    return () => el.remove()
  }, [])

  return null
}