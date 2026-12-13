import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useState } from 'react'
import { TESTIMONIALS } from '../config/site'
import { AnimatedSection } from './AnimatedSection'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const t = TESTIMONIALS[index]

  function next() {
    setIndex((i) => (i + 1) % TESTIMONIALS.length)
  }
  function prev() {
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  return (
    <AnimatedSection className="py-16 sm:py-20" id="reviews" aria-labelledby="reviews-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="reviews-heading" className="font-display text-center text-2xl font-bold text-kabaar-950 sm:text-3xl">
          Sellers in Islamabad trust us
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-center text-sm text-kabaar-700/80">
          Real feedback from homes and shops — honest weight and quick payment.
        </p>

        <div className="relative mx-auto mt-10 max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.article
              key={index}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              className="rounded-2xl border border-kabaar-200 bg-white p-8 shadow-lg shadow-kabaar-900/5"
              itemScope
              itemType="https://schema.org/Review"
            >
              <Quote className="text-kabaar-300 mb-4" size={32} aria-hidden />
              <p className="text-lg leading-relaxed text-kabaar-900" itemProp="reviewBody">
                &ldquo;{t.text}&rdquo;
              </p>
              <footer className="mt-6 flex items-center justify-between gap-4">
                <div>
                  <cite className="font-display not-italic font-bold text-kabaar-800" itemProp="author">
                    {t.name}
                  </cite>
                  <p className="text-sm text-kabaar-600">{t.area}</p>
                </div>
                <p className="text-amber-500 text-sm font-semibold" aria-label={`${t.stars} out of 5 stars`}>
                  {'★'.repeat(t.stars)}
                </p>
              </footer>
            </motion.article>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={prev}
              className="rounded-full border border-kabaar-200 p-2 text-kabaar-700 hover:bg-kabaar-50"
              aria-label="Previous review"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to review ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-kabaar-600' : 'w-2 bg-kabaar-300'}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              className="rounded-full border border-kabaar-200 p-2 text-kabaar-700 hover:bg-kabaar-50"
              aria-label="Next review"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}