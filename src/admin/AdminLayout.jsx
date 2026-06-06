import { NavLink, Outlet, Navigate, useNavigate, Link } from 'react-router-dom'
import { useState } from 'react'
import {
  LayoutDashboard,
  Store,
  Sparkles,
  Package,
  Tag,
  Type,
  FileText,
  Image as ImageIcon,
  Palette,
  LogOut,
  ExternalLink,
  Menu,
  X
} from 'lucide-react'
import { useShopStore } from '../store/shopStore'
import Logo from '../components/Logo'

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/shop', label: 'Shop Settings', icon: Store },
  { to: '/admin/hero', label: 'Hero Section', icon: Sparkles },
  { to: '/admin/products', label: 'Products', icon: Package },
  { to: '/admin/categories', label: 'Categories', icon: Tag },
  { to: '/admin/marquee', label: 'Marquee', icon: Type },
  { to: '/admin/about', label: 'About Page', icon: FileText },
  { to: '/admin/gallery', label: 'Gallery', icon: ImageIcon },
  { to: '/admin/appearance', label: 'Appearance', icon: Palette }
]

export default function AdminLayout() {
  const isLoggedIn = useShopStore((s) => s.auth.isLoggedIn)
  const logout = useShopStore((s) => s.logout)
  const shop = useShopStore((s) => s.shop)
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  if (!isLoggedIn) return <Navigate to="/admin/login" replace />

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-ink-rich flex">
      {/* Mobile menu button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 bg-ink-card border border-gold-deep/30 flex items-center justify-center text-gold-light"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-72 bg-ink-card border-r border-gold-deep/20 z-40 flex flex-col transform transition-transform duration-300 ${
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo block */}
        <div className="p-6 border-b border-gold-deep/20">
          <div className="flex items-center gap-3 mb-2">
            <Logo size={36} />
            <div>
              <div className="font-display text-xl gold-text leading-none">{shop.name}</div>
              <div className="eyebrow text-[0.55rem] mt-1 text-gold-deep/70">Admin Panel</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 no-scrollbar">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 mb-1 text-sm transition-all rounded ${
                  isActive
                    ? 'bg-gold-main/10 text-gold-light border-l-2 border-gold-main'
                    : 'text-cream/60 hover:bg-ink-soft hover:text-gold-light border-l-2 border-transparent'
                }`
              }
            >
              <n.icon size={16} />
              {n.label}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gold-deep/20 space-y-2">
          <Link
            to="/"
            target="_blank"
            className="flex items-center gap-2 text-xs eyebrow text-cream/60 hover:text-gold-light px-2 py-2 transition"
          >
            <ExternalLink size={12} />
            View Storefront
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-xs eyebrow text-cream/60 hover:text-red-400 px-2 py-2 w-full transition"
          >
            <LogOut size={12} />
            Logout
          </button>
        </div>
      </aside>

      {/* Backdrop on mobile */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/60 z-30"
        />
      )}

      {/* Main */}
      <main className="flex-1 min-w-0 p-6 lg:p-10 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}
