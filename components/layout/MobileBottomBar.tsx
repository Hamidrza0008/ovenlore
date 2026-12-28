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
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/redux/store";
import { openCart, openMoreSheet } from "@/redux/slices/uiSlice";

export default function MobileBottomBar() {
  const pathname = usePathname();
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const totalCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  const linkClass = (active: boolean) =>
    `flex flex-col items-center justify-center gap-0.5 min-w-[56px] min-h-[44px] text-[11px] font-medium transition-colors ${
      active ? "text-[#C97859]" : "text-[#5D514B]"
    }`;

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-t border-[#E5D6C9] px-2 py-1.5 flex items-center justify-around no-print"
      style={{ paddingBottom: "max(0.375rem, env(safe-area-inset-bottom))" }}
    >
      <Link href="/" className={linkClass(pathname === "/")}>
        <Home size={20} strokeWidth={1.75} />
        <span>Home</span>
      </Link>

      <Link href="/menu" className={linkClass(pathname.startsWith("/menu"))}>
        <UtensilsCrossed size={20} strokeWidth={1.75} />
        <span>Menu</span>
      </Link>

      <button
        type="button"
        onClick={() => dispatch(openCart())}
        className="relative flex flex-col items-center justify-center gap-0.5 min-w-[56px] min-h-[44px] text-[11px] font-medium text-[#5D514B] cursor-pointer"
      >
        <div className="relative">
          <ShoppingBag size={20} strokeWidth={1.75} />
          {totalCount > 0 && (
            <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#C97859] text-white text-[10px] font-bold flex items-center justify-center">
              {totalCount}
            </span>
          )}
        </div>
        <span>Cart</span>
      </button>

      <Link href="/orders" className={linkClass(pathname.startsWith("/orders"))}>
        <PackageCheck size={20} strokeWidth={1.75} />
        <span>Orders</span>
      </Link>

      <button
        type="button"
        onClick={() => dispatch(openMoreSheet())}
        className="flex flex-col items-center justify-center gap-0.5 min-w-[56px] min-h-[44px] text-[11px] font-medium text-[#5D514B] cursor-pointer"
      >
        <LayoutGrid size={20} strokeWidth={1.75} />
        <span>More</span>
      </button>
    </nav>
  );
}
