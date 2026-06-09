import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// ─────────────────────────────────────────────
// DEMO SEED DATA
// ─────────────────────────────────────────────
const DEFAULT_DATA = {
  // ─── Shop Settings ───
  shop: {
    name: "Maison d'Or",
    tagline: 'Fine Jewellery — Crafted in 22K Gold',
    logo: '',
    primaryColor: '#C9A84C',
    phone: '+212 661 234 567',
    whatsapp: '212661234567',
    email: 'contact@maisondor.com',
    address: '12 Boulevard Mohammed V, Fes, Morocco',
    hours: 'Mon – Sat · 10:00 – 20:00',
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    tiktok: 'https://tiktok.com',
    mapsEmbed: '',
    mapsUrl: 'https://maps.google.com/?q=Fes,Morocco'
  },

  // ─── Hero ───
  hero: {
    headline: "Where Gold Becomes Heirloom",
    subheadline:
      'A private atelier crafting timeless pieces from certified 18K, 22K gold and conflict-free diamonds.',
    ctaText: 'Explore the Collection',
    ctaLink: '/products',
    showParticles: true,
    backgroundImage: ''
  },

  // ─── Marquee ───
  marquee: [
    'FREE WORLDWIDE SHIPPING',
    'CERTIFIED 22K GOLD',
    'EXCLUSIVE HANDCRAFTED DESIGNS',
    'LIFETIME WARRANTY',
    'CUSTOM BESPOKE ORDERS',
    'GIA CERTIFIED DIAMONDS'
  ],

  // ─── Categories ───
  categories: [
    {
      id: 'rings',
      name: 'Rings',
      image:
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
      visible: true
    },
    {
      id: 'necklaces',
      name: 'Necklaces',
      image:
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
      visible: true
    },
    {
      id: 'bracelets',
      name: 'Bracelets',
      image:
        'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&q=80',
      visible: true
    },
    {
      id: 'diamonds',
      name: 'Diamonds',
      image:
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
      visible: true
    }
  ],

  // ─── Products ───
  products: [
    {
      id: 'p1',
      name: 'Celestine Solitaire Ring',
      category: 'rings',
      material: 'Diamond',
      weight: 4.2,
      purity: '18K Gold · 0.75ct',
      price: 4850,
      description:
        'A radiant solitaire diamond crowned on a delicately twisted 18K gold band. Hand-set by our master jewellers in Antwerp.',
      images: [
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=900&q=80',
        'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=900&q=80'
      ],
      featured: true,
      inStock: true
    },
    {
      id: 'p2',
      name: 'Lumière Drop Earrings',
      category: 'necklaces',
      material: '22K',
      weight: 8.6,
      purity: '22K Yellow Gold',
      price: 2150,
      description:
        'Hand-hammered 22K gold drop earrings inspired by Andalusian arches. Lightweight, fluid, unforgettable.',
      images: [
        'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=900&q=80'
      ],
      featured: true,
      inStock: true
    },
    {
      id: 'p3',
      name: 'Aurelia Chain Necklace',
      category: 'necklaces',
      material: '22K',
      weight: 18.4,
      purity: '22K Yellow Gold',
      price: 3920,
      description:
        'A 45cm cuban-link chain in lustrous 22K gold. Substantial, regal, designed to be worn every day.',
      images: [
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900&q=80'
      ],
      featured: true,
      inStock: true
    },
    {
      id: 'p4',
      name: 'Étoile Tennis Bracelet',
      category: 'bracelets',
      material: 'Diamond',
      weight: 12.1,
      purity: '18K White Gold · 3.2ct',
      price: 8700,
      description:
        'A continuous river of 52 brilliant-cut diamonds, each F-color VS-clarity. The tennis bracelet, reimagined.',
      images: [
        'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900&q=80'
      ],
      featured: true,
      inStock: true
    },
    {
      id: 'p5',
      name: 'Solis Signet Ring',
      category: 'rings',
      material: '22K',
      weight: 14.8,
      purity: '22K Yellow Gold',
      price: 2980,
      description:
        'A bold architectural signet ring with hand-engraved sunburst motif. Designed to be passed down.',
      images: [
        'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=900&q=80'
      ],
      featured: false,
      inStock: true
    },
    {
      id: 'p6',
      name: 'Vespera Pendant',
      category: 'necklaces',
      material: '18K',
      weight: 5.3,
      purity: '18K Rose Gold',
      price: 1640,
      description:
        'A miniature crescent moon pendant in 18K rose gold, suspended from an ultra-fine 42cm chain.',
      images: [
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900&q=80'
      ],
      featured: false,
      inStock: true
    },
    {
      id: 'p7',
      name: 'Helios Cuff',
      category: 'bracelets',
      material: '22K',
      weight: 22.0,
      purity: '22K Yellow Gold',
      price: 5450,
      description:
        'An open-cuff bracelet sculpted from a single ingot of 22K gold. Sun-finished, hand-polished.',
      images: [
        'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900&q=80'
      ],
      featured: false,
      inStock: true
    },
    {
      id: 'p8',
      name: 'Émeraude Halo Ring',
      category: 'rings',
      material: 'Diamond',
      weight: 5.8,
      purity: '18K White Gold · Emerald 1.2ct',
      price: 6240,
      description:
        'A Colombian emerald framed by a halo of pavé diamonds on a milgrain 18K white gold band.',
      images: [
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=900&q=80'
      ],
      featured: false,
      inStock: true
    },
    {
      id: 'p9',
      name: 'Brilliance Stud Earrings',
      category: 'diamonds',
      material: 'Diamond',
      weight: 2.4,
      purity: '18K · 1.0ct Total',
      price: 3450,
      description:
        'A pair of round brilliant-cut diamonds set in classic four-prong 18K white gold studs.',
      images: [
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&q=80'
      ],
      featured: false,
      inStock: true
    },
    {
      id: 'p10',
      name: 'Sahara Layered Necklace',
      category: 'necklaces',
      material: '22K',
      weight: 24.6,
      purity: '22K Yellow Gold',
      price: 4720,
      description:
        'A triple-layered chain necklace inspired by the dunes of the Sahara. Each chain a different texture.',
      images: [
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900&q=80'
      ],
      featured: false,
      inStock: true
    },
    {
      id: 'p11',
      name: 'Inara Bangle Set',
      category: 'bracelets',
      material: '22K',
      weight: 32.5,
      purity: '22K Yellow Gold (set of 3)',
      price: 6890,
      description:
        'A set of three stackable bangles in graduated thickness. Hammered, smooth and engraved finishes.',
      images: [
        'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900&q=80'
      ],
      featured: false,
      inStock: true
    },
    {
      id: 'p12',
      name: 'Royale Diamond Pendant',
      category: 'diamonds',
      material: 'Diamond',
      weight: 3.1,
      purity: '18K White Gold · 0.5ct',
      price: 2890,
      description:
        'A bezel-set round brilliant diamond suspended on a featherlight 18K white gold cable chain.',
      images: [
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&q=80'
      ],
      featured: false,
      inStock: true
    }
  ],

  // ─── About ───
  about: {
    title: 'A Story Cast in Gold',
    paragraph1:
      "Founded in the spice-scented medina of Fes in 1987, Maison d'Or began as a single atelier where three generations of master jewellers refused to compromise. Every piece that leaves our workshop carries that same insistence — that gold should not merely shine, but should mean something.",
    paragraph2:
      'Today we work with certified 22K and 18K gold from responsible refineries, GIA-graded diamonds, and ethically sourced coloured stones. Each design is hand-finished in our Fes workshop and signed by its maker.',
    stats: [
      { label: 'Years of Excellence', value: 38 },
      { label: 'Pieces Crafted', value: 12400 },
      { label: 'Master Jewellers', value: 11 },
      { label: 'Countries Shipped', value: 47 }
    ],
    showAboutSlider: true,
    aboutSlider: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1400&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1400&q=80',
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1400&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1400&q=80'
    ]
  },

  // ─── Appearance ───
  appearance: {
    showParticles: true,
    showCustomCursor: true,
    showAnimations: true,
    showMarquee: true,
    showGallery: false
  },

  // ─── Gallery ───
  gallery: [
    'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
    'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&q=80',
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80'
  ],

  // ─── Auth ───
  auth: {
    password: 'admin123',
    isLoggedIn: false
  }
}

