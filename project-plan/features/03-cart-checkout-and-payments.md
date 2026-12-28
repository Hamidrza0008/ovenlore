# Feature 03 — Cart, Delivery Slots, Coupons & Payments (Razorpay + COD)

> **Status:** `LOCKED`  
> **Project:** **Ovenlore** (`ovenlore`)  
> **Automation Standard:** Implementation-ready spec. Follow exact file paths, DB columns, API contracts, and UI wiring below.  
> **Related Docs:** [03-tech-stack-and-database.md](../03-tech-stack-and-database.md) · [01-auth-and-security.md](./01-auth-and-security.md)

---

## 1. Overview & Checkout Flow

Covers the entire cart-to-payment pipeline with **zero client-side price trust**:
- **Cart Persistence:** Guest cart lives in Redux (`redux-persist`); logged-in users sync bidirectionally with MySQL `cart_items`.
- **Delivery Scheduling:** Date picker + Time Slots (including Midnight surcharge) + Free Delivery threshold from `store_settings`.
- **Coupons:** Server-validated percentage/flat promo codes with min-order, expiry, and usage-limit checks.
- **Payments & Atomic Stock Deduction:** Supports **Razorpay** (HMAC-SHA256 verified) and **COD**, inserting `orders` + `payments`, incrementing `coupons.used_count`, and decrementing `products.stock` atomically inside a single MySQL transaction.

### Checkout & Payment Flow
```mermaid
flowchart TD
    Cart["Cart Drawer / Mobile Sheet"] -->|"Proceed to Checkout"| Auth{"userToken?"}
    Auth -->|"No"| Login["/login?redirect=/checkout"]
    Auth -->|"Yes"| Checkout["/checkout (Address + Slot + Coupon)"]
    Checkout -->|"Apply Coupon"| ValCoupon["POST /api/coupons/validate"]
    Checkout -->|"Choose COD"| PlaceCOD["POST /api/orders -> Atomic MySQL TX"]
    Checkout -->|"Choose Razorpay"| CreateRZP["POST /api/payment/create-order"]
    CreateRZP -->|"Open Razorpay Modal"| Pay["Customer Pays (UPI / Card / Netbanking)"]
    Pay -->|"Success Callback"| VerifyRZP["POST /api/payment/verify (HMAC-SHA256)"]
    VerifyRZP -->|"Signature Valid"| PlacePaid["Atomic MySQL TX: Order Paid + Deduct Stock + Clear Cart"]
    PlaceCOD --> Success["Redirect /orders + Toast Confirmation"]
    PlacePaid --> Success
```

---

## 2. Database Tables Involved

- `cart_items` (defined in `01-auth-and-security.md`)
- `coupons`, `orders`, `payments`, `store_settings`, `products` (defined in [03-tech-stack-and-database.md](../03-tech-stack-and-database.md))

---

## 3. Complete API Inventory (`7 Endpoints`)

| # | Method & Endpoint | Auth | Purpose | Consumed By |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `GET /api/cart` | `userToken` | Fetch user's saved `cart_items` joined with product info | `Redux Hydration`, `CartDrawer` |
| 2 | `POST /api/cart/sync` | `userToken` | Merge guest Redux cart items into MySQL `cart_items` | `LoginPage`, `SignupPage` |
| 3 | `PUT / DELETE /api/cart` | `userToken` | Update item quantity or remove/clear DB cart | `CartDrawer`, `CheckoutPage` |
| 4 | `POST /api/coupons/validate` | `userToken` | Validate coupon code & return discount breakdown | `CheckoutPage` |
| 5 | `POST /api/payment/create-order` | `userToken` | Calculate server total & create Razorpay order | `CheckoutPage` |
| 6 | `POST /api/payment/verify` | `userToken` | Verify HMAC-SHA256 signature & finalize order atomically | `CheckoutPage` |
| 7 | `POST /api/orders` | `userToken` | Place **COD** order atomically (if `cod_enabled = true`) | `CheckoutPage` |

### Exact Endpoint Specifications

#### 1–3) Cart Endpoints (`/api/cart` & `/api/cart/sync`)
- **`POST /api/cart/sync`:**
  - **Body:** `{ items: Array<{ product_id, weight, is_eggless, cake_message, addons, quantity }> }`
  - Merges by matching `(user_id, product_id, weight, is_eggless, cake_message)`. Returns full hydrated cart list with live DB prices.
- **`PUT /api/cart`:** Updates quantity (or inserts new item) for `decoded.id`.
- **`DELETE /api/cart`:** Accepts `?itemId=12` to delete one row, or `?clear=true` to empty user's cart.

#### 4) `POST /api/coupons/validate`
- Calls `verifyUser()`. If `null` → `401`.
- **Body:** `{ code: string, subtotal: number }`
- **Checks:**
  1. `SELECT * FROM coupons WHERE code = UPPER(?) AND is_active = TRUE`
  2. Not expired (`expires_at IS NULL OR expires_at > NOW()`)
  3. `used_count < usage_limit`
  4. `subtotal >= min_order_amount`
