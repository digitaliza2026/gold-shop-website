import { useState } from 'react'
import { useShopStore } from '../store/shopStore'
import { PageHeader, Card, Toggle, SaveToast } from './AdminUI'

export default function Appearance() {
  const appearance = useShopStore((s) => s.appearance)
  const updateAppearance = useShopStore((s) => s.updateAppearance)
  const [saved, setSaved] = useState(false)

  const set = (k, v) => {
    updateAppearance({ [k]: v })
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  return (
    <div className="max-w-3xl">
      <PageHeader
        title="Appearance"
        description="Toggle visual flourishes site-wide."
      />

      <Card>
        <h3 className="eyebrow mb-5">Effects</h3>
        <div className="space-y-3">
          <Toggle
            checked={appearance.showParticles}
            onChange={(v) => set('showParticles', v)}
            label="Gold particle dust on hero"
          />
          <Toggle
            checked={appearance.showAnimations}
            onChange={(v) => set('showAnimations', v)}
            label="Scroll & entrance animations"
          />
          <Toggle
            checked={appearance.showMarquee}
            onChange={(v) => set('showMarquee', v)}
            label="Marquee strip"
          />
          <Toggle
            checked={appearance.showGallery}
            onChange={(v) => set('showGallery', v)}
            label="Gallery section on homepage"
          />
        </div>
      </Card>

      <SaveToast visible={saved} />
    </div>
  )
}
