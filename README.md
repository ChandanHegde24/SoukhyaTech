# Soukhya Tech Web Platform

Production corporate website for **Soukhya Tech** (`https://soukhyatech.com`), built with **React 18**, **React Router v6**, **Framer Motion**, and **Vite 7**.

---

## Tech Stack

- **UI Framework:** React `18.2.0`
- **Routing:** React Router DOM `6.22.0` (browser routing + lazy-loaded secondary pages)
- **Motion:** Framer Motion `13.4.4` + GPU CSS animations (`prefers-reduced-motion` aware)
- **Bundler:** Vite `7.3.6` (CSS code splitting + vendor chunking)
- **Hosting:** Apache / GoDaddy shared hosting (`public/.htaccess` SPA rewrite + gzip + immutable asset caching)

---

## Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build production bundle into dist/
npm run build

# Preview production bundle locally
npm run preview
```

---

## Project Structure

```text
├── index.html                  # Base HTML, fonts preload, LCP poster preload, fallback JSON-LD
├── public/
│   ├── .htaccess               # Apache SPA fallback, MIME types, Gzip, cache headers
│   ├── robots.txt              # Search crawler directives & sitemap pointer
│   ├── sitemap.xml             # Canonical indexable routes
│   └── favicon* / og-image.png # Favicons and Open Graph social preview assets
└── src/
    ├── assets/
    │   ├── icons/              # Brand logo & emblem
    │   ├── images/             # Optimized WebP images & fallback poster
    │   └── videos/             # Compressed Home Hero MP4 & WebM videos
    ├── components/
    │   ├── common/             # Breadcrumb, CTA, Reveal, ScrollToTop, GlobalScrollProgress, ClickRipple
    │   ├── layout/             # MainLayout, Navbar, Footer
    │   └── seo/                # Dynamic route metadata, Open Graph, Twitter & JSON-LD manager
    ├── constants/
    │   └── seo.js              # Canonical URLs, page titles/descriptions & structured data builders
    ├── data/
    │   ├── navigation.js       # Header links & 4-column Footer navigation
    │   ├── home.js             # Home Hero slides & 4 Home offering card definitions
    │   ├── products.js         # Intelligent Earth-Pit Monitoring System (I-ES) & Soukhya Vision content
    │   ├── services.js         # Managed IT services & process journey steps
    │   ├── solutions.js        # Solutions showcase, detailed chapters & lifecycle pipeline
    │   ├── company.js          # Overview, Mission, Vision, Engineering DNA & Why Choose Soukhya
    │   └── contact.js          # Phone, email, address, hours, social links & enquiry categories
    ├── hooks/
    │   └── useDocumentTitle.js # Document title helper ("Page | Soukhya Tech")
    ├── pages/
    │   ├── Home/               # Home page & Home-only sections
    │   ├── Services/           # Services page, chapters & animated overlays
    │   ├── Solutions/          # Solutions page, chapters & lifecycle pipeline
    │   ├── Product/            # Product page (I-ES & Soukhya Vision showcases)
    │   ├── About/              # About page, DNA loop, Mission & Vision
    │   └── Contact/            # Contact hero, validated mailto form, cards & map
    ├── routes/
    │   ├── AppRoutes.jsx       # Router, hash smooth-scroll tracker, home fallback redirect (*)
    │   └── routeDefinitions.jsx# Shared route-to-lazy-page map driven by primaryNavigation
    ├── styles/
    │   ├── variables.css       # Brand colors, fonts, spacing, radii & shadows
    │   ├── globals.css         # Base typography, reset & button design system
    │   └── utilities.css       # Accessibility (.sr-only) and utility classes
    └── utils/
        ├── motion.js           # Shared easing curves, stagger variants & fail-safe useSafeInView
        ├── formValidation.js   # Contact form field validation
        └── mailto.js           # Pre-formatted enquiry email link builder
```

---

## Quick Edit Reference

| Task | Where to Edit |
| :--- | :--- |
| Home hero, 4 offering cards, or home sections | `src/data/home.js` and `src/pages/Home/` |
| Update **I-ES** or **Soukhya Vision** product copy | `src/data/products.js` and `src/pages/Product/` |
| Update Managed Services | `src/data/services.js` and `src/pages/Services/` |
| Update Solutions | `src/data/solutions.js` and `src/pages/Solutions/` |
| Update Mission, Vision, or Strengths | `src/data/company.js` |
| Update Contact email, phone, address, or form dropdown | `src/data/contact.js` |
| Update Header links or Footer columns | `src/data/navigation.js` |
| Change brand colors, font sizes, or buttons | `src/styles/variables.css` and `src/styles/globals.css` |
| Update page SEO titles, meta descriptions, or schemas | `src/constants/seo.js` and `src/components/seo/SEO.jsx` |

---

## Adding Content & Pages

- **Add a new Product:** Add its structured content object in `src/data/products.js`, create its showcase section in `src/pages/Product/` following `ProductPortfolio.css`, add its Product JSON-LD item in `src/constants/seo.js`, and link to it from `src/data/navigation.js` (`Products` footer group).
- **Add a new Service:** Append a service object in `src/data/services.js` and, if needed, add a visual overlay in `src/pages/Services/ServiceVisual.jsx` plus its `Service` name in `VERIFIED_SERVICES` in `src/constants/seo.js`.
- **Add a new Page:** Create a feature folder under `src/pages/<PageName>/`, register its path in `src/data/navigation.js` (`primaryNavigation`) and `src/routes/routeDefinitions.jsx`, add metadata in `src/constants/seo.js` (`PAGE_METADATA`), and add its canonical `<url>` in `public/sitemap.xml`.

---

## Production Deployment (GoDaddy / Apache)

1. Run `npm run build` to generate optimized bundles inside `dist/`.
2. Upload the full contents of `dist/` (including hidden `.htaccess`, `robots.txt`, and `sitemap.xml`) into your domain root (`public_html/`).
3. Ensure `public/.htaccess` rewrite rules remain active so direct URL visits and browser refreshes on routes like `/product` or `/services` serve `index.html`, and unknown URLs redirect cleanly to `/` via React Router.
