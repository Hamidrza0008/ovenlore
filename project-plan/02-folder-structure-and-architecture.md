# 02 — Folder Structure & Modular Architecture

> **Status:** `LOCKED`  
> **Project:** **Ovenlore** (`ovenlore`)  
> **Framework:** Next.js (App Router + TypeScript `.tsx` / `.ts`)  
> **Design & UI Rules:** [01-design-system-and-theme.md](./01-design-system-and-theme.md) · [01-ui-specs-and-rules.md](./frontend-ui/01-ui-specs-and-rules.md)

---

## 1. Core Component Pattern

Every route follows a strict modular hierarchy:

```text
Route (app/.../page.jsx)  →  Main Page Component (components/<page>/<Page>.jsx)  →  Section / UI Components
```

- **`page.jsx` stays thin:** Only imports and renders the main page component (plus Next.js `metadata` if needed). Never put full page JSX directly in `page.jsx`.
- **Main Page Component acts as assembler:** Composes clean, single-responsibility section components inside its own feature folder.
- **Shared UI vs Page-Specific UI:** Reusable storefront/admin pieces (e.g., `ProductCard`, `Navbar`, `Footer`, `AdminSidebar`) live in `components/shared/` or `components/layout/`; page-specific sections stay inside `components/<page>/`.

---

## 2. Locked Repository Structure (`ovenlore/`)

