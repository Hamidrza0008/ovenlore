"use client";

import React, { useMemo, useState } from "react";
import {
  Search,
  Check,
  ChefHat,
  Package,
  Truck,
  CheckCircle2,
  FileText,
  RotateCcw,
  X,
  Printer,
} from "lucide-react";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { addToCart } from "@/redux/slices/cartSlice";
import { openCart } from "@/redux/slices/uiSlice";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { formatINR } from "@/lib/formatters";
import { useStoreSettings } from "@/components/providers/StoreSettingsProvider";
import SafeImage from "@/components/shared/SafeImage";

const STAGES = [
  { key: "Pending", label: "Order Placed", icon: Check },
  { key: "Confirmed", label: "Confirmed", icon: Check },
  { key: "Baking", label: "Baking Fresh", icon: ChefHat },
  { key: "Packed", label: "Quality Packed", icon: Package },
  { key: "Out for Delivery", label: "Out for Delivery", icon: Truck },
  { key: "Delivered", label: "Delivered", icon: CheckCircle2 },
];

interface DemoOrder {
  id: number;
  order_code: string;
  placed_label: string;
  slot: string;
  payment_label: string;
  status: string;
  total: number;
  productId: number;
  cake_name: string;
  weight: string;
  is_eggless: boolean;
  cake_message: string;
  image: string;
}

const INITIAL_ORDERS: DemoOrder[] = [
  {
    id: 1,
    order_code: "#OV-2048",
    placed_label: "Placed Today, 1:15 PM",
    slot: "Today, 5 PM – 9 PM",
    payment_label: "Paid via UPI",
    status: "Baking",
    total: 2473,
    productId: 1,
    cake_name: "Triple Chocolate Overload",
    weight: "1kg",
    is_eggless: true,
    cake_message: "Happy Birthday Aarav!",
    image: "/assets/products/triple-chocolate.png",
  },
  {
    id: 2,
    order_code: "#OV-1982",
    placed_label: "Delivered Dec 14",
    slot: "1 PM – 5 PM",
    payment_label: "Paid via UPI",
    status: "Delivered",
    total: 899,
    productId: 2,
    cake_name: "Strawberry Rose Cream Cake",
    weight: "500g",
    is_eggless: true,
    cake_message: "",
    image: "/assets/products/strawberry-rose.png",
  },
  {
    id: 3,
    order_code: "#OV-1891",
    placed_label: "Delivered Nov 22",
    slot: "5 PM – 9 PM",
    payment_label: "COD",
    status: "Delivered",
    total: 949,
    productId: 1,
    cake_name: "Triple Chocolate Overload",
    weight: "500g",
    is_eggless: true,
    cake_message: "",
    image: "/assets/products/triple-chocolate.png",
  },
];