// ─────────────────────────────────────────────
// STORE
// ─────────────────────────────────────────────
export const useShopStore = create(
  persist(
    (set, get) => ({
      ...DEFAULT_DATA,

      // ── Shop settings ──
      updateShop: (patch) => set((s) => ({ shop: { ...s.shop, ...patch } })),

      // ── Hero ──
      updateHero: (patch) => set((s) => ({ hero: { ...s.hero, ...patch } })),

      // ── Marquee ──
      updateMarquee: (items) => set({ marquee: items }),

      // ── Categories ──
      addCategory: (cat) =>
        set((s) => ({
          categories: [
            ...s.categories,
            { id: 'c' + Date.now(), visible: true, ...cat }
          ]
        })),
      updateCategory: (id, patch) =>
        set((s) => ({
          categories: s.categories.map((c) =>
            c.id === id ? { ...c, ...patch } : c
          )
        })),
      removeCategory: (id) =>
        set((s) => ({ categories: s.categories.filter((c) => c.id !== id) })),

      // ── Products ──
      addProduct: (p) =>
        set((s) => ({
          products: [
            {
              id: 'p' + Date.now(),
              name: '',
              category: 'rings',
              material: '22K',
              weight: 0,
              purity: '',
              price: 0,
              description: '',
              images: [],
              featured: false,
              inStock: true,
              ...p
            },
            ...s.products
          ]
        })),
      updateProduct: (id, patch) =>
        set((s) => ({
          products: s.products.map((p) =>
            p.id === id ? { ...p, ...patch } : p
          )
        })),
      removeProduct: (id) =>
        set((s) => ({ products: s.products.filter((p) => p.id !== id) })),

      // ── About ──
      updateAbout: (patch) => set((s) => ({ about: { ...s.about, ...patch } })),
      updateAboutSlider: (images) =>
        set((s) => ({ about: { ...s.about, aboutSlider: images } })),
      toggleAboutSlider: (bool) =>
        set((s) => ({ about: { ...s.about, showAboutSlider: bool } })),
      updateStat: (idx, patch) =>
        set((s) => ({
          about: {
            ...s.about,
            stats: s.about.stats.map((st, i) =>
              i === idx ? { ...st, ...patch } : st
            )
          }
        })),

      // ── Appearance ──
      updateAppearance: (patch) =>
        set((s) => ({ appearance: { ...s.appearance, ...patch } })),

      // ── Gallery ──
      addGalleryImage: (url) =>
        set((s) => ({ gallery: [...s.gallery, url] })),
      removeGalleryImage: (idx) =>
        set((s) => ({ gallery: s.gallery.filter((_, i) => i !== idx) })),

      // ── Auth ──
      login: (password) => {
        if (password === get().auth.password) {
          set((s) => ({ auth: { ...s.auth, isLoggedIn: true } }))
          return true
        }
        return false
      },
      logout: () => set((s) => ({ auth: { ...s.auth, isLoggedIn: false } })),
      changePassword: (newPwd) =>
        set((s) => ({ auth: { ...s.auth, password: newPwd } })),

      // ── Export / Import ──
      exportData: () => {
        const { auth, ...rest } = get()
        return JSON.stringify(rest, null, 2)
      },
      importData: (json) => {
        try {
          const data = JSON.parse(json)
          set((s) => ({ ...s, ...data }))
          return true
        } catch {
          return false
        }
      },
      resetToDefaults: () =>
        set((s) => ({ ...DEFAULT_DATA, auth: s.auth }))
    }),
    {
      name: 'gold-shop-data',
      partialize: (s) => {
        // don't persist isLoggedIn — require fresh login each session
        const { auth, ...rest } = s
        return { ...rest, auth: { password: auth.password, isLoggedIn: false } }
      }
    }
  )
)
