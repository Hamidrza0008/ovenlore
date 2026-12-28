# 02 — UI Build Execution Plan (Branching, Commits & Assets)

> **Status:** `LOCKED`  
> **Project:** **Ovenlore** (`ovenlore`)  
> **Scope:** Frontend UI Build (`20 Pages + 2 Overlays`) using locked mockups, design tokens, and `lib/mock-data.ts` before backend wiring.

---

## 1. Git Branching & PR Workflow

1. **Branch 1 — `feat/storefront-ui`:**
   - Build Steps **1 to 10** (Theme/Shell + 10 Customer Storefront pages).
   - **One Step / Page = One Atomic Commit.**
   - **PAUSE CHECKPOINT:** After Step 10 (`/profile`), **STOP**, push `feat/storefront-ui`, raise PR & merge into `main`, and wait for owner review.
2. **Branch 2 — `feat/admin-ui`:**
   - Branched from updated `main`.
   - Build Steps **11 to 20** (Admin Shell/Login + 9 Admin pages).
   - **One Page = One Atomic Commit.**
   - Push `feat/admin-ui`, raise PR & merge into `main`.

---

## 2. Exact Step-by-Step Build & Commit Order

### Phase A: Storefront (`feat/storefront-ui`)
| Step | Scope | Key Files / Routes | Commit Message |
| :---: | :--- | :--- | :--- |
| **1** | Theme, Fonts, Redux & App Shell | `app/globals.css`, `app/layout.tsx`, `redux/*`, `lib/mock-data.ts`, `components/layout/*`, `components/overlays/*`, `components/shared/*` | `feat(ui): setup theme tokens, fonts, redux, and app shell` |
| **2** | Auth Pages | `app/login/page.tsx`, `app/signup/page.tsx`, `components/auth/*` | `feat(ui): build customer login and signup pages` |
| **3** | Home Page | `app/page.tsx`, `components/home/*`, `public/assets/home/*` | `feat(ui): build storefront home page` |
| **4** | Menu / Catalog Page | `app/menu/page.tsx`, `components/menu/*` | `feat(ui): build menu catalog with filters and sort` |
| **5** | Product Detail Page | `app/product/[id]/page.tsx`, `components/product/*` | `feat(ui): build product detail configurator and reviews` |
| **6** | Custom Cake Studio | `app/custom-cake/page.tsx`, `components/custom-cake/*` | `feat(ui): build 4-step custom cake studio` |
| **7** | Gifting & Hampers | `app/gifting/page.tsx`, `components/gifting/*`, `public/assets/gifting/*` | `feat(ui): build gifting and hampers page` |
| **8** | Checkout Page | `app/checkout/page.tsx`, `components/checkout/*` | `feat(ui): build checkout with slots, coupons, and payment ui` |
| **9** | Orders & Live Tracking | `app/orders/page.tsx`, `components/orders/*` | `feat(ui): build orders tracking stepper and gst invoice ui` |
| **10** | Customer Profile | `app/profile/page.tsx`, `components/profile/*` | `feat(ui): build customer profile and saved addresses` |

### Phase B: Admin Command Center (`feat/admin-ui`)
| Step | Scope | Key Files / Routes | Commit Message |
| :---: | :--- | :--- | :--- |
| **11** | Admin Shell & Login | `app/admin/login/page.tsx`, `app/admin/(dashboard)/layout.tsx`, `components/admin/shared/*`, `components/admin/login/*` | `feat(admin-ui): build admin shell sidebar and login page` |
| **12** | Executive Dashboard | `app/admin/(dashboard)/dashboard/page.tsx`, `components/admin/dashboard/*` | `feat(admin-ui): build executive dashboard with kpis and charts` |
| **13** | Orders & Kitchen Board | `app/admin/(dashboard)/orders/page.tsx`, `components/admin/orders/*` | `feat(admin-ui): build orders kitchen board and kot print view` |
| **14** | Inventory Management | `app/admin/(dashboard)/inventory/page.tsx`, `components/admin/inventory/*` | `feat(admin-ui): build inventory management and edit modal` |
| **15** | Add / Edit Product | `app/admin/(dashboard)/addproduct/page.tsx`, `components/admin/add-product/*` | `feat(admin-ui): build add product form with live card preview` |
| **16** | Custom Cake Requests | `app/admin/(dashboard)/custom-orders/page.tsx`, `components/admin/custom-orders/*` | `feat(admin-ui): build custom cake requests and quote ui` |
| **17** | Customers CRM | `app/admin/(dashboard)/customers/page.tsx`, `components/admin/customers/*` | `feat(admin-ui): build customers crm directory` |
| **18** | Coupons & Offers | `app/admin/(dashboard)/coupons/page.tsx`, `components/admin/coupons/*` | `feat(admin-ui): build coupons and offers management` |
| **19** | Sales & Financial Reports | `app/admin/(dashboard)/sales/page.tsx`, `components/admin/sales/*` | `feat(admin-ui): build sales reports, charts, and csv export ui` |
| **20** | Store Settings (White-Label) | `app/admin/(dashboard)/settings/page.tsx`, `components/admin/settings/*` | `feat(admin-ui): build white-label store settings page` |

---

## 3. Image Assets & Verification Rules

- **Page-Wise Real Assets:** Generate/source realistic bakery & cake photos matching the mockups and store under `public/assets/{home,products,gifting,auth,brand}/`.
- **Visual Check:** Inspect the target PNG in `project-plan/frontend-ui/` before coding each page.
- **Build Check:** Run `npx tsc --noEmit` (or `npm run build`) before committing each step so TypeScript & Tailwind stay error-free.
