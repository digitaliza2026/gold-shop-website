import { motion } from 'framer-motion'
import { useShopStore } from '../store/shopStore'
import CountUp from '../components/CountUp'

export default function About() {
  const about = useShopStore((s) => s.about)
  const shop = useShopStore((s) => s.shop)

  return (
    <div className="pt-32 pb-20 px-6">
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
