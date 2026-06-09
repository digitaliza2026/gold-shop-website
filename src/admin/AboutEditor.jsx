import { useState } from 'react'
import { useShopStore } from '../store/shopStore'
import { PageHeader, Field, Card, SaveToast } from './AdminUI'
import ImageUploader from './ImageUploader'

export default function AboutEditor() {
  const about = useShopStore((s) => s.about)
  const updateAbout = useShopStore((s) => s.updateAbout)
  const updateStat = useShopStore((s) => s.updateStat)
  const updateAboutSlider = useShopStore((s) => s.updateAboutSlider)
  const toggleAboutSlider = useShopStore((s) => s.toggleAboutSlider)
  const [saved, setSaved] = useState(false)

  const set = (k, v) => {
    updateAbout({ [k]: v })
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  return (
    <div className="max-w-4xl">
      <PageHeader
        title="About Page"
        description="The story behind the brand and your headline statistics."
      />

      <Card className="mb-6">
        <Field label="Page Title">
          <input
            className="luxe-input"
            value={about.title}
            onChange={(e) => set('title', e.target.value)}
          />
        </Field>
        <Field label="First Paragraph">
          <textarea
            className="luxe-input"
            rows={5}
            value={about.paragraph1}
            onChange={(e) => set('paragraph1', e.target.value)}
          />
        </Field>
        <Field label="Second Paragraph">
          <textarea
            className="luxe-input"
            rows={5}
            value={about.paragraph2}
            onChange={(e) => set('paragraph2', e.target.value)}
          />
        </Field>
      </Card>

      <Card>
        <h3 className="eyebrow mb-5">Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {about.stats.map((stat, i) => (
            <div key={i} className="bg-ink-soft border border-gold-deep/20 p-4">
              <Field label="Label">
                <input
                  className="luxe-input"
                  value={stat.label}
                  onChange={(e) => {
                    updateStat(i, { label: e.target.value })
                    setSaved(true)
                    setTimeout(() => setSaved(false), 1500)
                  }}
                />
              </Field>
              <Field label="Number">
                <input
                  type="number"
                  className="luxe-input"
                  value={stat.value}
                  onChange={(e) => {
                    updateStat(i, { value: Number(e.target.value) })
                    setSaved(true)
                    setTimeout(() => setSaved(false), 1500)
                  }}
                />
              </Field>
            </div>
          ))}
        </div>
      </Card>

      <Card className="mt-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="eyebrow">Image Slider</h3>
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <span className="text-xs text-cream/60">Show slider</span>
            <input
              type="checkbox"
              checked={about.showAboutSlider !== false}
              onChange={(e) => {
                toggleAboutSlider(e.target.checked)
                setSaved(true)
                setTimeout(() => setSaved(false), 1500)
              }}
              className="accent-gold-main w-4 h-4"
            />
          </label>
        </div>

        <div className="flex flex-col gap-4">
          {(about.aboutSlider || []).map((url, i) => (
            <div key={i} className="relative border border-gold-deep/20 p-3">
              <button
                onClick={() => {
                  const next = (about.aboutSlider || []).filter((_, j) => j !== i)
                  updateAboutSlider(next)
                  setSaved(true)
                  setTimeout(() => setSaved(false), 1500)
                }}
                className="absolute top-2 right-2 px-2 py-1 border border-red-400/30 text-red-400/70 hover:border-red-400 hover:text-red-400 transition text-xs eyebrow z-10"
                aria-label="Remove image"
              >
                Remove
              </button>
              <ImageUploader
                value={url}
                onChange={(v) => {
                  const next = [...(about.aboutSlider || [])]
                  next[i] = v
                  updateAboutSlider(next)
                  setSaved(true)
                  setTimeout(() => setSaved(false), 1500)
                }}
                aspectClass="aspect-[16/9]"
              />
            </div>
          ))}
        </div>

        <button
          onClick={() => {
            updateAboutSlider([...(about.aboutSlider || []), ''])
          }}
          className="btn-outline-gold text-xs mt-4"
        >
          + Add Image
        </button>
      </Card>

      <SaveToast visible={saved} />
    </div>
  )
}
