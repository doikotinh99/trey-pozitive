# Frontend Handoff Documentation

Static pure HTML5 / CSS3 / ES6+ frontend package for **Pozitive Heating & Cooling, Inc.** (`209 Brook Forest Ave, Shorewood, IL 60404`).

This branch maintains **100% schema parity** with the shared multi-branch HVAC backend product contract (`HVAC_PRODUCTS`, 32 fields) while delivering a unified, high-craft Pozitive UI architecture across all 12 pages:
- **Design System Tokens:** Brand Purple (`#5B21B6`), Burnt Orange CTAs (`#C2571A`), Vivid Lime accents (`#8FD136`), Deep Violet dark anchors (`#23123A` / `#392851`), and alternating tonal light surface bands (`#FFFFFF`, Lavender Tint `#F7F5FB`, Sage Tint `#EDF4E8`) separated by `#E6DFFA` hairline borders.
- **Header:** Clean sticky white header (`5rem` desktop height, `1px solid #E6DFFA` bottom border), brand lockup (`POZITIVE` / `Shorewood, IL • 24/7`), horizontal text nav links with `#5B21B6` active bottom underline and accessible dropdown menus, and solid Burnt Orange pill Call CTA (`(815) 909-5272`).
- **Home (`index.html`):** Full-bleed Lavender Hero (`7/5` split with open typography + framed photo bar + `#23123A` quick dispatch card) + Interactive 4-Tab Comfort Divisions (`Air Quality`, `Heating`, `Cooling`, `Sheet Metal`) + Deep Violet Symptom Triage Board & 6 Icon Comfort Guides + Open Capabilities Checklist & Featured Promo Card + Sage Will & Kendall County Coverage Matrix + 4/8 Split FAQ Accordion.
- **Equipment Showroom (`pages/products.html`):** Full-bleed Lavender masthead with Homeowner / Field Tech Portal toggle and pill search + slim Sage Dealer Trust Strip + Lavender sticky left sidebar (monospace counts, active `#5B21B6` category button, stacked specification selects) + Stitch 2-Column Product Card Grid default (with Spec Rows toggle) + Sage US DOE Regional Standards band.
- **Product Detail (`pages/product-detail.html`):** Lavender contextual breadcrumb/role bar + open `6/6` split showcase (full-width `#F7F5FB` gallery stage + 3-column horizontal thumbnail strip below + replacement callout; right pricing/bundle card + CTAs + Sage certified install note) + 4-column KPI strip + Lavender 3-panel Technical Accordion (`Engineering Specifications`, `Illinois Climate Guide`, `Verified Reviews`) with equal-height 3-column review cards + 3-column Related Equipment grid.
- **Inner Pages (All 9 Synchronized):** Clean `#F7F5FB` mastheads, `#E6DFFA` hairline cards, `#23123A`/`#392851` dark feature bands, `#8FD136` Lime Conversion Banner, and 4-column `#23123A` Deep Violet Footer.

## 1. Directory Structure

