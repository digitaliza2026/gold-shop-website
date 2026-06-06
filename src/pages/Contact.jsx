import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react'
import { useShopStore } from '../store/shopStore'

export default function Contact() {
  const shop = useShopStore((s) => s.shop)
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    // In a real app you'd POST to a backend. Here we open WhatsApp.
    const text = `Hello ${shop.name},%0A%0AName: ${form.name}%0APhone: ${form.phone}%0A%0A${form.message}`
    window.open(`https://wa.me/${shop.whatsapp}?text=${text}`, '_blank')
    setSent(true)
    setForm({ name: '', phone: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="w-12 h-px bg-gold-main" />
            <span className="eyebrow">Get in Touch</span>
            <span className="w-12 h-px bg-gold-main" />
          </div>
          <h1 className="font-display text-5xl md:text-7xl gold-text italic">
            Visit Our Atelier
          </h1>
          <p className="text-cream/60 mt-6 max-w-xl mx-auto">
            Step into our private workshop, or reach us by phone, WhatsApp or email.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div className="glass-card p-8">
              <span className="eyebrow mb-6 block">Our Locations</span>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold-main/40 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-gold-main" size={16} />
                  </div>
                  <div>
                    <div className="text-xs eyebrow mb-1">Address</div>
                    <p className="text-cream/80">{shop.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold-main/40 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-gold-main" size={16} />
                  </div>
                  <div>
                    <div className="text-xs eyebrow mb-1">Phone</div>
                    <a href={`tel:${shop.phone}`} className="text-cream/80 hover:text-gold-light">
                      {shop.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold-main/40 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-gold-main" size={16} />
                  </div>
                  <div>
                    <div className="text-xs eyebrow mb-1">Email</div>
                    <a href={`mailto:${shop.email}`} className="text-cream/80 hover:text-gold-light">
                      {shop.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold-main/40 flex items-center justify-center flex-shrink-0">
                    <Clock className="text-gold-main" size={16} />
                  </div>
                  <div>
                    <div className="text-xs eyebrow mb-1">Hours</div>
                    <p className="text-cream/80">{shop.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Maps */}
            {shop.mapsEmbed ? (
              <div
                className="aspect-video border border-gold-deep/30 overflow-hidden"
                dangerouslySetInnerHTML={{ __html: shop.mapsEmbed }}
              />
            ) : (
              <div className="aspect-video border border-gold-deep/30 bg-ink-card flex items-center justify-center">
                <div className="text-center px-6">
                  <MapPin className="text-gold-main mx-auto mb-3" size={32} />
                  <p className="eyebrow text-[0.65rem] text-cream/40">Map embed available in admin panel</p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <form onSubmit={submit} className="glass-card p-8">
              <span className="eyebrow mb-6 block">Send a Message</span>

              <div className="space-y-5">
                <div>
                  <label className="eyebrow text-[0.6rem] text-cream/60 mb-2 block">Your Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="luxe-input"
                    placeholder="Aïcha Bennani"
                  />
                </div>

                <div>
                  <label className="eyebrow text-[0.6rem] text-cream/60 mb-2 block">Phone</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="luxe-input"
                    placeholder="+212 ..."
                  />
                </div>

                <div>
                  <label className="eyebrow text-[0.6rem] text-cream/60 mb-2 block">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="luxe-input"
                    placeholder="I'd love to enquire about..."
                  />
                </div>

                <button type="submit" className="btn-gold w-full inline-flex items-center justify-center gap-3">
                  <Send size={14} />
                  Send via WhatsApp
                </button>

                {sent && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="eyebrow text-[0.65rem] text-gold-light text-center"
                  >
                    ✦ Opening WhatsApp...
                  </motion.p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
