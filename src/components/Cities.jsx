import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { sectorPath } from '../data/sector-utils'
import { AnimatedSection, Stagger, StaggerItem } from './AnimatedSection'

const popularAreas = [
  { slug: 'd-12-markaz-islamabad', label: 'D-12 Markaz, Islamabad' },
  { slug: 'd-12-1-islamabad', label: 'D-12/1, Islamabad' },
  { slug: 'f-10-markaz-islamabad', label: 'F-10 Markaz, Islamabad' },
  { slug: 'f-10-1-islamabad', label: 'F-10/1, Islamabad' },
  { slug: 'f-11-markaz-islamabad', label: 'F-11 Markaz, Islamabad' },
  { slug: 'g-11-markaz-islamabad', label: 'G-11 Markaz, Islamabad' },
  { slug: 'g-12-markaz-islamabad', label: 'G-12 Markaz, Islamabad' },
  { slug: 'g-13-markaz-islamabad', label: 'G-13 Markaz, Islamabad' },
  { slug: 'e-11-markaz-islamabad', label: 'E-11 Markaz, Islamabad' },
  { slug: 'h-11-markaz-islamabad', label: 'H-11 Markaz, Islamabad' },
  { slug: 'blue-area-islamabad', label: 'Blue Area, Islamabad' },
]

const cities = [{ name: 'Islamabad', status: 'Live', live: true }]

export default function Cities() {
  return (
    <AnimatedSection className="py-20 sm:py-28" id="cities">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
        <p className="text-kabaar-600 text-sm font-semibold uppercase tracking-wider">Now serving Islamabad</p>
        <h2 className="font-display mx-auto mt-3 max-w-2xl text-3xl font-bold text-kabaar-950 sm:text-4xl">
          Doorstep pickup across Islamabad
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-kabaar-800/70">
          Book a free slot and we come to your home, shop or office.{' '}
          <Link to="/areas" className="text-kabaar-700 font-semibold underline-offset-2 hover:underline">
            Browse all sectors →
          </Link>
        </p>

        <Stagger className="mt-12 flex flex-wrap justify-center gap-3">
          {cities.map((c) => (
            <StaggerItem key={c.name}>
              <motion.span
                whileHover={{ scale: 1.03 }}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold ${
                  c.live
                    ? 'border-kabaar-500 bg-kabaar-600 text-white shadow-lg shadow-kabaar-600/30'
                    : 'border-kabaar-200 bg-white text-kabaar-800'
                }`}
              >
                <MapPin size={14} className={c.live ? 'text-kabaar-200' : 'text-kabaar-500'} />
                {c.name}
                <span className={c.live ? 'text-kabaar-100 font-normal' : 'text-kabaar-500 font-normal'}>
                  · {c.status}
                </span>
              </motion.span>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-14 text-left">
          <h3 className="font-display text-center text-lg font-bold text-kabaar-900">Popular sectors</h3>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {popularAreas.map((s) => (
              <li key={s.slug}>
                <Link
                  to={sectorPath(s.slug)}
                  className="border-kabaar-200 hover:border-kabaar-500 flex items-center gap-2 rounded-xl border bg-white px-4 py-3 text-sm font-medium text-kabaar-900 shadow-sm transition hover:shadow-md"
                >
                  <MapPin size={16} className="text-kabaar-500 shrink-0" />
                  Scrap pickup {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AnimatedSection>
  )
}