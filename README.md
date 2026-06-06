# Maison d'Or — Luxury Gold & Diamond Jewellery Template

A production-ready React + Vite template for luxury gold and diamond jewellery shops, with a full admin panel that lets the shop owner edit every piece of public content without touching a single line of code.

Built with a *Dark Luxury Gold* design language: warm gold accents on near-black backgrounds, golden particle dust on the hero, shimmer sweeps on buttons, glass cards, and smooth scroll-triggered animations throughout.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (opens http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build
npm run preview
```

That's it. The site comes pre-seeded with a complete demo shop (12 products across 4 categories, brand info, marquee items, about copy, gallery) so the UI looks fully populated the moment you open it.

---

## Admin Panel

- **URL:** `http://localhost:5173/admin`
- **Default password:** `admin123`

Change the password immediately from **Shop Settings → Security**.

Every public-facing element is editable from the admin panel:

| Section | What you control |
|---|---|
| **Dashboard** | At-a-glance stats and quick actions |
| **Shop Settings** | Brand name, tagline, logo URL, contact (phone, WhatsApp, email, address, hours), social links, Google Maps embed, password, JSON export/import, reset to defaults |
| **Hero** | Headline, subheadline, CTA text + link, background image, particle toggle |
| **Products** | Add/edit/delete products — name, category, material, weight, purity, price, description, up to 5 images, featured & in-stock flags |
| **Categories** | Add/edit/delete categories with cover images and visibility toggles |
| **Marquee** | Edit the scrolling ticker items at the top of every page |
| **About** | Title, two paragraphs of shop story, four animated stats |
| **Gallery** | Add/remove gallery images, toggle the homepage gallery section on/off |
| **Appearance** | Toggle particles, animations, marquee, and gallery globally |

All edits save instantly to the browser's `localStorage` via Zustand's persist middleware — no backend, no database, no deploy step. Use **Shop Settings → Data Management → Export** to back up your data as a JSON file, and **Import** to restore it or migrate it to another browser/device.

---

## Tech Stack

- **React 18** + **Vite** — fast dev server, instant HMR
- **TailwindCSS** — custom gold palette in `tailwind.config.js`
- **Framer Motion** — page transitions, scroll reveals, stagger animations
- **React Router v6** — SPA routing
- **Zustand** + persist middleware — global state with automatic `localStorage` sync
- **lucide-react** — icon set
- **Google Fonts**: Cormorant Garamond (display) + Raleway (body)

No backend required. No environment variables. No build configuration beyond the defaults.

---

## Project Structure

```
gold-shop-template/
├── index.html                  Google Fonts preconnect + root mount
├── package.json
├── vite.config.js
├── tailwind.config.js          Gold palette, fonts, animations
├── postcss.config.js
├── public/
└── src/
    ├── main.jsx                React entry + BrowserRouter
    ├── App.jsx                 Routes, page transitions, scroll-to-top
    ├── index.css               CSS vars, gold gradients, glass cards, btn styles
    ├── store/
    │   └── shopStore.js        Zustand store + seeded demo data
    ├── components/             Reusable UI
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── Marquee.jsx
    │   ├── Logo.jsx
    │   ├── ParticleField.jsx   Canvas-based gold dust
    │   ├── ProductCard.jsx
    │   ├── SectionTitle.jsx
    │   ├── WhatsAppButton.jsx
    │   └── CountUp.jsx
    ├── pages/                  Public pages
    │   ├── Home.jsx
    │   ├── Products.jsx
    │   ├── ProductDetail.jsx
    │   ├── About.jsx
    │   └── Contact.jsx
    └── admin/                  Admin panel
        ├── AdminLogin.jsx
        ├── AdminLayout.jsx     Sidebar + auth guard
        ├── AdminUI.jsx         Shared form primitives (Field, Card, Toggle…)
        ├── AdminDashboard.jsx
        ├── ShopSettings.jsx
        ├── HeroManager.jsx
        ├── ProductsManager.jsx
        ├── CategoriesManager.jsx
        ├── MarqueeManager.jsx
        ├── AboutEditor.jsx
        ├── GalleryManager.jsx
        └── Appearance.jsx
```

---

## Customization Guide

### Re-brand for a new shop

1. Open `/admin`, log in, and edit **Shop Settings** — name, logo, contact details, address.
2. Replace product and category images via **Products** and **Categories**.
3. Update the hero headline and about story.
4. Use **Export** to save the configuration as a JSON file. To launch a second shop, copy this project, change the seed data in `src/store/shopStore.js` (or just import the JSON in admin), and you're done.

### Change the color palette

Edit two places:
- `src/index.css` — the `:root` CSS variables at the top
- `tailwind.config.js` — the `gold` palette in `theme.extend.colors`

The whole UI re-themes automatically because every gold accent uses these tokens.

### Change the fonts

- `index.html` — swap the Google Fonts `<link>` URL
- `tailwind.config.js` — update `theme.extend.fontFamily.display` and `.body`

### Reset to factory demo data

**Shop Settings → Data Management → Reset to Defaults**. This re-seeds everything (you'll be asked to confirm).

### Deploy

Run `npm run build`. Upload the contents of `dist/` to any static host — Vercel, Netlify, Cloudflare Pages, GitHub Pages, or even a plain Nginx/Apache server. No server-side requirements.

> Note: Because data lives in the visitor's browser, edits made in the admin panel on one device do not sync to other devices. Use **Export → Import** to move data between browsers. For a multi-device admin, you'd plug in any headless CMS or Firebase by replacing the Zustand store — the rest of the UI doesn't need to change.

---

## WhatsApp Integration

The contact form, product detail page, and floating button all open WhatsApp with a pre-filled message containing the product name, customer name, and inquiry. Set the WhatsApp number (digits only, with country code, no `+`) in **Shop Settings → Contact**.

Example: For `+212 661 234 567`, enter `212661234567`.

---

## Accessibility & Performance

- All animations can be globally disabled from **Appearance** (respects user preference)
- Fully responsive, mobile-first layouts
- Lazy-loaded images via Unsplash CDN
- No external runtime dependencies beyond the React tree

---

## License

Template is delivered as-is for your shop. Use it, fork it, sell pieces with it. The seed images come from Unsplash and can be swapped for your own product photography from the admin panel.
