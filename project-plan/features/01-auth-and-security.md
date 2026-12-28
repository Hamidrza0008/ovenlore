# Feature 01 — Authentication, Middleware & Security

> **Status:** `LOCKED`  
> **Project:** **Ovenlore** (`ovenlore`)  
> **Automation Standard:** Implementation-ready spec. Follow exact file paths, DB columns, API contracts, and UI wiring below.  
> **Related Docs:** [02-folder-structure-and-architecture.md](../02-folder-structure-and-architecture.md) · [03-tech-stack-and-database.md](../03-tech-stack-and-database.md)

---

## 1. Overview & Auth Architecture

Ovenlore uses **two completely isolated JWT cookie sessions**:
- **Customer Session:** Cookie `userToken` (7 days expiry, HTTP-only) — allows `role === 'user'` (or `'admin'` if testing storefront).
- **Admin Session:** Cookie `adminToken` (1 day expiry, HTTP-only) — strictly requires `role === 'admin'`.

**Guest Browsing Rule:**  
Storefront pages (`/`, `/menu`, `/product/[id]`, `/custom-cake`, `/gifting`) and Cart Drawer work **without login**. Authentication is only required for `/checkout`, `/orders`, `/profile`, submitting product reviews, and all `/admin/*` pages (except `/admin/login`).

### Auth & Cart Sync Flow
```mermaid
flowchart TD
    Guest["Guest Browses Storefront"] -->|"Adds Cakes"| Local["Redux + localStorage Cart"]
    Local -->|"Clicks Checkout / Profile"| MW{"middleware.ts (userToken?)"}
    MW -->|"Missing / Invalid"| Login["/login?redirect=/checkout"]
    MW -->|"Valid"| Target["Allow /checkout or /profile"]
    Login -->|"POST /api/auth/login or signup"| SetCookie["Set HTTP-Only userToken Cookie"]
    SetCookie -->|"Has Guest Items?"| Sync["POST /api/cart/sync -> Merge into MySQL cart_items"]
    SetCookie -->|"No Guest Items"| Hydrate["GET /api/cart -> Load Saved Cart"]
    Sync --> Redirect["Redirect back to ?redirect=/checkout"]
    Hydrate --> Redirect
```

---

## 2. Database Tables Involved

### 2.1 `users`
```sql
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  phone VARCHAR(20) NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') NOT NULL DEFAULT 'user',
  celebration_date DATE NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 2.2 `user_addresses` (Managed from Profile & Checkout)
```sql
CREATE TABLE IF NOT EXISTS user_addresses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  label VARCHAR(40) NOT NULL DEFAULT 'Home',
  recipient_name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  address_line TEXT NOT NULL,
  landmark VARCHAR(160) NULL,
  pincode VARCHAR(12) NOT NULL,
  is_default BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 2.3 `cart_items` (Used for Post-Login Cart Sync)
```sql
CREATE TABLE IF NOT EXISTS cart_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  weight VARCHAR(20) NOT NULL,
  is_eggless BOOLEAN NOT NULL DEFAULT FALSE,
  cake_message VARCHAR(80) NOT NULL DEFAULT '',
  addons_json JSON NULL,
  quantity INT NOT NULL DEFAULT 1,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);
```

---

## 3. Core Auth Helpers & Edge Middleware

### 3.1 `lib/auth.ts` (Node.js API Route Helpers)
Used inside all protected `app/api/**` handlers:
- `signToken(payload: { id: number; email: string; role: 'user' | 'admin' }, expiresIn: string): string` (uses `jsonwebtoken` + `process.env.JWT_SECRET`).
- `getCookieOptions(maxAgeSeconds: number)` → `{ httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: maxAgeSeconds }`.
- `verifyUser(req?: Request): Promise<{ id: number; email: string; role: string } | null>` → Reads `userToken` from `cookies()`, verifies with `JWT_SECRET`, returns payload or `null`.
- `verifyAdmin(req?: Request): Promise<{ id: number; email: string; role: 'admin' } | null>` → Reads `adminToken` from `cookies()`, verifies with `JWT_SECRET`, checks `payload.role === 'admin'`, returns payload or `null`.
- `unauthorizedResponse(message = 'Unauthorized')` → `NextResponse.json({ success: false, error: message }, { status: 401 })`.
- `forbiddenResponse(message = 'Forbidden')` → `NextResponse.json({ success: false, error: message }, { status: 403 })`.

