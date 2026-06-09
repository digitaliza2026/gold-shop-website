import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Marquee from './components/Marquee'
import WhatsAppButton from './components/WhatsAppButton'

import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import About from './pages/About'
import Contact from './pages/Contact'

import AdminLogin from './admin/AdminLogin'
import AdminLayout from './admin/AdminLayout'
import AdminDashboard from './admin/AdminDashboard'
import ShopSettings from './admin/ShopSettings'
import HeroManager from './admin/HeroManager'
import ProductsManager from './admin/ProductsManager'
import CategoriesManager from './admin/CategoriesManager'
import MarqueeManager from './admin/MarqueeManager'
import AboutEditor from './admin/AboutEditor'
import GalleryManager from './admin/GalleryManager'
import Appearance from './admin/Appearance'

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

function PublicLayout({ children }) {
  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex flex-col">
        <Navbar />
        <Marquee />
      </div>
      <main>{children}</main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Public routes */}
          <Route
            path="/"
            element={
              <PublicLayout>
                <PageTransition>
                  <Home />
                </PageTransition>
              </PublicLayout>
            }
          />
          <Route
            path="/products"
            element={
              <PublicLayout>
                <PageTransition>
                  <Products />
                </PageTransition>
              </PublicLayout>
            }
          />
          <Route
            path="/products/:id"
            element={
              <PublicLayout>
                <PageTransition>
                  <ProductDetail />
                </PageTransition>
              </PublicLayout>
            }
          />
          <Route
            path="/about"
            element={
              <PublicLayout>
                <PageTransition>
                  <About />
                </PageTransition>
              </PublicLayout>
            }
          />
          <Route
            path="/contact"
            element={
              <PublicLayout>
                <PageTransition>
                  <Contact />
                </PageTransition>
              </PublicLayout>
            }
          />

          {/* Admin */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="shop" element={<ShopSettings />} />
            <Route path="hero" element={<HeroManager />} />
            <Route path="products" element={<ProductsManager />} />
            <Route path="categories" element={<CategoriesManager />} />
            <Route path="marquee" element={<MarqueeManager />} />
            <Route path="about" element={<AboutEditor />} />
            <Route path="gallery" element={<GalleryManager />} />
            <Route path="appearance" element={<Appearance />} />
          </Route>

          {/* 404 */}
          <Route
            path="*"
            element={
              <PublicLayout>
                <div className="min-h-screen flex items-center justify-center text-center px-6">
                  <div>
                    <h1 className="font-display text-7xl gold-text italic mb-4">404</h1>
                    <p className="text-cream/60">This page is yet to be crafted.</p>
                  </div>
                </div>
              </PublicLayout>
            }
          />
        </Routes>
      </AnimatePresence>
    </>
  )
}
