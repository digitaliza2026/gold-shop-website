import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useShopStore } from '../store/shopStore'
import ParticleField from '../components/ParticleField'
import ProductCard from '../components/ProductCard'
import SectionTitle from '../components/SectionTitle'

export default function Home() {
  const hero = useShopStore((s) => s.hero)
  const shop = useShopStore((s) => s.shop)
  const categories = useShopStore((s) => s.categories.filter((c) => c.visible))
  const products = useShopStore((s) => s.products)
  const appearance = useShopStore((s) => s.appearance)
  const gallery = useShopStore((s) => s.gallery)

  const featured = products.filter((p) => p.featured).slice(0, 4)

  return (
    <div>
      {/* ─────────── HERO ─────────── */}
      <section className="relative min-h-screen flex flex-col overflow-hidden">
        {/* Background image (optional) */}
        {hero.backgroundImage && (
          <div className="absolute inset-0">
            <img
              src={hero.backgroundImage}
              alt=""
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-ink-rich/60 via-ink-rich/80 to-ink-rich" />
          </div>
        )}

        {/* Ambient glow */}
        <div className="ambient-glow left-1/4 top-1/3" />
        <div className="ambient-glow right-1/4 bottom-1/4" style={{ width: 400, height: 400 }} />

        {/* Particles */}
        {appearance.showParticles && hero.showParticles && <ParticleField density={70} />}

        {/* Spacer that clears the fixed header (navbar + marquee ≈ 136px) */}
        <div className="h-36 flex-shrink-0" />

        {/* Content — vertically centered in the remaining space */}
        <div className="flex-1 flex items-center justify-center">
          <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center justify-center gap-4 mb-8"
            >
              <span className="w-12 h-px bg-gold-main" />
              <span className="eyebrow">Est. 1987 · Fes, Morocco</span>
              <span className="w-12 h-px bg-gold-main" />
            </motion.div>

            {/* Headline */}
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[1.05] mb-8">
              {hero.headline.split(' ').map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.12, ease: 'easeOut' }}
                  className="inline-block mr-3 gold-text italic"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="text-cream/70 text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
            >
              {hero.subheadline}
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-5"
            >
              <Link to={hero.ctaLink} className="btn-gold inline-flex items-center gap-3">
                {hero.ctaText}
                <ArrowRight size={14} />
              </Link>
              <Link to="/about" className="btn-outline-gold">
                Our Story
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator — flex child, always at bottom of hero, never overlaps next section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="relative z-10 flex-shrink-0 pb-10 flex flex-col items-center gap-2"
        >
          <span className="eyebrow text-[0.6rem] text-gold-deep/70">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-gold-main to-transparent animate-gold-pulse" />
        </motion.div>
      </section>

      {/* ─────────── CATEGORIES ─────────── */}
      <section className="relative py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            eyebrow="The Collection"
            title="Crafted Categories"
            subtitle="Each piece in our atelier belongs to a lineage. Discover yours."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <Link to={`/products?category=${cat.id}`} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-ink-card border border-gold-deep/20 group-hover:border-gold-main/60 transition-all duration-500">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-rich via-ink-rich/40 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <h3 className="font-display text-3xl text-cream group-hover:gold-text transition-all duration-300">
                        {cat.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-3 text-gold-main translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                        <span className="eyebrow text-[0.6rem]">Discover</span>
                        <ArrowRight size={12} />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── FEATURED PRODUCTS ─────────── */}
      {featured.length > 0 && (
        <section className="relative py-28 px-6 bg-ink-card/40">
          <div className="ambient-glow right-0 top-1/3 opacity-50" />
          <div className="max-w-7xl mx-auto relative">
            <SectionTitle
              eyebrow="Featured"
              title="Signature Pieces"
              subtitle="Hand-selected by our master jewellers — the season's most exceptional creations."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featured.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>

            <div className="flex justify-center mt-16">
              <Link to="/products" className="btn-outline-gold inline-flex items-center gap-3">
                View Full Collection
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ─────────── GALLERY (optional) ─────────── */}
      {appearance.showGallery && gallery.length > 0 && (
        <section className="relative py-28 px-6">
          <div className="max-w-7xl mx-auto">
            <SectionTitle eyebrow="Atelier" title="The Workshop" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {gallery.map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="aspect-square overflow-hidden bg-ink-card border border-gold-deep/20"
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─────────── INVITATION BAND ─────────── */}
      <section className="relative py-28 px-6 overflow-hidden">
        <div className="ambient-glow left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="max-w-3xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow">A Private Invitation</span>
            <h2 className="font-display text-4xl md:text-6xl gold-text italic my-6 leading-tight">
              Commission a piece that will outlive us all.
            </h2>
            <p className="text-cream/60 mb-10 leading-relaxed">
              Bespoke consultations available in our Fes atelier or via private video appointment.
            </p>
            <Link to="/contact" className="btn-gold inline-flex items-center gap-3">
              Request Appointment
              <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