### 3.2 `middleware.ts` (Edge Protection via `jose`)
- **Matcher:** `["/admin/:path*", "/profile/:path*", "/orders/:path*", "/checkout/:path*"]`
- **Rules:**
  1. If pathname starts with `/admin` and is NOT `/admin/login`:
     - Verify `adminToken` using `jose.jwtVerify`.
     - If missing, invalid, or `payload.role !== 'admin'` → `NextResponse.redirect(new URL('/admin/login', req.url))`.
  2. If pathname is `/profile`, `/orders`, or `/checkout`:
     - Verify `userToken` using `jose.jwtVerify`.
     - If missing or invalid → `NextResponse.redirect(new URL(`/login?redirect=${encodeURIComponent(req.nextUrl.pathname)}`, req.url))`.
  3. If pathname is `/login` or `/signup` and `userToken` is valid → redirect to `/`.
  4. If pathname is `/admin/login` and `adminToken` is valid → redirect to `/admin/dashboard`.

---

## 4. Complete API Inventory (`7 Endpoints`)

| # | Method & Endpoint | Auth | Purpose | Consumed By |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `POST /api/auth/signup` | Public | Register customer, hash password, set `userToken` cookie | `components/auth/SignupPage.tsx` |
| 2 | `POST /api/auth/login` | Public | Login customer via email OR 10-digit phone, set `userToken` | `components/auth/LoginPage.tsx` |
| 3 | `POST /api/auth/logout` | Public | Clear `userToken` cookie | `ProfileSidebar.tsx`, `Navbar.tsx` |
| 4 | `GET /api/auth/me` | `userToken` | Return current customer profile + saved addresses | `CheckoutPage.tsx`, `ProfilePage.tsx`, `Navbar.tsx` |
| 5 | `PUT /api/auth/me` | `userToken` | Update name, phone, celebration_date (+ address CRUD) | `PersonalInfoCard.tsx` |
| 6 | `POST /api/admin/login` | Public | Admin login (`role === 'admin'`), set `adminToken` cookie | `components/admin/login/AdminLoginPage.tsx` |
| 7 | `POST /api/admin/logout` | Public | Clear `adminToken` cookie | `components/admin/shared/AdminSidebar.tsx` |

*(Note: Address management uses `POST /api/auth/addresses`, `PUT /api/auth/addresses/[id]`, `DELETE /api/auth/addresses/[id]` under `userToken`.)*

### Exact Endpoint Specifications

#### 1) `POST /api/auth/signup`
- **Request Body:** `{ name: string, email: string, phone: string, password: string }`
- **Validation:**
  - `name.trim().length >= 2`
  - Valid email regex, lowercased & trimmed
  - `phone` cleaned to 10 digits (`/^[6-9]\d{9}$/`)
  - `password.length >= 6`
- **Backend Logic:**
  1. Check `SELECT id FROM users WHERE email = ? OR phone = ?`. If found → `409` `{ success: false, error: "An account with this email or phone already exists." }`.
  2. Hash password with `bcryptjs.hash(password, 10)`.
  3. Insert into `users` with `role = 'user'`.
  4. Sign `userToken` (`7d`) and attach HTTP-only cookie.
- **Success Response (`201`):**
  `{ success: true, data: { user: { id, name, email, phone, role: "user" } } }`

#### 2) `POST /api/auth/login`
- **Request Body:** `{ identifier: string, password: string }` *(accepts email OR 10-digit phone)*
- **Backend Logic:**
  1. Query `SELECT * FROM users WHERE email = ? OR phone = ? LIMIT 1`.
  2. If not found or `!(await bcrypt.compare(password, user.password))` → `401` `{ success: false, error: "Invalid email/phone or password." }`.
  3. Sign `userToken` (`7d`) and attach HTTP-only cookie.
- **Success Response (`200`):**
  `{ success: true, data: { user: { id, name, email, phone, role: user.role } } }`

#### 3) `POST /api/auth/logout`
- Clears `userToken` (`maxAge: 0`) → `200` `{ success: true, message: "Logged out" }`.

#### 4) `GET /api/auth/me`
- Calls `verifyUser()`. If `null` → `401`.
- Fetches `SELECT id, name, email, phone, role, celebration_date, created_at FROM users WHERE id = ?` and `SELECT * FROM user_addresses WHERE user_id = ? ORDER BY is_default DESC, id DESC`.
- **Success Response (`200`):** `{ success: true, data: { user, addresses } }`.

