import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { useShopStore } from '../store/shopStore'
import { PageHeader, Card, SaveToast } from './AdminUI'

export default function MarqueeManager() {
  const items = useShopStore((s) => s.marquee)
  const updateMarquee = useShopStore((s) => s.updateMarquee)
  const [newItem, setNewItem] = useState('')
  const [saved, setSaved] = useState(false)

  const flash = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  const add = () => {
    if (!newItem.trim()) return
    updateMarquee([...items, newItem.trim().toUpperCase()])
    setNewItem('')
    flash()
  }

  const update = (i, value) => {
    const next = [...items]
    next[i] = value
    updateMarquee(next)
    flash()
  }

  const remove = (i) => {
    updateMarquee(items.filter((_, idx) => idx !== i))
    flash()
  }

  return (
    <div className="max-w-3xl">
      <PageHeader
        title="Marquee Strip"
        description="The scrolling banner of promises above the page."
      />

      <Card className="mb-6">
        <h3 className="eyebrow mb-4">Add Item</h3>
        <div className="flex gap-3">
          <input
            className="luxe-input"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && add()}
            placeholder="FREE GIFT WRAPPING"
          />
          <button onClick={add} className="btn-gold inline-flex items-center gap-2">
            <Plus size={14} /> Add
          </button>
        </div>
      </Card>

      <Card>
        <h3 className="eyebrow mb-5">Current Items ({items.length})</h3>
        <div className="space-y-2">
          {items.map((item, i) => (
            <div key={i} className="flex gap-2">
              <input
                className="luxe-input"
                value={item}
                onChange={(e) => update(i, e.target.value)}
              />
              <button
                onClick={() => remove(i)}
                className="px-3 border border-red-400/30 text-red-400/80 hover:border-red-400 transition"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          {items.length === 0 && (
            <p className="text-cream/40 text-sm text-center py-6 eyebrow">No items yet</p>
          )}
        </div>
      </Card>

      <SaveToast visible={saved} />
    </div>
  )
}
