import { lazy, Suspense, useMemo } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import PageFallback from '../components/PageFallback'
import Seo from '../components/Seo'
import SectionFallback from '../components/SectionFallback'
import { MOTTO } from '../config/site'
import { relatedSectorsFor, sectorIntro, sectorMeta, sectorPath } from '../data/sector-utils'
import { useSectors } from '../hooks/useSectors'
import { whatsappUrl } from '../utils/whatsapp'

const RateBoard = lazy(() => import('../components/RateBoard'))

export default function SectorPage() {
  const { slug } = useParams()
  const { sectors, bySlug, loading } = useSectors()
  const sector = bySlug[slug]

  const related = useMemo(() => relatedSectorsFor(sectors, sector, 8), [sectors, sector])

  if (loading) return <PageFallback />
  if (!sector) return <Navigate to="/areas" replace />

  const seo = sectorMeta(sector)
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Areas', path: '/areas' },
    { name: sector.name, path: seo.path },
  ]

  const waMsg = `Hi, I need free scrap pickup in ${sector.fullName}. Please share today's rates.`

  return (
    <>
      <Seo
        meta={{
          ...seo,
          areaName: sector.fullName,
          breadcrumbs,
        }}
      />
      <main id="main-content" className="bg-kabaar-50 pt-24 pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-kabaar-600 text-sm font-semibold uppercase tracking-wider">{MOTTO}</p>
          <h1 className="font-display mt-3 max-w-3xl text-3xl font-bold text-kabaar-950 sm:text-4xl lg:text-5xl">
            Scrap &amp; raddi pickup in {sector.fullName}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-kabaar-800/80">{sectorIntro(sector)}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappUrl(waMsg, `sector-${sector.slug}`)}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-kabaar-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-kabaar-700/25 hover:bg-kabaar-800"
            >
              Book pickup on WhatsApp
            </a>
            <Link
              to="/#rates"
              className="border-kabaar-300 rounded-full border bg-white px-6 py-3 text-sm font-semibold text-kabaar-800 hover:border-kabaar-500"
            >
              View all rates
            </Link>
          </div>

          <section className="mt-14 grid gap-6 lg:grid-cols-3">
            <article className="border-kabaar-200 rounded-2xl border bg-white p-6 shadow-sm lg:col-span-2">
              <h2 className="font-display text-xl font-bold text-kabaar-950">What we pick up in {sector.name}</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-sm text-kabaar-800/85">
                {[
                  'Newspaper & magazine raddi',
                  'Cardboard & carton boxes',
                  'Iron, steel & mixed metal',
                  'Copper & brass (where applicable)',
                  'Plastic bottles & packaging',
                  'Old appliances & e-waste',
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-kabaar-500">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-kabaar-700/90">
                Our rider brings a digital scale — you watch the weight. Payment is instant via JazzCash, EasyPaisa or cash after
                pickup. No hidden deductions and no bargaining on the street.
              </p>
            </article>
            <aside className="border-kabaar-200 rounded-2xl border bg-kabaar-900 p-6 text-kabaar-100 shadow-sm">
              <h2 className="font-display text-lg font-bold text-white">Why {sector.name} residents choose us</h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li>Free doorstep pickup — homes, shops & offices</li>
                <li>Today&apos;s rates published before you book</li>
                <li>Trained riders from {sector.series === 'D' ? 'D-12 Markaz team' : 'Islamabad network'}</li>
                <li>B2B cardboard collection for businesses</li>
              </ul>
            </aside>
          </section>

          <section className="mt-16" aria-labelledby="sector-rates">
            <h2 id="sector-rates" className="font-display text-2xl font-bold text-kabaar-950">
              Today&apos;s scrap rates ({sector.name})
            </h2>
            <p className="mt-2 text-sm text-kabaar-700/80">Rates are the same city-wide — updated daily on our rate board.</p>
            <Suspense fallback={<SectionFallback height="min-h-[400px]" />}>
              <RateBoard embedded />
            </Suspense>
          </section>

          {related.length ? (
            <section className="mt-16" aria-labelledby="nearby-sectors">
              <h2 id="nearby-sectors" className="font-display text-xl font-bold text-kabaar-950">
                {['Commercial', 'Bahria', 'DHA'].includes(sector.series)
                  ? 'More pickup areas'
                  : `More ${sector.series}-series areas`}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={sectorPath(s.slug)}
                      className="border-kabaar-200 rounded-full border bg-white px-4 py-2 text-sm font-medium text-kabaar-800 hover:border-kabaar-500"
                    >
                      {s.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/areas" className="text-kabaar-700 px-2 py-2 text-sm font-semibold underline-offset-2 hover:underline">
                    All areas →
                  </Link>
                </li>
              </ul>
            </section>
          ) : null}
        </div>
      </main>
    </>
  )
}