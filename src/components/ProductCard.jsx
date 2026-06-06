import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Eye } from 'lucide-react'
import { useState } from 'react'

export default function ProductCard({ product, index = 0 }) {
  const [liked, setLiked] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: (index % 6) * 0.08, ease: 'easeOut' }}
      className="group relative"
    >
      <Link to={`/products/${product.id}`} className="block">
        {/* Image */}
        <div className="relative aspect-[4/5] overflow-hidden bg-ink-card border border-gold-deep/20 group-hover:border-gold-main/60 transition-all duration-500">
          {product.images?.[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gold-deep/40 text-xs eyebrow">
              No image
            </div>
          )}

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-rich via-ink-rich/20 to-transparent opacity-60" />

          {/* Material badge */}
          <div className="absolute top-4 left-4">
            <span className="eyebrow text-[0.6rem] gold-text bg-ink-rich/80 backdrop-blur px-2.5 py-1 border border-gold-deep/30">
              {product.material}
            </span>
          </div>

          {/* Wishlist */}
          <button
            onClick={(e) => {
              e.preventDefault()
              setLiked(!liked)
            }}
            className="absolute top-4 right-4 w-9 h-9 bg-ink-rich/80 backdrop-blur border border-gold-deep/30 flex items-center justify-center transition-all hover:border-gold-light"
            aria-label="Wishlist"
          >
            <Heart
              size={14}
              className={`transition-all ${
                liked ? 'fill-gold-main text-gold-main scale-110' : 'text-gold-main/70'
              }`}
            />
          </button>

          {/* Hover overlay with View */}
          <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
            <div className="bg-gradient-to-t from-ink-rich via-ink-rich/95 to-ink-rich/0 px-5 py-5">
              <div className="flex items-center justify-center gap-2 text-gold-light">
                <Eye size={14} />
                <span className="eyebrow text-[0.65rem]">View Details</span>
              </div>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="pt-5 px-1">
          <h3 className="font-display text-lg text-cream group-hover:text-gold-light transition-colors duration-300">
            {product.name}
          </h3>
          <div className="flex items-end justify-between mt-2">
            <p className="text-xs text-cream/50 italic">{product.purity}</p>
            <p className="font-display text-lg gold-text font-medium">
              ${product.price.toLocaleString()}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
