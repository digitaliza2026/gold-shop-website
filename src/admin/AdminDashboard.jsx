import { Link } from 'react-router-dom'
import {
  Package,
  Tag,
  Star,
  Eye,
  ArrowRight,
  TrendingUp
} from 'lucide-react'
import { useShopStore } from '../store/shopStore'
import { PageHeader, Card } from './AdminUI'

export default function AdminDashboard() {
  const products = useShopStore((s) => s.products)
  const categories = useShopStore((s) => s.categories)
  const shop = useShopStore((s) => s.shop)

  const stats = [
    { label: 'Total Products', value: products.length, icon: Package, link: '/admin/products' },
    { label: 'Categories', value: categories.length, icon: Tag, link: '/admin/categories' },
    { label: 'Featured', value: products.filter((p) => p.featured).length, icon: Star, link: '/admin/products' },
    { label: 'In Stock', value: products.filter((p) => p.inStock).length, icon: TrendingUp, link: '/admin/products' }
  ]

  return (
    <div>
      <PageHeader
        title="Welcome back"
        description={`Managing ${shop.name} — last updated just now.`}
      />

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {stats.map((s) => (
          <Link
            key={s.label}
            to={s.link}
            className="bg-ink-card border border-gold-deep/20 p-6 hover:border-gold-main/60 transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <s.icon className="text-gold-main" size={20} />
              <ArrowRight className="text-gold-deep/40 group-hover:text-gold-main group-hover:translate-x-1 transition-all" size={14} />
            </div>
            <div className="font-display text-4xl gold-text mb-1">{s.value}</div>
            <div className="eyebrow text-[0.6rem]">{s.label}</div>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <h2 className="eyebrow mb-5">Quick Actions</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        <Link to="/admin/products" className="glass-card p-6 hover:border-gold-main/60 transition group">
          <Package className="text-gold-main mb-3" size={20} />
          <h3 className="font-display text-xl text-cream mb-2">Add a Product</h3>
          <p className="text-xs text-cream/50">Create a new piece for your collection.</p>
        </Link>
        <Link to="/admin/hero" className="glass-card p-6 hover:border-gold-main/60 transition group">
          <Eye className="text-gold-main mb-3" size={20} />
          <h3 className="font-display text-xl text-cream mb-2">Edit Hero</h3>
          <p className="text-xs text-cream/50">Update the homepage headline and CTA.</p>
        </Link>
        <Link to="/admin/shop" className="glass-card p-6 hover:border-gold-main/60 transition group">
          <Tag className="text-gold-main mb-3" size={20} />
          <h3 className="font-display text-xl text-cream mb-2">Shop Info</h3>
          <p className="text-xs text-cream/50">Phone, address, WhatsApp, social links.</p>
        </Link>
      </div>

      {/* Recent products */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl gold-text">Recent Products</h2>
          <Link to="/admin/products" className="eyebrow text-[0.65rem] text-gold-light hover:underline">
            View all →
          </Link>
        </div>
        <div className="space-y-3">
          {products.slice(0, 5).map((p) => (
            <div
              key={p.id}
              className="flex items-center gap-4 p-3 border border-gold-deep/10 hover:border-gold-main/30 transition"
            >
              <div className="w-14 h-14 bg-ink-soft border border-gold-deep/20 overflow-hidden flex-shrink-0">
                {p.images?.[0] && (
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-display text-base text-cream truncate">{p.name}</div>
                <div className="text-xs text-cream/40 mt-0.5">
                  {p.material} · ${p.price.toLocaleString()}
                </div>
              </div>
              {p.featured && <Star size={14} className="text-gold-main fill-gold-main flex-shrink-0" />}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
