"use client";

import React, { useMemo, useState } from "react";
import {
  Search,
  Printer,
  ArrowRight,
  X,
  PenLine,
  PackageCheck,
} from "lucide-react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
  MOCK_ADMIN_ORDERS,
  type AdminOrder,
  type AdminOrderStatus,
} from "@/lib/admin-mock-data";
import { formatINR } from "@/lib/formatters";
import { useStoreSettings } from "@/components/providers/StoreSettingsProvider";
import SafeImage from "@/components/shared/SafeImage";

const STATUS_TABS: Array<"All" | AdminOrderStatus> = [
  "All",
  "Pending",
  "Confirmed",
  "Baking",
  "Packed",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

const NEXT_STAGE: Partial<
  Record<AdminOrderStatus, { next: AdminOrderStatus; label: string }>
> = {
  Pending: { next: "Confirmed", label: "Confirm Order" },
  Confirmed: { next: "Baking", label: "Start Baking" },
  Baking: { next: "Packed", label: "Mark as Packed" },
  Packed: { next: "Out for Delivery", label: "Dispatch Order" },
  "Out for Delivery": { next: "Delivered", label: "Mark Delivered" },
};

export default function OrdersBoardPage() {
  const { settings } = useStoreSettings();
  const [orders, setOrders] = useState<AdminOrder[]>(MOCK_ADMIN_ORDERS);
  const [activeTab, setActiveTab] = useState<"All" | AdminOrderStatus>("Baking");
  const [paymentFilter, setPaymentFilter] = useState<"All" | "Paid" | "COD">(
    "All"
  );
  const [search, setSearch] = useState("");
  const [kotOrder, setKotOrder] = useState<AdminOrder | null>(null);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: orders.length };
    for (const s of STATUS_TABS) {
      if (s !== "All") map[s] = 0;
    }
    for (const o of orders) {
      map[o.order_status] = (map[o.order_status] || 0) + 1;
    }
    return map;
  }, [orders]);

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (activeTab !== "All" && o.order_status !== activeTab) return false;
      if (paymentFilter === "Paid" && o.payment_status !== "Paid") return false;
      if (paymentFilter === "COD" && o.payment_method !== "COD") return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          o.order_code.toLowerCase().includes(q) ||
          o.customer_name.toLowerCase().includes(q) ||
          o.customer_phone.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [orders, activeTab, paymentFilter, search]);

  const advanceOrder = (order: AdminOrder) => {
    const transition = NEXT_STAGE[order.order_status];
    if (!transition) return;
    setOrders((prev) =>
      prev.map((o) =>
        o.id === order.id
          ? {
              ...o,
              order_status: transition.next,
              payment_status:
                transition.next === "Delivered" && o.payment_method === "COD"
                  ? "Paid"
                  : o.payment_status,
            }
          : o
      )
    );
    toast.success(`${order.order_code} moved to ${transition.next}`);
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 no-print">
        <h1 className="font-serif font-bold text-3xl text-[#2B1714]">
          Orders &amp; Kitchen Board
        </h1>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-64">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5D514B]"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Order ID, Customer or Phone..."
              className="w-full pl-9 pr-4 py-2 rounded-full bg-white border border-[#E5D6C9] text-xs text-[#2B1714] focus:outline-none focus:ring-2 focus:ring-[#C97859]"
            />
          </div>

          <div className="flex items-center bg-white border border-[#E5D6C9] rounded-full p-1 text-xs font-medium">
            {(["All", "Paid", "COD"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPaymentFilter(p)}
                className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
                  paymentFilter === p
                    ? "bg-[#2B1714] text-white"
                    : "text-[#5D514B] hover:text-[#2B1714]"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Status Tabs Bar */}
      <div className="bg-white rounded-2xl border border-[#E5D6C9] p-2 flex flex-wrap gap-1.5 no-print">
        {STATUS_TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                active
                  ? "text-white"
                  : "text-[#5D514B] hover:bg-[#F7F0E8] hover:text-[#2B1714]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="admin-order-tab-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#2B1714] z-0"
                />
              )}
              <span className="relative z-10">
                {tab} ({counts[tab] ?? 0})
              </span>
            </button>
          );
        })}
      </div>

      {/* Orders Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E5D6C9] py-14 text-center no-print">
          <PackageCheck size={28} className="text-[#C97859] mx-auto mb-2" />
          <p className="font-serif font-bold text-lg text-[#2B1714]">
            No orders under {activeTab}
          </p>
          <p className="text-xs text-[#5D514B] mt-1">
            Switch status tabs or clear search filters to see more orders.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 no-print">
          {filtered.map((order) => {
            const transition = NEXT_STAGE[order.order_status];
            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-[#E5D6C9] p-5 space-y-4"
              >
                {/* Top Row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-lg text-[#2B1714]">
                      {order.order_code}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F1E4D8] text-[#5D514B] text-[11px] font-medium">
                      {order.delivery_date} · {order.delivery_slot}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        order.payment_status === "Paid"
                          ? "bg-[#6F8B70] text-white"
                          : "bg-[#E8D6C5] text-[#2B1714]"
                      }`}
                    >
                      {order.payment_status === "Paid" ? "Paid" : "COD"}{" "}
                      {formatINR(order.total_price)}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#C97859] text-white text-[11px] font-semibold">
                      {order.order_status}
                    </span>
                  </div>
                </div>

                {/* Customer Info */}
                <p className="text-xs text-[#5D514B]">
                  {order.customer_name} · {order.customer_phone} ·{" "}
                  {order.customer_address}
                </p>

                {/* Kitchen Item Box */}
                <div className="bg-[#F1E4D8]/80 border border-[#E5D6C9] rounded-xl p-3.5 flex items-start gap-3.5">
                  <div className="w-14 h-14 rounded-xl bg-white overflow-hidden shrink-0">
                    <SafeImage src={order.image} alt={order.cake_name} />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs sm:text-sm font-semibold text-[#2B1714]">
                        {order.cake_name} · {order.weight}
                      </p>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          order.is_eggless
                            ? "bg-[#6F8B70]/15 text-[#6F8B70]"
                            : "bg-[#2B1714]/10 text-[#2B1714]"
                        }`}
                      >
                        {order.is_eggless ? "100% Eggless" : "With Egg"}
                      </span>
                    </div>

                    {order.cake_message && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#E8D6C5] text-[#2B1714] text-[11px] font-medium">
                        <PenLine size={12} className="text-[#C97859]" />
                        <span>Message: {order.cake_message}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setKotOrder(order)}
                    className="px-4 py-2 rounded-full border border-[#E5D6C9] text-xs font-medium text-[#2B1714] hover:bg-[#F7F0E8] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer size={14} />
                    <span>Print KOT</span>
                  </button>

                  {transition && (
                    <button
                      type="button"
                      onClick={() => advanceOrder(order)}
                      className="px-5 py-2 rounded-full bg-[#2B1714] hover:bg-[#3f231e] text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <span>{transition.label}</span>
                      <ArrowRight size={14} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Printable KOT Modal */}
      {kotOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2B1714]/45 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E5D6C9] max-w-sm w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between no-print">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#C97859]">
                Kitchen Order Ticket (KOT)
              </span>
              <button
                type="button"
                onClick={() => setKotOrder(null)}
                className="w-8 h-8 rounded-full bg-[#F7F0E8] flex items-center justify-center cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="border-y border-dashed border-[#2B1714]/40 py-4 space-y-2 text-xs">
              <p className="font-serif font-bold text-lg text-[#2B1714]">
                {settings.shop_name} — KITCHEN
              </p>
              <div className="flex justify-between font-bold text-sm text-[#2B1714]">
                <span>{kotOrder.order_code}</span>
                <span>{kotOrder.delivery_slot}</span>
              </div>
              <p className="text-[#5D514B]">
                Customer: {kotOrder.customer_name} ({kotOrder.customer_phone})
              </p>
              <div className="pt-2 border-t border-dashed border-[#E5D6C9] space-y-1">
                <p className="font-bold text-sm text-[#2B1714]">
                  1x {kotOrder.cake_name}
                </p>
                <p className="font-bold text-[#2B1714]">
                  WEIGHT: {kotOrder.weight} ·{" "}
                  {kotOrder.is_eggless ? "100% EGGLESS" : "WITH EGG"}
                </p>
                {kotOrder.cake_message && (
                  <p className="p-2 border border-[#2B1714] rounded-lg font-semibold text-[#2B1714] mt-2">
                    CAKE MESSAGE: &ldquo;{kotOrder.cake_message}&rdquo;
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="w-full py-2.5 rounded-full bg-[#2B1714] text-white text-xs font-medium flex items-center justify-center gap-2 cursor-pointer no-print"
            >
              <Printer size={14} />
              <span>Print KOT Ticket</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
