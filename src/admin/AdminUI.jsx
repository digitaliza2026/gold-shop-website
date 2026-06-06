export function PageHeader({ title, description }) {
  return (
    <header className="mb-10">
      <h1 className="font-display text-4xl gold-text italic mb-2">{title}</h1>
      {description && <p className="text-cream/50 text-sm">{description}</p>}
      <div className="gold-divider mt-6" />
    </header>
  )
}

export function Field({ label, children, hint }) {
  return (
    <div className="mb-5">
      <label className="eyebrow text-[0.6rem] text-cream/60 mb-2 block">{label}</label>
      {children}
      {hint && <p className="text-[0.65rem] text-cream/30 mt-1.5 italic">{hint}</p>}
    </div>
  )
}

export function Card({ children, className = '' }) {
  return (
    <div className={`bg-ink-card border border-gold-deep/20 p-6 ${className}`}>
      {children}
    </div>
  )
}

export function Toggle({ checked, onChange, label }) {
  return (
    <label className="flex items-center justify-between cursor-pointer py-3 px-4 bg-ink-soft border border-gold-deep/20 hover:border-gold-main/40 transition">
      <span className="text-sm text-cream/80">{label}</span>
      <div
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors ${
          checked ? 'bg-gold-main' : 'bg-ink-rich border border-gold-deep/40'
        }`}
      >
        <div
          className={`absolute top-0.5 w-5 h-5 rounded-full transition-transform ${
            checked ? 'translate-x-5 bg-ink-rich' : 'translate-x-0.5 bg-gold-deep'
          }`}
        />
      </div>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="sr-only" />
    </label>
  )
}

export function SaveToast({ visible }) {
  if (!visible) return null
  return (
    <div className="fixed bottom-8 right-8 bg-gradient-to-br from-gold-light to-gold-deep text-ink-rich px-5 py-3 eyebrow text-xs z-50 shadow-2xl gold-glow-strong">
      ✦ Saved
    </div>
  )
}
