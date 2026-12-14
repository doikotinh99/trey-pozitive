# Frontend Handoff Documentation

Static pure HTML5 / CSS3 / ES6+ frontend package for **Pozitive Heating & Cooling, Inc.** (`209 Brook Forest Ave, Shorewood, IL 60404`).

This branch maintains **100% schema parity** with the shared multi-branch HVAC backend product contract (`HVAC_PRODUCTS`, 32 fields) while implementing the **V5 Red, White & Blue** brand palette across all 12 pages:
- **Brand-Led Palette (`--pozitive-*` Logo-Derived Tokens, WCAG AA+ Verified):** Royal Blue (`#1B4FA0`), Deep Navy (`#0B2545`), Ice Blue (`#EAF1FB`), Cloud (`#F4F7FB`), Brand Red (`#C8202F` paired with White `#FFFFFF` for primary CTAs), Light Red (`#FF8A8F` for dark-navy accents and charcoal-ink highlights), Soft Red (`#FDECEE` / `#8A1420`), Pure White (`#FFFFFF`), Neutral Surface (`#F8FAFC`), Charcoal Ink (`#1F2533`), and Muted Text (`#4F5B6B`).
- **BEM Color Modifiers:** `--blue` (royal blue / mastheads / buttons), `--navy` (deep navy sections), `--ice` (soft ice-blue panels), `--red` (primary CTAs, urgent callouts, coupon stubs), `--accent` (light-red highlights on navy or dark-ink badges), and `--on-navy` (eyebrow stickers on navy).
- **Asset Cache-Busting:** Every stylesheet `<link>`, CSS `@import`, `<script type="module">`, and relative ES module `import` carries `?v=5.3.0`.
- **Global Chrome:** Soft ice-blue slim announcement bar + crisp white sticky header with recolored red/white/blue Pozitive logo, blue active underline, Brand Red 24/7 phone CTA, and accessible submenus + bold Deep-Navy user-intent footer with sweeping red/white ribbon motif + compact 2-action mobile contact bar (`Call 24/7`, `Contact`).
- **Home (`index.html` — 10-Section Narrative):**
  1. Navy-to-Royal-Blue Brand-Impact Hero (*"Comfort has a new attitude."*) with red/white orbital ribbons, organic masked technician photo, red/white/blue Pozitive logo seal, and emblem
  2. Full-width `HOT. COLD. FRESH. COMFORTABLE.` accessible CSS marquee (hover/focus pause + `prefers-reduced-motion` static fallback)
  3. Asymmetric Three Service Worlds (`HEATING` Brand-Red dominant with crisp white text, `COOLING` Deep-Navy/White, `FRESH AIR` Cloud/Red-accent)
  4. *"Inside a more comfortable home"* full-width interior photo + red/white airflow ribbon + 4 connected comfort nodes (*"Comfort is more than temperature. It's the air moving through every room."*)
  5. *"The people behind the comfort"* asymmetric technician story
  6. Dedicated Sheet Metal feature (*"Made to fit. Built to flow."*)
  7. Bold Deep-Navy campaign poster offer (`$75 OFF`, `CLEANAIR75` with Copy Code)
  8. *"Local roots. Real comfort."* compact typographic directory of 9 communities with Shorewood HQ highlight
  9. Customer Voice oversized editorial pull-quote + 2 compact neighbor excerpts (verbatim Mark D., Lauren & Brian T., Sandra K.)
  10. Brand-Red final action (*"Let's get your comfort back."*) with crisp white text and blue/white CTAs
- **Equipment Showroom (`pages/products.html`):** Bold navy/blue showroom masthead (*"Find the right system for your home."*), Homeowner View / Field Tech Portal mode switch, live search with clear button, sticky filter sidebar (mobile drawer), URL `?category=` persistence, 2-Column Grid / Spec Rows toggle, Illinois DOE North Region explainer, and Manual J sizing callout.
- **Product Detail (`pages/product-detail.html`):** Contextual breadcrumb & role bar, 50/50 gallery & variant buy box, 4-column KPI strip, 3-panel technical accordion, verified reviews, Field Tech panel, and related equipment.
- **Purpose-Built Inner Pages:**
  - `pages/services.html`: Blue/navy masthead (*"Comfort problems? Start with the right team."*), sticky numbered index (`01`–`08`), eight alternating visual chapters, and separated dealer/IAQ/repaired brand tiers.
  - `pages/support.html`: Calm white/blue Answer Desk with red/blue airflow ribbon graphic, prominent Gas/CO emergency safety banner, homeowner-safe troubleshooting accordion (with explicit stop-and-call guidance), 6 numbered guides, Product Knowledge on soft ice-blue, and related resource links.
  - `pages/special-offers.html`: Blue/navy campaign hero (*"Good comfort. Better offers."*), Deep-Navy featured `$75.00 Off` (`CLEANAIR75`) poster block with IAQ link, 4 isolated-print/copyable vouchers (`POZINSTALL100`, `CLEANAIR75`, `TUNEUP25`, `REPAIR20`), Illinois utility rebate guidance with eligibility disclosure, and Phone/Financing/Services CTA.
  - `pages/financing.html`: Clean white/ice-blue intro (*"A comfortable home should feel within reach."*), 3 payment paths (without fabricated rates/lenders), 4-step exploration timeline, eligible project types, accepted payments, and prominent APR/terms/credit-approval disclosure.
  - `pages/about.html`: Editorial photo intro (*"Good people. Better home comfort."*) with blue/red graphic accent, local story, 4 qualifications, oversized editorial pull-quote reviews, varied-size lightbox photo gallery, and 9-community Shorewood HQ directory.
  - `pages/contact.html`: Blue/navy masthead (*"Talk to your local comfort team."*), Brand-Red phone action, direct email, Google Maps directions link, and 5-point call preparation checklist.
  - `pages/glossary.html`: Live searchable HVAC glossary with topic filters + open editorial FAQ section.
  - `pages/privacy-policy.html` & `pages/sitemap.html`: Preserved legal copy and verified route directory.

