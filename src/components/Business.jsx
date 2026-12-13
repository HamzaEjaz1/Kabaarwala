import { motion } from 'framer-motion'
import {
  Award,
  Building2,
  CalendarClock,
  FileCheck,
  Handshake,
  Shield,
  TrendingUp,
  Users,
} from 'lucide-react'
import { useState } from 'react'
import { whatsappUrl } from '../utils/whatsapp'
import { AnimatedSection, Stagger, StaggerItem } from './AnimatedSection'

const perks = [
  {
    icon: CalendarClock,
    title: 'Weekend corporate rounds',
    text: 'Fixed Saturday or Sunday slots — ideal for offices that collect paper, cardboard & scrap through the week.',
  },
  {
    icon: TrendingUp,
    title: 'B2B volume rates',
    text: 'Better per-kg pricing for banks, IT parks, retail chains and factories with regular waste.',
  },
  {
    icon: FileCheck,
    title: 'Recycling certificates',
    text: 'Monthly statements and recycling records for CSR, ISO and green reporting.',
  },
  {
    icon: Shield,
    title: 'Secure disposal',
    text: 'Confidential paper, e-waste and batteries handled with care and documented pickup.',
  },
  {
    icon: Users,
    title: 'Dedicated account contact',
    text: 'One WhatsApp line for your facility team — no chasing different kabaris.',
  },
  {
    icon: Handshake,
    title: 'Open for collaboration',
    text: 'We partner with corporates, NGOs and waste programs across Islamabad — let’s design a plan together.',
  },
]

const sectors = ['Corporate offices', 'Banks & finance', 'Retail & malls', 'Hospitals', 'Schools', 'Factories']

export default function Business() {
  const [kg, setKg] = useState(300)
  const monthly = Math.round(kg * 45)
  const treesYear = ((kg * 12) / 1000) * 17

  const b2bMessage = [
    'Assalam o Alaikum! We are interested in B2B collaboration with Kabaarwala.',
    '',
    'Organisation type: Corporate / office / factory',
    'Estimated weekly waste (paper, cardboard, scrap): ___ kg',
    'Preferred pickup: Weekend (Sat/Sun)',
    'Location in Islamabad: ___',
    '',
    'Please share bulk rates and a proposed schedule.',
  ].join('\n')

  return (
    <AnimatedSection className="relative overflow-hidden bg-kabaar-100/80 py-20 sm:py-28" id="business">
      <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-kabaar-300/25 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-kabaar-300/60 bg-gradient-to-br from-kabaar-800 to-kabaar-950 p-6 text-white shadow-xl sm:p-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap items-start justify-between gap-6"
          >
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-kabaar-100">
                <Building2 size={14} />
                B2B &amp; corporate
              </p>
              <h2 className="font-display mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                Open for B2B collaboration
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-kabaar-100/90">
                Running a <strong className="font-semibold text-white">corporate office, bank, hospital or factory</strong>?
                We buy your paper, cardboard, plastic and metal waste on a{' '}
                <strong className="font-semibold text-white">fixed weekend schedule</strong> — weighed on site, paid at
                agreed rates, with records your compliance team can use.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-sm">
              <p className="text-kabaar-200 text-xs font-semibold uppercase tracking-wider">Typical slot</p>
              <p className="font-display mt-1 text-2xl font-bold">Every weekend</p>
              <p className="mt-1 text-sm text-kabaar-100/80">Saturday or Sunday — your choice</p>
            </div>
          </motion.div>

          <div className="mt-6 flex flex-wrap gap-2">
            {sectors.map((s) => (
              <span key={s} className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-kabaar-50">
                {s}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappUrl(b2bMessage, 'b2b_collab')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-kabaar-900 shadow-lg transition hover:bg-kabaar-50"
            >
              <Handshake size={18} />
              Start B2B collaboration
            </a>
            <a
              href={whatsappUrl('I want a Kabaarwala business account for regular scrap pickup.', 'business')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              <Award size={18} />
              Request business account
            </a>
          </div>
        </div>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-2">
          <div>
            <p className="text-kabaar-600 text-sm font-semibold uppercase tracking-wider">Estimate your returns</p>
            <h3 className="font-display mt-2 text-2xl font-bold text-kabaar-950">Monthly corporate paper &amp; cardboard</h3>
            <p className="mt-2 text-kabaar-800/75">
              Slide to see indicative payout and environmental impact — final rates agreed per B2B contract.
            </p>

            <label className="mt-8 block">
              <span className="text-sm font-semibold text-kabaar-800">
                Volume per month: <span className="text-kabaar-700">{kg} kg</span>
              </span>
              <input
                type="range"
                min={50}
                max={5000}
                step={50}
                value={kg}
                onChange={(e) => setKg(Number(e.target.value))}
                className="mt-3 w-full accent-kabaar-600"
              />
            </label>

            <motion.div layout className="mt-8 rounded-2xl border border-kabaar-200 bg-white p-6 shadow-lg">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-kabaar-500">Est. monthly payout</p>
                  <motion.p
                    key={monthly}
                    className="font-display mt-1 text-3xl font-bold text-kabaar-800"
                    initial={{ opacity: 0.5 }}
                    animate={{ opacity: 1 }}
                  >
                    Rs {monthly.toLocaleString('en-PK')}
                  </motion.p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-kabaar-500">Trees saved / year, approx.</p>
                  <motion.p key={treesYear} className="font-display mt-1 text-3xl font-bold text-kabaar-800">
                    {Math.round(treesYear)}
                  </motion.p>
                </div>
              </div>
            </motion.div>
          </div>

          <Stagger className="grid gap-4 sm:grid-cols-2">
            {perks.map((p) => (
              <StaggerItem key={p.title}>
                <motion.div
                  whileHover={{ y: -3 }}
                  className="h-full rounded-2xl border border-kabaar-200 bg-white p-5 shadow-sm"
                >
                  <p.icon className="text-kabaar-600" size={24} />
                  <h3 className="font-display mt-3 font-bold text-kabaar-900">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-kabaar-800/70">{p.text}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </AnimatedSection>
  )
}