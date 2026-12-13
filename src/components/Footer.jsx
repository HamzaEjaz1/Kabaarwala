import { Link } from 'react-router-dom'
import { MOTTO } from '../config/site'
import { WHATSAPP_DISPLAY } from '../data/rates'
import { whatsappUrl } from '../utils/whatsapp'
import { AppStoreBadgeRow } from './AppStoreBadges'
import { SOCIAL_ICON_LINKS } from './SocialIcons'

const company = [
  { href: '/#how', label: 'How it works' },
  { href: '/#rates', label: 'Rates' },
  { href: '/areas', label: 'Islamabad areas', route: true },
  { href: '/#business', label: 'For businesses' },
  { href: '/#faq', label: 'FAQ' },
]

const buy = [
  { href: '/#buy', label: 'Raddi and cardboard' },
  { href: '/#buy', label: 'Metals' },
  { href: '/#buy', label: 'Plastic' },
  { href: '/#buy', label: 'E-waste and appliances' },
]

export default function Footer() {
  return (
    <footer className="border-t border-kabaar-200 bg-kabaar-950 text-kabaar-200">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          <div>
            <p className="font-display text-xl font-bold text-white">
              Kabaar<span className="text-kabaar-400">wala</span>
              <span className="text-earth-500 text-base">.online</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-kabaar-400">
              {MOTTO}. Pakistan ka apna online kabaria — fair rates, digital weighing, doorstep pickup.
            </p>
            <div className="mt-4 flex gap-2">
              {SOCIAL_ICON_LINKS.map(({ id, href, label, Icon }) => (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-kabaar-800 text-kabaar-400 transition hover:border-kabaar-500 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="font-semibold text-white">Company</p>
            <ul className="mt-3 space-y-2 text-sm">
              {company.map((l) => (
                <li key={l.label}>
                  {l.route ? (
                    <Link to={l.href} className="hover:text-white">
                      {l.label}
                    </Link>
                  ) : (
                    <a href={l.href} className="hover:text-white">
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white">We buy</p>
            <ul className="mt-3 space-y-2 text-sm">
              {buy.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white">Contact</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                WhatsApp:{' '}
                <a href={whatsappUrl('Hi, I want to sell scrap.', 'footer')} className="text-kabaar-300 hover:text-white">
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>D-12 Markaz, Islamabad</li>
              <li>Pickups 9 am to 7 pm, Mon to Sat</li>
            </ul>
          </div>
          <div id="download-app" className="sm:col-span-2 xl:col-span-1">
            <p className="font-semibold text-white">Mobile app</p>
            <p className="mt-2 text-sm text-kabaar-400">Download our app — book pickups &amp; check rates on the go.</p>
            <AppStoreBadgeRow compact className="mt-4" />
          </div>
        </div>
        <p className="mt-12 border-t border-kabaar-800 pt-8 text-center text-xs text-kabaar-500">
          © 2026 Kabaarwala.online. All rights reserved. Scrap rates on this site are indicative — final payout based on weighing.
        </p>
      </div>
    </footer>
  )
}