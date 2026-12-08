# Frontend Handoff Documentation

Static pure HTML5 / CSS3 / ES6+ frontend package for **Pozitive Heating & Cooling, Inc.** (`209 Brook Forest Ave, Shorewood, IL 60404`).

This branch maintains **100% schema parity** with the shared multi-branch HVAC backend product contract (`HVAC_PRODUCTS`, 32 fields) while implementing the **V3 "POSITIVELY DIFFERENT"** brand-led design system derived directly from `assets/images/logo.png` across all 12 pages:
- **Brand-Led Palette (Logo-Derived, WCAG AA+ Verified):** Pozitive Purple (`#842DC0`), Deep Purple (`#4F147F`), Soft Lilac (`#F2E8FA`), Electric Lime (`#A6E51B` paired with Charcoal ink `#292333`), Leaf Green (`#58B92B` / `#1F5C11`), Pale Lime (`#F2F9DE`), Flame Orange (`#FF9700` paired with Charcoal ink `#292333`), Snow White (`#FFFFFF`), Soft Neutral (`#FAF8F4`), Charcoal Ink (`#292333`), and Muted Text (`#5A5366`).
- **Global Chrome:** Deep-Purple slim announcement bar + crisp white sticky header with supplied Pozitive logo, purple active underline, Flame-Orange 24/7 phone CTA, and accessible submenus + bold Deep-Purple user-intent footer with sweeping lime/orange ribbon motif + compact 2-action mobile contact bar (`Call 24/7`, `Contact`).
- **Home (`index.html` — 10-Section V3 Narrative):**
  1. Deep-to-Pozitive Purple Brand-Impact Hero (*"Comfort has a new attitude."*) with orbital ribbons, organic masked technician photo, and flame/snowflake emblem
  2. Full-width `HOT. COLD. FRESH. COMFORTABLE.` accessible CSS marquee (hover/focus pause + `prefers-reduced-motion` static fallback)
  3. Asymmetric Three Service Worlds (`HEATING` Flame-Orange dominant, `COOLING` Deep-Purple/Snow-White, `FRESH AIR` Pale-Lime/Leaf-Green)
  4. *"Inside a more comfortable home"* full-width interior photo + airflow ribbon + 4 connected comfort nodes
  5. *"The people behind the comfort"* asymmetric technician story + 3 proof anchors
  6. Dedicated Sheet Metal feature (*"Made to fit. Built to flow."*)
  7. Bold Deep-Purple campaign poster offer (`$75 OFF`, `CLEANAIR75` with Copy Code)
  8. *"Your neighbors. Your communities."* flowing typographic directory of 9 communities with Shorewood HQ highlight
  9. Customer Voice oversized editorial pull-quote + 2 compact neighbor excerpts (verbatim Mark D., Lauren & Brian T., Sandra K.)
  10. Flame-Orange final action (*"Let's get your comfort back."*)
