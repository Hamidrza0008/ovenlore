# Feature 02 — Catalog, Weight Variants, Search, Reviews & Media Upload

> **Status:** `LOCKED`  
> **Project:** **Ovenlore** (`ovenlore`)  
> **Automation Standard:** Implementation-ready spec. Follow exact file paths, DB columns, API contracts, and UI wiring below.  
> **Related Docs:** [03-tech-stack-and-database.md](../03-tech-stack-and-database.md) · [01-ui-specs-and-rules.md](../frontend-ui/01-ui-specs-and-rules.md)

---

## 1. Overview & Scope

Covers the complete product lifecycle across Storefront & Admin:
- **Catalog & Multi-Filter Browsing:** Category, Occasion tags, `100% Eggless Only` toggle, Weight (`500g / 1kg / 2kg`), Price Range, Keyword Search, Sorting, and Pagination.
- **Weight Variants & Personalization:** Each product stores `variants_json` (dynamic price per weight) and supports `is_eggless_available`, custom cake message, and celebration add-ons on `/product/[id]` and `QuickViewModal`.
- **Reviews & Ratings:** Authenticated customers can submit 1–5★ reviews, which automatically recalculate `rating_avg` and `review_count` on `products`.
- **Media Upload:** Unified `POST /api/upload` supporting local `/public/uploads` by default and Cloudinary automatically when `CLOUDINARY_URL` is configured.

### Catalog & Personalization Flow
```mermaid
flowchart TD
    Menu["/menu (Filters & Search)"] -->|"GET /api/products?category=&eggless=&sort="| Grid["Render ProductCard Grid"]
    Grid -->|"Select Weight (500g / 1kg / 2kg)"| Price["Update Live Price on Card"]
    Grid -->|"Quick-View or /product/[id]"| Detail["GET /api/products/[id]"]
    Detail -->|"Pick Weight + Eggless + Message + Add-ons"| Cart["Dispatch Redux addToCart + Sync DB"]
    Detail -->|"Submit Rating (userToken)"| Rev["POST /api/reviews -> Recalculate rating_avg"]
```

---

## 2. Database Tables Involved

### 2.1 `products`
```sql
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  slug VARCHAR(180) NOT NULL UNIQUE,
  category VARCHAR(60) NOT NULL,
  occasion_tags JSON NULL,
  description TEXT NULL,
  image VARCHAR(500) NOT NULL,
  gallery_json JSON NULL,
  base_price DECIMAL(10,2) NOT NULL,
  variants_json JSON NOT NULL,
  is_eggless_available BOOLEAN NOT NULL DEFAULT TRUE,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  stock INT NOT NULL DEFAULT 10,
  rating_avg DECIMAL(2,1) NOT NULL DEFAULT 4.9,
  review_count INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 2.2 `reviews`
```sql
CREATE TABLE IF NOT EXISTS reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT NOT NULL,
  user_id INT NOT NULL,
  rating TINYINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

---

## 3. Complete API Inventory (`7 Endpoints`)

| # | Method & Endpoint | Auth | Purpose | Consumed By |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `GET /api/products` | Public | Filtered, sorted, paginated catalog list | `HomePage`, `MenuPage`, `GiftingPage`, `SearchModal`, `AdminInventory` |
| 2 | `GET /api/products/[id]` | Public | Single product details + reviews + related cakes | `ProductDetailPage`, `QuickViewModal` |
| 3 | `POST /api/products` | `adminToken` | Create new product with variants & tags | `AdminAddProductPage` |
| 4 | `PUT /api/products/[id]` | `adminToken` | Update product, quick stock `+/-`, or active toggle | `EditProductModal`, `InventoryCard` |
| 5 | `DELETE /api/products/[id]` | `adminToken` | Delete or soft-deactivate product | `InventoryCard` |
| 6 | `GET / POST /api/reviews` | Public / `userToken` | Fetch reviews or post review + update product rating | `ProductReviews` |
| 7 | `POST /api/upload` | `userToken` or `adminToken` | Upload cake/inspiration image (max 5MB) | `AdminAddProductPage`, `CustomCakePage` |
| 8 | `GET / POST /api/wishlist` | `userToken` | Fetch saved favorites or toggle product ❤️ | `ProductDetailPage`, `ProfilePage` |
| 9 | `POST /api/newsletter` | Public | Subscribe email in `newsletter_subscribers` | `Footer.tsx` |

