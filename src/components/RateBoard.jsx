import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, RotateCcw, TreePine } from 'lucide-react'
import { useMemo, useState } from 'react'
import { RATE_ITEMS } from '../data/rates'
import { useBag } from '../context/BagContext'
import { AnimatedSection } from './AnimatedSection'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'paper', label: 'Paper' },
  { id: 'metal', label: 'Metal' },
  { id: 'plastic', label: 'Plastic' },
  { id: 'other', label: 'Other' },
]

const DEFAULT_KG = {
  newspaper: 12,
  cardboard: 8,
  iron: 5,
}

const todayLabel = new Date().toLocaleDateString('en-PK', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
})

/** @param {{ embedded?: boolean }} props */
export default function RateBoard({ embedded = false }) {
  const [filter, setFilter] = useState('all')
  const [kg, setKg] = useState(DEFAULT_KG)
  const { addItem } = useBag()

  const visible = useMemo(
    () => RATE_ITEMS.filter((i) => filter === 'all' || i.category === filter),
    [filter],
  )

  const { total, totalWeight, paperKg, trees } = useMemo(() => {
    let total = 0
    let totalWeight = 0
    let paperKg = 0
    for (const item of RATE_ITEMS) {
      const w = kg[item.id] || 0
      totalWeight += w
      if (item.category === 'paper') paperKg += w
      if (item.rate != null) total += w * item.rate
    }
    const trees = paperKg > 0 ? (paperKg / 1000) * 17 : 0
    return { total, totalWeight, paperKg, trees }
  }, [kg])

  function setWeight(id, delta) {
    setKg((prev) => {
      const next = Math.max(0, (prev[id] || 0) + delta)
      return { ...prev, [id]: next }
    })
  }

  function reset() {
    setKg({})
  }

  const inner = (
      <div className={embedded ? '' : 'mx-auto max-w-6xl px-4 sm:px-6'}>
        {!embedded ? (
          <>
            <p className="text-kabaar-600 text-sm font-semibold uppercase tracking-wider">Today&apos;s rates</p>
            <h2 className="font-display mt-3 text-3xl font-bold text-kabaar-950 sm:text-4xl">
              Fixed, published rates per kg
            </h2>
            <p className="mt-2 text-kabaar-800/70">
              Type how much you have to see what you&apos;ll get.{' '}
              <time dateTime={new Date().toISOString().slice(0, 10)}>Updated {todayLabel}</time>.
            </p>
          </>
        ) : null}

        <div className={`flex flex-wrap items-center gap-3 ${embedded ? 'mt-2' : 'mt-8'}`}>
          <div className="flex flex-wrap gap-2 rounded-2xl border border-kabaar-200 bg-white p-1.5 shadow-sm">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`relative rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  filter === f.id ? 'text-white' : 'text-kabaar-700 hover:bg-kabaar-50'
                }`}
              >
                {filter === f.id && (
                  <motion.span
                    layoutId="rate-filter"
                    className="absolute inset-0 rounded-xl bg-kabaar-700"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            ))}
          </div>
          <span className="text-kabaar-600 ml-auto flex items-center gap-2 text-xs font-medium">
            <span className="h-2 w-2 animate-pulse rounded-full bg-kabaar-500" />
            Rate board · Updated daily
          </span>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-kabaar-200 bg-white px-3 py-2 text-sm font-medium text-kabaar-700 hover:bg-kabaar-50"
          >
            <RotateCcw size={14} />
            Reset
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-kabaar-200 bg-white shadow-xl shadow-kabaar-900/5">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="border-b border-kabaar-100 bg-kabaar-50/80">
                  <th className="px-4 py-3 font-semibold text-kabaar-800 sm:px-6">Item</th>
                  <th className="px-4 py-3 font-semibold text-kabaar-800">Rate</th>
                  <th className="px-4 py-3 font-semibold text-kabaar-800">Your kg</th>
                  <th className="px-4 py-3 text-right font-semibold text-kabaar-800 sm:px-6">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-kabaar-100">
                <AnimatePresence mode="popLayout">
                  {visible.map((item) => {
                    const w = kg[item.id] || 0
                    const amt = item.rate != null ? w * item.rate : null
                    return (
                      <motion.tr
                        key={item.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <td className="px-4 py-4 font-medium text-kabaar-900 sm:px-6">{item.name}</td>
                        <td className="px-4 py-4 text-kabaar-700">
                          {item.rate != null ? `Rs ${item.rate.toLocaleString('en-PK')}/kg` : item.label}
                        </td>
                        <td className="px-4 py-4">
                          {item.rate != null ? (
                            <WeightControls w={w} onDec={() => setWeight(item.id, -1)} onInc={() => setWeight(item.id, 1)} />
                          ) : (
                            <button
                              type="button"
                              onClick={() => addItem(item.id, item.name)}
                              className="rounded-lg bg-kabaar-100 px-3 py-1.5 text-xs font-semibold text-kabaar-800 hover:bg-kabaar-200"
                            >
                              Add to bag
                            </button>
                          )}
                        </td>
                        <td className="px-4 py-4 text-right font-semibold text-kabaar-800 sm:px-6">
                          {amt != null && amt > 0 ? (
                            <motion.span
                              key={amt}
                              initial={{ scale: 1.1, color: '#15803d' }}
                              animate={{ scale: 1, color: '#166534' }}
                            >
                              Rs {amt.toLocaleString('en-PK')}
                            </motion.span>
                          ) : (
                            '—'
                          )}
                        </td>
                      </motion.tr>
                    )
                  })}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
          <p className="border-t border-kabaar-100 bg-kabaar-50/50 px-4 py-3 text-xs text-kabaar-600 sm:px-6">
            Sample rates for layout only. Replace with your real daily rates before launch. E-waste and appliances are
            priced on inspection.
          </p>
        </div>

        <motion.div
          layout
          className="mt-8 grid gap-6 rounded-2xl border border-kabaar-300 bg-gradient-to-br from-kabaar-700 to-kabaar-900 p-6 text-white sm:grid-cols-2 sm:p-8"
        >
          <div>
            <p className="text-kabaar-200 text-sm font-medium">Your estimate</p>
            <motion.p
              key={total}
              className="font-display mt-1 text-4xl font-bold sm:text-5xl"
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
            >
              Rs {total.toLocaleString('en-PK')}
            </motion.p>
            <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-kabaar-300">Total weight</dt>
                <dd className="font-semibold">{totalWeight} kg</dd>
              </div>
              <div>
                <dt className="text-kabaar-300">Paper recycled</dt>
                <dd className="font-semibold">{paperKg} kg</dd>
              </div>
              <div className="col-span-2 flex items-start gap-2">
                <TreePine className="text-kabaar-300 mt-0.5 shrink-0" size={18} />
                <div>
                  <dt className="text-kabaar-300">Trees saved, about</dt>
                  <dd className="font-semibold">{trees.toFixed(2)}</dd>
                </div>
              </div>
            </dl>
            <p className="text-kabaar-400 mt-4 text-xs">
              Tree figure uses the commonly cited estimate of about 17 trees per tonne of recycled paper.
            </p>
          </div>
          <div className="flex flex-col justify-center">
            <a
              href="/#book"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-center font-bold text-kabaar-800 shadow-lg transition hover:bg-kabaar-50"
            >
              Book this pickup
            </a>
          </div>
        </motion.div>
      </div>
  )

  if (embedded) return inner

  return (
    <AnimatedSection className="py-20 sm:py-28" id="rates">
      {inner}
    </AnimatedSection>
  )
}

function WeightControls({ w, onDec, onInc }) {
  return (
    <form className="inline-flex items-center gap-1 rounded-xl border border-kabaar-200 bg-kabaar-50/80 p-0.5" onSubmit={(e) => e.preventDefault()}>
      <button
        type="button"
        onClick={onDec}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-kabaar-700 hover:bg-white"
        aria-label="Decrease"
      >
        <Minus size={16} />
      </button>
      <motion.span
        key={w}
        className="min-w-[2.5rem] text-center font-semibold tabular-nums"
        initial={{ y: -4, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        {w}
      </motion.span>
      <button
        type="button"
        onClick={onInc}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-kabaar-700 hover:bg-white"
        aria-label="Increase"
      >
        <Plus size={16} />
      </button>
    </form>
  )
}