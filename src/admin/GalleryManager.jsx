import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { useShopStore } from '../store/shopStore'
import { PageHeader, Field, Card, SaveToast } from './AdminUI'
import ImageUploader from './ImageUploader'

export default function GalleryManager() {
  const gallery = useShopStore((s) => s.gallery)
  const addGalleryImage = useShopStore((s) => s.addGalleryImage)
  const removeGalleryImage = useShopStore((s) => s.removeGalleryImage)
  const showGallery = useShopStore((s) => s.appearance.showGallery)
  const updateAppearance = useShopStore((s) => s.updateAppearance)
  const [url, setUrl] = useState('')
  const [saved, setSaved] = useState(false)

  const flash = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  const add = () => {
    if (!url.trim()) return
    addGalleryImage(url.trim())
    setUrl('')
    flash()
  }

  return (
    <div className="max-w-4xl">
      <PageHeader
        title="Gallery"
        description="Atelier images shown on the homepage when enabled."
      />

      <Card className="mb-6">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-sm text-cream/80">Show gallery on homepage</span>
          <input
            type="checkbox"
            checked={showGallery}
            onChange={(e) => {
              updateAppearance({ showGallery: e.target.checked })
              flash()
            }}
            className="w-5 h-5 accent-gold-main"
          />
        </label>
      </Card>

      <Card className="mb-6">
        <h3 className="eyebrow mb-4">Add Image</h3>
        <ImageUploader
          value={url}
          onChange={(v) => {
            if (v?.startsWith('data:')) {
              addGalleryImage(v)
              setUrl('')
              flash()
            } else {
              setUrl(v)
            }
          }}
          aspectClass="aspect-[2/1]"
        />
        {url && !url.startsWith('data:') && (
          <button onClick={add} className="btn-gold inline-flex items-center gap-2 mt-3">
            <Plus size={14} /> Add URL
          </button>
        )}
      </Card>

      <Card>
        <h3 className="eyebrow mb-5">Current Images ({gallery.length})</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {gallery.map((img, i) => (
            <div key={i} className="relative aspect-square bg-ink-soft border border-gold-deep/20 overflow-hidden group">
              <img src={img} alt="" className="w-full h-full object-cover" />
              <button
                onClick={() => {
                  if (confirm('Remove this image?')) removeGalleryImage(i)
                }}
                className="absolute top-2 right-2 w-8 h-8 bg-ink-rich/90 border border-red-400/40 text-red-400 opacity-0 group-hover:opacity-100 transition flex items-center justify-center"
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
          {gallery.length === 0 && (
            <p className="col-span-full text-center text-cream/40 text-sm py-8 eyebrow">No images yet</p>
          )}
        </div>
      </Card>

      <SaveToast visible={saved} />
    </div>
  )
}
