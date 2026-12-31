"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  UtensilsCrossed,
  ShoppingBag,
  PackageCheck,
  LayoutGrid,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/redux/store";
import { openCart, openMoreSheet } from "@/redux/slices/uiSlice";

export default function MobileBottomBar() {
  const pathname = usePathname();
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const totalCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  const isHome = pathname === "/";
  const isMenu = pathname.startsWith("/menu");
  const isOrders = pathname.startsWith("/orders");

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-t border-[#E5D6C9] px-2 py-1.5 flex items-center justify-around shadow-[0_-8px_24px_-12px_rgba(43,23,20,0.12)] no-print"
      style={{ paddingBottom: "max(0.375rem, env(safe-area-inset-bottom))" }}
    >
      <Link
        href="/"
        className={`relative flex flex-col items-center justify-center gap-0.5 min-w-[58px] min-h-[44px] rounded-xl text-[11px] font-medium transition-colors btn-tactile ${
          isHome ? "text-[#C97859] font-semibold" : "text-[#5D514B]"
        }`}
      >
        {isHome && (
          <motion.span
            layoutId="mobile-tab-pill"
            className="absolute inset-0 rounded-xl bg-[#F1E4D8]/80 -z-10"
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        )}
        <Home size={20} strokeWidth={isHome ? 2.1 : 1.75} />
        <span>Home</span>
      </Link>

      <Link
        href="/menu"
        className={`relative flex flex-col items-center justify-center gap-0.5 min-w-[58px] min-h-[44px] rounded-xl text-[11px] font-medium transition-colors btn-tactile ${
          isMenu ? "text-[#C97859] font-semibold" : "text-[#5D514B]"
        }`}
      >
        {isMenu && (
          <motion.span
            layoutId="mobile-tab-pill"
            className="absolute inset-0 rounded-xl bg-[#F1E4D8]/80 -z-10"
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        )}
        <UtensilsCrossed size={20} strokeWidth={isMenu ? 2.1 : 1.75} />
        <span>Menu</span>
      </Link>

      <motion.button
        type="button"
        whileTap={{ scale: 0.9 }}
        onClick={() => dispatch(openCart())}
        className="relative flex flex-col items-center justify-center gap-0.5 min-w-[58px] min-h-[44px] text-[11px] font-medium text-[#5D514B] cursor-pointer"
      >
        <div className="relative">
          <ShoppingBag size={20} strokeWidth={1.75} />
          <AnimatePresence>
            {totalCount > 0 && (
              <motion.span
                key={totalCount}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 22 }}
                className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#C97859] text-white text-[10px] font-bold flex items-center justify-center shadow-xs"
              >
                {totalCount}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <span>Cart</span>
      </motion.button>

      <Link
        href="/orders"
        className={`relative flex flex-col items-center justify-center gap-0.5 min-w-[58px] min-h-[44px] rounded-xl text-[11px] font-medium transition-colors btn-tactile ${
          isOrders ? "text-[#C97859] font-semibold" : "text-[#5D514B]"
        }`}
      >
        {isOrders && (
          <motion.span
            layoutId="mobile-tab-pill"
            className="absolute inset-0 rounded-xl bg-[#F1E4D8]/80 -z-10"
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        )}
        <PackageCheck size={20} strokeWidth={isOrders ? 2.1 : 1.75} />
        <span>Orders</span>
      </Link>

      <motion.button
        type="button"
        whileTap={{ scale: 0.9 }}
        onClick={() => dispatch(openMoreSheet())}
        className="flex flex-col items-center justify-center gap-0.5 min-w-[58px] min-h-[44px] text-[11px] font-medium text-[#5D514B] cursor-pointer"
      >
        <LayoutGrid size={20} strokeWidth={1.75} />
        <span>More</span>
      </motion.button>
    </nav>
  );
}
