import { motion } from 'framer-motion'
import { Clock, Star, Truck, Users } from 'lucide-react'
import { SOCIAL_PROOF } from '../config/site'

const stats = [
  { icon: Truck, label: 'Pickups done', value: SOCIAL_PROOF.pickupsCompleted },
  { icon: Star, label: 'Average rating', value: SOCIAL_PROOF.avgRating },
  { icon: Users, label: 'Happy sellers', value: SOCIAL_PROOF.reviewCount },
  { icon: Clock, label: 'WhatsApp reply', value: `~${SOCIAL_PROOF.responseMins} min` },
]

export default function SocialProof() {
  return (
    <section className="border-b border-kabaar-200/80 bg-white py-6" aria-label="Customer trust highlights">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 sm:grid-cols-4 sm:px-6">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="flex items-center gap-3 rounded-xl border border-kabaar-100 bg-kabaar-50/50 px-3 py-3"
          >
            <s.icon className="text-kabaar-600 shrink-0" size={22} aria-hidden />
            <div>
              <p className="font-display text-lg font-bold leading-none text-kabaar-900">{s.value}</p>
              <p className="mt-1 text-xs text-kabaar-600">{s.label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}