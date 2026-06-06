import { Link } from 'react-router-dom'
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react'
import { useShopStore } from '../store/shopStore'
import Logo from './Logo'

export default function Footer() {
  const shop = useShopStore((s) => s.shop)
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-ink-card border-t border-gold-deep/20 pt-20 pb-8 mt-20">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="bg-ink-rich px-6 py-2 border border-gold-deep/30 rounded-full">
          <span className="eyebrow gold-text">✦  Maison d'Or  ✦</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <Logo size={40} />
            <span className="font-display text-2xl gold-text">{shop.name}</span>
          </div>
          <p className="text-cream/60 text-sm leading-relaxed max-w-xs">
            {shop.tagline}
          </p>
          <div className="flex gap-4 mt-6">
            {shop.instagram && (
              <a
                href={shop.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gold-deep/30 rounded-full flex items-center justify-center text-gold-main hover:bg-gold-main hover:text-ink-rich transition-all"
              >
                <Instagram size={16} />
              </a>
            )}
            {shop.facebook && (
              <a
                href={shop.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gold-deep/30 rounded-full flex items-center justify-center text-gold-main hover:bg-gold-main hover:text-ink-rich transition-all"
              >
                <Facebook size={16} />
              </a>
            )}
          </div>
        </div>

        {/* Nav */}
        <div>
          <div className="eyebrow mb-5">Explore</div>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="text-cream/70 hover:text-gold-light transition">Home</Link></li>
            <li><Link to="/products" className="text-cream/70 hover:text-gold-light transition">Collection</Link></li>
            <li><Link to="/about" className="text-cream/70 hover:text-gold-light transition">Atelier</Link></li>
            <li><Link to="/contact" className="text-cream/70 hover:text-gold-light transition">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div className="eyebrow mb-5">Visit Us</div>
          <ul className="space-y-3 text-sm text-cream/70">
            <li className="flex items-start gap-2">
              <MapPin size={14} className="text-gold-main mt-1 flex-shrink-0" />
              <span>{shop.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-gold-main flex-shrink-0" />
              <a href={`tel:${shop.phone}`} className="hover:text-gold-light">{shop.phone}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} className="text-gold-main flex-shrink-0" />
              <a href={`mailto:${shop.email}`} className="hover:text-gold-light">{shop.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="gold-divider max-w-7xl mx-auto my-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row justify-between items-center gap-3">
        <p className="text-xs text-cream/40 tracking-wider">
          © {year} {shop.name}. All rights reserved.
        </p>
        <p className="text-xs text-cream/40 tracking-wider">
          Crafted with reverence in Fes.
        </p>
      </div>
    </footer>
  )
}
