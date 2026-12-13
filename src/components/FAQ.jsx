import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, MessageCircle, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { FAQ_ITEMS } from '../data/rates'
import { whatsappUrl } from '../utils/whatsapp'
import { AnimatedSection } from './AnimatedSection'

export default function FAQ() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(0)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return FAQ_ITEMS
    return FAQ_ITEMS.filter((f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q))
  }, [query])

  return (
    <AnimatedSection className="bg-white py-20 sm:py-28" id="faq">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="text-kabaar-600 text-center text-sm font-semibold uppercase tracking-wider">
          Questions? Jawab haazir hain.
        </p>
        <h2 className="font-display mt-3 text-center text-3xl font-bold text-kabaar-950">Still unsure?</h2>
        <p className="mt-3 text-center text-kabaar-800/70">
          Message us on WhatsApp and a real person will reply.
        </p>

        <a
          href={whatsappUrl('I have a question about Kabaarwala pickup.', 'faq')}
          target="_blank"
          rel="noreferrer"
          className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-full border-2 border-kabaar-300 px-6 py-3 font-semibold text-kabaar-800 transition hover:bg-kabaar-50"
        >
          <MessageCircle size={18} />
          Ask on WhatsApp
        </a>

        <div className="relative mt-10">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-kabaar-400" size={18} />
          <input
            type="search"
            placeholder="Search questions, e.g. payment"
            className="w-full rounded-2xl border border-kabaar-200 bg-kabaar-50 py-4 pl-11 pr-4 text-kabaar-900 placeholder:text-kabaar-400"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <ul className="mt-6 divide-y divide-kabaar-100 rounded-2xl border border-kabaar-200 bg-kabaar-50/50">
          {filtered.map((item, i) => {
            const isOpen = open === i
            return (
              <li key={item.q}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-kabaar-900"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  {item.q}
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }}>
                    <ChevronDown className="text-kabaar-500 shrink-0" size={20} />
                  </motion.span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-4 text-sm leading-relaxed text-kabaar-800/75">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
        {filtered.length === 0 && (
          <p className="mt-4 text-center text-sm text-kabaar-600">No matches. Try WhatsApp — we&apos;re happy to help.</p>
        )}
      </div>
    </AnimatedSection>
  )
}