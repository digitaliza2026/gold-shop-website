import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useShopStore } from '../store/shopStore'
import CountUp from '../components/CountUp'

export default function About() {
  const about = useShopStore((s) => s.about)
  const shop = useShopStore((s) => s.shop)

  const slider = about.aboutSlider || []
  const showSlider = about.showAboutSlider !== false && slider.length > 0
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (current >= slider.length && slider.length > 0) setCurrent(0)
  }, [slider.length])

  useEffect(() => {
    if (!showSlider || paused) return
    const id = setInterval(() => setCurrent((c) => (c + 1) % slider.length), 4000)
    return () => clearInterval(id)
  }, [showSlider, paused, slider.length])

  return (
    <div className="pt-36 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="w-12 h-px bg-gold-main" />
            <span className="eyebrow">The Atelier</span>
            <span className="w-12 h-px bg-gold-main" />
          </div>
          <h1 className="font-display text-5xl md:text-7xl gold-text italic leading-tight">
            {about.title}
          </h1>
        </motion.div>

        {/* Body */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-cream/80 leading-loose font-light text-lg">
              {about.paragraph1}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="text-cream/80 leading-loose font-light text-lg">
              {about.paragraph2}
            </p>
          </motion.div>
        </div>

        {/* Image Slider */}
        {showSlider && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-24 relative w-full overflow-hidden border border-gold-deep/40 shadow-[0_0_24px_rgba(201,168,76,0.15)]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="aspect-video w-full relative">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current}
                  src={slider[current]}
                  alt={`Atelier slide ${current + 1}`}
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                />
              </AnimatePresence>

              {/* Prev */}
              <button
                onClick={() => setCurrent((c) => (c - 1 + slider.length) % slider.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 border border-gold-deep/50 text-gold-light flex items-center justify-center hover:bg-black/70 transition-all duration-200"
                aria-label="Previous slide"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Next */}
              <button
                onClick={() => setCurrent((c) => (c + 1) % slider.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 border border-gold-deep/50 text-gold-light flex items-center justify-center hover:bg-black/70 transition-all duration-200"
                aria-label="Next slide"
              >
                <ChevronRight size={20} />
              </button>

              {/* Dots */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                {slider.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === current ? 'w-5 bg-gold-main' : 'w-2 bg-gold-deep/50'
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Stats */}
        <div className="relative py-20 border-y border-gold-deep/20">
          <div className="ambient-glow left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-50" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative">
            {about.stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="text-center"
              >
                <div className="font-display text-5xl md:text-6xl gold-text mb-3">
                  <CountUp end={stat.value} />
                </div>
                <div className="eyebrow text-[0.65rem]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              num: '01',
              title: 'Ethical Sourcing',
              text: 'Every gram of gold traceable to certified responsible refineries.'
            },
            {
              num: '02',
              title: 'Hand-Finished',
              text: 'No machinery on final polish — only the patience of human hands.'
            },
            {
              num: '03',
              title: 'Lifetime Service',
              text: "Free polishing and resizing for the lifetime of every piece we craft."
            }
          ].map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass-card p-8 hover:border-gold-main/60 transition-all duration-500 group"
            >
              <div className="font-display text-5xl gold-text mb-4 opacity-60 group-hover:opacity-100 transition">
                {v.num}
              </div>
              <h3 className="font-display text-2xl text-cream mb-3">{v.title}</h3>
              <p className="text-cream/60 text-sm leading-relaxed">{v.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
