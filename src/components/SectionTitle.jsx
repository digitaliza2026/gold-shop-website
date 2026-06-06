import { motion } from 'framer-motion'

export default function SectionTitle({ eyebrow, title, subtitle, align = 'center' }) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className={`flex flex-col gap-4 mb-14 ${alignment}`}
    >
      {eyebrow && (
        <div className="flex items-center gap-3">
          <span className="w-8 h-px bg-gold-main" />
          <span className="eyebrow">{eyebrow}</span>
          <span className="w-8 h-px bg-gold-main" />
        </div>
      )}
      <h2 className="font-display text-4xl md:text-5xl lg:text-6xl gold-text leading-tight max-w-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="text-cream/60 max-w-xl text-sm md:text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
