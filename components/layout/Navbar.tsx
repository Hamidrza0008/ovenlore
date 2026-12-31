"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Crown, Search, User, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/redux/store";
import { openCart, openSearch } from "@/redux/slices/uiSlice";
import { useStoreSettings } from "@/components/providers/StoreSettingsProvider";

const NAV_LINKS = [
  { href: "/menu", label: "Menu" },
  { href: "/custom-cake", label: "Custom Cakes" },
  { href: "/gifting", label: "Gifting" },
  { href: "/orders", label: "Track Order" },
];

export default function Navbar() {
  const pathname = usePathname();
  const dispatch = useDispatch();
  const { settings } = useStoreSettings();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const totalCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md border-b border-[#E5D6C9] transition-all duration-300 no-print ${
        scrolled
          ? "bg-[#F7F0E8]/96 shadow-[0_8px_24px_-12px_rgba(43,23,20,0.12)]"
          : "bg-[#F7F0E8]/90"
      }`}
    >
      {!settings.is_store_open && (
        <div className="bg-[#2B1714] text-[#F7F0E8] text-xs text-center py-1.5 px-4">
          Store is currently closed for new orders. You can still browse our menu.
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <motion.div
            whileHover={{ rotate: -6, scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            className="w-9 h-9 rounded-full bg-[#F1E4D8] border border-[#E5D6C9] flex items-center justify-center text-[#C97859] group-hover:border-[#C97859] transition-colors"
          >
            <Crown size={18} strokeWidth={1.75} />
          </motion.div>
          <div className="leading-none">
            <span className="font-serif font-bold text-lg sm:text-xl tracking-wide text-[#2B1714] uppercase block">
              {settings.shop_name}
            </span>
            <span className="text-[10px] tracking-[0.18em] text-[#5D514B] uppercase hidden sm:block">
              Est. 2024
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links with Animated Underline */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium transition-colors py-1.5 ${
                  isActive
                    ? "text-[#2B1714] font-semibold"
                    : "text-[#5D514B] hover:text-[#2B1714]"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="desktop-nav-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#C97859] rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => dispatch(openSearch())}
            aria-label="Search cakes"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#2B1714] hover:bg-[#F1E4D8] transition-colors cursor-pointer"
          >
            <Search size={19} strokeWidth={1.75} />
          </motion.button>

          <Link
            href="/profile"
            aria-label="Account"
            className="hidden sm:flex w-10 h-10 rounded-full items-center justify-center text-[#2B1714] hover:bg-[#F1E4D8] transition-colors btn-tactile"
          >
            <User size={19} strokeWidth={1.75} />
          </Link>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => dispatch(openCart())}
            className="px-4 py-2 rounded-full bg-[#C97859] hover:bg-[#b56648] text-white text-xs sm:text-sm font-medium flex items-center gap-2 transition-colors cursor-pointer shadow-xs"
          >
            <ShoppingBag size={16} strokeWidth={1.75} />
            <span>Cart</span>
            <AnimatePresence mode="popLayout">
              <motion.span
                key={totalCount}
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 24 }}
                className="tabular-nums"
              >
                ({totalCount})
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </header>
  );
}
