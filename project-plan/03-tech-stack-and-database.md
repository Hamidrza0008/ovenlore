# 03 — Tech Stack & MySQL Database Schema

> **Status:** `LOCKED`  
> **Project:** **Ovenlore** (`ovenlore`)  
> **Runtime:** Next.js `16+` (App Router + Turbopack) · React `19` · **TypeScript**

---

## 1. Locked Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework & Language** | Next.js `16+` (App Router) + React `19` + **TypeScript** | Full-stack SSR/SEO storefront, admin panel & REST APIs in 1 repo |
| **Styling & UI** | Tailwind CSS `v4` + `lucide-react` + `framer-motion` | Warm Ivory design tokens, minimal icons & smooth micro-interactions |
| **Feedback & Charts** | `react-hot-toast` + `recharts` | Espresso-themed toast alerts + Admin revenue & category charts |
| **Client State** | Redux Toolkit + `redux-persist` | Instant localStorage cart + DB sync for authenticated users |
| **Database** | MySQL (`mysql2/promise` pool + `scripts/schema.sql`) | ACID transactions for orders, payments & atomic stock deduction |
| **Authentication** | `bcryptjs` + `jsonwebtoken` + `jose` (Edge Middleware) | Salted password hashing + HTTP-only JWT cookies (`userToken`, `adminToken`) |
| **Payments** | **Razorpay** (UPI / Cards / Netbanking) + **COD** | HMAC-SHA256 server signature verification + COD fallback |
| **File Uploads** | Local `/public/uploads` + optional Cloudinary support | Zero-config local dev + cloud-persistent production uploads |
| **Deployment** | Vercel (App + APIs) + Railway / Aiven (MySQL) | 1-click commercial client handoff |

---

## 2. Complete MySQL Database Schema (`ovenlore_db`)

### 2.1 `users`
Stores both customers and admin accounts.
- `id` (`INT AUTO_INCREMENT PRIMARY KEY`)
- `name` (`VARCHAR(120) NOT NULL`)
- `email` (`VARCHAR(160) NOT NULL UNIQUE`)
- `phone` (`VARCHAR(20)`)
- `password` (`VARCHAR(255) NOT NULL`) — `bcryptjs` hash
- `role` (`ENUM('user', 'admin') DEFAULT 'user'`)
- `celebration_date` (`DATE NULL`) — optional birthday/anniversary perk
- `created_at` (`TIMESTAMP DEFAULT CURRENT_TIMESTAMP`)

### 2.2 `user_addresses`
Multiple saved delivery addresses per customer.
- `id` (`INT AUTO_INCREMENT PRIMARY KEY`)
- `user_id` (`INT NOT NULL`, FK → `users.id ON DELETE CASCADE`)
- `label` (`VARCHAR(40) DEFAULT 'Home'`) — e.g. `Home`, `Work`
- `recipient_name` (`VARCHAR(120) NOT NULL`)
- `phone` (`VARCHAR(20) NOT NULL`)
- `address_line` (`TEXT NOT NULL`)
- `landmark` (`VARCHAR(160)`)
- `pincode` (`VARCHAR(12) NOT NULL`)
- `is_default` (`BOOLEAN DEFAULT FALSE`)
- `created_at` (`TIMESTAMP DEFAULT CURRENT_TIMESTAMP`)

### 2.3 `products`
Cakes, pastries, and celebration hampers.
- `id` (`INT AUTO_INCREMENT PRIMARY KEY`)
- `name` (`VARCHAR(160) NOT NULL`)
- `slug` (`VARCHAR(180) NOT NULL UNIQUE`)
- `category` (`VARCHAR(60) NOT NULL`) — `signature`, `chocolate`, `fruit-berry`, `wedding`, `pastries`, `gifting`
- `occasion_tags` (`JSON`) — e.g. `["Birthday", "Anniversary", "Kids"]`
- `description` (`TEXT`)
- `image` (`VARCHAR(500) NOT NULL`)
- `gallery_json` (`JSON NULL`) — array of extra thumbnail URLs
- `base_price` (`DECIMAL(10,2) NOT NULL`) — default 500g / unit price
- `variants_json` (`JSON NOT NULL`) — e.g. `[{"weight":"500g","price":949},{"weight":"1kg","price":1799},{"weight":"2kg","price":3399}]`
- `is_eggless_available` (`BOOLEAN DEFAULT TRUE`)
- `is_featured` (`BOOLEAN DEFAULT FALSE`)
- `is_active` (`BOOLEAN DEFAULT TRUE`)
- `stock` (`INT NOT NULL DEFAULT 10`)
- `rating_avg` (`DECIMAL(2,1) DEFAULT 4.9`)
- `review_count` (`INT DEFAULT 0`)
- `created_at` (`TIMESTAMP DEFAULT CURRENT_TIMESTAMP`)
- `updated_at` (`TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`)

