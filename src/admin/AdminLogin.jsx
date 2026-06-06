import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Lock } from 'lucide-react'
import { useShopStore } from '../store/shopStore'
import Logo from '../components/Logo'

export default function AdminLogin() {
  const isLoggedIn = useShopStore((s) => s.auth.isLoggedIn)
  const login = useShopStore((s) => s.login)
  const [pwd, setPwd] = useState('')
  const [error, setError] = useState('')

  if (isLoggedIn) return <Navigate to="/admin" replace />

  const submit = (e) => {
    e.preventDefault()
    if (!login(pwd)) {
      setError('Incorrect password')
      setTimeout(() => setError(''), 3000)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      <div className="ambient-glow left-1/4 top-1/4" />
      <div className="ambient-glow right-1/4 bottom-1/4" />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md"
      >
        <form onSubmit={submit} className="glass-card p-10 text-center">
          <div className="flex justify-center mb-6">
            <Logo size={56} />
          </div>
          <h1 className="font-display text-4xl gold-text italic mb-2">Admin Atelier</h1>
          <p className="text-cream/50 text-sm mb-8">Enter your master key to continue</p>

          <div className="relative mb-4">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-main" size={16} />
            <input
              type="password"
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
              placeholder="••••••••"
              autoFocus
              className="luxe-input pl-12 text-center tracking-widest"
            />
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-400 text-xs eyebrow mb-3"
            >
              ✕  {error}
            </motion.p>
          )}

          <button type="submit" className="btn-gold w-full">Enter</button>

          <p className="eyebrow text-[0.55rem] text-cream/30 mt-6">
            Default password: admin123
          </p>
        </form>
      </motion.div>
    </div>
  )
}