- **Equipment Showroom (`pages/products.html`):** Bold purple showroom masthead (*"Find the right system for your home."*), Homeowner View / Field Tech Portal mode switch, live search with clear button, sticky filter sidebar (mobile drawer), URL `?category=` persistence, 2-Column Grid / Spec Rows toggle, Illinois DOE North Region explainer, and Manual J sizing callout.
- **Product Detail (`pages/product-detail.html`):** Contextual breadcrumb & role bar, 50/50 gallery & variant buy box, 4-column KPI strip, 3-panel technical accordion, verified reviews, Field Tech panel, and related equipment.
- **Purpose-Built Inner Pages:**
  - `pages/services.html`: Bold purple masthead, sticky numbered index (`01`–`08`), eight alternating visual chapters (Flame-Orange 24/7 Repair, Deep-Purple Maintenance, Leaf-Green IAQ, Blueprint Sheet Metal), and separated dealer/IAQ/repaired brand tiers.
  - `pages/support.html`: Calm white/purple Answer Desk with prominent Gas/CO emergency safety banner, homeowner-safe troubleshooting accordion, 6 numbered editorial guides, and Product Knowledge on soft lilac.
  - `pages/special-offers.html`: Purple campaign hero (*"Good comfort. Better offers."*), Deep-Purple featured `$75.00 Off` (`CLEANAIR75`) poster block, 4 isolated-print/copyable vouchers (`POZINSTALL100`, `CLEANAIR75`, `TUNEUP25`, `REPAIR20`), and Illinois utility rebate guidance with eligibility disclosure.
  - `pages/financing.html`: Clean white/lilac intro, 3 payment paths (without fabricated rates/lenders), 4-step exploration timeline, eligible project types, accepted payments, and prominent credit-approval disclosure.
  - `pages/about.html`: Editorial photo intro with purple/lime graphic accent, local story, 4 qualifications, oversized editorial pull-quote reviews, varied-size lightbox photo gallery, and 9-community Shorewood HQ directory.
  - `pages/contact.html`: Purple masthead (*"Talk to your local comfort team."*), Flame-Orange phone action, direct email, Google Maps directions link, and 5-point call preparation checklist.
  - `pages/glossary.html`: Live searchable HVAC glossary with topic filters + open editorial FAQ section.
  - `pages/privacy-policy.html` & `pages/sitemap.html`: Clean editorial prose and verified route directory.

## 1. Directory Structure

```text
/
  index.html                      # Home page (V3 Positively Different 10-section composition)
  favicon.svg                     # Brand SVG favicon
  pages/
    products.html                 # Equipment Showroom (32-field products.json + Field Tech Portal)
    product-detail.html           # Product Dossier (?id=<id>)
    services.html                 # 8 alternating service chapters & separated brand tiers
    support.html                  # Safety banner, troubleshooting, Answer Desk, 6 guides, Product Knowledge
    special-offers.html           # Campaign hero, featured CLEANAIR75 poster, 4 printable vouchers, IL rebates
    financing.html                # Plain-language payment paths, 4-step timeline & disclosure
    about.html                    # Editorial story, qualifications, pull-quote reviews, lightbox gallery, 9-city area
    contact.html                  # Direct Shorewood dispatch, directions & call prep checklist
    glossary.html                 # Live-searchable HVAC Glossary + open editorial FAQ
    privacy-policy.html           # Privacy Policy
    sitemap.html                  # Verified Site Directory
  docs/
    FRONTEND-HANDOFF.md           # This backend integration guide
  assets/
    data/
      products.json               # Shared BE HVAC_PRODUCTS JSON fixture (28 items, exact 32-field contract)
    css/
      base/                       # reset.css, variables.css, typography.css
      layout/                     # grid.css, announcement.css, header.css, footer.css
      components/                 # button.css, card.css, dropdown.css, floating-bar.css, accordion.css, tabs.css, weather-motifs.css, coupon.css, lightbox.css, catalog-emp.css
      pages/                      # home.css, home-divisions.css, home-sections.css, home-coverage.css, catalog-layout.css, catalog-filters.css, catalog-cards.css, product-detail.css, product-detail-buy.css, product-detail-sections.css, services.css, support.css, special-offers.css, financing.css, about.css, info-pages.css
      main.css                    # Shared base, layout, and component imports
    js/
      core/                       # config.js, dom.js, events.js, utils.js, products-store.js
      components/                 # menu.js, scroll-ui.js, accordion.js, tabs.js, coupon-print.js, lightbox.js, catalog-emp.js
      pages/                      # catalog-cards.js, catalog-helpers.js, catalog-page.js, pdp-editorial.js, pdp-reviews.js, pdp-render.js, product-detail.js, glossary.js
      main.js                     # Application entry point
    icons/
      sprite.svg                  # SVG <symbol> icon sprite using currentColor
    images/                       # Pozitive logo.png, optimized .webp HVAC photography, and DOE regional map
```

