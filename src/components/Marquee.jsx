import { useShopStore } from '../store/shopStore'

export default function Marquee() {
  const items = useShopStore((s) => s.marquee)
  const show = useShopStore((s) => s.appearance.showMarquee)
  if (!show || !items.length) return null

  const doubled = [...items, ...items]

  return (
    <div className="relative w-full overflow-hidden bg-ink-card border-y border-gold-deep/20 py-4">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center mx-8 flex-shrink-0">
            <span className="eyebrow gold-text font-medium">{item}</span>
            <span className="mx-8 text-gold-deep/40">✦</span>
          </div>
        ))}
      </div>
    </div>
  )
}