## 1. Directory Structure

```text
/
  index.html                      # Home page (V4 Positively Different 10-section composition)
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
    FRONTEND-HANDOFF.md           # This backend integration & claims-review guide
  assets/
    data/
      products.json               # Shared BE HVAC_PRODUCTS JSON fixture (28 items, exact 32-field contract)
    css/
      base/                       # reset.css, variables.css, typography.css
      layout/                     # grid.css, announcement.css, header.css, footer.css
      components/                 # button.css, card.css, dropdown.css, floating-bar.css, accordion.css, tabs.css, weather-motifs.css, impact-motion.css, action-deck.css, logo-watermark.css, coupon.css, lightbox.css, catalog-emp.css
      pages/                      # home.css, home-divisions.css, home-sections.css, home-coverage.css, catalog-layout.css, catalog-filters.css, catalog-cards.css, product-detail.css, product-detail-buy.css, product-detail-sections.css, services.css, support.css, special-offers.css, financing.css, about.css, info-pages.css
      main.css                    # Shared base, layout, and component imports (?v=5.3.0)
    js/
      core/                       # config.js, dom.js, events.js, utils.js, products-store.js
      components/                 # menu.js, scroll-ui.js, accordion.js, tabs.js, coupon-print.js, lightbox.js, catalog-emp.js, reveal.js
      pages/                      # catalog-cards.js, catalog-helpers.js, catalog-page.js, pdp-editorial.js, pdp-reviews.js, pdp-render.js, product-detail.js, glossary.js
      main.js                     # Application entry point (?v=5.3.0)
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

## 4. Owner Content Accuracy & Claims Review Log (V4 Section 16)

Before final production publication, confirm the following items with the business owner:
1. **Energy-savings percentage ("up to 50%"):** Earlier copy on `pages/products.html` and `pages/support.html` stated up to 50% savings vs. 65% AFUE furnaces; updated in V4 to neutral, qualified wording pending manufacturer/DOE baseline confirmation.
2. **IAQ / GPS Plasma wording ("pathogens" & "without producing ozone"):** Earlier glossary copy on `pages/glossary.html` contained unverified pathogen-removal and zero-ozone wording; updated in V4 to neutral product language referencing manufacturer documentation.
3. **Privacy Policy SMS reference (`pages/privacy-policy.html`):** Preserved verbatim per legal-copy policy (`"by phone, SMS, or email"`). No `sms:` CTA buttons are displayed on public pages unless SMS dispatch is confirmed by the owner.
4. **Upfront flat-rate pricing wording:** Preserved where present on `pages/services.html`, `pages/products.html`, and `pages/product-detail.html`; confirm current pricing structure with the owner.
5. **Coupon expiration dates (`12/31/2026`), customer reviews, and Amana/EPA credentials:** Preserved verbatim from source; verify ongoing validity prior to launch.

## 5. Direct Contact & Lead Policy

Zero `<form>` elements are rendered across public pages. Every primary conversion CTA connects homeowners directly to Shorewood dispatch via phone (`tel:+18159095272`) or email (`mailto:service@pozitivehvac.com`).

## 6. Local Preview (IDE Live Server)

Open the workspace in your IDE, right-click `index.html`, and choose **Open with Live Server** (typically served at `http://127.0.0.1:5500/index.html`). No Node build tools, bundlers, or Python HTTP servers are required.

## 7. Swapping the Brand Logo

The brand logo is a single file: `assets/images/logo.png`. It powers the header logo, footer badge, hero seal, and every `.has-logo-mark` background watermark (`assets/css/components/logo-watermark.css`).

To replace it (for example with the original high-resolution Pozitive logo):
1. Overwrite `assets/images/logo.png` (transparent PNG; square or horizontal both work, the header uses `width: auto` with `max-width`).
2. Bump the `?v=` query on `logo.png` references in all HTML files and in `logo-watermark.css`.
