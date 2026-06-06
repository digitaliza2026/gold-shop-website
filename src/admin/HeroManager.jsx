import { useState } from 'react'
import { useShopStore } from '../store/shopStore'
import { PageHeader, Field, Card, Toggle, SaveToast } from './AdminUI'

export default function HeroManager() {
  const hero = useShopStore((s) => s.hero)
  const updateHero = useShopStore((s) => s.updateHero)
  const [saved, setSaved] = useState(false)

  const set = (k, v) => {
    updateHero({ [k]: v })
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  return (
    <div className="max-w-4xl">
      <PageHeader
        title="Hero Section"
        description="The first impression — headline, sub-text and the call-to-action."
      />

      <Card className="mb-6">
        <Field label="Main Headline" hint="Shown in giant italic gold display font">
          <input
            className="luxe-input"
            value={hero.headline}
            onChange={(e) => set('headline', e.target.value)}
          />
        </Field>

        <Field label="Sub-headline">
          <textarea
            className="luxe-input"
            rows={3}
            value={hero.subheadline}
            onChange={(e) => set('subheadline', e.target.value)}
          />
        </Field>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="CTA Button Text">
            <input
              className="luxe-input"
              value={hero.ctaText}
              onChange={(e) => set('ctaText', e.target.value)}
            />
          </Field>
          <Field label="CTA Link">
            <input
              className="luxe-input"
              value={hero.ctaLink}
              onChange={(e) => set('ctaLink', e.target.value)}
              placeholder="/products"
            />
          </Field>
        </div>

        <Field label="Background Image URL (optional)" hint="Will appear faintly behind the hero text">
          <input
            className="luxe-input"
            value={hero.backgroundImage}
            onChange={(e) => set('backgroundImage', e.target.value)}
            placeholder="https://..."
          />
        </Field>
      </Card>

      <Card>
        <h3 className="eyebrow mb-5">Effects</h3>
        <Toggle
          checked={hero.showParticles}
          onChange={(v) => set('showParticles', v)}
          label="Show animated gold particles"
        />
      </Card>

      <SaveToast visible={saved} />
    </div>
  )
}
