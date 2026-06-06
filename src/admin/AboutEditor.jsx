import { useState } from 'react'
import { useShopStore } from '../store/shopStore'
import { PageHeader, Field, Card, SaveToast } from './AdminUI'

export default function AboutEditor() {
  const about = useShopStore((s) => s.about)
  const updateAbout = useShopStore((s) => s.updateAbout)
  const updateStat = useShopStore((s) => s.updateStat)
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

      <SaveToast visible={saved} />
    </div>
  )
}