## 2. Shared Backend Product Contract (`assets/data/products.json`)

Both `pages/products.html` and `pages/product-detail.html?id=<product.id>` fetch `API_ENDPOINTS.productsCatalog.url` (`../assets/data/products.json` locally; swap to `/api/v1/products` in `assets/js/core/config.js` when connected to live BE).

- **Categories (`category`):** `furnaces`, `systems`, `filters`, `thermostats`, `parts`, plus `commercial` derived from `originalCategory`.
- **100% Identical 32-Field Schema:** `id`, `name`, `brand`, `category`, `originalCategory`, `tag`, `tagClass`, `efficiency`, `btu`, `series`, `primaryImage`, `primaryCaption`, `thumbnails[]`, `spot_text`, `status`, `is_part`, `price_from`, `isDiscontinued`, `discontinuedType`, `alternativeItemNumber`, `alternativeProductId`, `installedPrice`, `specialOrder`, `vendors[]`, `variants[]`, `promo_title`, `promo_description`, `placeholders{TextPlaceHolder1..4}`, `specs{airflow,soundLevel,stages,dimensions}`, `avgRating`, `reviewCount`, `reviews[]`.
- **Portal Role Mode (`localStorage.hvac_user_role`):** `"consumer"` (public homeowner showroom) or `"employee"` (Field Tech Portal).

## 3. Pages and Dynamic Backend Markers

| Page | Dynamic BE Markers | Notes |
|---|---|---|
| `index.html` | `<!-- BE: render dispatch hub tiles here -->`, `<!-- BE: render homepage feature cards here -->`, `<!-- BE: render customer reviews here -->` | Three Service Worlds, Comfort Nodes, Editorial Customer Voice |
| `pages/products.html` | `<!-- BE: render category rail here -->`, `<!-- BE: render shared HVAC_PRODUCTS catalog cards here -->` | Supports `?category=furnaces|systems|filters|thermostats|parts|commercial` and `?inspect=<id>` / `?id=<id>` |
| `pages/product-detail.html` | `<!-- BE: render product detail hero here -->`, `<!-- BE: render technical specifications here -->`, `<!-- BE: render customer reviews here -->`, `<!-- BE: render related products here -->` | Hydrated via `?id=<product.id>` |
| `pages/services.html` | `<!-- BE: render services list here -->` | 8 alternating service chapters covering all Pozitive HVAC/IAQ/Sheet Metal divisions |
| `pages/support.html` | `<!-- BE: render troubleshooting items here -->` | Gas/CO safety alert, homeowner-safe troubleshooting, Answer Desk, 6 guides, Product Knowledge |
| `pages/special-offers.html` | `<!-- BE: render special offers list here -->`, `<!-- BE: render offer expiration date here -->` | Featured CLEANAIR75 poster + 4 printable vouchers (Expires `12/31/2026`) |
| `pages/financing.html` | `<!-- BE: render financing partner portal link here -->` | External lender application link slot |
| `pages/about.html` | `<!-- BE: render customer reviews here -->`, `<!-- BE: render photo gallery items here -->` | Editorial story, qualifications, pull-quote reviews, lightbox gallery, 9-city area |
| `pages/contact.html` | `<!-- BE: render direct contact channels here -->` | Direct Shorewood phone & email dispatch, directions & call prep checklist |

## 4. Direct Contact & Lead Policy

Zero `<form>` elements are rendered across public pages. Every primary conversion CTA connects homeowners directly to Shorewood dispatch via phone (`tel:+18159095272`) or email (`mailto:service@pozitivehvac.com`).

## 5. Local Preview (IDE Live Server)

Open the workspace in your IDE, right-click `index.html`, and choose **Open with Live Server** (typically served at `http://127.0.0.1:5500/index.html`). No Node build tools, bundlers, or Python HTTP servers are required.