### 2.4 `reviews`
Customer product ratings & reviews.
- `id` (`INT AUTO_INCREMENT PRIMARY KEY`)
- `product_id` (`INT NOT NULL`, FK → `products.id ON DELETE CASCADE`)
- `user_id` (`INT NOT NULL`, FK → `users.id ON DELETE CASCADE`)
- `rating` (`TINYINT NOT NULL`) — `1` to `5`
- `comment` (`TEXT`)
- `created_at` (`TIMESTAMP DEFAULT CURRENT_TIMESTAMP`)

### 2.5 `cart_items`
Persistent cart synced for logged-in users.
- `id` (`INT AUTO_INCREMENT PRIMARY KEY`)
- `user_id` (`INT NOT NULL`, FK → `users.id ON DELETE CASCADE`)
- `product_id` (`INT NOT NULL`, FK → `products.id ON DELETE CASCADE`)
- `weight` (`VARCHAR(20) NOT NULL`)
- `is_eggless` (`BOOLEAN DEFAULT FALSE`)
- `cake_message` (`VARCHAR(80) DEFAULT ''`)
- `addons_json` (`JSON NULL`)
- `quantity` (`INT NOT NULL DEFAULT 1`)
- `updated_at` (`TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`)

### 2.6 `coupons`
Promotional discount codes managed by Admin.
- `id` (`INT AUTO_INCREMENT PRIMARY KEY`)
- `code` (`VARCHAR(40) NOT NULL UNIQUE`)
- `discount_type` (`ENUM('percentage', 'flat') NOT NULL`)
- `discount_value` (`DECIMAL(10,2) NOT NULL`)
- `max_discount` (`DECIMAL(10,2) NULL`)
- `min_order_amount` (`DECIMAL(10,2) DEFAULT 0`)
- `usage_limit` (`INT DEFAULT 500`)
- `used_count` (`INT DEFAULT 0`)
- `expires_at` (`DATETIME NULL`)
- `is_active` (`BOOLEAN DEFAULT TRUE`)
- `created_at` (`TIMESTAMP DEFAULT CURRENT_TIMESTAMP`)

### 2.7 `orders`
Complete 6-stage order lifecycle + delivery slot + pricing breakdown.
- `id` (`INT AUTO_INCREMENT PRIMARY KEY`)
- `order_code` (`VARCHAR(24) NOT NULL UNIQUE`) — e.g. `#OV-2048`
- `user_id` (`INT NOT NULL`, FK → `users.id`)
- `customer_name` (`VARCHAR(120) NOT NULL`)
- `customer_phone` (`VARCHAR(20) NOT NULL`)
- `customer_address` (`TEXT NOT NULL`)
- `delivery_date` (`DATE NOT NULL`)
- `delivery_slot` (`VARCHAR(60) NOT NULL`) — e.g. `1 PM - 5 PM`, `Midnight`
- `subtotal` (`DECIMAL(10,2) NOT NULL`)
- `discount_amount` (`DECIMAL(10,2) DEFAULT 0`)
- `delivery_fee` (`DECIMAL(10,2) DEFAULT 0`)
- `gst_amount` (`DECIMAL(10,2) DEFAULT 0`)
- `total_price` (`DECIMAL(10,2) NOT NULL`)
- `coupon_code` (`VARCHAR(40) NULL`)
- `payment_method` (`ENUM('Razorpay', 'COD') NOT NULL`)
- `payment_status` (`ENUM('Pending', 'Paid', 'Failed', 'Refunded') DEFAULT 'Pending'`)
- `order_status` (`ENUM('Pending', 'Confirmed', 'Baking', 'Packed', 'Out for Delivery', 'Delivered', 'Cancelled') DEFAULT 'Pending'`)
- `items_json` (`JSON NOT NULL`) — snapshot of ordered items, weights, eggless flags, cake messages & add-ons
- `status_history_json` (`JSON NOT NULL`) — array of `{ status, timestamp, note }`
- `created_at` (`TIMESTAMP DEFAULT CURRENT_TIMESTAMP`)
- `updated_at` (`TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`)

