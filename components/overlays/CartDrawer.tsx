"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import type { RootState } from "@/redux/store";
import { closeCart } from "@/redux/slices/uiSlice";
import {
  addToCart,
  removeFromCart,
  updateQuantity,
} from "@/redux/slices/cartSlice";
import { CELEBRATION_ADDONS } from "@/lib/mock-data";
import { formatINR } from "@/lib/formatters";
import { useStoreSettings } from "@/components/providers/StoreSettingsProvider";
import SafeImage from "@/components/shared/SafeImage";

export default function CartDrawer() {
  const dispatch = useDispatch();
  const router = useRouter();
  const isOpen = useSelector((state: RootState) => state.ui.isCartOpen);
  const items = useSelector((state: RootState) => state.cart.items);
  const { settings } = useStoreSettings();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dispatch(closeCart());
    };
    if (isOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, dispatch]);

  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => {
    const addonsTotal = (i.addons || []).reduce((a, b) => a + b.price, 0);
    return sum + (i.price + addonsTotal) * i.quantity;
  }, 0);

  const freeMin = settings.free_delivery_min;
  const progress = Math.min(100, Math.round((subtotal / freeMin) * 100));
  const remaining = Math.max(0, freeMin - subtotal);

  const handleQuickAddon = (addon: { id: string; name: string; price: number }) => {
    dispatch(
      addToCart({
        productId: 900 + addon.id.length,
        slug: addon.id,
        name: addon.name,
        image: "",
        weight: "1 pc",
        price: addon.price,
        isEggless: true,
        cakeMessage: "",
        addons: [],
        quantity: 1,
      })
    );
    toast.success(`${addon.name} added!`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end items-end md:items-stretch">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(closeCart())}
            className="fixed inset-0 bg-[#2B1714]/45 backdrop-blur-xs"
          />

          {/* Drawer (Bottom sheet feel on mobile, right slide on desktop) */}
          <motion.aside
            initial={{ opacity: 0, y: 40, x: 0 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 40, x: 0 }}
            transition={{ type: "spring", damping: 30, stiffness: 320 }}
            className="relative z-10 w-full md:w-[440px] max-h-[88vh] md:max-h-full bg-[#F7F0E8] rounded-t-2xl md:rounded-none flex flex-col shadow-2xl border-t md:border-t-0 md:border-l border-[#E5D6C9]"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#E5D6C9] flex items-center justify-between bg-[#F7F0E8]">
              <h2 className="font-serif font-bold text-xl text-[#2B1714]">
                Your Bag ({totalCount})
              </h2>
              <button
                type="button"
                onClick={() => dispatch(closeCart())}
                aria-label="Close bag"
                className="w-9 h-9 rounded-full hover:bg-[#F1E4D8] flex items-center justify-center text-[#2B1714] cursor-pointer transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Free Delivery Progress */}
            <div className="px-5 pt-4">
              <div className="bg-[#F1E4D8] border border-[#E5D6C9] rounded-xl p-3">
                <p className="text-xs font-medium text-[#2B1714] mb-2">
                  {remaining === 0
                    ? "Yay! You unlocked FREE Same-Day Delivery"
                    : `Add ${formatINR(remaining)} more for FREE Same-Day Delivery`}
                </p>
                <div className="h-1.5 w-full bg-[#E5D6C9] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#6F8B70] rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Items Scroll */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {items.length === 0 ? (
                <div className="h-64 flex flex-col items-center justify-center text-center px-4">
                  <div className="w-14 h-14 rounded-full bg-[#F1E4D8] flex items-center justify-center text-[#C97859] mb-3">
                    <ShoppingBag size={24} strokeWidth={1.75} />
                  </div>
                  <p className="font-serif font-semibold text-lg text-[#2B1714] mb-1">
                    Your bag is empty
                  </p>
                  <p className="text-xs text-[#5D514B] mb-4">
                    Explore our freshly baked cakes and celebration hampers.
                  </p>
                  <Link
                    href="/menu"
                    onClick={() => dispatch(closeCart())}
                    className="px-5 py-2.5 rounded-full bg-[#2B1714] text-white text-xs font-medium"
                  >
                    Explore Menu →
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.cartKey}
                    className="bg-white rounded-2xl border border-[#E5D6C9] p-3.5 flex gap-3.5 items-center"
                  >
                    <div className="w-20 h-20 rounded-xl bg-[#F1E4D8] overflow-hidden shrink-0">
                      <SafeImage src={item.image} alt={item.name} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm text-[#2B1714] truncate">
                        {item.name}
                      </h4>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        <span className="px-2 py-0.5 rounded-full bg-[#F1E4D8] text-[#5D514B] text-[11px] font-medium">
                          {item.weight} · {item.isEggless ? "Eggless" : "Classic"}
                        </span>
                      </div>
                      {item.cakeMessage && (
                        <p className="text-[11px] text-[#5D514B] mt-1 truncate">
                          Msg: {item.cakeMessage}
                        </p>
                      )}

                      <div className="flex items-center justify-between mt-2.5">
                        <div className="flex items-center gap-2">
                          <div className="flex items-center border border-[#E5D6C9] rounded-full px-1.5 py-0.5 gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                dispatch(
                                  updateQuantity({
                                    cartKey: item.cartKey,
                                    delta: -1,
                                  })
                                )
                              }
                              aria-label="Decrease quantity"
                              className="w-5 h-5 flex items-center justify-center text-[#5D514B] hover:text-[#2B1714] cursor-pointer"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-xs font-semibold text-[#2B1714] tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                dispatch(
                                  updateQuantity({
                                    cartKey: item.cartKey,
                                    delta: 1,
                                  })
                                )
                              }
                              aria-label="Increase quantity"
                              className="w-5 h-5 flex items-center justify-center text-[#5D514B] hover:text-[#2B1714] cursor-pointer"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => dispatch(removeFromCart(item.cartKey))}
                            aria-label="Remove item"
                            className="text-[#5D514B] hover:text-[#C97859] cursor-pointer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>

                        <span className="font-bold text-sm text-[#2B1714] tabular-nums">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}

              {/* Quick Add-on Upsell */}
              {items.length > 0 && (
                <div className="pt-2">
                  <p className="text-xs font-semibold text-[#2B1714] mb-2 flex items-center gap-1.5">
                    <Sparkles size={13} className="text-[#C97859]" />
                    Make it a Celebration
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {CELEBRATION_ADDONS.slice(0, 2).map((addon) => (
                      <div
                        key={addon.id}
                        className="bg-[#E8D6C5]/60 border border-[#E5D6C9] rounded-xl p-2.5 flex flex-col justify-between gap-2"
                      >
                        <p className="text-xs font-semibold text-[#2B1714] line-clamp-1">
                          {addon.name}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#2B1714]">
                            {formatINR(addon.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleQuickAddon(addon)}
                            className="px-2.5 py-1 rounded-full bg-[#C97859] text-white text-[11px] font-medium cursor-pointer hover:bg-[#b56648]"
                          >
                            + Add
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Footer */}
            {items.length > 0 && (
              <div className="p-5 bg-white border-t border-[#E5D6C9] space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <p className="text-sm font-medium text-[#2B1714]">
                      Subtotal
                    </p>
                    <p className="text-[11px] text-[#5D514B]">
                      Taxes &amp; promo codes applied at checkout
                    </p>
                  </div>
                  <span className="font-bold text-xl text-[#2B1714] tabular-nums">
                    {formatINR(subtotal)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    dispatch(closeCart());
                    router.push("/checkout");
                  }}
                  className="w-full py-3 rounded-full bg-[#2B1714] hover:bg-[#3f231e] text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => dispatch(closeCart())}
                  className="w-full py-2.5 rounded-full border border-[#E5D6C9] text-[#2B1714] text-xs font-medium hover:bg-[#F7F0E8] transition-colors cursor-pointer"
                >
                  Continue Browsing
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
