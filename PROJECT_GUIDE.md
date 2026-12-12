# AI Development & Maintenance Guide

This guide helps AI coding assistants make targeted edits quickly without scanning unrelated parts of the repository.

---

## 1. Architecture Map

- **Feature-First Pages (`src/pages/<Feature>/`):** Every route has all of its page-specific JSX, CSS, and visuals co-located inside its own folder (`Home`, `Services`, `Solutions`, `Product`, `About`, `Contact`). Only look inside the relevant page folder unless editing shared UI.
- **Shared Chrome & Utilities:**
  - `src/components/layout/`: `MainLayout.jsx`, `Navbar.jsx`, `Footer.jsx`
  - `src/components/common/`: `CTA.jsx`, `Reveal.jsx`, `Breadcrumb.jsx`, `ScrollToTop.jsx`
  - `src/components/seo/SEO.jsx` + `src/constants/seo.js`: All `<title>`, meta, canonical, Open Graph, Twitter, and JSON-LD logic.
  - `src/utils/motion.js`: Canonical animation timings (`MOTION_TIMING`, `EASE_OUT_EXPO`) and `useSafeInView`.

---

## 2. Where Specific Changes Belong

- **Copy / Data Edits ONLY:**
  - Products (**I-ES** & **Soukhya Vision**): `src/data/products.js`
  - Home 4 offering cards & Hero slides: `src/data/home.js`
  - Services copy & journey: `src/data/services.js`
  - Solutions copy & lifecycle: `src/data/solutions.js`
  - Company bio, mission, vision, strengths: `src/data/company.js`
  - Phone, email, address, hours, enquiry dropdown options: `src/data/contact.js`
  - Header & Footer links: `src/data/navigation.js`
- **Styling Tokens:** Edit `src/styles/variables.css` (`#182B62`, `#3563FF`, `#18C8E8`, `#19B879`, `#EFF5FB`, `#FFFFFF`) and `src/styles/globals.css`. Do not duplicate color hexes or button rules inside page stylesheets.
- **Animations:** Always import easings, stagger helpers, and `useSafeInView` from `src/utils/motion.js` so `prefers-reduced-motion` and the `1100ms` visibility fail-safe remain guaranteed.

---

## 3. Coding, Routing & SEO Rules

- **Routing:** `src/routes/routeDefinitions.jsx` maps `primaryNavigation` to lazy-loaded page components. Unknown routes match `<Route path="*" element={<Navigate to="/" replace />} />` in `src/routes/AppRoutes.jsx` (do **not** add a user-facing 404 page).
- **Heading Hierarchy:** Every page must keep **exactly one `<h1>`** and follow logical `H1 -> H2 -> H3 -> H4` order.
- **Images & Video:** Store WebP/AVIF photos in `src/assets/images/` with explicit `width` and `height` attributes; keep Hero MP4/WebM videos in `src/assets/videos/`. Keep `preload="metadata"` and poster fallback intact on `Hero.jsx`.
- **SEO Accuracy:** Update `src/constants/seo.js` (`PAGE_METADATA`) and `public/sitemap.xml` when adding/changing routes. Never invent prices, reviews, ratings, fake telemetry, or unverified claims in copy or JSON-LD schema.

---

## 4. Strict Preservation Rules (Never Change Without Explicit Approval)

1. Keep the approved **Midnight Aurora** color system and typography untouched.
2. Keep the Home Hero `<video>` playback, poster fallback, and positioning intact.
3. Keep the 4 Home offering cards in exact order:
   1. `Earth Pit Monitoring System` (`/product`)
   2. `Soukhya Vision` (`/product#soukhya-vision`)
   3. `Digital Intelligence` (`/services`)
   4. `Digital Operation Center` (`/services`)
4. Keep both products equal in prominence on `/product` with IDs `#ies` and `#soukhya-vision` (and no "VisionPulse AI" references).
5. Keep both product links under the **Products** footer column (`/product#ies`, `/product#soukhya-vision`) and both products selectable in `inquiryTypes` (`src/data/contact.js`).
6. Always run `npm run build` after any change and verify affected routes in headless Chrome before finishing.
