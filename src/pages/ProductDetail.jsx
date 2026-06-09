import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, MessageCircle, Heart, Shield, Truck, Award } from 'lucide-react'
import { useShopStore } from '../store/shopStore'
import ProductCard from '../components/ProductCard'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const products = useShopStore((s) => s.products)
  const shop = useShopStore((s) => s.shop)
  const product = products.find((p) => p.id === id)
  const [activeImg, setActiveImg] = useState(0)
  const [liked, setLiked] = useState(false)

  if (!product) {
    return (
      <div className="pt-36 px-6 text-center min-h-screen">
        <p className="font-display text-3xl gold-text italic mb-4">Piece not found</p>
        <button
          onClick={() => navigate('/products')}
          className="btn-outline-gold mt-6"
        >
          Back to Collection
        </button>
      </div>
    )
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
  const waLink = `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(
    `Hello, I'm interested in the ${product.name} (Ref: ${product.id}). Please share more details.`
  )}`

  return (
    <div className="pt-36 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Back */}
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-cream/60 hover:text-gold-light transition mb-10 eyebrow text-[0.7rem]"
        >
          <ArrowLeft size={14} />
          Back to Collection
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative aspect-square bg-ink-card border border-gold-deep/20 overflow-hidden group">
              {product.images[activeImg] ? (
                <img
                  src={product.images[activeImg]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gold-deep/40 eyebrow">
                  No image available
                </div>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-3 mt-4">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`w-20 h-20 border overflow-hidden transition-all ${
                      activeImg === i ? 'border-gold-main' : 'border-gold-deep/20 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Info side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col justify-center"
          >
            <div className="eyebrow mb-3">
              {product.category} · Ref. {product.id.toUpperCase()}
            </div>

            <h1 className="font-display text-4xl md:text-5xl gold-text italic leading-tight mb-6">
              {product.name}
            </h1>

            <div className="gold-divider mb-6" />

            <p className="text-cream/70 leading-relaxed mb-8">{product.description}</p>

            {/* Specs */}
            <div className="grid grid-cols-3 gap-4 mb-10">
              <div className="border border-gold-deep/20 p-4 text-center">
                <div className="eyebrow text-[0.6rem] mb-2">Material</div>
                <div className="font-display text-lg text-cream">{product.material}</div>
              </div>
              <div className="border border-gold-deep/20 p-4 text-center">
                <div className="eyebrow text-[0.6rem] mb-2">Weight</div>
                <div className="font-display text-lg text-cream">{product.weight}g</div>
              </div>
              <div className="border border-gold-deep/20 p-4 text-center">
                <div className="eyebrow text-[0.6rem] mb-2">Purity</div>
                <div className="font-display text-sm text-cream">{product.purity}</div>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-end justify-between mb-10">
              <div>
                <div className="eyebrow text-[0.65rem] mb-2">Investment</div>
                <div className="font-display text-5xl gold-text">
                  ${product.price.toLocaleString()}
                </div>
              </div>
              <button
                onClick={() => setLiked(!liked)}
                className="w-12 h-12 border border-gold-deep/30 flex items-center justify-center hover:border-gold-main transition"
                aria-label="Wishlist"
              >
                <Heart
                  size={16}
                  className={liked ? 'fill-gold-main text-gold-main' : 'text-gold-main/70'}
                />
              </button>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold inline-flex items-center justify-center gap-3 flex-1"
              >
                <MessageCircle size={14} />
                Enquire via WhatsApp
              </a>
              <Link to="/contact" className="btn-outline-gold flex-1 text-center">
                Request Visit
              </Link>
            </div>

            {/* Guarantees */}
            <div className="border-t border-gold-deep/20 pt-6 grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center text-center gap-2">
                <Shield className="text-gold-main" size={20} />
                <span className="eyebrow text-[0.55rem]">Lifetime Warranty</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Truck className="text-gold-main" size={20} />
                <span className="eyebrow text-[0.55rem]">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Award className="text-gold-main" size={20} />
                <span className="eyebrow text-[0.55rem]">Certified Gold</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-32">
            <div className="text-center mb-12">
              <span className="eyebrow">You May Also Love</span>
              <h2 className="font-display text-4xl gold-text italic mt-3">Companion Pieces</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
