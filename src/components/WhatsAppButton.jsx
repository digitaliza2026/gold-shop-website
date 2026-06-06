import { useShopStore } from '../store/shopStore'
import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
  const wa = useShopStore((s) => s.shop.whatsapp)
  if (!wa) return null

  return (
    <a
      href={`https://wa.me/${wa}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-gradient-to-br from-gold-light to-gold-deep border border-gold-light flex items-center justify-center rounded-full shadow-lg gold-glow-strong hover:scale-110 transition-transform duration-300 animate-float"
      aria-label="WhatsApp"
    >
      <MessageCircle className="text-ink-rich" size={24} strokeWidth={2} />
    </a>
  )
}
