import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-kabaar-800 via-kabaar-900 to-kabaar-950" />
      <motion.div
        className="absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-sun-400/25 blur-3xl"
        animate={{ x: [0, -30, 0], y: [0, -15, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-kabaar-400/20 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <p className="font-display text-2xl font-bold text-white sm:text-3xl" dir="rtl" lang="ur">
          گھر کا کبار، اب گھر بیٹھے بیچو۔
        </p>
        <p className="mt-2 text-kabaar-100 text-lg">Ghar ka kabaar, ab ghar baithay becho.</p>
        <p className="mt-4 text-kabaar-200">Free pickup, honest weight, instant payment.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#book"
            className="inline-flex items-center gap-2 rounded-full bg-sun-400 px-8 py-4 font-bold text-kabaar-950 shadow-xl shadow-sun-500/30 hover:bg-sun-300"
          >
            Book free pickup
            <ArrowRight size={18} />
          </a>
          <a
            href="#rates"
            className="inline-flex items-center rounded-full border-2 border-sun-300 px-8 py-4 font-bold text-sun-100"
          >
            See today&apos;s rates
          </a>
        </div>
      </div>
    </section>
  )
}