```text
/
  index.html                      # Home page (Lavender Hero, 4-Tab Divisions, Symptom Triage, 3x3 ZIP Matrix, Split FAQ)
  favicon.svg                     # Brand SVG favicon
  pages/
    products.html                 # Equipment Showroom (Sage Trust Strip, Lavender Sidebar, 2-Col Grid + Field Tech Portal)
    product-detail.html           # Product Dossier (?id=<id>, 6/6 Split, 3-Thumb Strip, Tabbed Reviews/Specs/Climate, 3-Col Related)
    services.html                 # 2x4 Numbered Service Grid covering all 8 Pozitive HVAC/IAQ/Sheet Metal services
    support.html                  # Troubleshooting FAQ, Ask the Expert, 6 Homeowner Guides, Product Knowledge
    special-offers.html           # Whole-House Air Cleaner Promo + 4 Perforated Ticket Vouchers + IL Rebates
    financing.html                # Approved-Credit Payment Plans, Cash/Check/Card Options, 4-Step Approval
    about.html                    # Company Story, Verified Customer Reviews, Qualifications, Photo Gallery, 9-City Area
    contact.html                  # Direct Phone / SMS / Email Dispatch & Call Preparation Guide
    glossary.html                 # Live-searchable HVAC Glossary
    privacy-policy.html           # Privacy Policy
    sitemap.html                  # Complete Site Directory
  docs/
    FRONTEND-HANDOFF.md           # This backend integration guide
  assets/
    data/
      products.json               # Shared BE HVAC_PRODUCTS JSON fixture (28 items, exact 32-field contract)
    css/
      base/                       # reset.css, variables.css, typography.css
      layout/                     # grid.css, header.css, footer.css
      components/                 # button.css, card.css, dropdown.css, accordion.css, tabs.css, dispatch-hub.css, coupon.css, catalog-emp.css
      pages/                      # home.css, home-sections.css, home-coverage.css, catalog-layout.css, catalog-filters.css, catalog-cards.css, product-detail.css, product-detail-buy.css, product-detail-sections.css, services.css, support.css, special-offers.css, financing.css, about.css, info-pages.css
      main.css                    # Shared base, layout, and component imports
    js/
      core/                       # config.js, dom.js, events.js, utils.js, products-store.js
      components/                 # menu.js, scroll-ui.js, accordion.js, tabs.js, coupon-print.js, catalog-emp.js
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
- **Portal Role Mode (`localStorage.hvac_user_role`):** `"consumer"` (public homeowner showroom) or `"employee"` (unlocks Shorewood Depot trade pricing, installed pricing, special-order status, Ferguson/Johnstone vendor list, inline price edit, truck stock requisition, and discontinued/ALT flags).

## 3. Pages and Dynamic Backend Markers

| Page | Dynamic BE Markers | Notes |
|---|---|---|
| `index.html` | `<!-- BE: render dispatch hub tiles here -->`, `<!-- BE: render homepage feature cards here -->` | Lavender Hero, 4-Tab Comfort Divisions, Symptom Triage, 6 Icon Guides |
| `pages/products.html` | `<!-- BE: render category rail here -->`, `<!-- BE: render shared HVAC_PRODUCTS catalog cards here -->` | Supports `?category=furnaces|systems|filters|thermostats|parts|commercial` and `?inspect=<id>` / `?id=<id>` |
| `pages/product-detail.html` | `<!-- BE: render product detail hero here -->`, `<!-- BE: render technical specifications here -->`, `<!-- BE: render customer reviews here -->`, `<!-- BE: render related products here -->` | Hydrated via `?id=<product.id>` |
| `pages/services.html` | `<!-- BE: render services list here -->` | 2x4 grid covering all 8 Pozitive HVAC/IAQ/Sheet Metal services |
| `pages/support.html` | `<!-- BE: render troubleshooting items here -->` | Troubleshooting accordion, Ask the Expert, 6 Guides, Product Knowledge |
| `pages/special-offers.html` | `<!-- BE: render special offers list here -->`, `<!-- BE: render offer expiration date here -->` | Whole-House Air Cleaner promo + 4 ticket vouchers (Expires `12/31/2026`) |
| `pages/financing.html` | `<!-- BE: render financing partner portal link here -->` | External lender application link slot |
| `pages/about.html` | `<!-- BE: render customer reviews here -->`, `<!-- BE: render photo gallery items here -->` | Story, Reviews, Qualifications, Photo Gallery, 9-City Service Area |
| `pages/contact.html` | `<!-- BE: render direct contact channels here -->` | Direct Phone / SMS / Email channels & call preparation checklist |

## 4. Direct Contact & Lead Policy

Zero `<form>` elements are rendered across public pages. Every primary conversion CTA connects homeowners directly to Shorewood dispatch via phone (`tel:+18159095272`), SMS (`sms:+18159095272`), or email (`mailto:service@pozitivehvac.com`).

## 5. Local Preview (IDE Live Server)

Open the workspace in your IDE, right-click `index.html`, and choose **Open with Live Server** (typically served at `http://127.0.0.1:5500/index.html`). No Node build tools, bundlers, or Python servers are required.
