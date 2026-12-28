# 00 — Ovenlore Features, Flows & Modules Master Index

> **Status:** `LOCKED`  
> **Project:** **Ovenlore** (`ovenlore`) — Universal White-Label Cake Shop & Bakery Management System  
> **Purpose:** Complete map of every feature, customer/admin flow, and module spec inside `project-plan/features/`.

---

## Feature Modules Tracker

| # | Module | Spec File | Status | Core Scope |
| :---: | :--- | :--- | :---: | :--- |
| **01** | **Auth, Middleware & Security** | [01-auth-and-security.md](./01-auth-and-security.md) | `LOCKED` | Customer/Admin JWT, Edge Middleware, Saved Addresses, Post-Login Cart Sync |
| **02** | **Catalog, Variants, Search & Reviews** | [02-catalog-variants-and-reviews.md](./02-catalog-variants-and-reviews.md) | `LOCKED` | Menu Filters, Weight Pricing, Eggless, Quick-View, Reviews, Image Upload |
| **03** | **Cart, Delivery Slots, Coupons & Payments** | [03-cart-checkout-and-payments.md](./03-cart-checkout-and-payments.md) | `LOCKED` | Cart Drawer, DB Cart Sync, Slots, Coupons, Razorpay + COD, Stock Deduction |
| **04** | **Order Lifecycle, Tracking, KOT & Invoice** | [04-orders-tracking-kot-and-invoice.md](./04-orders-tracking-kot-and-invoice.md) | `LOCKED` | 6-Stage Pipeline, Live Stepper, Cancel/Reorder, GST Invoice, Admin KOT |
| **05** | **Custom Cake Studio & Quote Flow** | [05-custom-cake-studio.md](./05-custom-cake-studio.md) | `LOCKED` | 4-Step Bespoke Builder, Photo Upload, Admin Quote & Approval |
| **06** | **Admin Command Center & White-Label** | [06-admin-command-center-and-whitelabel.md](./06-admin-command-center-and-whitelabel.md) | `LOCKED` | KPIs, Recharts, Inventory `+/-`, CRM, Coupons, CSV Export, Store Settings |

---

## Complete Feature & Flow Breakdown

### 1. Customer Storefront Flows
- **Discovery & Browsing (Guest-Friendly):**
  - Editorial Hero with Occasion Quick-Chips (`Birthday`, `Anniversary`, `Eggless`, `Kids`).
  - Full Catalog (`/menu`) with Category, Occasion, Weight (`500g / 1kg / 2kg`), `100% Eggless Only` toggle, Price Range, Search & Sorting.
  - Curated Gifting & Celebration Hampers (`/gifting`) + Corporate Bulk Quote trigger.
  - Instant Search & 1-Click Quick-View Modal (`O2`) from any page.
- **Product Personalization (`/product/[id]`):**
  - Dynamic weight-based pricing (`500g`, `1kg`, `2kg`), Eggless / With Egg toggle, Custom Cake Message input, Celebration Add-ons (Candles, Toppers, Gift Cards), and Verified Customer Reviews.
- **Custom Cake Studio (`/custom-cake`):**
  - 4-step interactive builder (Shape/Tiers, Weight, Flavor & Eggless, Inspiration Photo Upload + Color Theme + Event Date) with live estimated price range.
- **Frictionless Auth & Smart Cart:**
  - Slide-Over Cart Drawer (desktop) / Bottom Sheet (mobile) with Free Delivery Progress Bar & Quick Add-on Upsells.
  - Sticky Mobile Bottom Bar (`Home`, `Menu`, `Cart`, `Orders`, `More` Bottom Sheet — zero side drawer).
  - Guest cart persists in `localStorage` and merges into MySQL `cart_items` automatically upon Login/Signup.
- **Smart Checkout & Payments (`/checkout`):**
  - Saved/New Delivery Address, Delivery Date & Time Slot picker (including Midnight surcharge), Promo Coupon validation, **Razorpay (UPI/Cards/Netbanking)** + **COD**, and atomic server-side stock deduction.
- **Post-Order Experience (`/orders` & `/profile`):**
  - 6-Stage Live Tracking Stepper (`Pending → Confirmed → Baking → Packed → Out for Delivery → Delivered`), Self-serve Cancel (if `Pending`) with stock restore, 1-Click Reorder, Printable GST Invoice, and Profile/Saved Addresses management.

### 2. Admin Bakery Command Center Flows
- **Executive Dashboard (`/admin/dashboard`):** Real-time Revenue, Active Orders, AOV, Low-Stock Alerts, Recharts 7-day/30-day trends, Top-Selling Cakes.
- **Orders & Kitchen Board (`/admin/orders`):** 6-stage status tabs, search by Order ID/phone, 1-click status advance, Print Kitchen Order Ticket (KOT) with weight/eggless/cake message.
- **Inventory & Product Editor (`/admin/inventory`, `/admin/addproduct`):** Image upload (local `/public/uploads` + optional Cloudinary), weight-variant pricing table, inline stock `+/-`, Active/Hidden visibility toggle, Edit modal, Delete.
- **Custom Cake Requests (`/admin/custom-orders`):** Review customer reference photos & specs, set final quote price, approve/update status.
- **CRM & Promotions (`/admin/customers`, `/admin/coupons`):** Customer Lifetime Value (LTV), order count, VIP tiering, and full Coupon CRUD with redemption tracking.
- **Financials & White-Label Control (`/admin/sales`, `/admin/settings`):** Date-range revenue breakdown, COD vs Online split, CSV/Excel export, and **Store Settings** (Shop Name, Logo, WhatsApp, GST %, Delivery Fees/Slots, Store Open/Closed toggle).