```text
ovenlore/
├── .env.example
├── .gitignore
├── middleware.js                          # Protects all /admin/* (except /admin/login) & /profile, /orders
├── next.config.mjs
├── package.json
│
├── app/
│   ├── globals.css                        # Tailwind v4 + locked :root theme tokens
│   ├── layout.js                          # Fonts (Playfair Display, Inter), ReduxProvider, StoreSettingsProvider, Toaster
│   ├── page.js                            # Route: / (renders HomePage)
│   │
│   ├── menu/page.jsx                      # Route: /menu
│   ├── product/[id]/page.jsx              # Route: /product/[id]
│   ├── custom-cake/page.jsx               # Route: /custom-cake
│   ├── gifting/page.jsx                   # Route: /gifting
│   ├── checkout/page.jsx                  # Route: /checkout
│   ├── orders/page.jsx                    # Route: /orders
│   ├── profile/page.jsx                   # Route: /profile
│   ├── login/page.jsx                     # Route: /login
│   ├── signup/page.jsx                    # Route: /signup
│   │
│   ├── admin/
│   │   ├── login/page.jsx                 # Route: /admin/login
│   │   └── (dashboard)/
│   │       ├── layout.js                  # AdminSidebar + responsive shell
│   │       ├── dashboard/page.jsx         # Route: /admin/dashboard
│   │       ├── orders/page.jsx            # Route: /admin/orders
│   │       ├── inventory/page.jsx         # Route: /admin/inventory
│   │       ├── addproduct/page.jsx        # Route: /admin/addproduct
│   │       ├── custom-orders/page.jsx     # Route: /admin/custom-orders
│   │       ├── customers/page.jsx         # Route: /admin/customers
│   │       ├── coupons/page.jsx           # Route: /admin/coupons
│   │       ├── sales/page.jsx             # Route: /admin/sales
│   │       └── settings/page.jsx          # Route: /admin/settings
│   │
│   └── api/                               # Backend REST Route Handlers
│       ├── health/route.js
│       ├── settings/route.js              # Public storefront branding/slots + Admin PUT
│       ├── auth/                          # login, signup, logout, me
│       ├── products/                      # GET, POST, PUT, DELETE + [id]
│       ├── reviews/                       # GET, POST product reviews
│       ├── cart/                          # DB cart sync for logged-in users
│       ├── coupons/                       # validate coupon + admin CRUD
│       ├── payment/                       # create-order, verify (Razorpay)
│       ├── orders/                        # customer orders GET/POST, cancel, invoice
│       ├── custom-orders/                 # customer submit + admin quote/update
│       ├── upload/                        # product & custom cake image upload
│       └── admin/                         # login, logout, orders, update-status, analytics, customers
│
├── components/
│   ├── layout/                            # Navbar, Footer, MobileBottomBar, MoreBottomSheet, LayoutWrapper
│   ├── overlays/                          # CartDrawer, QuickViewModal, SearchModal
│   ├── shared/                            # ProductCard, SkeletonCard, EmptyState, PriceTag
│   │
│   ├── home/                              # HomePage, HeroSection, BestsellersSection, CategoriesSection, CustomStudioBanner, TrustAndReviews
│   ├── menu/                              # MenuPage, MenuHeader, FilterSidebar, FilterBottomSheet, ProductGrid
│   ├── product/                           # ProductDetailPage, ProductGallery, ProductConfigurator, ProductReviews, RelatedProducts
│   ├── custom-cake/                       # CustomCakePage, BuilderSteps, ShapeFlavorForm, ReferenceUpload, EstimateSidebar
│   ├── gifting/                           # GiftingPage, GiftingHero, HampersGrid, CorporateBanner
│   ├── checkout/                          # CheckoutPage, AddressSection, DeliverySlotPicker, PaymentSelector, OrderSummary
│   ├── orders/                            # OrdersPage, ActiveOrderStepper, OrderCard, InvoicePrintView
│   ├── profile/                           # ProfilePage, ProfileSidebar, PersonalInfoCard, SavedAddressesCard
│   ├── auth/                              # LoginPage, SignupPage, AuthSplitLayout
│   │
│   └── admin/
│       ├── shared/                        # AdminSidebar, AdminTopBar, AdminKpiCard
│       ├── login/                         # AdminLoginPage
│       ├── dashboard/                     # DashboardPage, RevenueChart, TopCakesList, RecentOrdersTable
│       ├── orders/                        # OrdersBoardPage, StatusTabs, OrderTicketCard, KotPrintView
│       ├── inventory/                     # InventoryPage, InventoryFilters, InventoryCard, EditProductModal
│       ├── add-product/                   # AddProductPage, ProductForm, VariantPricingTable, LiveCardPreview
│       ├── custom-orders/                 # CustomOrdersPage, CustomRequestCard, QuoteModal
│       ├── customers/                     # CustomersPage, CustomerTable
│       ├── coupons/                       # CouponsPage, CouponList, CreateCouponForm
│       ├── sales/                         # SalesPage, FinancialKpis, SalesCharts, SettlementTable
│       └── settings/                      # SettingsPage, BrandingForm, DeliverySlotsForm, TaxPaymentForm
│
├── lib/
│   ├── db.js                              # MySQL connection pool (mysql2/promise)
│   ├── auth.js                            # JWT sign/verify helpers (verifyUser, verifyAdmin)
│   ├── razorpay.js                        # Razorpay client & HMAC signature verifier
│   ├── formatters.js                      # INR currency, dates, order ID formatting
│   └── validators.js                      # Server-side input & price validation helpers
│
├── redux/
│   ├── store.js                           # Redux Toolkit + redux-persist
│   ├── ReduxProvider.jsx
│   └── slices/
│       ├── cartSlice.js                   # Cart items, weight, eggless, cake message, add-ons
│       └── uiSlice.js                     # CartDrawer open/close, QuickView product, SearchModal
│
├── public/
│   ├── uploads/                           # Local uploaded images (dev/self-hosted)
│   └── assets/                            # Page-wise static storefront assets
│       ├── brand/                         # Default logo/favicon
│       ├── home/                          # Hero cake, category thumbnails, custom banner cake
│       ├── gifting/                       # Gifting hero & corporate hamper visuals
│       └── auth/                          # Login & signup split-screen cake photography
│
├── scripts/
│   ├── schema.sql                         # Complete MySQL schema
│   └── seed.js                            # Initial demo products, coupons, store settings & admin seed
│
└── project-plan/                          # Source-of-Truth documentation & UI mockups
    ├── 01-design-system-and-theme.md
    ├── 02-folder-structure-and-architecture.md
    ├── frontend-ui/
    └── features/
```

---

## 3. Source of Truth & Asset Rules

1. **Documentation First:** Before building any page or API, inspect `project-plan/` specs and the matching UI mockup in `project-plan/frontend-ui/`.
2. **Real Modular Components:** Reference PNGs are visual blueprints only — rebuild every screen as clean, responsive JSX + Tailwind components.
3. **Page-Wise Assets:** Store static showcase images inside `public/assets/<page>/` and map them directly in the UI.
