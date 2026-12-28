# 01 — UI Specifications, Behavior & Engineering Rules

> **Status:** `LOCKED`  
> **Project:** **Ovenlore** (`ovenlore`)  
> **Applies To:** All `20 Pages` + `2 Global Overlays` listed in [00-locked-pages-inventory.md](./00-locked-pages-inventory.md)  
> **Design Tokens:** [01-design-system-and-theme.md](../01-design-system-and-theme.md)

---

## 1. Responsive Navigation & Mobile UX (Zero Side-Drawer on Storefront)

### Storefront Mobile (`< 768px`)
- **No Side / Hamburger Navigation Drawer** on the customer storefront.
- **Sticky Mobile Bottom Bar** (`fixed bottom-0 inset-x-0 z-40`, Pure White `#FFFFFF` with `1px solid #E5D6C9` top border, `safe-area-inset-bottom` padding):
  1. **Home** (`/`)
  2. **Menu** (`/menu`)
  3. **Cart** (Opens Cart Drawer / Sheet — shows live Terracotta `#C97859` count badge)
  4. **Orders** (`/orders`)
  5. **More** (Last button — opens **Bottom Sheet** sliding up from bottom)
- **`More` Bottom Sheet (Slides Up from Bottom):**
  - Rounded top corners (`rounded-t-2xl`), drag-handle pill at top, dimmed backdrop (`bg-black/40 backdrop-blur-xs`).
  - Contains: **Custom Cake Studio** (`/custom-cake`), **Gifting & Hampers** (`/gifting`), **My Profile / Login** (`/profile` or `/login`), and **WhatsApp / Store Contact**.
- **Bottom Clearance:** All storefront pages must include `pb-24 md:pb-0` on `<main>` so content and footer links are never hidden behind the sticky mobile bottom bar.
- **Menu Filters on Mobile:** The `/menu` left filter sidebar collapses into a **"Filters & Sort"** pill button that opens a **Bottom Sheet** on mobile.

### Admin Panel Mobile / Tablet (`< 1024px`)
- The fixed Espresso (`#2B1714`) left sidebar collapses into a clean **top bar + collapsible admin drawer** so tables, KPIs, and KOT cards remain readable on tablets and phones.

---

## 2. Real-World Image & Card Guardrails

- **Aspect Ratio Lock:** Every product card image uses `aspect-square` (`1:1`) with `object-cover` inside a Cream Beige (`#F1E4D8`) container (`rounded-xl`).
- **Broken / Missing Image Fallback:** Every `<img />` (or `next/image`) must handle `onError` gracefully by showing a clean Cream Beige placeholder with a minimal `CakeSlice` Lucide icon — never a broken browser icon.
- **Consistent Line Clamping:** Product titles clamp to `line-clamp-1` or `line-clamp-2` with fixed card flex structure (`flex flex-col justify-between`) so all cards in a row have identical height regardless of title length.

---

## 3. Interactive States (Loading, Empty, Error & Optimistic UI)

- **Loading Skeletons:** Use Soft Beige (`#E8D6C5/50`) & Cream (`#F1E4D8`) shimmer skeletons matching exact card/table shapes — avoid generic full-screen spinners.
- **Empty States:** Every list view (Empty Cart Drawer, No Search Results, No Orders, No Custom Requests) must display a minimal Lucide icon, helpful 1-line copy, and a primary Espresso/Terracotta CTA (e.g., `"Explore Menu →"`).
- **Optimistic Add-to-Cart Feedback:** Clicking `+ Add to Cart` immediately updates the Redux cart, increments the Navbar/Bottom Bar badge, and briefly switches the button state to `"Added ✓"` (Sage Green `#6F8B70` for `1.2s`) or shows an inline `- 1 +` stepper.
- **Toast Notifications:** `react-hot-toast` styled in Deep Espresso (`#2B1714`) background, Warm Ivory (`#F7F0E8`) text, and Terracotta (`#C97859`) / Sage Green (`#6F8B70`) status icons.

---

## 4. Motion, Keyboard & Accessibility (Do's & Don'ts)

### Do's
- Subtle image zoom on card hover (`group-hover:scale-[1.04] transition-transform duration-300 ease-out`).
- Smooth spring/ease slide for **Slide-Over Cart Drawer** (right on desktop, bottom sheet on mobile) and **Bottom Sheets**.
- `ESC` key and backdrop click must close all modals, Quick-View, Cart Drawer, and Bottom Sheets.
- Accessible `44px × 44px` minimum touch targets on mobile buttons/pills and Terracotta (`#C97859`) keyboard focus rings.
- Navbar transitions smoothly on scroll (`bg-[#F7F0E8]/90 backdrop-blur-md border-b border-[#E5D6C9]`).

### Don'ts (Strict Guardrails)
- **NO** AI-slop visuals: no neon/purple gradients, no pulsing background blobs, no gradient text, no emoji clutter in UI labels.
- **NO** layout shift (`CLS`) when images or skeletons load.
- **NO** heavy continuous animations that lag low-end mobile devices.

---

## 5. White-Label & Print Rules

- **Zero Hardcoded Branding:** Brand Name (`Ovenlore`), Logo URL, Tagline, Support Phone/WhatsApp, Address, GSTIN, and Delivery Charges must be read from **Store Settings** (DB-backed context with sensible fallback), never hardcoded in JSX.
- **Currency & Number Formatting:** Always format INR using `Intl.NumberFormat('en-IN')` (e.g., `₹1,799`).
- **Print-Ready Styles (`@media print`):**
  - **Customer GST Invoice** (`/orders`) and **Admin Kitchen Order Ticket (KOT)** (`/admin/orders`) must hide navbars/sidebars/buttons during print and render crisp black-on-white thermal/A4-ready layouts.
