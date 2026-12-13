import { motion } from 'framer-motion'
import { MOTTO } from '../config/site'
import { AppStoreBadgeRow } from './AppStoreBadges'
import { SOCIAL_ICON_LINKS } from './SocialIcons'

export default function AppSocialBar() {
  return (
    <section className="border-t border-kabaar-200 bg-kabaar-100/60 py-14 sm:py-16" aria-labelledby="app-social-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-kabaar-600 text-sm font-semibold uppercase tracking-wider">{MOTTO}</p>
            <h2 id="app-social-heading" className="font-display mt-2 text-2xl font-bold text-kabaar-950 sm:text-3xl">
              Download our mobile app
            </h2>
            <p className="mt-3 max-w-md text-kabaar-800/75">
              Book pickups, check today&apos;s rates, and track your payment — on Play Store and App Store.
            </p>
            <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <AppStoreBadgeRow className="mt-6" />
            </motion.div>
          </div>

          <div>
            <p className="font-semibold text-kabaar-900">Follow Kabaarwala</p>
            <p className="mt-1 text-sm text-kabaar-700/80">Rate updates, tips & pickup slots on social media.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {SOCIAL_ICON_LINKS.map(({ id, href, label, Icon }) => (
                <motion.a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  whileHover={{ scale: 1.06, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-kabaar-300 bg-white text-kabaar-800 shadow-sm transition hover:border-kabaar-600 hover:bg-kabaar-700 hover:text-white"
                >
                  <Icon size={22} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}