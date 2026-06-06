import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useShopStore } from '../store/shopStore'
import Logo from './Logo'

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Collection' },
  { to: '/about', label: 'Atelier' },
  { to: '/contact', label: 'Contact' }
]

export default function Navbar() {
  const shop = useShopStore((s) => s.shop)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ink-rich/85 backdrop-blur-lg border-b border-gold-deep/20 py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <Logo size={36} className="group-hover:rotate-12 transition-transform duration-500" />
          <div>
            <div className="font-display text-xl md:text-2xl gold-text leading-none">
              {shop.name}
            </div>
            <div className="eyebrow text-[0.55rem] mt-1 text-gold-deep/70 hidden sm:block">
              Fine Jewellery
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              className={({ isActive }) =>
                `relative eyebrow text-[0.7rem] transition-colors duration-300 ${
                  isActive ? 'text-gold-light' : 'text-cream/70 hover:text-gold-light'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {n.label}
                  <span
                    className={`absolute -bottom-2 left-1/2 -translate-x-1/2 h-px bg-gold-main transition-all duration-500 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-4">
          <Link
            to="/admin"
            className="hidden md:inline-block text-[0.65rem] eyebrow text-gold-deep/60 hover:text-gold-light transition"
          >
            Admin
          </Link>
          <button
            className="md:hidden text-gold-light"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-ink-card/95 backdrop-blur-lg border-t border-gold-deep/20 mt-3"
          >
            <nav className="flex flex-col px-6 py-6 gap-5">
              {NAV.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.to === '/'}
                  className={({ isActive }) =>
                    `eyebrow text-sm ${isActive ? 'text-gold-light' : 'text-cream/70'}`
                  }
                >
                  {n.label}
                </NavLink>
              ))}
              <Link to="/admin" className="eyebrow text-sm text-gold-deep/70">
                Admin Panel
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
