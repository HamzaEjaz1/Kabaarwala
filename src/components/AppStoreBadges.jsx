import { APP_LINKS } from '../config/site'

const badgeClass =
  'inline-block h-11 w-auto transition duration-200 hover:scale-[1.03] hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-kabaar-500 focus-visible:ring-offset-2 sm:h-[52px]'

export function PlayStoreBadge({ compact = false }) {
  const h = compact ? 40 : 52
  return (
    <a
      href={APP_LINKS.playStore}
      target="_blank"
      rel="noreferrer noopener"
      className={badgeClass}
      style={{ height: h }}
      aria-label="Get it on Google Play"
    >
      <img
        src="/badges/google-play.svg"
        alt=""
        width={180}
        height={53}
        className="h-full w-auto drop-shadow-md"
        loading="lazy"
        decoding="async"
      />
    </a>
  )
}

export function AppStoreBadge({ compact = false }) {
  const h = compact ? 40 : 52
  return (
    <a
      href={APP_LINKS.appStore}
      target="_blank"
      rel="noreferrer noopener"
      className={badgeClass}
      style={{ height: h }}
      aria-label="Download on the App Store"
    >
      <img
        src="/badges/app-store.svg"
        alt=""
        width={180}
        height={53}
        className="h-full w-auto drop-shadow-md"
        loading="lazy"
        decoding="async"
      />
    </a>
  )
}

export function AppStoreBadgeRow({ compact = false, className = '' }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`.trim()}>
      <PlayStoreBadge compact={compact} />
      <AppStoreBadge compact={compact} />
    </div>
  )
}