import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Check, ChevronRight, MessageCircle, Minus, Plus, Receipt, ShoppingBag } from 'lucide-react'
import { lazy, Suspense, useCallback, useMemo, useState } from 'react'
import { MOTTO } from '../config/site'
import { useBag } from '../context/BagContext'
import { whatsappUrl, quoteMessage } from '../utils/whatsapp'
import { SCRAP_ORBIT_ITEMS } from './three/scrapData'

const ScrapOrbitScene = lazy(() => import('./three/ScrapOrbitScene'))

const FLOW = ['Scrap', 'Pickup', 'Weigh', 'Paid']

function SceneLoader() {
  return (
    <div
      className="flex h-[260px] w-full items-center justify-center rounded-3xl border border-kabaar-200 bg-kabaar-50 sm:h-[300px]"
      aria-label="Loading 3D preview"
    >
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-kabaar-300 border-t-kabaar-700" />
    </div>
  )
}

function ParallaxGlow() {
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const x = useSpring(useTransform(mx, [0, 1], [-24, 24]), { stiffness: 50, damping: 20 })
  const y = useSpring(useTransform(my, [0, 1], [-16, 16]), { stiffness: 50, damping: 20 })

  return (
    <div className="pointer-events-none absolute inset-0">
      <motion.div className="absolute -right-32 top-16 h-80 w-80 rounded-full bg-kabaar-300/25 blur-3xl" style={{ x, y }} />
      <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-sun-300/30 blur-3xl" aria-hidden />
      <div
        className="pointer-events-auto absolute inset-0"
        aria-hidden
        onMouseMove={(e) => {
          mx.set(e.clientX / window.innerWidth)
          my.set(e.clientY / window.innerHeight)
        }}
      />
    </div>
  )
}

