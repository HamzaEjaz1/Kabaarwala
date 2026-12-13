/** Islamabad sector pages for local SEO — slug used in /scrap-pickup/:slug */

function sector(slug, name, fullName, series, extra = {}) {
  return { slug, name, fullName, series, ...extra }
}

/** @param {string} name e.g. "F-10/2", "D-12 Markaz", "G-11" */
export function nameToSlug(name) {
  const base = name
    .trim()
    .toLowerCase()
    .replace(/\s+markaz$/i, '-markaz')
    .replace(/\//g, '-')
    .replace(/\s+/g, '-')
  return `${base}-islamabad`
}

/**
 * @param {string} base e.g. "F-10"
 * @param {string} series
 * @param {{ subs?: number, markaz?: boolean, featured?: boolean, featuredSubs?: number[] }} [opts]
 */
function expandSector(base, series, opts = {}) {
  const { subs = 0, markaz = false, featured = false, featuredSubs = [] } = opts
  const list = []

  list.push(sector(nameToSlug(base), base, `${base}, Islamabad`, series, { featured }))

  if (markaz) {
    const markazName = `${base} Markaz`
    list.push(
      sector(nameToSlug(markazName), markazName, `${markazName}, Islamabad`, series, {
        featured,
        kind: 'markaz',
      }),
    )
  }

  for (let i = 1; i <= subs; i++) {
    const name = `${base}/${i}`
    list.push(
      sector(nameToSlug(name), name, `${name}, Islamabad`, series, {
        featured: featured || featuredSubs.includes(i),
      }),
    )
  }

  return list
}

const dBlocks = [
  ...expandSector('D-10', 'D', { subs: 4, markaz: true }),
  ...expandSector('D-11', 'D', { subs: 4, markaz: true }),
  ...expandSector('D-12', 'D', { subs: 5, markaz: true, featured: true, featuredSubs: [1, 2, 3, 4, 5] }),
  ...expandSector('D-13', 'D', { subs: 3, markaz: true }),
  ...expandSector('D-14', 'D', { subs: 4, markaz: true }),
  ...expandSector('D-15', 'D', { subs: 3, markaz: true }),
  ...expandSector('D-16', 'D', { subs: 3, markaz: true }),
  ...expandSector('D-17', 'D', { subs: 3, markaz: true }),
  ...expandSector('D-18', 'D', { subs: 3, markaz: true }),
]

const fBlocks = [
  ...expandSector('F-5', 'F', { subs: 2, markaz: true }),
  ...expandSector('F-6', 'F', { subs: 4, markaz: true }),
  ...expandSector('F-7', 'F', { subs: 4, markaz: true }),
  ...expandSector('F-8', 'F', { subs: 4, markaz: true }),
  ...expandSector('F-9', 'F', { subs: 4, markaz: true }),
  ...expandSector('F-10', 'F', { subs: 4, markaz: true, featured: true, featuredSubs: [1, 2, 3, 4] }),
  ...expandSector('F-11', 'F', { subs: 4, markaz: true, featured: true, featuredSubs: [1, 2, 3, 4] }),
]

const gBlocks = [
  ...expandSector('G-6', 'G', { subs: 3, markaz: true }),
  ...expandSector('G-7', 'G', { subs: 4, markaz: true }),
  ...expandSector('G-8', 'G', { subs: 4, markaz: true }),
  ...expandSector('G-9', 'G', { subs: 4, markaz: true }),
  ...expandSector('G-10', 'G', { subs: 4, markaz: true, featured: true }),
  ...expandSector('G-11', 'G', { subs: 4, markaz: true, featured: true, featuredSubs: [1, 2, 3, 4] }),
  ...expandSector('G-12', 'G', { subs: 4, markaz: true, featured: true, featuredSubs: [1, 2, 3, 4] }),
  ...expandSector('G-13', 'G', { subs: 4, markaz: true, featured: true, featuredSubs: [1, 2, 3, 4] }),
  ...expandSector('G-14', 'G', { subs: 3, markaz: true }),
  ...expandSector('G-15', 'G', { subs: 3, markaz: true }),
]

const hBlocks = [
  ...expandSector('H-8', 'H', { subs: 4, markaz: true }),
  ...expandSector('H-9', 'H', { subs: 4, markaz: true }),
  ...expandSector('H-10', 'H', { subs: 4, markaz: true }),
  ...expandSector('H-11', 'H', { subs: 4, markaz: true, featured: true }),
  ...expandSector('H-12', 'H', { subs: 4, markaz: true }),
  ...expandSector('H-13', 'H', { subs: 4, markaz: true }),
]

const iBlocks = [
  ...expandSector('I-8', 'I', { subs: 4, markaz: true }),
  ...expandSector('I-9', 'I', { subs: 4, markaz: true }),
  ...expandSector('I-10', 'I', { subs: 4, markaz: true, featured: true }),
  ...expandSector('I-11', 'I', { subs: 4, markaz: true }),
]

const eBlocks = [
  ...expandSector('E-7', 'E', { subs: 4, markaz: true }),
  ...expandSector('E-8', 'E', { subs: 4, markaz: true }),
  ...expandSector('E-9', 'E', { subs: 4, markaz: true }),
  ...expandSector('E-11', 'E', { subs: 4, markaz: true, featured: true, featuredSubs: [1, 2, 3, 4] }),
]

const commercial = [
  sector('blue-area-islamabad', 'Blue Area', 'Blue Area, Islamabad', 'Commercial', { featured: true }),
  sector('blue-area-1-islamabad', 'Blue Area I', 'Blue Area I, Islamabad', 'Commercial'),
  sector('blue-area-2-islamabad', 'Blue Area II', 'Blue Area II, Islamabad', 'Commercial'),
  sector('jinnah-super-islamabad', 'Jinnah Super', 'Jinnah Super (F-7 Markaz), Islamabad', 'Commercial'),
  sector('super-market-f6-islamabad', 'Super Market F-6', 'Super Market (F-6 Markaz), Islamabad', 'Commercial'),
  sector('pwd-islamabad', 'PWD', 'PWD, Islamabad', 'Commercial'),
  sector('bharakahu-islamabad', 'Bharakahu', 'Bharakahu, Islamabad', 'Commercial'),
  sector('bharakahu-1-islamabad', 'Bharakahu (Pind Bhagwal)', 'Bharakahu (Pind Bhagwal), Islamabad', 'Commercial'),
  sector('kuri-road-islamabad', 'Kuri Road', 'Kuri Road, Islamabad', 'Commercial'),
  sector('park-road-islamabad', 'Park Road', 'Park Road, Islamabad', 'Commercial'),
  sector('margalla-hills-islamabad', 'Margalla Hills', 'Margalla Hills, Islamabad', 'Margalla'),
  sector('sector-i-14-islamabad', 'I-14', 'I-14, Islamabad', 'I'),
  sector('sector-i-14-1-islamabad', 'I-14/1', 'I-14/1, Islamabad', 'I'),
  sector('sector-i-14-2-islamabad', 'I-14/2', 'I-14/2, Islamabad', 'I'),
  sector('sector-i-14-3-islamabad', 'I-14/3', 'I-14/3, Islamabad', 'I'),
  sector('sector-i-15-islamabad', 'I-15', 'I-15, Islamabad', 'I'),
  sector('sector-i-16-islamabad', 'I-16', 'I-16, Islamabad', 'I'),
  sector('golra-islamabad', 'Golra', 'Golra, Islamabad', 'Commercial'),
  sector('golra-chakri-road-islamabad', 'Golra Chakri Road', 'Golra Chakri Road, Islamabad', 'Commercial'),
  sector('tarlai-islamabad', 'Tarlai', 'Tarlai, Islamabad', 'Commercial'),
  sector('tarlai-kalan-islamabad', 'Tarlai Kalan', 'Tarlai Kalan, Islamabad', 'Commercial'),
  sector('soan-garden-islamabad', 'Soan Garden', 'Soan Garden, Islamabad', 'Commercial'),
  sector('media-town-islamabad', 'Media Town', 'Media Town, Islamabad', 'Commercial'),
  sector('lehtrar-road-islamabad', 'Lehtrar Road', 'Lehtrar Road, Islamabad', 'Commercial'),
  sector('rawal-town-islamabad', 'Rawal Town', 'Rawal Town, Islamabad', 'Commercial'),
  sector('naval-anchorage-islamabad', 'Naval Anchorage', 'Naval Anchorage, Islamabad', 'Commercial'),
  sector('multi-gardens-b17-islamabad', 'Multi Gardens B-17', 'Multi Gardens (B-17), Islamabad', 'Commercial'),
  sector('top-city-1-islamabad', 'Top City 1', 'Top City 1, Islamabad', 'Commercial'),
  sector('capital-housing-islamabad', 'Capital Housing Society', 'Capital Housing Society, Islamabad', 'Commercial'),
]

const bahria = [
  sector('bahria-town-phase-1-islamabad', 'Bahria Town Phase 1', 'Bahria Town Phase 1, Islamabad', 'Bahria'),
  sector('bahria-town-phase-2-islamabad', 'Bahria Town Phase 2', 'Bahria Town Phase 2, Islamabad', 'Bahria'),
  sector('bahria-town-phase-3-islamabad', 'Bahria Town Phase 3', 'Bahria Town Phase 3, Islamabad', 'Bahria'),
  sector('bahria-town-phase-4-islamabad', 'Bahria Town Phase 4', 'Bahria Town Phase 4, Islamabad', 'Bahria', { featured: true }),
  sector('bahria-town-phase-5-islamabad', 'Bahria Town Phase 5', 'Bahria Town Phase 5, Islamabad', 'Bahria'),
  sector('bahria-town-phase-6-islamabad', 'Bahria Town Phase 6', 'Bahria Town Phase 6, Islamabad', 'Bahria'),
  sector('bahria-town-phase-7-islamabad', 'Bahria Town Phase 7', 'Bahria Town Phase 7, Islamabad', 'Bahria'),
  sector('bahria-town-phase-8-islamabad', 'Bahria Town Phase 8', 'Bahria Town Phase 8, Islamabad', 'Bahria'),
  sector('bahria-enclave-islamabad', 'Bahria Enclave', 'Bahria Enclave, Islamabad', 'Bahria'),
  sector('bahria-rawal-islamabad', 'Bahria Rawal', 'Bahria Rawal, Islamabad', 'Bahria'),
]

const dha = [
  sector('dha-phase-1-islamabad', 'DHA Phase 1', 'DHA Phase 1, Islamabad', 'DHA'),
  sector('dha-phase-2-islamabad', 'DHA Phase 2', 'DHA Phase 2, Islamabad', 'DHA', { featured: true }),
  sector('dha-phase-3-islamabad', 'DHA Phase 3', 'DHA Phase 3, Islamabad', 'DHA'),
  sector('dha-phase-4-islamabad', 'DHA Phase 4', 'DHA Phase 4, Islamabad', 'DHA'),
  sector('dha-phase-5-islamabad', 'DHA Phase 5', 'DHA Phase 5, Islamabad', 'DHA'),
]

function dedupeBySlug(list) {
  const seen = new Set()
  const out = []
  for (const s of list) {
    if (seen.has(s.slug)) continue
    seen.add(s.slug)
    out.push(s)
  }
  return out
}

const ALL_RAW = [...dBlocks, ...fBlocks, ...gBlocks, ...hBlocks, ...iBlocks, ...eBlocks, ...commercial, ...bahria, ...dha]

export const SECTORS = dedupeBySlug(ALL_RAW)

export const SECTOR_BY_SLUG = Object.fromEntries(SECTORS.map((s) => [s.slug, s]))

export {
  SERIES_ORDER,
  groupSectorsForAreas,
  relatedSectorsFor,
  sectorBlockKey,
  sectorIntro,
  sectorMeta,
  sectorPath,
} from './sector-utils.js'