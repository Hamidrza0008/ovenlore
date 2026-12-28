# Feature 04 — 6-Stage Order Lifecycle, Live Tracking, KOT & GST Invoice

> **Status:** `LOCKED`  
> **Project:** **Ovenlore** (`ovenlore`)  
> **Automation Standard:** Implementation-ready spec. Follow exact file paths, DB columns, API contracts, and UI wiring below.  
> **Related Docs:** [03-tech-stack-and-database.md](../03-tech-stack-and-database.md) · [03-cart-checkout-and-payments.md](./03-cart-checkout-and-payments.md)

---

## 1. Overview & 6-Stage Lifecycle Flow

Covers everything after an order is placed:
- **6-Stage Kitchen-to-Door Pipeline:** `Pending → Confirmed → Baking → Packed → Out for Delivery → Delivered` *(plus `Cancelled`)*.
- **Customer Tracking (`/orders`):** Live horizontal 6-stage progress stepper with `status_history_json` timestamps, self-serve Cancel (with atomic stock restoration), 1-Click Reorder, and Printable GST Invoice.
- **Admin Kitchen Board (`/admin/orders`):** Filterable status tabs, 1-click next-stage advance, and Print Kitchen Order Ticket (`KOT`) highlighting cake weight, Eggless badge, and custom cake message.

### Order Lifecycle & Kitchen Flow
```mermaid
flowchart LR
    P["Pending (COD)"] -->|"Admin Confirms"| C["Confirmed (or Razorpay Paid)"]
    C -->|"Start Baking"| B["Baking"]
    B -->|"Quality Check"| PK["Packed"]
    PK -->|"Dispatch"| O["Out for Delivery"]
    O -->|"Handover (COD -> Paid)"| D["Delivered"]
    P -->|"Customer / Admin Cancels"| X["Cancelled -> Restore Product Stock"]
    C -->|"Admin Cancels"| X
```

---

## 2. Database Tables Involved

- `orders` (`order_status`, `payment_status`, `items_json`, `status_history_json`, `delivery_date`, `delivery_slot`, `subtotal`, `discount_amount`, `delivery_fee`, `gst_amount`, `total_price`)
- `products` (`stock` restored on cancellation)
- `store_settings` (shop name, address, GSTIN, phone for GST Invoice & KOT header)

---

## 3. Complete API Inventory (`4 Endpoints`)

| # | Method & Endpoint | Auth | Purpose | Consumed By |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `GET /api/orders` | `userToken` | Fetch logged-in customer's orders (active + past) | `OrdersPage.tsx` |
| 2 | `POST /api/orders/[id]/cancel` | `userToken` | Cancel own `Pending` order & restore product stock | `OrdersPage.tsx` |
| 3 | `GET /api/admin/orders` | `adminToken` | Fetch all orders with status/payment/search filters | `OrdersBoardPage.tsx`, `DashboardPage.tsx` |
| 4 | `PUT /api/admin/orders/[id]/status` | `adminToken` | Advance order stage + append `status_history_json` | `OrderTicketCard.tsx` |

### Exact Endpoint Specifications

#### 1) `GET /api/orders`
- Calls `verifyUser()`. If `null` → `401`.
- Queries `SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC`.
- Also accepts optional `?orderCode=#OV-2048` filter for quick lookup.
- **Response (`200`):** `{ success: true, data: { orders } }`.

#### 2) `POST /api/orders/[id]/cancel`
- Calls `verifyUser()`. If `null` → `401`.
- **Ownership & Status Guard:**
  - `SELECT * FROM orders WHERE id = ? AND user_id = ?`. If not found → `404`.
  - Only `order_status === 'Pending'` can be self-cancelled by customer. If already `Confirmed` / `Baking` or later → `400` `{ error: "Order is already being prepared and cannot be cancelled online. Please contact support." }`.
- **Atomic MySQL Transaction:**
  1. Loop over `items_json` and restore stock: `UPDATE products SET stock = stock + ? WHERE id = ?`.
  2. Append `{ status: 'Cancelled', timestamp: new Date().toISOString(), note: 'Cancelled by customer' }` to `status_history_json`.
  3. Update `order_status = 'Cancelled'` (if `payment_status === 'Paid'`, mark `payment_status = 'Refunded'` / flag for refund).
  4. Commit transaction.
