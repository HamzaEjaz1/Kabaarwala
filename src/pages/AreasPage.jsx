import { motion } from 'framer-motion'
import { MapPin, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import PageFallback from '../components/PageFallback'
import Seo from '../components/Seo'
import { groupSectorsForAreas, sectorPath } from '../data/sector-utils'
import { useSectors } from '../hooks/useSectors'

export default function AreasPage() {
  const { sectors, loading } = useSectors()
  const [searchParams] = useSearchParams()
  const initialQ = searchParams.get('q') ?? ''
  const [q, setQ] = useState(initialQ)

  const grouped = useMemo(() => (sectors ? groupSectorsForAreas(sectors) : []), [sectors])

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase()
    if (!needle) return grouped
    return grouped
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (s) =>
            s.name.toLowerCase().includes(needle) ||
            s.fullName.toLowerCase().includes(needle) ||
            s.slug.includes(needle),
        ),
      }))
      .filter((g) => g.items.length)
  }, [q, grouped])

  const meta = {
    title: 'Scrap Pickup Areas in Islamabad | All Sectors | Kabaarwala',
    description:
      'Doorstep scrap & raddi pickup in every major Islamabad sector — D-12, F-series, G-series, Bahria, Blue Area and more. Free pickup, fixed rates, instant payment.',
    keywords: 'scrap pickup Islamabad sectors, raddi wala D-12, kabaria F-10 G-11, Islamabad kabaar areas',
    path: '/areas',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Areas', path: '/areas' },
    ],
  }

  return (
    <>
      <Seo meta={meta} />
      {loading ? (
        <PageFallback />
      ) : (
      <main id="main-content" className="bg-kabaar-50 pt-24 pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Breadcrumbs items={meta.breadcrumbs} />
          <p className="text-kabaar-600 text-sm font-semibold uppercase tracking-wider">Islamabad coverage</p>
          <h1 className="font-display mt-3 max-w-3xl text-3xl font-bold text-kabaar-950 sm:text-4xl">
            Scrap &amp; raddi pickup in your sector
          </h1>
          <p className="mt-4 max-w-2xl text-kabaar-800/75 leading-relaxed">
            Pick your area for local rates, WhatsApp booking, and free doorstep pickup. We serve{' '}
            <strong className="font-semibold text-kabaar-900">{sectors.length}+ locations</strong> across Islamabad — including
            every <strong className="font-semibold text-kabaar-900">D-12</strong> block and markaz.
          </p>

          <label className="relative mt-8 flex max-w-md items-center">
            <Search className="text-kabaar-500 pointer-events-none absolute left-4 size-4" aria-hidden />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search e.g. D-12, G-11, Bahria…"
              className="border-kabaar-200 w-full rounded-full border bg-white py-3 pl-11 pr-4 text-sm shadow-sm outline-none ring-kabaar-500/30 focus:ring-2"
            />
          </label>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-12 space-y-12">
            {filtered.map((group) => (
              <section key={group.series} aria-labelledby={`series-${group.series}`}>
                <h2 id={`series-${group.series}`} className="font-display text-xl font-bold text-kabaar-900">
                  {group.series === 'D' ? 'D-series (including D-12)' : `${group.series} areas`}
                </h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((s) => (
                    <li key={s.slug}>
                      <Link
                        to={sectorPath(s.slug)}
                        className="border-kabaar-200/80 hover:border-kabaar-500 group flex items-center gap-2 rounded-xl border bg-white px-4 py-3 text-sm font-medium text-kabaar-900 shadow-sm transition hover:shadow-md"
                      >
                        <MapPin size={16} className="text-kabaar-500 shrink-0 group-hover:text-kabaar-700" />
                        <span>{s.name}</span>
                        {s.featured ? (
                          <span className="bg-kabaar-100 text-kabaar-700 ml-auto rounded-full px-2 py-0.5 text-xs font-semibold">
                            Popular
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </motion.div>

          {filtered.length === 0 ? (
            <p className="mt-12 text-center text-kabaar-700">No sector matched your search. Try &quot;D-12&quot; or &quot;G-11&quot;.</p>
          ) : null}
        </div>
      </main>
      )}
    </>
  )
}