# Feature 05 — Custom Cake Studio & Admin Quote Flow

> **Status:** `LOCKED`  
> **Project:** **Ovenlore** (`ovenlore`)  
> **Automation Standard:** Implementation-ready spec. Follow exact file paths, DB columns, API contracts, and UI wiring below.  
> **Related Docs:** [03-tech-stack-and-database.md](../03-tech-stack-and-database.md) · [04-custom-cake-studio.png](../frontend-ui/04-custom-cake-studio.png)

---

## 1. Overview & Bespoke Cake Flow

Allows customers to design a custom celebration/wedding cake in 4 guided steps and receive a confirmed price quote from the Head Chef:
- **Guest-Accessible Builder (`/custom-cake`):** Works both for guests (using Name + Phone) and logged-in users (auto-fills Name + Phone and links `user_id`).
- **Live Estimate Range:** Dynamically computes an estimated `min–max` price in `EstimateSidebar.tsx` based on weight, tiers, and flavor.
- **Admin Quote Queue (`/admin/custom-orders`):** Pastry admin inspects specs + customer's inspiration photo, sets `quoted_price`, updates status (`New → Quoted → Confirmed → Completed`), and can send the quote on WhatsApp in 1 click.

### Custom Cake Request & Quote Flow
```mermaid
flowchart TD
    Builder["/custom-cake (4-Step Builder)"] -->|"1. Shape & Weight + 2. Flavor & Eggless"| Est["Live Estimate Sidebar (Min-Max ₹)"]
    Builder -->|"3. Upload Inspiration Photo (Optional)"| Up["POST /api/upload?scope=custom-cake"]
    Up -->|"Returns Image URL"| Submit["4. Event Date & Contact -> POST /api/custom-orders"]
    Submit -->|"Inserts #REQ-XXX (status: New)"| DB[("MySQL custom_cake_requests")]
    DB -->|"Admin Views Queue"| Admin["/admin/custom-orders"]
    Admin -->|"Sets Final Quote ₹ & Approves"| Update["PUT /api/admin/custom-orders/[id] (status: Quoted)"]
    Update -->|"1-Click WhatsApp Quote"| WA["Customer Receives Quote & Confirms"]
```

---

## 2. Database Table Involved

### `custom_cake_requests`
```sql
CREATE TABLE IF NOT EXISTS custom_cake_requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  request_code VARCHAR(24) NOT NULL UNIQUE,
  user_id INT NULL,
  customer_name VARCHAR(120) NOT NULL,
  customer_phone VARCHAR(20) NOT NULL,
  tiers_shape VARCHAR(60) NOT NULL,
  weight VARCHAR(20) NOT NULL,
  flavor VARCHAR(80) NOT NULL,
  is_eggless BOOLEAN NOT NULL DEFAULT FALSE,
  theme_color VARCHAR(60) NULL,
  cake_message VARCHAR(120) NULL,
  instructions TEXT NULL,
  reference_image_url VARCHAR(500) NULL,
  event_date DATE NOT NULL,
  quoted_price DECIMAL(10,2) NULL,
  status ENUM('New', 'Quoted', 'Confirmed', 'Completed', 'Rejected') NOT NULL DEFAULT 'New',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);
```

---

## 3. Complete API Inventory (`4 Endpoints`)

| # | Method & Endpoint | Auth | Purpose | Consumed By |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `POST /api/custom-orders` | Public (optional `userToken`) | Submit bespoke cake request (`#REQ-XXX`) | `CustomCakePage.tsx` |
| 2 | `GET /api/custom-orders` | `userToken` | Fetch logged-in customer's own custom requests | `ProfilePage.tsx` (Custom Requests tab) |
| 3 | `GET /api/admin/custom-orders` | `adminToken` | Fetch all bespoke requests filtered by status | `CustomOrdersPage.tsx` |
| 4 | `PUT /api/admin/custom-orders/[id]` | `adminToken` | Set `quoted_price` and/or update request `status` | `CustomRequestCard.tsx` |

*(Note: `POST /api/upload` accepts `?scope=custom-cake` for guest-safe image uploads up to 5MB, `jpeg/png/webp` only, so non-logged-in customers on `/custom-cake` can also upload an inspiration photo.)*

