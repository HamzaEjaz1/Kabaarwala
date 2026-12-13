import { motion, useScroll, useTransform } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { WHATSAPP_DISPLAY } from '../data/rates'
import { whatsappUrl } from '../utils/whatsapp'

const links = [
  { href: '/#how', label: 'How it works' },
  { href: '/#rates', label: 'Rates' },
  { href: '/areas', label: 'Areas', route: true },
  { href: '/#business', label: 'For businesses' },
  { href: '/#faq', label: 'FAQ' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  const bg = useTransform(scrollY, [0, 80], ['rgba(240,253,244,0)', 'rgba(240,253,244,0.92)'])
  const shadow = useTransform(scrollY, [0, 80], ['0 0 0 transparent', '0 4px 24px rgba(20,83,45,0.08)'])

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 border-b border-kabaar-200/40 backdrop-blur-md"
      style={{ backgroundColor: bg, boxShadow: shadow }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="font-display group flex items-baseline gap-0.5 text-lg font-bold tracking-tight">
          <span className="text-kabaar-800">Kabaar</span>
          <span className="text-kabaar-600">wala</span>
          <span className="text-earth-600 text-sm font-semibold">.online</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) =>
            l.route ? (
              <Link
                key={l.href}
                to={l.href}
                className="text-kabaar-800/80 hover:text-kabaar-700 text-sm font-medium transition-colors"
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.href}
                href={l.href}
                className="text-kabaar-800/80 hover:text-kabaar-700 text-sm font-medium transition-colors"
              >
                {l.label}
              </a>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={whatsappUrl('Hi, I want to book a scrap pickup.', 'header')}
            target="_blank"
            rel="noreferrer"
            className="text-kabaar-700 hover:text-kabaar-900 text-sm font-medium"
          >
            {WHATSAPP_DISPLAY}
          </a>
          <a
            href="/#book"
            className="rounded-full bg-kabaar-700 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-kabaar-700/25 transition hover:bg-kabaar-800 hover:shadow-kabaar-800/30"
          >
            Book pickup
          </a>
        </div>

        <button
          type="button"
          className="text-kabaar-800 md:hidden rounded-lg p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <motion.nav
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="border-kabaar-200 bg-kabaar-50 border-t px-4 py-4 md:hidden"
        >
          {links.map((l) =>
            l.route ? (
              <Link
                key={l.href}
                to={l.href}
                className="text-kabaar-800 block py-2 font-medium"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.href}
                href={l.href}
                className="text-kabaar-800 block py-2 font-medium"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ),
          )}
          <a href="/#book" className="mt-3 block w-full rounded-full bg-kabaar-700 py-3 text-center font-semibold text-white">
            Book pickup
          </a>
        </motion.nav>
      )}
    </motion.header>
  )
}