- **Calculation:**
  - If `percentage`: `discount = Math.min((subtotal * discount_value) / 100, max_discount || Infinity)`
  - If `flat`: `discount = Math.min(discount_value, subtotal)`
- **Response (`200`):** `{ success: true, data: { code, discount_amount } }`. (Returns `400` with clear message if invalid/expired/min-order not met.)

#### 5) `POST /api/payment/create-order`
- Calls `verifyUser()`. If `null` → `401`.
- **Body:** `{ items, delivery_slot, coupon_code? }`
- **Server-Side Pricing Helper (`lib/validators.ts` → `calculateOrderTotals`):**
  1. Fetches real `products` prices from DB by `product_id` + `weight` from `variants_json` (NEVER trusts client prices).
  2. Verifies `stock >= item.quantity` for every item. If insufficient → `400` `{ error: "Insufficient stock for <cake>" }`.
  3. Fetches `store_settings` (`free_delivery_min`, `delivery_fee`, `midnight_fee`, `gst_percent`, `razorpay_enabled`).
  4. Validates `coupon_code` if provided.
  5. Computes `subtotal`, `discount_amount`, `delivery_fee` (`0` if `subtotal >= free_delivery_min`, plus `midnight_fee` if Midnight slot), `gst_amount`, and `total_price`.
- Creates Razorpay order (`amount: Math.round(total_price * 100)` in paise, `currency: "INR"`) via `lib/razorpay.ts`.
- **Response (`200`):** `{ success: true, data: { razorpayOrderId, amountInPaise, currency: "INR", keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, breakdown } }`.

#### 6) `POST /api/payment/verify`
- Calls `verifyUser()`. If `null` → `401`.
- **Body:** `{ razorpay_order_id, razorpay_payment_id, razorpay_signature, orderPayload }`
- **Verification:**
  - Computes `expected = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(`${razorpay_order_id}|${razorpay_payment_id}`).digest('hex')`.
  - If `expected !== razorpay_signature` → `400` `{ success: false, error: "Payment signature verification failed" }`.
- **Atomic MySQL Transaction (`conn.beginTransaction()`):**
  1. Re-verify stock with `SELECT stock FROM products WHERE id = ? FOR UPDATE` and decrement `UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?`.
  2. Generate unique `order_code` (`#OV-XXXX`).
  3. Insert into `orders` with `payment_method = 'Razorpay'`, `payment_status = 'Paid'`, `order_status = 'Confirmed'`, `status_history_json = [{ status: 'Confirmed', timestamp, note: 'Online payment verified' }]`.
  4. Insert into `payments` (`status = 'Verified'`).
  5. If `coupon_code` used → `UPDATE coupons SET used_count = used_count + 1 WHERE code = ?`.
  6. Clear `cart_items` for `user_id`.
  7. `conn.commit()` (or `conn.rollback()` on any error).
- **Response (`201`):** `{ success: true, data: { order_id, order_code } }`.

#### 7) `POST /api/orders` (COD Order Creation)
- Calls `verifyUser()`. If `null` → `401`.
- Checks `store_settings.cod_enabled === true` & `is_store_open === true`.
- Recalculates totals server-side (`calculateOrderTotals`), runs the same **Atomic MySQL Transaction** (lock & deduct stock, insert `orders` with `payment_method = 'COD'`, `payment_status = 'Pending'`, `order_status = 'Pending'`, increment coupon, clear `cart_items`).
- **Response (`201`):** `{ success: true, data: { order_id, order_code } }`.

---

## 4. Frontend Consumption & UI Mapping

- **`CartDrawer.tsx` (Desktop Right Drawer / Mobile Bottom Sheet):**
  - Reads `cartItems` from Redux; shows Free Delivery progress bar (`subtotal / free_delivery_min`); quick add-on upsells (`Candle`, `Topper`); clicking `"Proceed to Checkout"` navigates to `/checkout`.
- **`CheckoutPage.tsx`:**
  - `AddressSection`: Loads `user_addresses` from `GET /api/auth/me`, allows selecting saved address or adding a new one.
  - `DeliverySlotPicker`: Loads active slots from `GET /api/settings`, highlights Midnight surcharge if selected.
  - `OrderSummary`: Coupon input calls `POST /api/coupons/validate` and updates live discount row.
  - `PaymentSelector`:
    - If **Razorpay**: Calls `POST /api/payment/create-order` → opens `window.Razorpay` modal → on handler success calls `POST /api/payment/verify` → dispatches `clearCart()` → redirects `/orders?highlight=<order_code>`.
    - If **COD**: Calls `POST /api/orders` → dispatches `clearCart()` → redirects `/orders?highlight=<order_code>`.

---

## 5. Security & Edge Cases
- **Price Tampering Impossible:** Server always recomputes item prices, add-ons, delivery fee, GST, and coupon discount from MySQL.
- **Race-Condition Safe Stock:** Uses `SELECT ... FOR UPDATE` inside MySQL transaction so two simultaneous buyers cannot oversell the last cake.
- **Zero Lost Carts:** `clearCart()` runs only after `201` order creation succeeds.
