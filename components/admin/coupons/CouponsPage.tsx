"use client";

import React, { useMemo, useState } from "react";
import { Trash2, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { formatINR } from "@/lib/formatters";

interface CouponItem {
  id: number;
  code: string;
  discount_type: "percentage" | "flat";
  discount_value: number;
  max_discount?: number;
  min_order: number;
  expires_at: string;
  used_count: number;
  usage_limit: number | null;
  is_active: boolean;
}

const INITIAL_COUPONS: CouponItem[] = [
  {
    id: 1,
    code: "WELCOME10",
    discount_type: "percentage",
    discount_value: 10,
    max_discount: 300,
    min_order: 799,
    expires_at: "Jan 31, 2027",
    used_count: 142,
    usage_limit: 500,
    is_active: true,
  },
  {
    id: 2,
    code: "OVEN150",
    discount_type: "flat",
    discount_value: 150,
    min_order: 999,
    expires_at: "Feb 15, 2027",
    used_count: 88,
    usage_limit: 250,
    is_active: true,
  },
  {
    id: 3,
    code: "BIRTHDAY20",
    discount_type: "percentage",
    discount_value: 20,
    max_discount: 500,
    min_order: 1200,
    expires_at: "Dec 31, 2027",
    used_count: 214,
    usage_limit: null,
    is_active: true,
  },
];

export default function CouponsPage() {
  const [coupons, setCoupons] = useState<CouponItem[]>(INITIAL_COUPONS);
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all");

  const [code, setCode] = useState("");
  const [discountType, setDiscountType] = useState<"percentage" | "flat">(
    "percentage"
  );
  const [discountValue, setDiscountValue] = useState("");
  const [minOrder, setMinOrder] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

  const filtered = useMemo(() => {
    if (filter === "active") return coupons.filter((c) => c.is_active);
    if (filter === "inactive") return coupons.filter((c) => !c.is_active);
    return coupons;
  }, [coupons, filter]);

  const toggleActive = (id: number) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === id ? { ...c, is_active: !c.is_active } : c))
    );
    toast.success("Coupon status updated");
  };

  const deleteCoupon = (id: number, couponCode: string) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
    toast.success(`Deleted ${couponCode}`);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = code.trim().toUpperCase();
    const val = Number(discountValue);
    if (!cleanCode || !val || val <= 0) {
      toast.error("Enter a valid coupon code and discount value");
      return;
    }
    setCoupons((prev) => [
      {
        id: Date.now(),
        code: cleanCode,
        discount_type: discountType,
        discount_value: val,
        max_discount: discountType === "percentage" ? 400 : undefined,
        min_order: Number(minOrder) || 0,
        expires_at: expiryDate || "Dec 31, 2027",
        used_count: 0,
        usage_limit: 500,
        is_active: true,
      },
      ...prev,
    ]);
    setCode("");
    setDiscountValue("");
    setMinOrder("");
    setExpiryDate("");
    toast.success(`Coupon ${cleanCode} activated!`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif font-bold text-3xl text-[#2B1714]">
          Coupons &amp; Promotions
        </h1>
        <p className="text-xs sm:text-sm text-[#5D514B] mt-1">
          Create discount codes, minimum order rules &amp; track redemptions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-6 items-start">
        {/* Left Coupons List */}
        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-semibold text-base text-[#2B1714]">
              Active Coupons ({coupons.filter((c) => c.is_active).length})
            </h2>

            <div className="flex items-center gap-1.5 text-xs font-medium">
              {[
                { id: "all", label: "All Codes" },
                { id: "active", label: "Active" },
                { id: "inactive", label: "Paused" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() =>
                    setFilter(t.id as "all" | "active" | "inactive")
                  }
                  className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
                    filter === t.id
                      ? "bg-[#2B1714] text-white"
                      : "text-[#5D514B] hover:bg-[#F7F0E8]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filtered.map((c) => {
              const pct = c.usage_limit
                ? Math.min(100, Math.round((c.used_count / c.usage_limit) * 100))
                : 45;
              return (
                <div
                  key={c.id}
                  className={`rounded-2xl border border-[#E5D6C9] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    !c.is_active ? "opacity-60" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="px-4 py-2.5 rounded-xl border border-dashed border-[#C97859]/60 bg-[#F1E4D8]/60 font-bold text-xs tracking-wider text-[#2B1714] min-w-[110px] text-center">
                      {c.code}
                    </span>

                    <div>
                      <p className="font-semibold text-sm text-[#2B1714]">
                        {c.discount_type === "percentage"
                          ? `${c.discount_value}% OFF${
                              c.max_discount
                                ? ` · Max ${formatINR(c.max_discount)}`
                                : ""
                            }`
                          : `${formatINR(c.discount_value)} Flat Off`}
                      </p>
                      <p className="text-[11px] text-[#5D514B] mt-0.5">
                        Min Order: {formatINR(c.min_order)} · Expiry:{" "}
                        {c.expires_at}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4">
                    <div className="w-28 space-y-1">
                      <p className="text-[11px] text-[#5D514B]">
                        {c.usage_limit
                          ? `${c.used_count} / ${c.usage_limit} redeemed`
                          : `${c.used_count} redeemed`}
                      </p>
                      <div className="h-1.5 w-full rounded-full bg-[#F1E4D8] overflow-hidden">
                        <div
                          className="h-full bg-[#6F8B70] rounded-full"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={c.is_active}
                      onClick={() => toggleActive(c.id)}
                      className={`w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                        c.is_active ? "bg-[#6F8B70]" : "bg-[#E5D6C9]"
                      }`}
                    >
                      <span
                        className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                          c.is_active ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteCoupon(c.id, c.code)}
                      aria-label={`Delete ${c.code}`}
                      className="text-[#5D514B] hover:text-[#C97859] cursor-pointer"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Quick Create Form */}
        <form
          onSubmit={handleCreate}
          className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-6 space-y-4"
        >
          <div>
            <h2 className="font-semibold text-base text-[#2B1714]">
              Quick Create Coupon
            </h2>
            <p className="text-xs text-[#5D514B] mt-0.5">
              Set up a new promotional code instantly.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
              Coupon Code
            </label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="e.g. SWEET20"
              className="w-full px-4 py-2.5 rounded-xl border border-[#E5D6C9] text-sm uppercase text-[#2B1714] focus:outline-none focus:ring-2 focus:ring-[#C97859]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
              Discount Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDiscountType("percentage")}
                className={`py-2 rounded-xl text-xs font-medium border cursor-pointer ${
                  discountType === "percentage"
                    ? "bg-[#E8D6C5] border-[#C97859] text-[#2B1714]"
                    : "bg-white border-[#E5D6C9] text-[#5D514B]"
                }`}
              >
                Percentage %
              </button>
              <button
                type="button"
                onClick={() => setDiscountType("flat")}
                className={`py-2 rounded-xl text-xs font-medium border cursor-pointer ${
                  discountType === "flat"
                    ? "bg-[#E8D6C5] border-[#C97859] text-[#2B1714]"
                    : "bg-white border-[#E5D6C9] text-[#5D514B]"
                }`}
              >
                Flat Amount ₹
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
              Discount Value
            </label>
            <input
              type="number"
              value={discountValue}
              onChange={(e) => setDiscountValue(e.target.value)}
              placeholder={discountType === "percentage" ? "e.g. 20" : "e.g. 150"}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
              Minimum Order (₹)
            </label>
            <input
              type="number"
              value={minOrder}
              onChange={(e) => setMinOrder(e.target.value)}
              placeholder="e.g. 799"
              className="w-full px-4 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
              Expiry Date
            </label>
            <input
              type="date"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-[#C97859] hover:bg-[#b56648] text-white text-xs sm:text-sm font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <span>Activate Coupon</span>
            <ArrowRight size={15} />
          </button>
        </form>
      </div>
    </div>
  );
}
