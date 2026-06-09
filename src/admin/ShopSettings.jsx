import { useState } from 'react'
import { useShopStore } from '../store/shopStore'
import { PageHeader, Field, Card, SaveToast } from './AdminUI'
import { Download, Upload, RefreshCw, Key } from 'lucide-react'

export default function ShopSettings() {
  const shop = useShopStore((s) => s.shop)
  const updateShop = useShopStore((s) => s.updateShop)
  const auth = useShopStore((s) => s.auth)
  const changePassword = useShopStore((s) => s.changePassword)
  const exportData = useShopStore((s) => s.exportData)
  const importData = useShopStore((s) => s.importData)
  const resetToDefaults = useShopStore((s) => s.resetToDefaults)

  const [saved, setSaved] = useState(false)
  const [newPwd, setNewPwd] = useState('')
  const [pwdMsg, setPwdMsg] = useState('')

  const flash = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  const set = (key, value) => {
    updateShop({ [key]: value })
    flash()
  }

  const handleExport = () => {
    const blob = new Blob([exportData()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${shop.name.toLowerCase().replace(/\s+/g, '-')}-export-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      if (importData(ev.target.result)) {
        alert('Data imported successfully! Refresh to see changes.')
      } else {
        alert('Invalid JSON file.')
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="max-w-4xl">
      <PageHeader
        title="Shop Settings"
        description="Brand identity, contact information & social links."
      />

      <Card className="mb-6">
        <h3 className="eyebrow mb-5">Brand</h3>
        <Field label="Shop Name">
          <input
            className="luxe-input"
            value={shop.name}
            onChange={(e) => set('name', e.target.value)}
          />
        </Field>
        <Field label="Tagline">
          <input
            className="luxe-input"
            value={shop.tagline}
            onChange={(e) => set('tagline', e.target.value)}
          />
        </Field>
        <Field label="Logo URL (optional)" hint="Leave empty to use the default crown logo">
          <input
            className="luxe-input"
            value={shop.logo}
            onChange={(e) => set('logo', e.target.value)}
            placeholder="https://..."
          />
        </Field>
      </Card>

      <Card className="mb-6">
        <h3 className="eyebrow mb-5">Contact</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Phone">
            <input
              className="luxe-input"
              value={shop.phone}
              onChange={(e) => set('phone', e.target.value)}
            />
          </Field>
          <Field label="WhatsApp" hint="Digits only — e.g. 212661234567">
            <input
              className="luxe-input"
              value={shop.whatsapp}
              onChange={(e) => set('whatsapp', e.target.value)}
            />
          </Field>
          <Field label="Email">
            <input
              className="luxe-input"
              value={shop.email}
              onChange={(e) => set('email', e.target.value)}
            />
          </Field>
          <Field label="Opening Hours">
            <input
              className="luxe-input"
              value={shop.hours}
              onChange={(e) => set('hours', e.target.value)}
            />
          </Field>
        </div>
        <Field label="Address">
          <textarea
            className="luxe-input"
            rows={2}
            value={shop.address}
            onChange={(e) => set('address', e.target.value)}
          />
        </Field>
      </Card>

      <Card className="mb-6">
        <h3 className="eyebrow mb-5">Social</h3>
        <Field label="Instagram URL">
          <input
            className="luxe-input"
            value={shop.instagram}
            onChange={(e) => set('instagram', e.target.value)}
          />
        </Field>
        <Field label="Facebook URL">
          <input
            className="luxe-input"
            value={shop.facebook}
            onChange={(e) => set('facebook', e.target.value)}
          />
        </Field>
        <Field label="TikTok URL">
          <input
            className="luxe-input"
            value={shop.tiktok}
            onChange={(e) => set('tiktok', e.target.value)}
          />
        </Field>
        <Field label="Google Maps URL" hint="Direct link to your Google Maps location (used in the social speed-dial)">
          <input
            className="luxe-input"
            value={shop.mapsUrl || ''}
            onChange={(e) => set('mapsUrl', e.target.value)}
            placeholder="https://maps.google.com/?q=..."
          />
        </Field>
        <Field label="Google Maps Embed Code" hint="Paste the iframe code from Google Maps share">
          <textarea
            className="luxe-input"
            rows={3}
            value={shop.mapsEmbed}
            onChange={(e) => set('mapsEmbed', e.target.value)}
            placeholder='<iframe src="..." ></iframe>'
          />
        </Field>
      </Card>

      <Card className="mb-6">
        <h3 className="eyebrow mb-5 flex items-center gap-2">
          <Key size={14} /> Security
        </h3>
        <Field label="Change Admin Password">
          <div className="flex gap-2">
            <input
              type="password"
              className="luxe-input"
              value={newPwd}
              onChange={(e) => setNewPwd(e.target.value)}
              placeholder="New password"
            />
            <button
              type="button"
              onClick={() => {
                if (newPwd.length >= 4) {
                  changePassword(newPwd)
                  setNewPwd('')
                  setPwdMsg('Password updated ✓')
                  setTimeout(() => setPwdMsg(''), 3000)
                } else {
                  setPwdMsg('Min 4 characters')
                  setTimeout(() => setPwdMsg(''), 3000)
                }
              }}
              className="btn-outline-gold whitespace-nowrap"
            >
              Update
            </button>
          </div>
          {pwdMsg && <p className="text-xs text-gold-light mt-2 eyebrow">{pwdMsg}</p>}
        </Field>
      </Card>

      <Card>
        <h3 className="eyebrow mb-5">Data Management</h3>
        <div className="flex flex-col sm:flex-row gap-3">
          <button onClick={handleExport} className="btn-outline-gold inline-flex items-center gap-2">
            <Download size={14} />
            Export Data
          </button>
          <label className="btn-outline-gold inline-flex items-center gap-2 cursor-pointer">
            <Upload size={14} />
            Import Data
            <input type="file" accept=".json" onChange={handleImport} className="hidden" />
          </label>
          <button
            onClick={() => {
              if (confirm('Reset all data to defaults? This cannot be undone.')) {
                resetToDefaults()
                alert('Reset complete. Refresh to see changes.')
              }
            }}
            className="btn-outline-gold inline-flex items-center gap-2 ml-auto text-red-400/80 border-red-400/30 hover:border-red-400"
          >
            <RefreshCw size={14} />
            Reset to Defaults
          </button>
        </div>
      </Card>

      <SaveToast visible={saved} />
    </div>
  )
}