- **Response (`200`):** `{ success: true, data: { order } }`.

#### 3) `GET /api/admin/orders`
- Calls `verifyAdmin()`. If `null` → `401`.
- **Query Params (optional):** `status` (`All` | `Pending` | `Confirmed` | `Baking` | `Packed` | `Out for Delivery` | `Delivered` | `Cancelled`), `paymentMethod` (`Razorpay` | `COD`), `search` (matches `order_code`, `customer_name`, `customer_phone`).
- Returns orders sorted newest first (`ORDER BY created_at DESC`) + status counts summary `{ Pending: 3, Confirmed: 4, Baking: 5, ... }`.
- **Response (`200`):** `{ success: true, data: { orders, counts } }`.

#### 4) `PUT /api/admin/orders/[id]/status`
- Calls `verifyAdmin()`. If `null` → `401`.
- **Body:** `{ status: OrderStatus, note?: string }`
- **Validation:** `status` must be one of the 7 valid enum values.
- **Backend Logic:**
  1. Fetch existing order. If `status === 'Cancelled'` and previous status was not `'Cancelled'`, restore `products.stock` atomically inside a transaction.
  2. If `status === 'Delivered'` and `payment_method === 'COD'`, automatically set `payment_status = 'Paid'`.
  3. Append `{ status, timestamp: new Date().toISOString(), note: note || '' }` to `status_history_json`.
  4. Update `orders` row.
- **Response (`200`):** `{ success: true, data: { order } }`.

---

## 4. Frontend Consumption, Reorder & Print Views

### 4.1 Customer Orders & Live Tracking (`/orders`)
- **Active Order Spotlight (`ActiveOrderStepper.tsx`):**
  - Displays the latest non-delivered/non-cancelled order at the top with a **6-step horizontal stepper** (`Order Placed`, `Confirmed`, `Baking Fresh`, `Quality Packed`, `Out for Delivery`, `Delivered`).
  - Completed steps show Sage Green (`#6F8B70`) checkmarks; current step glows in Terracotta (`#C97859`) with timestamp from `status_history_json`.
- **1-Click Reorder:**
  - Loops through `order.items_json` and dispatches `addToCart` for each item with its original `weight`, `is_eggless`, and `cake_message`, then opens `CartDrawer` + toast `"Items added to your bag!"`.
- **Printable GST Invoice (`InvoicePrintView.tsx`):**
  - Clicking `"Download GST Invoice"` opens a clean print modal / triggers `window.print()` with `@media print` CSS showing: Store Name & GSTIN (from `store_settings`), Invoice `#OV-XXXX`, Date, Customer Address, Itemized table, Discount, Delivery, GST %, Payment Status, and Total.

### 4.2 Admin Kitchen Board (`/admin/orders`)
- **Status Tabs:** Shows live counts (`All`, `Pending`, `Confirmed`, `Baking`, `Packed`, `Out for Delivery`, `Delivered`, `Cancelled`).
- **1-Click Stage Advance:** Each `OrderTicketCard` displays a primary Deep Espresso button for the immediate next stage (e.g., `"Start Baking →"`, `"Mark as Packed →"`, `"Dispatch Order →"`, `"Mark Delivered ✓"`).
- **Kitchen Order Ticket (`KotPrintView.tsx`):**
  - Clicking `"Print KOT"` renders a crisp thermal-friendly ticket (`@media print`) displaying: `#OV-XXXX`, Delivery Date & Slot, Cake Name, **Weight (`1kg`)**, **EGGLESS / WITH EGG** in bold, and **Custom Cake Message** prominently boxed so bakers never miss instructions.

---

## 5. Edge Cases & Verification Checklist
- [ ] User A calling `POST /api/orders/[id]/cancel` on User B's order returns `404`.
- [ ] Cancelling a `Pending` order restores exact item quantities back to `products.stock`.
- [ ] Marking a `COD` order as `Delivered` automatically updates `payment_status = 'Paid'`.
- [ ] `@media print` hides Navbar/Sidebar/buttons cleanly for both GST Invoice and Admin KOT.