### Exact Endpoint Specifications

#### 1) `GET /api/products`
- **Query Params (all optional):**
  - `category` (`signature` | `chocolate` | `fruit-berry` | `wedding` | `pastries` | `gifting` | `all`)
  - `occasion` (`Birthday` | `Anniversary` | `Kids` | `Wedding`) — matched via `JSON_CONTAINS(occasion_tags, ?)`
  - `eggless` (`true`) — filters `is_eggless_available = TRUE`
  - `weight` (`500g` | `1kg` | `2kg`) — filters `JSON_SEARCH(variants_json, 'one', ?)`
  - `minPrice`, `maxPrice` — filters `base_price BETWEEN ? AND ?`
  - `search` — `LIKE` match on `name`, `description`, `category`
  - `featured` (`true`) — filters `is_featured = TRUE`
  - `lowStock` (`true`) — filters `stock <= 3` (Admin)
  - `includeInactive` (`true`) — only honored if `verifyAdmin()` passes; otherwise strictly `is_active = TRUE`
  - `sort` (`bestsellers` | `price_asc` | `price_desc` | `rating` | `newest`)
  - `page` (default `1`), `limit` (default `12`, max `50`)
- **Response (`200`):**
  ```json
  {
    "success": true,
    "data": {
      "products": [...],
      "pagination": { "total": 28, "page": 1, "limit": 12, "totalPages": 3 }
    }
  }
  ```

#### 2) `GET /api/products/[id]`
- Accepts numeric `id` OR string `slug`.
- Fetches product (`is_active = TRUE` unless `verifyAdmin()`), latest 10 reviews joined with `users.name`, and up to 4 related products in same `category` (`id != product.id`).
- If not found → `404` `{ success: false, error: "Product not found" }`.
- **Response (`200`):** `{ success: true, data: { product, reviews, related } }`.

#### 3) `POST /api/products`
- Calls `verifyAdmin()`. If `null` → `401`.
- **Body:** `{ name, category, occasion_tags?, description, image, gallery_json?, variants_json, is_eggless_available, is_featured, is_active, stock }`
- **Validation:**
  - `name` required, `category` required, `image` required.
  - `variants_json` must be non-empty array of `{ weight: string, price: number }` with `price > 0`.
  - Auto-set `base_price = Math.min(...variants.map(v => v.price))`.
  - Auto-generate unique `slug` from `name` (append short random suffix if collision).
- **Response (`201`):** `{ success: true, data: { product } }`.

#### 4) `PUT /api/products/[id]`
- Calls `verifyAdmin()`. If `null` → `401`.
- Supports **partial updates** (e.g., `{ stock: 12 }`, `{ is_active: false }`, or full edit payload).
- Recalculates `base_price` whenever `variants_json` is updated.
- **Response (`200`):** `{ success: true, data: { product } }`.

#### 5) `DELETE /api/products/[id]`
- Calls `verifyAdmin()`. If `null` → `401`.
- Executes `DELETE FROM products WHERE id = ?` → `200` `{ success: true, message: "Product deleted" }`.

#### 6) `GET /api/reviews` & `POST /api/reviews`
- `GET /api/reviews?productId=12`: Returns reviews for product joined with `users.name`.
- `POST /api/reviews`:
  - Calls `verifyUser()`. If `null` → `401`.
  - **Body:** `{ productId: number, rating: number (1..5), comment?: string }`
  - Prevents duplicate review by same user on same product (or updates existing).
  - Inserts review, then runs:
    ```sql
    UPDATE products p
    SET rating_avg = (SELECT ROUND(AVG(rating), 1) FROM reviews WHERE product_id = ?),
        review_count = (SELECT COUNT(*) FROM reviews WHERE product_id = ?)
    WHERE p.id = ?;
    ```
  - **Response (`201`):** `{ success: true, data: { review, rating_avg, review_count } }`.

