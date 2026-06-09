import { useRef, useState } from 'react'
import { Upload, X } from 'lucide-react'

function compressImage(file, maxPx = 1200, quality = 0.82) {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        const scale = Math.min(1, maxPx / Math.max(img.width, img.height))
        const w = Math.round(img.width * scale)
        const h = Math.round(img.height * scale)
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        canvas.getContext('2d').drawImage(img, 0, 0, w, h)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.src = e.target.result
    }
    reader.readAsDataURL(file)
  })
}

/**
 * value     — current image URL or base64 data URL
 * onChange  — called with new string when image changes
 * placeholder — URL input placeholder text
 * aspectClass — Tailwind aspect-ratio class for preview (default: aspect-video)
 */
export default function ImageUploader({
  value,
  onChange,
  placeholder = 'https://...',
  aspectClass = 'aspect-video',
}) {
  const fileRef = useRef(null)
  const [loading, setLoading] = useState(false)

  const handleFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setLoading(true)
    try {
      const base64 = await compressImage(file)
      onChange(base64)
    } finally {
      setLoading(false)
      e.target.value = ''
    }
  }

  const isLocal = value?.startsWith('data:')

  return (
    <div className="space-y-2">
      {value && (
        <div className={`relative w-full ${aspectClass} bg-ink-soft border border-gold-deep/20 overflow-hidden`}>
          <img src={value} alt="" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-2 right-2 w-7 h-7 bg-ink-rich/90 border border-red-400/40 text-red-400 flex items-center justify-center hover:border-red-400 transition"
            aria-label="Remove image"
          >
            <X size={12} />
          </button>
        </div>
      )}

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-2 border border-gold-deep/40 text-gold-light text-xs eyebrow hover:border-gold-main transition whitespace-nowrap flex-shrink-0 disabled:opacity-50"
        >
          {loading ? (
            <span className="inline-block w-3.5 h-3.5 border border-gold-main/50 border-t-gold-main rounded-full animate-spin" />
          ) : (
            <Upload size={13} />
          )}
          {loading ? 'Processing…' : 'Upload'}
        </button>
        <input
          className="luxe-input flex-1 min-w-0"
          value={isLocal ? '' : (value || '')}
          onChange={(e) => onChange(e.target.value)}
          placeholder={isLocal ? '(local file — clear to enter URL)' : placeholder}
        />
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={handleFile}
        />
      </div>
    </div>
  )
}