export default function Hero() {
  const [selectedId, setSelectedId] = useState(SCRAP_ORBIT_ITEMS[0].id)
  const [demoKg, setDemoKg] = useState(12)
  const [quoteOpen, setQuoteOpen] = useState(true)
  const [addedPulse, setAddedPulse] = useState(false)
  const [spinBoost, setSpinBoost] = useState(0)
  const { addItem, items } = useBag()

  const selected = useMemo(() => SCRAP_ORBIT_ITEMS.find((i) => i.id === selectedId) ?? SCRAP_ORBIT_ITEMS[0], [selectedId])
  const estimate = selected.rateNum * demoKg
  const inBag = items.some((i) => i.id === selected.id)

  const pickScrap = useCallback((item) => {
    setSelectedId(item.id)
    setSpinBoost(1)
    setQuoteOpen(true)
    window.setTimeout(() => setSpinBoost(0), 1200)
  }, [])

  function addToBag() {
    addItem(selected.id, selected.title.replace(' & ', ' and '))
    setAddedPulse(true)
    window.setTimeout(() => setAddedPulse(false), 600)
  }

  return (
    <section className="relative overflow-hidden pt-28 pb-10 sm:pt-32 sm:pb-14" aria-labelledby="hero-heading">
      <ParallaxGlow />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <motion.div
              className="inline-flex items-center gap-2 rounded-full border border-sun-400/90 bg-gradient-to-r from-white to-sun-50 px-3.5 py-1 shadow-sm shadow-sun-200/50 backdrop-blur"
              animate={{ boxShadow: ['0 0 0 rgba(250,204,21,0)', '0 0 22px rgba(250,204,21,0.35)', '0 0 0 rgba(250,204,21,0)'] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Receipt size={14} className="text-sun-600" />
              <span className="font-display bg-gradient-to-r from-kabaar-800 via-kabaar-600 to-sun-600 bg-clip-text text-xs font-bold tracking-widest text-transparent uppercase sm:text-sm">
                {MOTTO}
              </span>
            </motion.div>

            <h1 id="hero-heading" className="font-display mt-4 text-4xl font-extrabold leading-[1.08] text-kabaar-950 sm:text-[2.75rem]">
              <span className="block text-kabaar-800" dir="rtl" lang="ur">
                پورا تول، پورا مول
              </span>
            </h1>
            <p className="mt-3 text-lg font-medium text-kabaar-800/85 sm:text-xl">
              Free pickup · honest weighing · today&apos;s rate · cash in hand.
            </p>
            <p className="mt-2 max-w-md text-sm text-kabaar-700/75">
              Islamabad&apos;s kabaria. Sell raddi &amp; scrap from home — no haggling.
            </p>

            <a
              href="#how"
              className="mt-5 flex flex-wrap items-center gap-1 text-sm font-semibold text-kabaar-700 transition hover:text-kabaar-900"
            >
              {FLOW.map((step, i) => (
                <span key={step} className="inline-flex items-center gap-1">
                  <span className="rounded-md bg-gradient-to-r from-kabaar-100 to-sun-100 px-2 py-0.5 ring-1 ring-sun-200/80">{step}</span>
                  {i < FLOW.length - 1 && <ChevronRight size={14} className="text-sun-500" />}
                </span>
              ))}
            </a>

            <div className="mt-7 flex flex-wrap gap-2.5">
              <a
                href="#book"
                className="group inline-flex items-center gap-2 rounded-full bg-kabaar-700 px-6 py-3 font-semibold text-white shadow-lg shadow-kabaar-700/25 ring-2 ring-sun-400/70 ring-offset-2 ring-offset-kabaar-50 hover:bg-kabaar-800"
              >
                Book pickup
                <ArrowRight size={17} className="transition group-hover:translate-x-0.5" />
              </a>
              <a
                href={whatsappUrl('Hi! I want to sell scrap in Islamabad.', 'hero_cta')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-sun-400 bg-sun-50 px-6 py-3 font-semibold text-kabaar-900"
              >
                <MessageCircle size={17} />
                WhatsApp
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-xs font-medium">
              <a href="#rates" className="rounded-full border border-sun-300 bg-white/80 px-3 py-1.5 text-kabaar-800 hover:bg-sun-50">
                Rates
              </a>
              <a href="#trust" className="rounded-full border border-sun-300 bg-white/80 px-3 py-1.5 text-kabaar-800 hover:bg-sun-50">
                Why trust us
              </a>
              <a href="#how" className="rounded-full border border-sun-300 bg-white/80 px-3 py-1.5 text-kabaar-800 hover:bg-sun-50">
                How it works
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.12 }}
            className="space-y-2.5"
          >
            <Suspense fallback={<SceneLoader />}>
              <ScrapOrbitScene selectedId={selectedId} onSelectItem={pickScrap} spinBoost={spinBoost} />
            </Suspense>

            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {SCRAP_ORBIT_ITEMS.map((item) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => pickScrap(item)}
                  whileTap={{ scale: 0.96 }}
                  className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-semibold sm:text-xs ${
                    selectedId === item.id ? 'border-transparent text-white shadow' : 'border-kabaar-200 bg-white text-kabaar-800'
                  }`}
                  style={selectedId === item.id ? { backgroundColor: item.color } : undefined}
                >
                  {item.emoji} {item.title}
                </motion.button>
              ))}
            </div>

            <div className="rounded-2xl border border-kabaar-200 bg-white shadow-md">
              <button
                type="button"
                onClick={() => setQuoteOpen((o) => !o)}
                className="flex w-full items-center justify-between px-4 py-3 text-left"
              >
                <span className="font-display text-sm font-bold text-kabaar-900">
                  Quick quote · {selected.emoji} {selected.title}
                </span>
                <span className="font-display text-lg font-bold text-kabaar-700">Rs {estimate.toLocaleString('en-PK')}</span>
              </button>
              <AnimatePresence>
                {quoteOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-t border-kabaar-100 px-4 pb-4"
                  >
                    <motion.div animate={addedPulse ? { scale: [1, 1.01, 1] } : {}} className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setDemoKg((k) => Math.max(1, k - 1))}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-kabaar-200"
                        aria-label="Less kg"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="min-w-[3rem] text-center font-bold tabular-nums">{demoKg} kg</span>
                      <button
                        type="button"
                        onClick={() => setDemoKg((k) => k + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-kabaar-200"
                        aria-label="More kg"
                      >
                        <Plus size={14} />
                      </button>
                      <span className="text-kabaar-600 ml-auto text-xs">{selected.rate}</span>
                    </motion.div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={addToBag}
                        className="inline-flex items-center gap-1.5 rounded-full bg-kabaar-700 px-3.5 py-2 text-xs font-semibold text-white"
                      >
                        <ShoppingBag size={14} />
                        Add to bag
                        {inBag && <Check size={14} />}
                      </button>
                      <a
                        href={whatsappUrl(quoteMessage({ item: selected.title, kg: demoKg, estimate }), 'hero_estimate')}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-kabaar-400 px-3.5 py-2 text-xs font-semibold text-kabaar-800"
                      >
                        <MessageCircle size={14} />
                        WhatsApp quote
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}