#### 5) `PUT /api/auth/me`
- Calls `verifyUser()`. If `null` → `401`.
- **Request Body:** `{ name, phone, celebration_date? }`
- Updates `users` row for `decoded.id` → `200` `{ success: true, data: { user } }`.

#### 6) `POST /api/admin/login`
- **Request Body:** `{ email: string, password: string }`
- **Backend Logic:**
  1. Query `SELECT * FROM users WHERE email = ? AND role = 'admin' LIMIT 1`.
  2. Verify `bcryptjs.compare(password, admin.password)`. If invalid → `401` `{ success: false, error: "Invalid admin credentials." }`.
  3. Sign `adminToken` (`1d`) and attach HTTP-only cookie.
- **Success Response (`200`):** `{ success: true, data: { admin: { id, name, email, role: "admin" } } }`.

#### 7) `POST /api/admin/logout`
- Clears `adminToken` (`maxAge: 0`) → `200` `{ success: true, message: "Admin logged out" }`.

---

## 5. Frontend Consumption, Cart Sync & UI Output Mapping

### 5.1 Signup & Login Page Flow (`SignupPage.tsx` & `LoginPage.tsx`)
1. User submits form → button enters loading state (`disabled`, subtle spinner).
2. On API error (`400`, `401`, `409`) → show inline error text below form + Espresso `toast.error(error)`.
3. On API success (`200` / `201`):
   - **Cart Sync:** Read `state.cart.cartItems` from Redux. If `cartItems.length > 0`, call `POST /api/cart/sync` with `{ items: cartItems }`, then dispatch `setCartItems(mergedItems)` from server response. If `cartItems.length === 0`, call `GET /api/cart` to hydrate any previously saved items on that account.
   - Show toast: `"Welcome to Ovenlore!"` (on signup also mention `"Use code WELCOME10 for 10% off"`).
   - **Redirect:** Read `?redirect=` query param (default `/`). Validate it starts with `/` (prevent open redirect), then `router.push(redirectPath)` + `router.refresh()`.

### 5.2 Navbar & Mobile More Sheet (`Navbar.tsx`, `MoreBottomSheet.tsx`)
- On mount, calls `GET /api/auth/me` (silently handles `401` as guest).
- **If Guest:** Account icon links to `/login`; Mobile `More` sheet shows `"Sign In / Create Account"`.
- **If Logged In:** Account icon links to `/profile`; shows user initials avatar; Logout button calls `POST /api/auth/logout`, clears user state (keeps or clears local cart cleanly), and redirects to `/`.

### 5.3 Profile Page (`ProfilePage.tsx`)
- Fetches `GET /api/auth/me` to populate `PersonalInfoCard` (name, phone, email, celebration date) and `SavedAddressesCard` (default badge + Edit/Delete/Add New Address).

### 5.4 Admin Login (`AdminLoginPage.tsx`)
- Submits `POST /api/admin/login`. On `200`, redirects to `/admin/dashboard`. On `401`, displays clean inline error.

---

## 6. Security & Edge Cases

1. **No Exposed `/api/create-admin` Route:** Never expose an HTTP route to create admins. Admin accounts are seeded strictly via CLI (`scripts/seed.ts` reading `ADMIN_EMAIL` & `ADMIN_PASSWORD` from `.env`).
2. **Every Admin API Protected:** Every handler under `/api/admin/**` and mutation handlers (`POST/PUT/DELETE`) on `/api/products`, `/api/coupons`, `/api/settings`, `/api/custom-orders/[id]` MUST call `verifyAdmin()` first and return `401/403` if missing.
3. **Open Redirect Prevention:** Validate `?redirect=` starts with `/` and not `//` before redirecting after login.
4. **Password Hygiene:** Never return `password` column in any `SELECT` or JSON response.

---

## 7. Verification Checklist
- [ ] `POST /api/auth/signup` creates user with hashed password, sets `userToken`, rejects duplicate email/phone (`409`).
- [ ] `POST /api/auth/login` works with both email and 10-digit phone; wrong password returns generic `401`.
- [ ] Guest cart items sync to MySQL `cart_items` immediately on login/signup via `POST /api/cart/sync`.
- [ ] Unauthenticated visit to `/checkout`, `/orders`, `/profile` redirects to `/login?redirect=...` and returns after login.
- [ ] Unauthenticated visit to any `/admin/*` route (except `/admin/login`) redirects to `/admin/login`.
- [ ] Calling any `/api/admin/*` route without `adminToken` returns `401`.
