import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Instagram, Facebook, MapPin, Phone, Share2, X } from 'lucide-react'
import { useShopStore } from '../store/shopStore'

const ITEMS = [
  {
    key: 'whatsapp',
    Icon: MessageCircle,
    label: 'WhatsApp',
    getHref: (s) => (s.whatsapp ? `https://wa.me/${s.whatsapp}` : null),
  },
  {
    key: 'phone',
    Icon: Phone,
    label: 'Call Us',
    getHref: (s) => (s.phone ? `tel:${s.phone}` : null),
  },
  {
    key: 'instagram',
    Icon: Instagram,
    label: 'Instagram',
    getHref: (s) => s.instagram || null,
  },
  {
    key: 'facebook',
    Icon: Facebook,
    label: 'Facebook',
    getHref: (s) => s.facebook || null,
  },
  {
    key: 'maps',
    Icon: MapPin,
    label: 'Find Us',
    getHref: (s) => s.mapsUrl || null,
  },
]

export default function WhatsAppButton() {
  const shop = useShopStore((s) => s.shop)
  const [open, setOpen] = useState(false)

  const activeItems = ITEMS.filter((item) => !!item.getHref(shop))

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
      {/* Fan-out social icons */}
      <AnimatePresence>
        {open &&
          activeItems.map((item, i) => {
            const href = item.getHref(shop)
            return (
              <motion.div
                key={item.key}
                className="relative group"
                initial={{ opacity: 0, scale: 0.5, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5, y: 20 }}
                transition={{
                  type: 'spring',
                  stiffness: 400,
                  damping: 28,
                  delay: (activeItems.length - 1 - i) * 0.07,
                }}
              >
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-gold-light to-gold-deep border border-gold-light flex items-center justify-center rounded-full shadow-lg hover:scale-110 transition-transform duration-300 hover:ring-2 hover:ring-gold-light/50"
                  aria-label={item.label}
                >
                  <item.Icon className="text-ink-rich" size={20} strokeWidth={2} />
                </a>
                {/* Tooltip */}
                <span className="absolute right-14 top-1/2 -translate-y-1/2 bg-ink-card border border-gold-deep/30 text-gold-light eyebrow text-[0.6rem] px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                  {item.label}
                </span>
              </motion.div>
            )
          })}
      </AnimatePresence>

      {/* Main FAB */}
      <button
        onClick={() => setOpen((v) => !v)}
        className={`w-14 h-14 bg-gradient-to-br from-gold-light to-gold-deep border border-gold-light flex items-center justify-center rounded-full shadow-lg gold-glow-strong hover:scale-110 transition-transform duration-300 ${!open ? 'animate-float' : ''}`}
        aria-label={open ? 'Close social links' : 'Open social links'}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="x"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <X className="text-ink-rich" size={22} strokeWidth={2.5} />
            </motion.span>
          ) : (
            <motion.span
              key="share"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <Share2 className="text-ink-rich" size={22} strokeWidth={2} />
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </div>
  )
}
