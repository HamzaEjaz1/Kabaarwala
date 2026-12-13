import { motion } from 'framer-motion'
import { Calendar, Scale, Wallet } from 'lucide-react'
import { AnimatedSection, Stagger, StaggerItem } from './AnimatedSection'

const steps = [
  {
    n: '1',
    icon: Calendar,
    title: 'Book a pickup',
    text: 'Use the form or WhatsApp. Tell us what you have and choose a time slot that suits you.',
  },
  {
    n: '2',
    icon: Scale,
    title: 'We weigh in front of you',
    text: 'A uniformed, ID-carrying rider arrives and weighs everything on a digital scale you can see.',
  },
  {
    n: '3',
    icon: Wallet,
    title: 'Get paid instantly',
    text: 'Cash, JazzCash, Easypaisa or bank transfer, on the spot, with a receipt on WhatsApp.',
  },
]

export default function Steps() {
  return (
    <AnimatedSection className="py-20 sm:py-28" id="how">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-kabaar-600 text-center text-sm font-semibold uppercase tracking-wider">Teen asaan steps</p>
        <h2 className="font-display mt-3 text-center text-3xl font-bold text-kabaar-950 sm:text-4xl">
          From booking to payment in under a day
        </h2>

        <Stagger className="relative mt-16 grid gap-8 md:grid-cols-3">
          <div className="pointer-events-none absolute left-0 right-0 top-14 hidden h-0.5 bg-gradient-to-r from-transparent via-kabaar-300 to-transparent md:block" />
          {steps.map((s, i) => (
            <StaggerItem key={s.n}>
              <StepCard s={s} index={i} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </AnimatedSection>
  )
}

function StepCard({ s, index }) {
  const Icon = s.icon
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="relative rounded-2xl border border-kabaar-200 bg-white p-8 text-center shadow-sm"
    >
      <motion.span
        className="font-display absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-kabaar-700 text-lg font-bold text-white shadow-lg"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 + index * 0.15, type: 'spring' }}
      >
        {s.n}
      </motion.span>
      <span className="mx-auto mt-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-kabaar-100 text-kabaar-700">
        <Icon size={26} />
      </span>
      <h3 className="font-display mt-5 text-xl font-bold text-kabaar-900">{s.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-kabaar-800/70">{s.text}</p>
    </motion.div>
  )
}