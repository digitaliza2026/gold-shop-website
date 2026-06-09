import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Filter, X } from 'lucide-react'
import { useShopStore } from '../store/shopStore'
import ProductCard from '../components/ProductCard'
import SectionTitle from '../components/SectionTitle'

const MATERIALS = ['All', '18K', '22K', 'Platinum', 'Diamond']

export default function Products() {
  const products = useShopStore((s) => s.products)
  const categories = useShopStore((s) => s.categories.filter((c) => c.visible))
  const [searchParams, setSearchParams] = useSearchParams()

  const [category, setCategory] = useState(searchParams.get('category') || 'all')
  const [material, setMaterial] = useState('All')
  const [maxPrice, setMaxPrice] = useState(15000)
  const [showFilters, setShowFilters] = useState(false)
  const [visibleCount, setVisibleCount] = useState(5)

  useEffect(() => {
    setCategory(searchParams.get('category') || 'all')
  }, [searchParams])

  useEffect(() => {
    setVisibleCount(5)
  }, [category, material, maxPrice])

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false
      if (material !== 'All' && p.material !== material) return false
      if (p.price > maxPrice) return false
      return p.inStock
    })
  }, [products, category, material, maxPrice])

  const visibleProducts = filtered.slice(0, visibleCount)
  const hasMore = filtered.length > visibleCount

  return (
    <div className="pt-44 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="The Collection"
          title="All Creations"
          subtitle={`Browse our entire archive — ${products.length} pieces, each one hand-finished in Fes.`}
        />

        {/* Filter bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-12 items-stretch md:items-center justify-between">
          {/* Category pills */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => {
                setCategory('all')
                setSearchParams({})
              }}
              className={`eyebrow text-[0.65rem] px-4 py-2 border transition-all ${
                category === 'all'
                  ? 'border-gold-main bg-gold-main/10 text-gold-light'
                  : 'border-gold-deep/30 text-cream/60 hover:border-gold-main hover:text-gold-light'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setCategory(cat.id)
                  setSearchParams({ category: cat.id })
                }}
                className={`eyebrow text-[0.65rem] px-4 py-2 border transition-all ${
                  category === cat.id
                    ? 'border-gold-main bg-gold-main/10 text-gold-light'
                    : 'border-gold-deep/30 text-cream/60 hover:border-gold-main hover:text-gold-light'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="eyebrow text-[0.65rem] px-4 py-2 border border-gold-deep/30 text-gold-light flex items-center gap-2 hover:border-gold-main transition"
          >
            {showFilters ? <X size={14} /> : <Filter size={14} />}
            {showFilters ? 'Hide Filters' : 'Filters'}
          </button>
        </div>

        {/* Advanced filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-10"
            >
              <div className="glass-card p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <div className="eyebrow mb-4">Material</div>
                  <div className="flex flex-wrap gap-2">
                    {MATERIALS.map((m) => (
                      <button
                        key={m}
                        onClick={() => setMaterial(m)}
                        className={`text-xs px-3 py-1.5 border transition-all ${
                          material === m
                            ? 'border-gold-main bg-gold-main/10 text-gold-light'
                            : 'border-gold-deep/30 text-cream/60 hover:border-gold-main'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="eyebrow mb-4 flex justify-between">
                    <span>Max Price</span>
                    <span className="gold-text">${maxPrice.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="15000"
                    step="100"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-gold-main"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Result count */}
        <p className="text-xs text-cream/40 mb-8 eyebrow">
          {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
        </p>

        {/* Grid */}
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key={`${category}-${material}-${maxPrice}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              {visibleProducts.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <ProductCard product={p} index={i} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="font-display text-2xl gold-text italic mb-4">
                No pieces match your selection
              </p>
              <p className="text-cream/50 text-sm">
                Try widening your filters or contact our atelier for a bespoke creation.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Show More */}
        {hasMore && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setVisibleCount((c) => c + 5)}
              className="eyebrow text-[0.7rem] px-8 py-3 border border-gold-main text-gold-light hover:bg-gold-main/10 transition-all duration-300"
            >
              Show More
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
