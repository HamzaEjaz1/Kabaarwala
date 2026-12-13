import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { BUY_CATEGORIES } from '../data/rates'
import { useBag } from '../context/BagContext'
import { AnimatedSection, Stagger, StaggerItem } from './AnimatedSection'

export default function WhatWeBuy() {
  const { items, toggleItem } = useBag()
  const selected = new Set(items.map((i) => i.id))

  return (
    <AnimatedSection className="bg-white py-20 sm:py-28" id="buy">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-kabaar-600 text-sm font-semibold uppercase tracking-wider">What we buy</p>
        <h2 className="font-display mt-3 max-w-xl text-3xl font-bold text-kabaar-950 sm:text-4xl">
          If it&apos;s sitting in your store room, there&apos;s a good chance we&apos;ll buy it
        </h2>
        <p className="mt-2 text-kabaar-800/70">Tap items to add them to your pickup bag.</p>

        <Stagger className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {BUY_CATEGORIES.map((cat) => {
            const on = selected.has(cat.id)
            return (
              <StaggerItem key={cat.id}>
                <motion.button
                  type="button"
                  onClick={() => toggleItem(cat.id, cat.title)}
                  whileTap={{ scale: 0.97 }}
                  className={`relative w-full overflow-hidden rounded-2xl border-2 p-4 text-left transition sm:p-5 ${
                    on
                      ? 'border-kabaar-600 bg-kabaar-50 shadow-md shadow-kabaar-700/10'
                      : 'border-kabaar-100 bg-gradient-to-br hover:border-kabaar-300 ' + cat.color
                  }`}
                >
                  {on && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-kabaar-600 text-white"
                    >
                      <Check size={14} />
                    </motion.span>
                  )}
                  <span className="text-3xl">{cat.icon}</span>
                  <p className="font-display mt-3 font-bold text-kabaar-900">{cat.title}</p>
                  <p className="mt-1 text-xs text-kabaar-800/60">{cat.desc}</p>
                </motion.button>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </AnimatedSection>
  )
}