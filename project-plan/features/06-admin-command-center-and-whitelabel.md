# Feature 06 — Admin Command Center, Analytics, CRM, Coupons & White-Label Settings

> **Status:** `LOCKED`  
> **Project:** **Ovenlore** (`ovenlore`)  
> **Automation Standard:** Implementation-ready spec. Follow exact file paths, DB columns, API contracts, and UI wiring below.  
> **Related Docs:** [03-tech-stack-and-database.md](../03-tech-stack-and-database.md) · [01-ui-specs-and-rules.md](../frontend-ui/01-ui-specs-and-rules.md)

---

## 1. Overview & White-Label Architecture

Powers the business intelligence, promotions, CRM, and commercial white-label layer of **Ovenlore**:
- **Zero Hardcoded Branding (`StoreSettingsProvider`):** Every storefront & admin page reads `shop_name`, `tagline`, `logo_url`, `phone`, `whatsapp_number`, `gstin`, `gst_percent`, `delivery_slots_json`, and `is_store_open` from MySQL `store_settings`.
- **Real-Time Analytics (`/admin/dashboard` & `/admin/sales`):** Real aggregated MySQL KPIs (excluding `Cancelled` orders), Recharts 7d/30d revenue trends, category donut, COD vs Razorpay split, and CSV export.
- **CRM & Coupons (`/admin/customers` & `/admin/coupons`):** Customer Lifetime Value (LTV), VIP tiering, and full promo code CRUD.

### Admin Analytics & White-Label Flow
```mermaid
flowchart TD
    SettingsDB[("MySQL store_settings (id=1)")] -->|"GET /api/settings"| StoreProvider["StoreSettingsProvider (app/layout.tsx)"]
    StoreProvider -->|"Dynamic Brand, Slots, GST, Store Open"| Storefront["Storefront Pages + Invoices + KOT"]
    AdminSettings["/admin/settings"] -->|"PUT /api/settings (adminToken)"| SettingsDB
    OrdersDB[("MySQL orders + users + products")] -->|"GET /api/admin/analytics?range=30d"| Dash["/admin/dashboard & /admin/sales (Recharts + CSV)"]
    OrdersDB -->|"GET /api/admin/customers"| CRM["/admin/customers (LTV + VIP Tiers)"]
    CouponsDB[("MySQL coupons")] -->|"GET / POST / PUT / DELETE /api/coupons"| CouponsUI["/admin/coupons"]
```

---

## 2. Database Tables Involved

- `store_settings` (singleton row `id = 1`)
- `coupons`
- Aggregated queries across `orders`, `users`, `products` (all defined in [03-tech-stack-and-database.md](../03-tech-stack-and-database.md))

---

## 3. Complete API Inventory (`7 Endpoints`)

| # | Method & Endpoint | Auth | Purpose | Consumed By |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `GET /api/settings` | Public | Return storefront branding, fees, slots, `is_store_open` | `StoreSettingsProvider`, `CheckoutPage`, `Footer` |
| 2 | `PUT /api/settings` | `adminToken` | Update white-label branding, GST%, slots, toggles | `SettingsPage.tsx` |
| 3 | `GET /api/admin/analytics` | `adminToken` | Dashboard KPIs, sales charts, top cakes, settlement rows | `DashboardPage.tsx`, `SalesPage.tsx` |
| 4 | `GET /api/admin/customers` | `adminToken` | Customer directory with total orders, LTV, last order | `CustomersPage.tsx` |
| 5 | `GET /api/coupons` | `adminToken` | List all promo coupons & redemption counts | `CouponsPage.tsx` |
| 6 | `POST /api/coupons` | `adminToken` | Create new coupon code | `CreateCouponForm.tsx` |
| 7 | `PUT / DELETE /api/coupons/[id]` | `adminToken` | Toggle active state, edit, or delete coupon | `CouponList.tsx` |

### Exact Endpoint Specifications

#### 1) `GET /api/settings`
- Queries `SELECT * FROM store_settings WHERE id = 1 LIMIT 1`.
- **Response (`200`):** `{ success: true, data: { settings } }`.

#### 2) `PUT /api/settings`
- Calls `verifyAdmin()`. If `null` → `401`.
- **Body:** `{ shop_name, tagline, logo_url?, phone, whatsapp_number, address, gstin?, gst_percent, free_delivery_min, delivery_fee, midnight_fee, delivery_slots_json, is_store_open, cod_enabled, razorpay_enabled }`
- Updates `store_settings WHERE id = 1`.
- **Response (`200`):** `{ success: true, data: { settings } }`.