export default function OrdersPage() {
  const dispatch = useDispatch();
  const { settings } = useStoreSettings();
  const [orders, setOrders] = useState<DemoOrder[]>(INITIAL_ORDERS);
  const [tab, setTab] = useState<"all" | "active" | "delivered" | "cancelled">(
    "active"
  );
  const [search, setSearch] = useState("");
  const [invoiceOrder, setInvoiceOrder] = useState<DemoOrder | null>(null);

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (tab === "active" && (o.status === "Delivered" || o.status === "Cancelled")) {
        return false;
      }
      if (tab === "delivered" && o.status !== "Delivered") return false;
      if (tab === "cancelled" && o.status !== "Cancelled") return false;
      if (
        search.trim() &&
        !o.order_code.toLowerCase().includes(search.toLowerCase()) &&
        !o.cake_name.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [orders, tab, search]);

  const activeOrder = orders.find(
    (o) => o.status !== "Delivered" && o.status !== "Cancelled"
  );
  const pastOrders = orders.filter((o) => o.status === "Delivered");

  const handleReorder = (order: DemoOrder) => {
    const prod =
      MOCK_PRODUCTS.find((p) => p.id === order.productId) || MOCK_PRODUCTS[0];
    dispatch(
      addToCart({
        productId: prod.id,
        slug: prod.slug,
        name: order.cake_name,
        image: order.image,
        weight: order.weight,
        price: order.total,
        isEggless: order.is_eggless,
        cakeMessage: order.cake_message,
        addons: [],
        quantity: 1,
      })
    );
    toast.success(`${order.cake_name} added back to bag!`);
    dispatch(openCart());
  };

  const handleCancel = (id: number) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: "Cancelled" } : o))
    );
    toast.success("Order cancelled & stock restored");
  };

  const currentStageIdx = activeOrder
    ? Math.max(
        0,
        STAGES.findIndex((s) => s.key === activeOrder.status)
      )
    : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <h1 className="font-serif font-bold text-3xl sm:text-4xl text-[#2B1714]">
          My Orders &amp; Tracking
        </h1>
        <div className="relative sm:w-72">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5D514B]"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Order ID e.g. #OV-2048"
            className="w-full pl-9 pr-4 py-2 rounded-full bg-white border border-[#E5D6C9] text-xs sm:text-sm text-[#2B1714] focus:outline-none focus:ring-2 focus:ring-[#C97859]"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 no-print">
        {[
          { id: "all", label: "All Orders" },
          { id: "active", label: `Active (${activeOrder ? 1 : 0})` },
          { id: "delivered", label: "Delivered" },
          { id: "cancelled", label: "Cancelled" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() =>
              setTab(t.id as "all" | "active" | "delivered" | "cancelled")
            }
            className={`px-4 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
              tab === t.id
                ? "bg-[#2B1714] text-white border-[#2B1714]"
                : "bg-white text-[#5D514B] border-[#E5D6C9] hover:text-[#2B1714]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Active Order Spotlight with 6-Stage Stepper */}
      {(tab === "active" || tab === "all") && activeOrder && (
        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-7 space-y-6 no-print">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-bold text-base sm:text-lg text-[#2B1714]">
                Order ID {activeOrder.order_code}
              </span>
              <span className="text-xs text-[#5D514B]">
                · {activeOrder.placed_label}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F1E4D8] text-[#2B1714] text-[11px] font-medium">
                {activeOrder.slot}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#6F8B70]/15 text-[#6F8B70] text-[11px] font-medium">
                {activeOrder.payment_label}
              </span>
            </div>
            <span className="font-bold text-lg text-[#2B1714] tabular-nums">
              {formatINR(activeOrder.total)}
            </span>
          </div>

          {/* 6-Stage Stepper */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 pt-2">
            {STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isDone = idx < currentStageIdx;
              const isCurrent = idx === currentStageIdx;
              return (
                <div
                  key={stage.key}
                  className="flex flex-col items-center text-center gap-2"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                      isDone
                        ? "bg-[#6F8B70] border-[#6F8B70] text-white"
                        : isCurrent
                        ? "bg-[#C97859] border-[#EBC9C4] text-white ring-4 ring-[#C97859]/20"
                        : "bg-[#F7F0E8] border-[#E5D6C9] text-[#5D514B]"
                    }`}
                  >
                    <Icon size={16} />
                  </div>
                  <span
                    className={`text-[11px] font-medium ${
                      isCurrent
                        ? "text-[#C97859] font-semibold"
                        : isDone
                        ? "text-[#2B1714]"
                        : "text-[#5D514B]"
                    }`}
                  >
                    {stage.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="bg-[#E8D6C5]/70 rounded-xl px-4 py-2.5 text-xs font-medium text-[#2B1714] flex items-center justify-center gap-2">
            <ChefHat size={15} className="text-[#C97859]" />
            <span>
              Chef is freshly baking your {activeOrder.cake_name}!
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#E5D6C9]">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl bg-[#F1E4D8] overflow-hidden shrink-0">
                <SafeImage
                  src={activeOrder.image}
                  alt={activeOrder.cake_name}
                />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#2B1714]">
                  {activeOrder.cake_name} · {activeOrder.weight} ·{" "}
                  {activeOrder.is_eggless ? "100% Eggless" : "Classic"}
                </p>
                {activeOrder.cake_message && (
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F1E4D8] text-[11px] text-[#5D514B]">
                    Message: {activeOrder.cake_message}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setInvoiceOrder(activeOrder)}
                className="px-4 py-2 rounded-full border border-[#E5D6C9] text-xs font-medium text-[#2B1714] hover:bg-[#F7F0E8] cursor-pointer"
              >
                Download GST Invoice
              </button>
              <button
                type="button"
                onClick={() => handleCancel(activeOrder.id)}
                className="px-4 py-2 rounded-full border border-[#E5D6C9] text-xs font-medium text-[#C97859] hover:bg-[#EBC9C4]/30 cursor-pointer"
              >
                Cancel Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Past / Filtered Orders */}
      <div className="space-y-3 no-print">
        <h2 className="font-serif font-bold text-xl text-[#2B1714]">
          {tab === "active"
            ? `Past Orders (${pastOrders.length})`
            : `Orders (${filtered.length})`}
        </h2>

        {(tab === "active" ? pastOrders : filtered).map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-2xl border border-[#E5D6C9] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#F1E4D8] overflow-hidden shrink-0">
                <SafeImage src={order.image} alt={order.cake_name} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-sm text-[#2B1714]">
                    {order.order_code}
                  </span>
                  <span className="text-xs text-[#5D514B]">
                    · {order.placed_label}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${
                      order.status === "Cancelled"
                        ? "bg-[#EBC9C4] text-[#2B1714]"
                        : "bg-[#6F8B70]/15 text-[#6F8B70]"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#2B1714] mt-0.5">
                  {order.cake_name} ({order.weight})
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="font-bold text-sm text-[#2B1714] tabular-nums">
                {formatINR(order.total)}
              </span>
              <button
                type="button"
                onClick={() => handleReorder(order)}
                className="px-4 py-2 rounded-full bg-[#C97859] hover:bg-[#b56648] text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw size={13} />
                <span>1-Click Reorder</span>
              </button>
              <button
                type="button"
                onClick={() => setInvoiceOrder(order)}
                aria-label="View Invoice"
                className="w-9 h-9 rounded-full border border-[#E5D6C9] flex items-center justify-center text-[#5D514B] hover:text-[#2B1714] cursor-pointer"
              >
                <FileText size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Printable GST Invoice Modal */}
      {invoiceOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2B1714]/45 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E5D6C9] max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between no-print">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#C97859]">
                Tax Invoice
              </span>
              <button
                type="button"
                onClick={() => setInvoiceOrder(null)}
                className="w-8 h-8 rounded-full bg-[#F7F0E8] flex items-center justify-center cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="border-b border-[#E5D6C9] pb-4 flex justify-between items-start">
              <div>
                <h3 className="font-serif font-bold text-2xl text-[#2B1714]">
                  {settings.shop_name}
                </h3>
                <p className="text-xs text-[#5D514B]">{settings.address}</p>
                <p className="text-xs text-[#5D514B]">
                  GSTIN: {settings.gstin}
                </p>
              </div>
              <div className="text-right text-xs">
                <p className="font-bold text-[#2B1714]">
                  {invoiceOrder.order_code}
                </p>
                <p className="text-[#5D514B]">{invoiceOrder.placed_label}</p>
                <p className="text-[#6F8B70] font-medium">
                  {invoiceOrder.payment_label}
                </p>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between font-semibold text-[#5D514B] pb-1 border-b border-[#E5D6C9]">
                <span>Item</span>
                <span>Amount</span>
              </div>
              <div className="flex justify-between text-[#2B1714] py-1">
                <span>
                  {invoiceOrder.cake_name} ({invoiceOrder.weight})
                </span>
                <span className="font-semibold">
                  {formatINR(invoiceOrder.total)}
                </span>
              </div>
              <div className="flex justify-between text-[#5D514B] pt-2 border-t border-[#E5D6C9]">
                <span>Includes GST ({settings.gst_percent}%)</span>
                <span className="font-bold text-sm text-[#2B1714]">
                  Total: {formatINR(invoiceOrder.total)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="w-full py-2.5 rounded-full bg-[#2B1714] text-white text-xs font-medium flex items-center justify-center gap-2 cursor-pointer no-print"
            >
              <Printer size={15} />
              <span>Print / Save as PDF</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
