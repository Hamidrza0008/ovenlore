# 01 — Locked Design System & Brand Theme

> **Status:** `LOCKED`  
> **Brand Name (White-Label Default):** **Ovenlore** *(Configurable from Admin Store Settings so any cake shop client can plug in their own brand name & logo)*  
> **New Repository Name:** `ovenlore`  
> **Visual Direction:** Warm Luxury Patisserie — Universal light editorial palette designed so **all cake varieties** (dark chocolate, pink berry, colorful rainbow/kids birthday, white floral wedding, pistachio/fruit) look cohesive, appetizing, and premium.

---

## 1. CSS Design Tokens (`:root`)

```css
:root {
  /* Brand */
  --color-primary: #2B1714;       /* Deep Espresso — Headings & primary buttons */
  --color-secondary: #C97859;     /* Terracotta — Accent & CTA buttons */
  --color-accent: #D5B477;        /* Champagne Gold — Premium details & stars */

  /* Backgrounds */
  --color-background: #F7F0E8;    /* Warm Ivory — Main page background */
  --color-surface: #FFFFFF;       /* Pure White — Product cards & overlays */
  --color-card: #E8D6C5;          /* Soft Beige — Cards & secondary surfaces */

  /* Supporting */
  --color-sage: #6F8B70;          /* Sage Green — Eggless / Fresh / Success badges */
  --color-blush: #EBC9C4;         /* Blush Pink — Subtle highlights & tags */
  --color-muted: #5D514B;         /* Warm Grey — Secondary / body copy */
  --color-cream: #F1E4D8;         /* Cream Beige — Image frames & soft pills */

  /* Borders */
  --color-border: #E5D6C9;        /* Subtle Beige — Hairline card & navbar borders */

  /* Typography */
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Inter', sans-serif;

  /* Radius */
  --radius-card: 16px;
  --radius-button: 999px;
}
```

---

## 2. Typography System

| Usage | Font Family | Weight / Style |
| :--- | :--- | :--- |
| **Main Headings (H1, Hero)** | `Playfair Display`, serif | Bold (`700`), tight editorial tracking |
| **Section Headings (H2, H3)** | `Playfair Display`, serif | SemiBold / Bold (`600–700`) |
| **Body Text** | `Inter`, sans-serif | Regular (`400`), color `--color-muted` (`#5D514B`) |
| **Buttons & Pills** | `Inter`, sans-serif | Medium (`500`) |
| **Product Names** | `Inter`, sans-serif | SemiBold (`600`), color `--color-primary` (`#2B1714`) |
| **Prices & Numbers** | `Inter`, sans-serif | Bold (`700`), tabular-nums |

---

## 3. Core UI Design Rules

- **Navbar:** Warm Ivory (`#F7F0E8` / translucent `#F7F0E8/90` with backdrop blur on scroll), subtle beige bottom border (`1px solid #E5D6C9`), centered navigation links, search & account icons, and Terracotta (`#C97859`) pill Cart trigger with item count badge.
- **Hero Section:** Full-width premium cake photography on a clean pedestal/tabletop, paired with a **translucent frosted cream content panel** (`rgba(255, 255, 255, 0.78)` + `backdrop-blur-md`, `1px solid rgba(229, 214, 201, 0.8)`), editorial `Playfair Display` headline, occasion quick-chips (*Birthday, Anniversary, Eggless, Kids*), Espresso primary CTA (`#2B1714`), outlined secondary CTA, and social proof line (`4.9★` rating + delivery promise).
- **Buttons:**
  - **Primary:** Deep Espresso (`#2B1714`) background, Pure White text, `999px` pill radius.
  - **Secondary / Accent CTA:** Terracotta (`#C97859`) background, Pure White text, `999px` pill radius (e.g., `+ Add to Cart`, `Cart (2)`).
  - **Outline / Ghost:** Transparent with `1px solid #E5D6C9` or `#2B1714`, `999px` pill radius.
- **Product Cards:**
  - Pure White (`#FFFFFF`) container with `16px` rounded corners (`--radius-card`) and `1px solid #E5D6C9` border.
  - Inner photo container in Cream Beige (`#F1E4D8`) / Soft Beige (`#E8D6C5`) so any cake color/photo pops cleanly, with floating top-right rating pill (`4.9 ★` in Champagne Gold `#D5B477`).
  - Weight selector pills (`500g`, `1kg`) — active pill in Terracotta (`#C97859`), inactive in Cream Beige (`#F1E4D8`).
  - Product name (`Inter SemiBold`), ₹ price (`Inter Bold`), and Terracotta `+ Add to Cart` pill button.
- **Hover Effects & Motion:** Gentle image zoom (`scale(1.04)` over `400ms ease`) + subtle warm elevation shadow (`0 12px 30px -10px rgba(43, 23, 20, 0.12)`).
- **Icons:** Minimal `lucide-react` icons (`strokeWidth={1.75}`).
- **Spacing:** Generous whitespace, max-width `1280px` (`max-w-7xl`), clean section breathing room (`py-16 md:py-24`).
- **Photography Rule:** Realistic, high-quality cake photography only — zero cartoonish illustrations or AI-glow blobs.

---

## 4. Reference Mockup
- Approved Homepage Reference: `crumb-and-crown-warm-ivory-terracotta` (Full-width floral & chocolate drip hero + 4-column diverse cake grid).
