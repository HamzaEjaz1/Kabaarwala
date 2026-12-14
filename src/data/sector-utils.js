export const SERIES_ORDER = ['D', 'F', 'G', 'H', 'I', 'E', 'Commercial', 'Bahria', 'DHA', 'Margalla']

export function sectorPath(slug) {
  return `/scrap-pickup/${slug}`
}

export function sectorBlockKey(name) {
  const m = name.match(/^([A-Z]-\d+)/i)
  if (m) return m[1].toUpperCase()
  if (/^I-\d+/.test(name)) return name.split('/')[0].split(' ')[0]
  return name.split(' ')[0]
}

export function relatedSectorsFor(allSectors, sector, limit = 8) {
  if (!sector || !allSectors?.length) return []
  const block = sectorBlockKey(sector.name)
  const sameBlock = allSectors.filter((s) => s.slug !== sector.slug && sectorBlockKey(s.name) === block)
  if (sameBlock.length >= 2) return sameBlock.slice(0, limit)
  return allSectors.filter((s) => s.series === sector.series && s.slug !== sector.slug).slice(0, limit)
}

export function sectorMeta(sector) {
  const title = `Scrap & Raddi Pickup ${sector.fullName} | Kabaar Wala`
  const description = `Free scrap pickup in ${sector.fullName}. Sell raddi, cardboard, metal & plastic from home — digital weighing, fixed rates, instant payment. Book on WhatsApp.`
  const keywords = `kabaria ${sector.name}, raddi wala ${sector.name}, scrap buyer ${sector.name} Islamabad, kabaar rate ${sector.name}`
  return { title, description, keywords, path: sectorPath(sector.slug) }
}

export function sectorIntro(sector) {
  return `Homes, shops and offices in ${sector.fullName} trust Kabaar Wala for doorstep scrap pickup. We buy newspaper raddi, cardboard, iron, copper, plastic and e-waste with a digital scale you can see and today’s fixed per-kg rates — no street kabari haggling.`
}

export function groupSectorsForAreas(allSectors) {
  const bySeries = Object.fromEntries(SERIES_ORDER.map((s) => [s, []]))
  for (const s of allSectors) {
    if (!bySeries[s.series]) bySeries[s.series] = []
    bySeries[s.series].push(s)
  }
  for (const key of Object.keys(bySeries)) {
    bySeries[key].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
  }
  return SERIES_ORDER.filter((s) => bySeries[s]?.length).map((series) => ({
    series,
    items: bySeries[series],
  }))
}