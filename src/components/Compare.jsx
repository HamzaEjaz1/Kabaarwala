import { AnimatePresence, motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { useState } from 'react'
import { AnimatedSection } from './AnimatedSection'

const rows = [
  { label: 'Weighing', street: 'Guesswork or hidden scale', kabaar: 'Digital scale, reading shown to you' },
  { label: 'Price', street: 'Haggle every time', kabaar: 'Fixed daily rate, published online' },
  { label: 'Payment', street: 'Round down, no proof', kabaar: 'Exact amount, cash or mobile wallet, with receipt' },
  { label: 'Safety', street: 'Unknown visitors', kabaar: 'Verified rider in uniform with ID' },
  { label: 'Timing', street: 'Whenever they show up', kabaar: 'Book a time slot that suits you' },
]

export default function Compare() {
  const [side, setSide] = useState('kabaar')

  return (
    <AnimatedSection className="bg-kabaar-900 py-20 text-white sm:py-28" id="compare">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sun-300 text-center text-sm font-semibold uppercase tracking-wider">Purana kabari vs Kabaar Wala</p>
        <h2 className="font-display mt-3 text-center text-3xl font-bold sm:text-4xl">Tap to compare</h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-kabaar-200/80">
          Selling to a street kabari vs selling to us.
        </p>

        <div className="mx-auto mt-10 flex max-w-md rounded-full bg-kabaar-950/60 p-1">
          {['street', 'kabaar'].map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setSide(key)}
              className={`relative flex-1 rounded-full py-3 text-sm font-semibold transition ${
                side === key ? 'text-kabaar-950' : 'text-kabaar-200 hover:text-white'
              }`}
            >
              {side === key && (
                <motion.span
                  layoutId="compare-pill"
                  className={`absolute inset-0 rounded-full shadow-lg ${key === 'kabaar' ? 'bg-sun-300' : 'bg-white'}`}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{key === 'street' ? 'Street kabari' : 'Kabaar Wala'}</span>
            </button>
          ))}
        </div>

        <motion.div className="mx-auto mt-10 max-w-2xl overflow-hidden rounded-2xl border border-kabaar-700/50 bg-kabaar-950/40" layout>
          <AnimatePresence mode="wait">
            <motion.ul
              key={side}
              initial={{ opacity: 0, x: side === 'kabaar' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: side === 'kabaar' ? -20 : 20 }}
              transition={{ duration: 0.35 }}
              className="divide-y divide-kabaar-800"
            >
              {rows.map((row) => {
                const value = side === 'street' ? row.street : row.kabaar
                const good = side === 'kabaar'
                return (
                  <li key={row.label} className="flex gap-4 px-6 py-5">
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                        good ? 'bg-kabaar-500 text-white' : 'bg-red-500/20 text-red-300'
                      }`}
                    >
                      {good ? <Check size={18} /> : <X size={18} />}
                    </span>
                    <div>
                      <p className="text-kabaar-400 text-xs font-semibold uppercase tracking-wider">{row.label}</p>
                      <p className="mt-1 font-medium">{value}</p>
                    </div>
                  </li>
                )
              })}
            </motion.ul>
          </AnimatePresence>
        </motion.div>

        <div className="mt-8 hidden overflow-hidden rounded-2xl border border-kabaar-700/50 md:block">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-kabaar-700 bg-kabaar-950/50">
                <th className="px-6 py-4 font-semibold text-kabaar-300"></th>
                <th className="px-6 py-4 font-semibold">Street kabari</th>
                <th className="px-6 py-4 font-semibold text-sun-300">Kabaar Wala</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-kabaar-800">
              {rows.map((row) => (
                <tr key={row.label}>
                  <td className="px-6 py-4 font-medium text-kabaar-300">{row.label}</td>
                  <td className="px-6 py-4 text-kabaar-200/70">{row.street}</td>
                  <td className="px-6 py-4 text-white">{row.kabaar}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AnimatedSection>
  )
}