export type AdminOrderStatus =
  | "Pending"
  | "Confirmed"
  | "Baking"
  | "Packed"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled";

export interface AdminOrder {
  id: number;
  order_code: string;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  delivery_date: string;
  delivery_slot: string;
  payment_method: "Razorpay" | "COD";
  payment_status: "Paid" | "Pending";
  order_status: AdminOrderStatus;
  total_price: number;
  cake_name: string;
  weight: string;
  is_eggless: boolean;
  cake_message: string;
  image: string;
}

export const MOCK_ADMIN_ORDERS: AdminOrder[] = [
  {
    id: 1,
    order_code: "#OV-2048",
    customer_name: "Aarav Sharma",
    customer_phone: "+91 98765 43210",
    customer_address: "Bandra West, Mumbai",
    delivery_date: "Today",
    delivery_slot: "5–9 PM",
    payment_method: "Razorpay",
    payment_status: "Paid",
    order_status: "Baking",
    total_price: 1799,
    cake_name: "Triple Chocolate Overload",
    weight: "1kg",
    is_eggless: true,
    cake_message: "Happy Birthday Aarav!",
    image: "/assets/products/triple-chocolate.png",
  },
  {
    id: 2,
    order_code: "#OV-2049",
    customer_name: "Priya Mehta",
    customer_phone: "+91 98210 45678",
    customer_address: "Colaba, Mumbai",
    delivery_date: "Today",
    delivery_slot: "5–9 PM",
    payment_method: "Razorpay",
    payment_status: "Paid",
    order_status: "Baking",
    total_price: 1499,
    cake_name: "Strawberry Rose Cream Cake",
    weight: "1kg",
    is_eggless: true,
    cake_message: "Happy Anniversary Mom & Dad!",
    image: "/assets/products/strawberry-rose.png",
  },
  {
    id: 3,
    order_code: "#OV-2050",
    customer_name: "Rohan Kapoor",
    customer_phone: "+91 97690 12345",
    customer_address: "Andheri West, Mumbai",
    delivery_date: "Today",
    delivery_slot: "1–5 PM",
    payment_method: "COD",
    payment_status: "Pending",
    order_status: "Baking",
    total_price: 949,
    cake_name: "Triple Chocolate Overload",
    weight: "500g",
    is_eggless: true,
    cake_message: "Congratulations Rohan!",
    image: "/assets/products/triple-chocolate.png",
  },
  {
    id: 4,
    order_code: "#OV-2051",
    customer_name: "Ananya Desai",
    customer_phone: "+91 91678 98765",
    customer_address: "Juhu, Mumbai",
    delivery_date: "Today",
    delivery_slot: "5–9 PM",
    payment_method: "Razorpay",
    payment_status: "Paid",
    order_status: "Baking",
    total_price: 1099,
    cake_name: "Colorful Rainbow Confetti Birthday Cake",
    weight: "1kg",
    is_eggless: true,
    cake_message: "Welcome Home Princess!",
    image: "/assets/products/rainbow-confetti.png",
  },
  {
    id: 5,
    order_code: "#OV-2047",
    customer_name: "Meera Nair",
    customer_phone: "+91 98760 44128",
    customer_address: "Powai, Mumbai",
    delivery_date: "Today",
    delivery_slot: "1–5 PM",
    payment_method: "Razorpay",
    payment_status: "Paid",
    order_status: "Packed",
    total_price: 1399,
    cake_name: "Pistachio & White Chocolate Cake",
    weight: "500g",
    is_eggless: true,
    cake_message: "",
    image: "/assets/products/pistachio-white-choc.png",
  },
  {
    id: 6,
    order_code: "#OV-2046",
    customer_name: "Kabir Malhotra",
    customer_phone: "+91 91234 78901",
    customer_address: "Worli, Mumbai",
    delivery_date: "Today",
    delivery_slot: "10 AM–1 PM",
    payment_method: "Razorpay",
    payment_status: "Paid",
    order_status: "Out for Delivery",
    total_price: 999,
    cake_name: "Red Velvet Cream Cheese",
    weight: "500g",
    is_eggless: false,
    cake_message: "Forever Yours",
    image: "/assets/products/red-velvet.png",
  },
  {
    id: 7,
    order_code: "#OV-2045",
    customer_name: "Sneha Verma",
    customer_phone: "+91 97654 22190",
    customer_address: "BKC, Mumbai",
    delivery_date: "Today",
    delivery_slot: "5–9 PM",
    payment_method: "COD",
    payment_status: "Pending",
    order_status: "Pending",
    total_price: 1099,
    cake_name: "Mango Passionfruit Summer",
    weight: "500g",
    is_eggless: true,
    cake_message: "Happy Birthday!",
    image: "/assets/products/mango-passionfruit.png",
  },
];

export const REVENUE_SERIES_7D = [
  { date: "Dec 21", revenue: 21400, orders: 14, discounts: 1200, gst: 1070 },
  { date: "Dec 22", revenue: 28900, orders: 19, discounts: 1650, gst: 1445 },
  { date: "Dec 23", revenue: 35600, orders: 21, discounts: 2100, gst: 1780 },
  { date: "Dec 24", revenue: 44200, orders: 26, discounts: 2400, gst: 2210 },
  { date: "Dec 25", revenue: 31800, orders: 22, discounts: 1850, gst: 1590 },
  { date: "Dec 26", revenue: 39400, orders: 24, discounts: 2200, gst: 1970 },
  { date: "Dec 27", revenue: 42850, orders: 29, discounts: 2400, gst: 2142 },
];

export const TOP_SELLING_CAKES = [
  { name: "Triple Chocolate", sold: 42, color: "#C97859" },
  { name: "Strawberry Rose", sold: 34, color: "#2B1714" },
  { name: "Rainbow Confetti", sold: 26, color: "#D5B477" },
  { name: "Pistachio", sold: 19, color: "#6F8B70" },
];