### 2.8 `payments`
Razorpay transaction & verification audit trail.
- `id` (`INT AUTO_INCREMENT PRIMARY KEY`)
- `order_id` (`INT NOT NULL`, FK → `orders.id ON DELETE CASCADE`)
- `gateway` (`VARCHAR(30) DEFAULT 'razorpay'`)
- `razorpay_order_id` (`VARCHAR(100) NOT NULL`)
- `razorpay_payment_id` (`VARCHAR(100) NULL`)
- `razorpay_signature` (`VARCHAR(255) NULL`)
- `amount` (`DECIMAL(10,2) NOT NULL`)
- `status` (`ENUM('Created', 'Verified', 'Failed', 'Refunded') DEFAULT 'Created'`)
- `created_at` (`TIMESTAMP DEFAULT CURRENT_TIMESTAMP`)

### 2.9 `custom_cake_requests`
Bespoke cake inquiries submitted from `/custom-cake`.
- `id` (`INT AUTO_INCREMENT PRIMARY KEY`)
- `request_code` (`VARCHAR(24) NOT NULL UNIQUE`) — e.g. `#REQ-109`
- `user_id` (`INT NULL`, FK → `users.id ON DELETE SET NULL`)
- `customer_name` (`VARCHAR(120) NOT NULL`)
- `customer_phone` (`VARCHAR(20) NOT NULL`)
- `tiers_shape` (`VARCHAR(60) NOT NULL`) — e.g. `2-Tier Round`
- `weight` (`VARCHAR(20) NOT NULL`)
- `flavor` (`VARCHAR(80) NOT NULL`)
- `is_eggless` (`BOOLEAN DEFAULT FALSE`)
- `theme_color` (`VARCHAR(60)`)
- `cake_message` (`VARCHAR(120)`)
- `instructions` (`TEXT`)
- `reference_image_url` (`VARCHAR(500) NULL`)
- `event_date` (`DATE NOT NULL`)
- `quoted_price` (`DECIMAL(10,2) NULL`)
- `status` (`ENUM('New', 'Quoted', 'Confirmed', 'Completed', 'Rejected') DEFAULT 'New'`)
- `created_at` (`TIMESTAMP DEFAULT CURRENT_TIMESTAMP`)

### 2.10 `store_settings`
White-label configuration row (editable from `/admin/settings`).
- `id` (`INT PRIMARY KEY DEFAULT 1`)
- `shop_name` (`VARCHAR(120) DEFAULT 'Ovenlore'`)
- `tagline` (`VARCHAR(200) DEFAULT 'Sweetness, Elevated.'`)
- `logo_url` (`VARCHAR(500) NULL`)
- `phone` (`VARCHAR(20)`)
- `whatsapp_number` (`VARCHAR(20)`)
- `address` (`TEXT`)
- `gstin` (`VARCHAR(30) NULL`)
- `gst_percent` (`DECIMAL(4,2) DEFAULT 5.00`)
- `free_delivery_min` (`DECIMAL(10,2) DEFAULT 999.00`)
- `delivery_fee` (`DECIMAL(10,2) DEFAULT 79.00`)
- `midnight_fee` (`DECIMAL(10,2) DEFAULT 149.00`)
- `delivery_slots_json` (`JSON NOT NULL`)
- `is_store_open` (`BOOLEAN DEFAULT TRUE`)
- `cod_enabled` (`BOOLEAN DEFAULT TRUE`)
- `razorpay_enabled` (`BOOLEAN DEFAULT TRUE`)
- `updated_at` (`TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`)

### 2.11 `wishlists`
Saved favorite products per customer (for Product Detail ❤️ button & `/profile` Saved Favorites).
- `id` (`INT AUTO_INCREMENT PRIMARY KEY`)
- `user_id` (`INT NOT NULL`, FK → `users.id ON DELETE CASCADE`)
- `product_id` (`INT NOT NULL`, FK → `products.id ON DELETE CASCADE`)
- `created_at` (`TIMESTAMP DEFAULT CURRENT_TIMESTAMP`)
- `UNIQUE KEY unique_user_product (user_id, product_id)`

### 2.12 `newsletter_subscribers`
Email subscribers from the Storefront Footer newsletter signup.
- `id` (`INT AUTO_INCREMENT PRIMARY KEY`)
- `email` (`VARCHAR(160) NOT NULL UNIQUE`)
- `created_at` (`TIMESTAMP DEFAULT CURRENT_TIMESTAMP`)
