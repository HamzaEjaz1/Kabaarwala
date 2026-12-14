import { RATE_ITEMS } from '../data/rates'

function RateChip({ item }) {
  const price =
    item.rate != null ? `Rs ${item.rate.toLocaleString('en-PK')}/kg` : item.label || 'On inspection'
  return (
    <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-sun-300/80 bg-white/95 px-4 py-2 text-sm shadow-sm ring-1 ring-kabaar-200/50">
      <span className="font-medium text-kabaar-900">{item.name}</span>
      <span className="text-sun-500">•</span>
      <span className="font-semibold text-kabaar-800">{price}</span>
    </span>
  )
}

export default function MarqueeRates() {
  const priced = RATE_ITEMS.filter((i) => i.rate != null)
  const track = [...priced, ...priced]

  return (
    <div className="border-y border-sun-300/60 bg-gradient-to-r from-kabaar-100 via-sun-100 to-kabaar-100 py-4 overflow-hidden">
      <div className="flex animate-marquee gap-4 w-max">
        {track.map((item, idx) => (
          <RateChip key={`${item.id}-${idx}`} item={item} />
        ))}
      </div>
    </div>
  )
}