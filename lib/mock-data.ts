export interface ProductVariant {
  weight: string;
  price: number;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  category:
    | "signature"
    | "chocolate"
    | "fruit-berry"
    | "wedding"
    | "pastries"
    | "gifting";
  occasion_tags: string[];
  description: string;
  image: string;
  gallery_json: string[];
  base_price: number;
  variants_json: ProductVariant[];
  is_eggless_available: boolean;
  is_featured: boolean;
  is_active: boolean;
  stock: number;
  rating_avg: number;
  review_count: number;
}

export interface StoreSettings {
  shop_name: string;
  tagline: string;
  logo_url: string | null;
  phone: string;
  whatsapp_number: string;
  address: string;
  gstin: string;
  gst_percent: number;
  free_delivery_min: number;
  delivery_fee: number;
  midnight_fee: number;
  delivery_slots: string[];
  is_store_open: boolean;
  cod_enabled: boolean;
  razorpay_enabled: boolean;
}

export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  shop_name: "Ovenlore",
  tagline: "Artisanal Patisserie · Est. 2024",
  logo_url: null,
  phone: "+91 98765 43210",
  whatsapp_number: "919876543210",
  address: "12 Bakery Lane, Colaba, Mumbai 400001",
  gstin: "27AABCO1234F1Z5",
  gst_percent: 5,
  free_delivery_min: 999,
  delivery_fee: 79,
  midnight_fee: 149,
  delivery_slots: [
    "10 AM – 1 PM",
    "1 PM – 5 PM",
    "5 PM – 9 PM",
    "Midnight (11 PM – 12 AM)",
  ],
  is_store_open: true,
  cod_enabled: true,
  razorpay_enabled: true,
};

export const CELEBRATION_ADDONS = [
  { id: "candle", name: "Gold Sparkle Candle", price: 49 },
  { id: "topper", name: "Happy Birthday Topper", price: 99 },
  { id: "card", name: "Handwritten Gift Card", price: 29 },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Triple Chocolate Overload",
    slug: "triple-chocolate-overload",
    category: "chocolate",
    occasion_tags: ["Birthday", "Anniversary"],
    description:
      "Three layers of dark Belgian ganache, velvety cocoa sponge, and hand-curled chocolate shavings.",
    image: "/assets/products/triple-chocolate.png",
    gallery_json: ["/assets/products/triple-chocolate.png"],
    base_price: 949,
    variants_json: [
      { weight: "500g", price: 949 },
      { weight: "1kg", price: 1799 },
      { weight: "2kg", price: 3399 },
    ],
    is_eggless_available: true,
    is_featured: true,
    is_active: true,
    stock: 14,
    rating_avg: 4.9,
    review_count: 128,
  },
  {
    id: 2,
    name: "Strawberry Rose Cream Cake",
    slug: "strawberry-rose-cream-cake",
    category: "fruit-berry",
    occasion_tags: ["Birthday", "Anniversary"],
    description:
      "Vanilla sponge infused with organic rosewater, fresh sliced strawberries, and delicate rose petal cream.",
    image: "/assets/products/strawberry-rose.png",
    gallery_json: ["/assets/products/strawberry-rose.png"],
    base_price: 899,
    variants_json: [
      { weight: "500g", price: 899 },
      { weight: "1kg", price: 1699 },
      { weight: "2kg", price: 3199 },
    ],
    is_eggless_available: true,
    is_featured: true,
    is_active: true,
    stock: 11,
    rating_avg: 4.9,
    review_count: 96,
  },
  {
    id: 3,
    name: "Colorful Rainbow Confetti Birthday Cake",
    slug: "rainbow-confetti-birthday-cake",
    category: "signature",
    occasion_tags: ["Birthday", "Kids"],
    description:
      "Light Madagascar vanilla sponge layered with whipped chantilly cream and festive pastel sprinkles.",
    image: "/assets/products/rainbow-confetti.png",
    gallery_json: ["/assets/products/rainbow-confetti.png"],
    base_price: 1099,
    variants_json: [
      { weight: "500g", price: 1099 },
      { weight: "1kg", price: 1999 },
      { weight: "2kg", price: 3799 },
    ],
    is_eggless_available: true,
    is_featured: true,
    is_active: true,
    stock: 8,
    rating_avg: 4.9,
    review_count: 74,
  },
  {
    id: 4,
    name: "Pistachio & White Chocolate Cake",
    slug: "pistachio-white-chocolate-cake",
    category: "signature",
    occasion_tags: ["Anniversary", "Wedding"],
    description:
      "Roasted Iranian pistachio sponge paired with silky Belgian white chocolate mousse and crushed nuts.",
    image: "/assets/products/pistachio-white-choc.png",
    gallery_json: ["/assets/products/pistachio-white-choc.png"],
    base_price: 1399,
    variants_json: [
      { weight: "500g", price: 1399 },
      { weight: "1kg", price: 2599 },
      { weight: "2kg", price: 4899 },
    ],
    is_eggless_available: true,
    is_featured: true,
    is_active: true,
    stock: 6,
    rating_avg: 4.9,
    review_count: 61,
  },
];
