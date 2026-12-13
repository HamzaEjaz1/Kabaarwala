import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { AnimatedSection, Stagger, StaggerItem } from './AnimatedSection'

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
          Book a free slot and we come to your home, shop or office.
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
      </div>
    </AnimatedSection>
  )
}