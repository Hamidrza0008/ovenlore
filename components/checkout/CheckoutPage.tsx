"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, ArrowLeft, ArrowRight, ShoppingBag } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import type { RootState } from "@/redux/store";
import { clearCart } from "@/redux/slices/cartSlice";
import { useStoreSettings } from "@/components/providers/StoreSettingsProvider";
import { formatINR } from "@/lib/formatters";
import SafeImage from "@/components/shared/SafeImage";

const SAVED_ADDRESSES = [
  {
    id: "home",
    label: "Home · Bandra West",
    name: "Aarav Sharma",
    phone: "9876543210",
    address: "14 Pali Hill, Bandra West, Mumbai",
    landmark: "Near Carter Road · 400050",
  },
  {
    id: "office",
    label: "Office · BKC",
    name: "Aarav Sharma",
    phone: "9876543210",
    address: "Suite 402, Maker Maxity, BKC, Mumbai",
    landmark: "Gate 2 · 400051",
  },
];

export default function CheckoutPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { settings } = useStoreSettings();
  const items = useSelector((state: RootState) => state.cart.items);

  const [selectedAddr, setSelectedAddr] = useState("home");
  const [name, setName] = useState(SAVED_ADDRESSES[0].name);
  const [phone, setPhone] = useState(SAVED_ADDRESSES[0].phone);
  const [address, setAddress] = useState(SAVED_ADDRESSES[0].address);
  const [landmark, setLandmark] = useState(SAVED_ADDRESSES[0].landmark);

  const [dateOption, setDateOption] = useState<"today" | "tomorrow" | "custom">(
    "today"
  );
  const [customDate, setCustomDate] = useState("");
  const [slot, setSlot] = useState(
    settings.delivery_slots[1] || "1 PM – 5 PM"
  );
  const [paymentMethod, setPaymentMethod] = useState<"Razorpay" | "COD">(
    "Razorpay"
  );

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [discount, setDiscount] = useState(0);

  const subtotal = items.reduce((sum, i) => {
    const addonsTotal = (i.addons || []).reduce((a, b) => a + b.price, 0);
    return sum + (i.price + addonsTotal) * i.quantity;
  }, 0);

  const isMidnight = slot.toLowerCase().includes("midnight");
  const baseDelivery =
    subtotal >= settings.free_delivery_min ? 0 : settings.delivery_fee;
  const deliveryFee =
    items.length === 0 ? 0 : baseDelivery + (isMidnight ? settings.midnight_fee : 0);
  const taxable = Math.max(0, subtotal - discount);
  const gst = Math.round((taxable * settings.gst_percent) / 100);
  const grandTotal = taxable + deliveryFee + gst;

  const selectSavedAddress = (id: string) => {
    setSelectedAddr(id);
    if (id === "new") {
      setName("");
      setPhone("");
      setAddress("");
      setLandmark("");
      return;
    }
    const found = SAVED_ADDRESSES.find((a) => a.id === id);
    if (found) {
      setName(found.name);
      setPhone(found.phone);
      setAddress(found.address);
      setLandmark(found.landmark);
    }
  };

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    if (code === "WELCOME10") {
      const amt = Math.min(Math.round(subtotal * 0.1), 300);
      setAppliedCoupon(code);
      setDiscount(amt);
      toast.success(`Coupon ${code} applied (-${formatINR(amt)})`);
    } else if (code === "OVEN150" && subtotal >= 799) {
      setAppliedCoupon(code);
      setDiscount(150);
      toast.success(`Coupon ${code} applied (-₹150)`);
    } else {
      toast.error("Invalid coupon (try WELCOME10)");
    }
  };

  const handlePlaceOrder = () => {
    if (items.length === 0) {
      toast.error("Your bag is empty");
      return;
    }
    if (!name.trim() || phone.trim().length < 10 || !address.trim()) {
      toast.error("Please fill delivery name, phone, and address");
      return;
    }
    toast.success(
      paymentMethod === "Razorpay"
        ? "Payment verified! Order confirmed."
        : "COD order placed successfully!"
    );
    dispatch(clearCart());
    router.push("/orders");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Checkout Top Strip */}
      <div className="flex items-center justify-between gap-4 mb-7 pb-4 border-b border-[#E5D6C9]">
        <Link
          href="/menu"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5D514B] hover:text-[#2B1714]"
        >
          <ArrowLeft size={14} />
          <span>Back to Menu</span>
        </Link>
        <div className="flex items-center gap-1.5 text-xs font-medium text-[#6F8B70]">
          <Lock size={14} />
          <span>256-Bit Secure Checkout</span>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E5D6C9] py-16 px-6 text-center max-w-xl mx-auto">
          <div className="w-14 h-14 rounded-full bg-[#F1E4D8] text-[#C97859] flex items-center justify-center mx-auto mb-3">
            <ShoppingBag size={24} />
          </div>
          <h1 className="font-serif font-bold text-2xl text-[#2B1714]">
            Your Bag is Empty
          </h1>
          <p className="text-xs text-[#5D514B] mt-1 mb-5">
            Add your favorite celebration cakes before checking out.
          </p>
          <Link
            href="/menu"
            className="inline-block px-6 py-2.5 rounded-full bg-[#2B1714] text-white text-xs font-medium"
          >
            Explore Menu →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-7 items-start">
          {/* Left 3 Cards */}
          <div className="space-y-6">
            {/* Card 1: Address */}
            <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-6 space-y-4">
              <h2 className="font-serif font-bold text-xl text-[#2B1714]">
                1. Delivery Address
              </h2>

              <div className="flex flex-wrap gap-2">
                {SAVED_ADDRESSES.map((addr) => (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => selectSavedAddress(addr.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                      selectedAddr === addr.id
                        ? "bg-[#F1E4D8] border-[#C97859] text-[#2B1714]"
                        : "bg-white border-[#E5D6C9] text-[#5D514B]"
                    }`}
                  >
                    {addr.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => selectSavedAddress("new")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                    selectedAddr === "new"
                      ? "bg-[#F1E4D8] border-[#C97859] text-[#2B1714]"
                      : "bg-white border-[#E5D6C9] text-[#2B1714]"
                  }`}
                >
                  + Add New Address
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div>
                  <label className="block text-xs font-semibold text-[#2B1714] mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714] focus:outline-none focus:ring-2 focus:ring-[#C97859]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2B1714] mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone Number"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714] focus:outline-none focus:ring-2 focus:ring-[#C97859]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2B1714] mb-1">
                    Full Street Address
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / Flat, Street"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714] focus:outline-none focus:ring-2 focus:ring-[#C97859]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2B1714] mb-1">
                    Landmark &amp; Pincode
                  </label>
                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    placeholder="Landmark & Pincode"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714] focus:outline-none focus:ring-2 focus:ring-[#C97859]"
                  />
                </div>
              </div>
            </div>

            {/* Card 2: Delivery Slot */}
            <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-6 space-y-4">
              <h2 className="font-serif font-bold text-xl text-[#2B1714]">
                2. Choose Delivery Slot
              </h2>

              <div className="flex flex-wrap gap-2">
                {[
                  { id: "today", label: "Today (Same-Day)" },
                  { id: "tomorrow", label: "Tomorrow" },
                  { id: "custom", label: "Pick Date" },
                ].map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() =>
                      setDateOption(d.id as "today" | "tomorrow" | "custom")
                    }
                    className={`px-4 py-1.5 rounded-full text-xs font-medium border cursor-pointer ${
                      dateOption === d.id
                        ? "bg-[#E8D6C5] border-[#C97859] text-[#2B1714]"
                        : "bg-white border-[#E5D6C9] text-[#5D514B]"
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
                {dateOption === "custom" && (
                  <input
                    type="date"
                    value={customDate}
                    onChange={(e) => setCustomDate(e.target.value)}
                    className="px-3 py-1 rounded-full border border-[#E5D6C9] text-xs"
                  />
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {settings.delivery_slots.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSlot(s)}
                    className={`px-4 py-2 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                      slot === s
                        ? "bg-[#C97859] text-white border-[#C97859]"
                        : "bg-white text-[#2B1714] border-[#E5D6C9] hover:bg-[#F7F0E8]"
                    }`}
                  >
                    {s}
                    {s.toLowerCase().includes("midnight") &&
                      ` (+${formatINR(settings.midnight_fee)})`}
                  </button>
                ))}
              </div>
            </div>

            {/* Card 3: Payment Method */}
            <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-6 space-y-3">
              <h2 className="font-serif font-bold text-xl text-[#2B1714] mb-1">
                3. Payment Method
              </h2>

              <label
                onClick={() => setPaymentMethod("Razorpay")}
                className={`flex items-center justify-between gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                  paymentMethod === "Razorpay"
                    ? "bg-[#F7F0E8] border-[#C97859]"
                    : "bg-white border-[#E5D6C9]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "Razorpay"}
                    onChange={() => setPaymentMethod("Razorpay")}
                    className="accent-[#C97859]"
                  />
                  <span className="text-sm font-medium text-[#2B1714]">
                    Pay Online (UPI, GPay, PhonePe, Cards)
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#6F8B70] text-white text-[11px] font-medium">
                  Recommended
                </span>
              </label>

              <label
                onClick={() => setPaymentMethod("COD")}
                className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                  paymentMethod === "COD"
                    ? "bg-[#F7F0E8] border-[#C97859]"
                    : "bg-white border-[#E5D6C9]"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "COD"}
                  onChange={() => setPaymentMethod("COD")}
                  className="accent-[#C97859]"
                />
                <span className="text-sm font-medium text-[#2B1714]">
                  Cash on Delivery (COD)
                </span>
              </label>
            </div>
          </div>

          {/* Right Sticky Order Summary */}
          <aside className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-6 space-y-5 lg:sticky lg:top-24">
            <h2 className="font-serif font-bold text-xl text-[#2B1714]">
              Order Summary ({items.reduce((s, i) => s + i.quantity, 0)} Items)
            </h2>

            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.cartKey} className="flex gap-3 items-start">
                  <div className="w-14 h-14 rounded-xl bg-[#F1E4D8] overflow-hidden shrink-0">
                    <SafeImage src={item.image} alt={item.name} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-[#2B1714] line-clamp-1">
                      {item.name} · {item.weight}
                    </p>
                    <p className="text-[11px] text-[#5D514B]">
                      {item.isEggless ? "Eggless" : "Classic"} · Qty:{" "}
                      {item.quantity}
                    </p>
                    {item.cakeMessage && (
                      <p className="text-[11px] italic text-[#5D514B] truncate">
                        Message: {item.cakeMessage}
                      </p>
                    )}
                  </div>
                  <span className="text-xs font-bold text-[#2B1714] tabular-nums">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Promo Code */}
            <div className="flex gap-2 pt-2 border-t border-[#E5D6C9]">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Promo code (e.g. WELCOME10)"
                className="flex-1 px-3.5 py-2 rounded-full border border-[#E5D6C9] text-xs text-[#2B1714] focus:outline-none focus:ring-2 focus:ring-[#C97859]"
              />
              <button
                type="button"
                onClick={handleApplyCoupon}
                className="px-5 py-2 rounded-full bg-[#2B1714] text-white text-xs font-medium cursor-pointer hover:bg-[#3f231e]"
              >
                Apply
              </button>
            </div>

            {/* Totals Breakdown */}
            <div className="space-y-2 text-xs pt-2 border-t border-[#E5D6C9]">
              <div className="flex justify-between text-[#5D514B]">
                <span>Subtotal</span>
                <span className="font-semibold text-[#2B1714] tabular-nums">
                  {formatINR(subtotal)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#6F8B70] font-medium">
                  <span>Discount ({appliedCoupon})</span>
                  <span>-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5D514B]">
                <span>Delivery</span>
                <span className="font-semibold text-[#6F8B70]">
                  {deliveryFee === 0 ? "FREE" : formatINR(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between text-[#5D514B]">
                <span>GST ({settings.gst_percent}%)</span>
                <span className="tabular-nums">{formatINR(gst)}</span>
              </div>
              <div className="flex justify-between items-baseline pt-2 border-t border-[#E5D6C9] text-base font-bold text-[#2B1714]">
                <span>Total</span>
                <span className="tabular-nums">{formatINR(grandTotal)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              className="w-full py-3.5 rounded-full bg-[#2B1714] hover:bg-[#3f231e] text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>
                {paymentMethod === "Razorpay"
                  ? `Pay ${formatINR(grandTotal)} Securely`
                  : `Place COD Order · ${formatINR(grandTotal)}`}
              </span>
              <ArrowRight size={16} />
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
