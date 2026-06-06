import { useState } from 'react'
import { Plus, Trash2, Edit3 } from 'lucide-react'
import { useShopStore } from '../store/shopStore'
import { PageHeader, Field, Card, Toggle, SaveToast } from './AdminUI'

export default function CategoriesManager() {
  const categories = useShopStore((s) => s.categories)
  const addCategory = useShopStore((s) => s.addCategory)
  const updateCategory = useShopStore((s) => s.updateCategory)
  const removeCategory = useShopStore((s) => s.removeCategory)
  const [newCat, setNewCat] = useState({ name: '', image: '' })
  const [saved, setSaved] = useState(false)

  const flash = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  const add = () => {
    if (!newCat.name.trim()) return
    addCategory({ ...newCat, id: newCat.name.toLowerCase().replace(/\s+/g, '-') })
    setNewCat({ name: '', image: '' })
    flash()
  }

  return (
    <div className="max-w-4xl">
      <PageHeader
        title="Categories"
        description="Organise your collection into discoverable categories."
      />

      <Card className="mb-6">
        <h3 className="eyebrow mb-5">Add New Category</h3>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr_auto] gap-3">
          <input
            className="luxe-input"
            placeholder="Name (e.g. Earrings)"
            value={newCat.name}
            onChange={(e) => setNewCat({ ...newCat, name: e.target.value })}
          />
          <input
            className="luxe-input"
            placeholder="Image URL"
            value={newCat.image}
            onChange={(e) => setNewCat({ ...newCat, image: e.target.value })}
          />
          <button onClick={add} className="btn-gold inline-flex items-center gap-2">
            <Plus size={14} /> Add
          </button>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((cat) => (
          <Card key={cat.id}>
            <div className="flex gap-4">
              <div className="w-24 h-24 bg-ink-soft border border-gold-deep/30 flex-shrink-0 overflow-hidden">
                {cat.image && <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />}
              </div>
              <div className="flex-1 min-w-0">
                <Field label="Name">
                  <input
                    className="luxe-input"
                    value={cat.name}
                    onChange={(e) => {
                      updateCategory(cat.id, { name: e.target.value })
                      flash()
                    }}
                  />
                </Field>
                <Field label="Image URL">
                  <input
                    className="luxe-input"
                    value={cat.image}
                    onChange={(e) => {
                      updateCategory(cat.id, { image: e.target.value })
                      flash()
                    }}
                  />
                </Field>
                <div className="flex items-center gap-3 mt-3">
                  <Toggle
                    checked={cat.visible}
                    onChange={(v) => {
                      updateCategory(cat.id, { visible: v })
                      flash()
                    }}
                    label="Visible on storefront"
                  />
                  <button
                    onClick={() => {
                      if (confirm(`Delete "${cat.name}"?`)) removeCategory(cat.id)
                    }}
                    className="px-3 py-2 border border-red-400/30 text-red-400/80 hover:border-red-400 transition"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <SaveToast visible={saved} />
    </div>
  )
}