### Exact Endpoint Specifications

#### 1) `POST /api/custom-orders`
- Checks `verifyUser()` optionally (if logged in, attaches `user_id = decoded.id`; if guest, `user_id = null`).
- **Request Body:**
  `{ customer_name, customer_phone, tiers_shape, weight, flavor, is_eggless, theme_color?, cake_message?, instructions?, reference_image_url?, event_date }`
- **Validation:**
  - `customer_name`, valid 10-digit `customer_phone`, `tiers_shape`, `weight`, `flavor`, and future/today `event_date` required.
- **Backend Logic:**
  - Generates unique `request_code` (`#REQ-` + random/incremental 3–4 digits).
  - Inserts row with `status = 'New'`.
- **Response (`201`):** `{ success: true, data: { request_code, request } }`.

#### 2) `GET /api/custom-orders`
- Calls `verifyUser()`. If `null` → `401`.
- Queries `SELECT * FROM custom_cake_requests WHERE user_id = ? ORDER BY created_at DESC`.
- **Response (`200`):** `{ success: true, data: { requests } }`.

#### 3) `GET /api/admin/custom-orders`
- Calls `verifyAdmin()`. If `null` → `401`.
- Optional `?status=New|Quoted|Confirmed|Completed|Rejected`.
- Returns list sorted newest first + status counts summary.
- **Response (`200`):** `{ success: true, data: { requests, counts } }`.

#### 4) `PUT /api/admin/custom-orders/[id]`
- Calls `verifyAdmin()`. If `null` → `401`.
- **Body:** `{ quoted_price?: number, status?: 'New' | 'Quoted' | 'Confirmed' | 'Completed' | 'Rejected' }`
- If `quoted_price` is provided and `status` is not passed, automatically advance `New → Quoted`.
- **Response (`200`):** `{ success: true, data: { request } }`.

---

## 4. Live Estimate Formula & UI Mapping

### 4.1 Client-Side Estimate Helper (`lib/formatters.ts` or `components/custom-cake/estimate.ts`)
- Base rate per kg: `₹1,200/kg` (e.g., `1kg = ₹1,200`, `2kg = ₹2,400`, `3kg = ₹3,600`, `5kg = ₹6,000`).
- Tier surcharge: `2-Tier (+₹600)`, `3-Tier (+₹1,200)`.
- Premium flavor surcharge (`Lotus Biscoff`, `Belgian Chocolate`, `Pistachio Rose`): `+₹200/kg`.
- Display range: `min = total`, `max = total + 500` (e.g. `₹3,400 – ₹3,900`), with note: *"Final quote confirmed by Head Chef within 30 mins."*

### 4.2 UI Pages
- **`/custom-cake` (`CustomCakePage.tsx`):**
  - Left 4-step form (`Shape & Size`, `Flavor & Eggless`, `Theme, Reference Photo & Message`, `Event Date & Contact`).
  - Right sticky `EstimateSidebar.tsx` showing live spec summary, estimated range, `"Submit Custom Request →"` (Espresso pill), and `"Chat with Pastry Chef"` (WhatsApp link using `store_settings.whatsapp_number`).
  - On `201` success → shows clean confirmation card with `#REQ-XXX` and link to `/menu` or `/profile`.
- **`/admin/custom-orders` (`CustomOrdersPage.tsx`):**
  - Filter tabs (`New Inquiries`, `Quoted`, `Confirmed`, `Completed`).
  - Each `CustomRequestCard` renders customer's reference photo thumbnail (clickable lightbox preview), spec pills, quote input (`₹`), `"Approve & Send Quote →"` button, and 1-click WhatsApp button pre-filled with `#REQ-XXX` and quoted price.

---

## 5. Edge Cases & Verification Checklist
- [ ] Guest user can upload a reference photo (`<= 5MB`) and submit `/custom-cake` without logging in.
- [ ] Logged-in user's name & phone auto-fill on `/custom-cake` and request appears in `/profile` → Custom Requests.
- [ ] Admin `PUT /api/admin/custom-orders/[id]` requires `adminToken` and updates `quoted_price` + `status`.