#### 7) `POST /api/upload`
- Requires `verifyUser()` OR `verifyAdmin()`. If neither → `401`.
- Accepts `multipart/form-data` with field `file`.
- Validates MIME type (`image/jpeg`, `image/png`, `image/webp`) and size (`<= 5MB`).
- **Storage Logic:**
  - If `process.env.CLOUDINARY_URL` exists → upload to Cloudinary and return secure `https://...` URL.
  - Otherwise → save with unique timestamped filename under `public/uploads/` and return `/uploads/<filename>`.
- **Response (`201`):** `{ success: true, data: { url } }`.

#### 8) `GET /api/wishlist` & `POST /api/wishlist`
- Calls `verifyUser()`. If `null` → `401`.
- `GET`: Returns saved products joined with `products` for `decoded.id`.
- `POST`: **Body:** `{ productId: number }`. Toggles row in `wishlists` (deletes if exists, inserts if not).
- **Response (`200`):** `{ success: true, data: { saved: boolean } }`.

#### 9) `POST /api/newsletter`
- Public endpoint. **Body:** `{ email: string }` (validated email regex).
- `INSERT IGNORE INTO newsletter_subscribers (email) VALUES (?)`.
- **Response (`200`):** `{ success: true, message: "Subscribed to Ovenlore updates!" }`.

---

## 4. Frontend Consumption & UI Mapping

- **`HomePage.tsx`:**
  - `BestsellersSection`: Fetches `GET /api/products?featured=true&limit=4`.
  - Clicking Occasion Chip (`Birthday`, `Anniversary`, `Eggless`, `Kids`) navigates to `/menu?occasion=...` or `/menu?eggless=true`.
- **`MenuPage.tsx`:**
  - Syncs all filter controls (`category`, `occasion`, `eggless`, `weight`, `minPrice`, `maxPrice`, `search`, `sort`, `page`) with URL query params and fetches `GET /api/products?...`.
  - Mobile uses `FilterBottomSheet.tsx` instead of left sidebar.
- **`GiftingPage.tsx`:**
  - Fetches `GET /api/products?category=gifting` with sub-filter chips (`All`, `Under ₹999`, etc.).
- **`ProductCard.tsx` (Shared):**
  - Displays weight pills from `variants_json` (`500g` selected by default), updates displayed ₹ price instantly when user clicks `1kg` or `2kg` right on the card, and triggers `addToCart` + `"Added ✓"` toast/feedback. Clicking image/title opens `QuickViewModal` or `/product/[id]`.
- **`ProductDetailPage.tsx`:**
  - Fetches `GET /api/products/[id]`. Renders gallery thumbnails, weight selector, Eggless toggle, Cake Message input (max 50 chars), Add-on checkboxes (`Sparkle Candle +₹49`, `Gold Topper +₹99`, `Gift Card +₹29`), `ProductReviews` form/list, and `RelatedProducts`.
- **`SearchModal.tsx`:**
  - Debounced (`300ms`) call to `GET /api/products?search=<query>&limit=6`, renders instant clickable results.
- **`AdminInventoryPage.tsx` & `AdminAddProductPage.tsx`:**
  - Fetches `GET /api/products?includeInactive=true&limit=50`.
  - Inline stock `- / +` & Active toggle call `PUT /api/products/[id]` optimistically.
  - Add/Edit form uploads image via `POST /api/upload` (or URL input) and shows live `ProductCard` preview on right.

---

## 5. Edge Cases & Verification Checklist
- [ ] `GET /api/products` never returns `is_active = FALSE` items to public storefront.
- [ ] Creating/updating/deleting products without `adminToken` returns `401`.
- [ ] Selecting `1kg` or `2kg` on `ProductCard` or `ProductDetailPage` updates price immediately and passes exact weight to cart.
- [ ] Submitting a review updates `products.rating_avg` & `products.review_count` immediately.
- [ ] Uploading >5MB or non-image file to `POST /api/upload` returns `400`.