#### 3) `GET /api/admin/analytics`
- Calls `verifyAdmin()`. If `null` → `401`.
- **Query Params:** `range` (`today` | `7d` | `30d` | `month` | `custom`), `from?` (`YYYY-MM-DD`), `to?` (`YYYY-MM-DD`).
- **Calculations (strictly excluding `order_status = 'Cancelled'` for revenue metrics):**
  - `todayRevenue`: `SUM(total_price)` where `DATE(created_at) = CURDATE()`
  - `activeOrdersCount`: `COUNT(*)` where `order_status IN ('Pending', 'Confirmed', 'Baking', 'Packed', 'Out for Delivery')`
  - `lowStockCount`: `SELECT COUNT(*) FROM products WHERE stock <= 3 AND is_active = TRUE`
  - `grossRevenue`, `netSales` (`SUM(total_price)`), `totalDiscounts` (`SUM(discount_amount)`), `totalGst` (`SUM(gst_amount)`), `aov` (`AVG(total_price)`).
  - `paymentSplit`: `{ razorpay: { count, amount, percent }, cod: { count, amount, percent } }`.
  - `dailySeries`: Array of `{ date, revenue, orders, discounts, gst }` grouped by `DATE(created_at)` for Recharts & Settlement table.
  - `topSellingCakes`: Aggregated from `items_json` across non-cancelled orders, sorted by units sold descending (top 5).
  - `categoryRevenue`: Aggregated by product category for Donut chart.
- **Response (`200`):** `{ success: true, data: { kpis, paymentSplit, dailySeries, topSellingCakes, categoryRevenue } }`.

#### 4) `GET /api/admin/customers`
- Calls `verifyAdmin()`. If `null` → `401`.
- Optional `?search=` (matches `u.name`, `u.email`, `u.phone`).
- **SQL Aggregation:**
  ```sql
  SELECT
    u.id, u.name, u.email, u.phone, u.created_at,
    COUNT(o.id) AS total_orders,
    COALESCE(SUM(CASE WHEN o.order_status != 'Cancelled' THEN o.total_price ELSE 0 END), 0) AS lifetime_spend,
    MAX(o.created_at) AS last_order_date
  FROM users u
  LEFT JOIN orders o ON o.user_id = u.id
  WHERE u.role = 'user'
  GROUP BY u.id
  ORDER BY lifetime_spend DESC;
  ```
- **Tier Rule:** `lifetime_spend >= 5000 || total_orders >= 3` → `"VIP"`, else `"Regular"`.
- **Summary Stats:** `totalCustomers`, `repeatBuyersPercent`, `avgLtv`.
- **Response (`200`):** `{ success: true, data: { summary, customers } }`.

#### 5–7) Coupons CRUD (`/api/coupons` & `/api/coupons/[id]`)
- All call `verifyAdmin()`. If `null` → `401`.
- **`POST /api/coupons`:** Validates unique uppercase `code`, `discount_type` (`percentage` | `flat`), `discount_value > 0`, `min_order_amount >= 0`, `usage_limit > 0`, optional `expires_at`.
- **`PUT /api/coupons/[id]`:** Partial update (e.g., toggle `is_active`) or full edit.
- **`DELETE /api/coupons/[id]`:** Deletes coupon row.

---

## 4. Frontend Consumption & CSV Export

- **`StoreSettingsProvider` (`app/layout.tsx`):** Fetches `GET /api/settings` once on app load (or SSR-passed initial props) and provides `useStoreSettings()` hook to `Navbar`, `Footer`, `CheckoutPage`, `InvoicePrintView`, and `KotPrintView`. If `is_store_open === false`, displays a top banner `"Store is currently closed for new orders"` and disables checkout submission.
- **`DashboardPage.tsx` (`/admin/dashboard`):** Consumes `GET /api/admin/analytics?range=7d` + `GET /api/admin/orders?limit=6` for KPI cards, Recharts Area/Bar chart, Top-Selling Cakes bars, and Recent Orders table.
- **`SalesPage.tsx` (`/admin/sales`):** Date-range pills (`Last 7 Days`, `30 Days`, `This Month`, `Custom Range`) + `"Export CSV / Excel"` button that downloads `dailySeries` as a clean `.csv` file with UTF-8 BOM (`\uFEFF`) so Excel opens `₹` and headers cleanly.
- **`CustomersPage.tsx` (`/admin/customers`):** Displays 3 KPI cards, searchable directory table with `VIP` Champagne Gold pill, and `"Export CSV"` button.
- **`CouponsPage.tsx` (`/admin/coupons`):** Left coupon cards with dashed Cream Beige code badge + active toggle; Right quick-create form.
- **`SettingsPage.tsx` (`/admin/settings`):** 3 cards (Branding & Contact, Delivery Slots & Charges, Tax & Payment Config) + top `"Store Open"` Sage Green switch + `"Save All Settings"`.

---

## 5. Edge Cases & Verification Checklist
- [ ] Cancelled orders are excluded from all revenue, AOV, and LTV calculations.
- [ ] Updating `shop_name` or `delivery_fee` in `/admin/settings` immediately reflects on Storefront Navbar, Footer, and Checkout.
- [ ] When `is_store_open === false`, `POST /api/orders` and `POST /api/payment/create-order` reject new orders with `400`.
- [ ] CSV export downloads cleanly and opens without broken encoding in Excel.
