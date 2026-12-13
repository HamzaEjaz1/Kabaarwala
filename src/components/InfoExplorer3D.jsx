import { motion } from 'framer-motion'
import { useState } from 'react'
import { AnimatedSection } from './AnimatedSection'
import JourneyScene from './three/JourneyScene'
import { JOURNEY_STAGES } from './three/scrapData'

export default function InfoExplorer3D() {
  const [step, setStep] = useState(0)
  const stage = JOURNEY_STAGES[step]

  return (
    <AnimatedSection className="border-y border-kabaar-200/80 bg-white py-16 sm:py-24" id="explore">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
          >
            <p className="text-kabaar-600 text-sm font-semibold uppercase tracking-wider">3D journey</p>
            <h2 className="font-display mt-2 text-3xl font-bold text-kabaar-950 sm:text-4xl">
              See how Kabaarwala works — step by step
            </h2>
            <p className="mt-4 text-lg text-kabaar-800/75">{stage.detail}</p>
            <div className="mt-8 flex gap-2">
              {JOURNEY_STAGES.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => setStep(i)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    step === i ? 'bg-kabaar-700 text-white shadow-lg' : 'bg-kabaar-100 text-kabaar-800 hover:bg-kabaar-200'
                  }`}
                >
                  {i + 1}. {s.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <JourneyScene step={step} />
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  )
}