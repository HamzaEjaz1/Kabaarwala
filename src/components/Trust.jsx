import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Clock, Eye, Leaf, MapPin, Receipt, ShieldCheck, Star, Truck, Users, Wallet, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { SOCIAL_PROOF } from '../config/site'
import { AnimatedSection } from './AnimatedSection'

const stats = [
  { icon: Truck, label: 'Pickups', value: SOCIAL_PROOF.pickupsCompleted },
  { icon: Star, label: 'Rating', value: SOCIAL_PROOF.avgRating },
  { icon: Users, label: 'Sellers', value: SOCIAL_PROOF.reviewCount },
  { icon: Clock, label: 'Reply', value: `~${SOCIAL_PROOF.responseMins}m` },
]

const pillars = [
  {
    id: 'weigh',
    icon: Eye,
    title: 'Honest digital weighing',
    text: 'Calibrated scale at your door. Reading shown to you — re-weigh anytime.',
    street: 'Street kabari: guesswork & hidden scale',
    us: 'You see every kilo before payment',
    color: '#0d9488',
  },
  {
    id: 'rate',
    icon: Receipt,
    title: 'Fixed daily rates',
    text: 'Same published price for everyone that day. No bargaining.',
    street: 'Street kabari: haggle every visit',
    us: 'Rate on site = rate you get',
    color: '#16a34a',
  },
  {
    id: 'pay',
    icon: Wallet,
    title: 'Instant payment',
    text: 'Cash, JazzCash, Easypaisa or bank — with WhatsApp receipt.',
    street: 'Street kabari: round down, no proof',
    us: 'Exact amount, instant proof',
    color: '#15803d',
  },
  {
    id: 'rider',
    icon: ShieldCheck,
    title: 'Verified riders',
    text: 'Uniform, ID card, background-checked before they visit you.',
    street: 'Street kabari: unknown visitors',
    us: 'Trusted Kabaarwala team',
    color: '#166534',
  },
  {
    id: 'pickup',
    icon: MapPin,
    title: 'Free doorstep pickup',
    text: 'Home, shop or office — book a slot, we come to you.',
    street: 'Street kabari: you haul scrap out',
    us: 'Zero pickup charges',
    color: '#22c55e',
  },
  {
    id: 'green',
    icon: Leaf,
    title: 'Responsible recycling',
    text: 'Scrap to recyclers — not landfills or burning piles.',
    street: 'Street kabari: unknown dumping',
    us: 'Traceable recycling path',
    color: '#059669',
  },
]

export default function Trust() {
  const [active, setActive] = useState(pillars[0].id)
  const [paused, setPaused] = useState(false)
  const current = pillars.find((p) => p.id === active) ?? pillars[0]
  const Icon = current.icon

  const next = useCallback(() => {
    setActive((id) => {
      const i = pillars.findIndex((p) => p.id === id)
      return pillars[(i + 1) % pillars.length].id
    })
  }, [])

  useEffect(() => {
    if (paused) return
    const t = window.setInterval(next, 4500)
    return () => window.clearInterval(t)
  }, [paused, next])

  return (
    <AnimatedSection className="relative overflow-hidden py-16 sm:py-24" id="trust">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-kabaar-50 via-white to-kabaar-50/80" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          className="grid grid-cols-2 gap-3 sm:grid-cols-4"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              whileHover={{ y: -2 }}
              className="rounded-2xl border border-kabaar-200/80 bg-white/80 p-4 text-center shadow-sm backdrop-blur"
            >
              <s.icon className="mx-auto text-kabaar-600" size={20} />
              <p className="font-display mt-2 text-xl font-bold text-kabaar-900">{s.value}</p>
              <p className="text-kabaar-600 text-xs">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          className="text-kabaar-600 mt-12 text-center text-sm font-semibold uppercase tracking-wider"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Why people trust Kabaarwala
        </motion.p>
        <h2 className="font-display mx-auto mt-2 max-w-xl text-center text-2xl font-bold text-kabaar-950 sm:text-3xl">
          Tap a promise — see how we&apos;re different
        </h2>

        <div
          className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,240px)_1fr]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {pillars.map((p) => {
              const PIcon = p.icon
              const on = p.id === active
              return (
                <motion.button
                  key={p.id}
                  type="button"
                  onClick={() => setActive(p.id)}
                  whileTap={{ scale: 0.98 }}
                  className={`flex min-w-[140px] shrink-0 items-center gap-3 rounded-xl border px-3 py-3 text-left transition lg:min-w-0 ${
                    on
                      ? 'border-kabaar-600 bg-kabaar-700 text-white shadow-lg'
                      : 'border-kabaar-200 bg-white text-kabaar-900 hover:border-kabaar-400'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      on ? 'bg-white/20' : 'bg-kabaar-100 text-kabaar-700'
                    }`}
                  >
                    <PIcon size={18} />
                  </span>
                  <span className="text-sm font-semibold leading-tight">{p.title}</span>
                </motion.button>
              )
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20, rotateY: -4 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.35 }}
              className="relative overflow-hidden rounded-3xl border border-kabaar-200/80 p-6 shadow-xl sm:p-8"
              style={{
                background: `linear-gradient(135deg, ${current.color}18 0%, white 45%, ${current.color}08 100%)`,
              }}
            >
              <motion.div
                className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-30 blur-2xl"
                style={{ backgroundColor: current.color }}
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <div className="relative flex flex-wrap items-start justify-between gap-4">
                <motion.span
                  className="flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg"
                  style={{ backgroundColor: current.color }}
                  initial={{ rotate: -8, scale: 0.9 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Icon size={28} />
                </motion.span>
                <div className="flex gap-1">
                  {pillars.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActive(p.id)}
                      className={`h-1.5 rounded-full transition-all ${p.id === active ? 'w-6 bg-kabaar-700' : 'w-1.5 bg-kabaar-300'}`}
                      aria-label={p.title}
                    />
                  ))}
                </div>
              </div>

              <h3 className="font-display relative mt-6 text-2xl font-bold text-kabaar-950">{current.title}</h3>
              <p className="relative mt-2 max-w-lg text-kabaar-800/85">{current.text}</p>

              <div className="relative mt-8 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200/80 bg-red-50/80 px-4 py-3">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-red-700">
                    <X size={14} />
                    Old way
                  </p>
                  <p className="mt-1 text-sm text-red-900/80">{current.street}</p>
                </div>
                <div className="rounded-xl border border-kabaar-300 bg-kabaar-700 px-4 py-3 text-white">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-kabaar-100">
                    <Check size={14} />
                    Kabaarwala
                  </p>
                  <p className="mt-1 text-sm text-kabaar-50">{current.us}</p>
                </div>
              </div>

              <a
                href="#compare"
                className="relative mt-6 inline-flex items-center gap-2 text-sm font-semibold text-kabaar-700 hover:text-kabaar-900"
              >
                Full street kabari comparison
                <ArrowRight size={16} />
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </AnimatedSection>
  )
}