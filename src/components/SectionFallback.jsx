export default function SectionFallback({ height = 'min-h-[280px]' }) {
  return (
    <div className={`${height} animate-pulse rounded-2xl bg-kabaar-100/60 mx-auto max-w-6xl my-12`} aria-hidden />
  )
}