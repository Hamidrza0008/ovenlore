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
  {
    id: 5,
    name: "Red Velvet Cream Cheese",
    slug: "red-velvet-cream-cheese",
    category: "signature",
    occasion_tags: ["Anniversary", "Birthday"],
    description:
      "Velvety crimson cocoa sponge layered with whipped Madagascar cream cheese frosting and rose crumbles.",
    image: "/assets/products/red-velvet.png",
    gallery_json: ["/assets/products/red-velvet.png"],
    base_price: 999,
    variants_json: [
      { weight: "500g", price: 999 },
      { weight: "1kg", price: 1899 },
      { weight: "2kg", price: 3599 },
    ],
    is_eggless_available: true,
    is_featured: false,
    is_active: true,
    stock: 9,
    rating_avg: 4.9,
    review_count: 84,
  },
  {
    id: 6,
    name: "Mango Passionfruit Summer",
    slug: "mango-passionfruit-summer",
    category: "fruit-berry",
    occasion_tags: ["Birthday", "Kids"],
    description:
      "Alphonso mango mousse and tangy passionfruit glaze over light vanilla chiffon sponge.",
    image: "/assets/products/mango-passionfruit.png",
    gallery_json: ["/assets/products/mango-passionfruit.png"],
    base_price: 1099,
    variants_json: [
      { weight: "500g", price: 1099 },
      { weight: "1kg", price: 2049 },
      { weight: "2kg", price: 3899 },
    ],
    is_eggless_available: true,
    is_featured: false,
    is_active: true,
    stock: 7,
    rating_avg: 4.8,
    review_count: 52,
  },
  {
    id: 7,
    name: "Strawberry Fresh Tart",
    slug: "strawberry-fresh-tart",
    category: "pastries",
    occasion_tags: ["Birthday"],
    description:
      "Crisp almond pâte sucrée shell filled with vanilla bean diplomat cream and glazed strawberries.",
    image: "/assets/products/strawberry-tart.png",
    gallery_json: ["/assets/products/strawberry-tart.png"],
    base_price: 349,
    variants_json: [
      { weight: "Box of 2", price: 349 },
      { weight: "Box of 4", price: 649 },
    ],
    is_eggless_available: true,
    is_featured: false,
    is_active: true,
    stock: 18,
    rating_avg: 4.9,
    review_count: 41,
  },
  {
    id: 8,
    name: "Royal Belgian Truffle Box",
    slug: "royal-belgian-truffle-box",
    category: "gifting",
    occasion_tags: ["Anniversary", "Birthday"],
    description:
      "12 handcrafted dark & hazelnut Belgian ganache truffles in a ribbon-tied keepsake box.",
    image: "/assets/gifting/truffle-box.png",
    gallery_json: ["/assets/gifting/truffle-box.png"],
    base_price: 1199,
    variants_json: [{ weight: "12 pcs", price: 1199 }],
    is_eggless_available: true,
    is_featured: false,
    is_active: true,
    stock: 15,
    rating_avg: 4.9,
    review_count: 67,
  },
  {
    id: 9,
    name: "Macaron & Brownie Luxe Hamper",
    slug: "macaron-brownie-luxe-hamper",
    category: "gifting",
    occasion_tags: ["Anniversary", "Wedding"],
    description:
      "Assorted Parisian macarons, fudgy walnut brownies, and handwritten gold-foil greeting card.",
    image: "/assets/gifting/macaron-hamper.png",
    gallery_json: ["/assets/gifting/macaron-hamper.png"],
    base_price: 1499,
    variants_json: [{ weight: "1 Hamper", price: 1499 }],
    is_eggless_available: true,
    is_featured: false,
    is_active: true,
    stock: 10,
    rating_avg: 4.9,
    review_count: 58,
  },
  {
    id: 10,
    name: "Celebration Jar Cake Trio",
    slug: "celebration-jar-cake-trio",
    category: "gifting",
    occasion_tags: ["Birthday", "Kids"],
    description:
      "Three indulgent jar cakes — Belgian Chocolate, Red Velvet, and Lotus Biscoff.",
    image: "/assets/gifting/jar-trio.png",
    gallery_json: ["/assets/gifting/jar-trio.png"],
    base_price: 899,
    variants_json: [{ weight: "Set of 3", price: 899 }],
    is_eggless_available: true,
    is_featured: false,
    is_active: true,
    stock: 20,
    rating_avg: 4.8,
    review_count: 93,
  },
];
