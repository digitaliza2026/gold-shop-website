import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit3, Trash2, Star, X, Save, Search } from 'lucide-react'
import { useShopStore } from '../store/shopStore'
import { PageHeader, Field, Card, Toggle, SaveToast } from './AdminUI'
import ImageUploader from './ImageUploader'

const MATERIALS = ['18K', '22K', 'Platinum', 'Diamond']

const empty = {
  name: '',
  category: 'rings',
  material: '22K',
  weight: 0,
  purity: '',
  price: 0,
  description: '',
  images: [],
  featured: false,
  inStock: true
}

export default function ProductsManager() {
  const products = useShopStore((s) => s.products)
  const categories = useShopStore((s) => s.categories)
  const addProduct = useShopStore((s) => s.addProduct)
  const updateProduct = useShopStore((s) => s.updateProduct)
  const removeProduct = useShopStore((s) => s.removeProduct)

  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(empty)
  const [search, setSearch] = useState('')
  const [saved, setSaved] = useState(false)

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  const open = (product = null) => {
    if (product) {
      setEditing(product.id)
      setForm({ ...product })
    } else {
      setEditing('new')
      setForm({ ...empty })
    }
  }

  const close = () => {
    setEditing(null)
    setForm(empty)
  }

  const save = () => {
    if (!form.name.trim()) return alert('Name is required')
    if (editing === 'new') addProduct(form)
    else updateProduct(editing, form)
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
    close()
  }

  const updateImageAt = (i, url) => {
    const next = [...form.images]
    next[i] = url
    setForm({ ...form, images: next })
  }

  const addImageSlot = () => {
    if (form.images.length < 5) {
      setForm({ ...form, images: [...form.images, ''] })
    }
  }

  const removeImage = (i) => {
    setForm({ ...form, images: form.images.filter((_, idx) => idx !== i) })
  }

  return (
    <div>
      <PageHeader
        title="Products"
        description={`${products.length} pieces in your collection.`}
      />

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gold-main" size={14} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="luxe-input pl-10"
          />
        </div>
        <button onClick={() => open()} className="btn-gold inline-flex items-center justify-center gap-2">
          <Plus size={14} />
          Add Product
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="bg-ink-card border border-gold-deep/20 hover:border-gold-main/50 transition group"
          >
            <div className="aspect-[4/3] bg-ink-soft border-b border-gold-deep/20 overflow-hidden relative">
              {p.images?.[0] ? (
                <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gold-deep/40 text-xs eyebrow">
                  No image
                </div>
              )}
              {p.featured && (
                <Star className="absolute top-2 right-2 fill-gold-main text-gold-main" size={16} />
              )}
            </div>
            <div className="p-4">
              <div className="font-display text-lg text-cream truncate">{p.name}</div>
              <div className="text-xs text-cream/40 mt-1">
                {p.material} · ${p.price.toLocaleString()}
              </div>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => open(p)}
                  className="flex-1 text-xs eyebrow border border-gold-deep/30 py-2 hover:border-gold-main text-gold-light transition inline-flex items-center justify-center gap-1"
                >
                  <Edit3 size={12} /> Edit
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Delete "${p.name}"?`)) removeProduct(p.id)
                  }}
                  className="text-xs eyebrow border border-red-400/30 py-2 px-3 hover:border-red-400 text-red-400/80 transition"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-full text-center py-16">
            <p className="font-display text-2xl gold-text italic">No products found</p>
            <p className="text-cream/40 text-sm mt-2">Try a different search or add one.</p>
          </div>
        )}
      </div>

      {/* Edit / Add modal */}
      <AnimatePresence>
        {editing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start md:items-center justify-center overflow-y-auto p-4"
            onClick={close}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-ink-card border border-gold-main/30 max-w-2xl w-full p-6 md:p-8 my-8"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-3xl gold-text italic">
                  {editing === 'new' ? 'Add Product' : 'Edit Product'}
                </h2>
                <button onClick={close} className="text-cream/50 hover:text-gold-light">
                  <X size={20} />
                </button>
              </div>

              <Field label="Name">
                <input
                  className="luxe-input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </Field>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Category">
                  <select
                    className="luxe-input"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id} className="bg-ink-rich">
                        {c.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Material">
                  <select
                    className="luxe-input"
                    value={form.material}
                    onChange={(e) => setForm({ ...form, material: e.target.value })}
                  >
                    {MATERIALS.map((m) => (
                      <option key={m} value={m} className="bg-ink-rich">{m}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Weight (grams)">
                  <input
                    type="number"
                    step="0.1"
                    className="luxe-input"
                    value={form.weight}
                    onChange={(e) => setForm({ ...form, weight: Number(e.target.value) })}
                  />
                </Field>
                <Field label="Price (USD)">
                  <input
                    type="number"
                    className="luxe-input"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                  />
                </Field>
              </div>

              <Field label="Purity / Specs" hint="e.g. 18K Gold · 0.75ct">
                <input
                  className="luxe-input"
                  value={form.purity}
                  onChange={(e) => setForm({ ...form, purity: e.target.value })}
                />
              </Field>

              <Field label="Description">
                <textarea
                  className="luxe-input"
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </Field>

              <Field label="Images (up to 5)" hint="Upload files or paste URLs">
                <div className="space-y-3">
                  {form.images.map((img, i) => (
                    <div key={i} className="relative border border-gold-deep/20 p-3">
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        className="absolute top-2 right-2 px-2 py-1 border border-red-400/30 text-red-400/80 hover:border-red-400 text-xs eyebrow z-10"
                      >
                        Remove
                      </button>
                      <ImageUploader
                        value={img}
                        onChange={(v) => updateImageAt(i, v)}
                        aspectClass="aspect-square"
                      />
                    </div>
                  ))}
                  {form.images.length < 5 && (
                    <button
                      onClick={addImageSlot}
                      type="button"
                      className="eyebrow text-[0.65rem] text-gold-light hover:underline"
                    >
                      + Add image slot
                    </button>
                  )}
                </div>
              </Field>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                <Toggle
                  checked={form.featured}
                  onChange={(v) => setForm({ ...form, featured: v })}
                  label="Featured on homepage"
                />
                <Toggle
                  checked={form.inStock}
                  onChange={(v) => setForm({ ...form, inStock: v })}
                  label="In stock"
                />
              </div>

              <div className="flex gap-3">
                <button onClick={save} className="btn-gold inline-flex items-center justify-center gap-2 flex-1">
                  <Save size={14} />
                  Save Product
                </button>
                <button onClick={close} className="btn-outline-gold">Cancel</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <SaveToast visible={saved} />
    </div>
  )
}
