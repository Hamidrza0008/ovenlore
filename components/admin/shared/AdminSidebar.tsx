"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Crown,
  LayoutGrid,
  ShoppingCart,
  Package,
  Plus,
  MessageSquare,
  Users,
  Ticket,
  BarChart3,
  Settings,
  ArrowUpRight,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { useStoreSettings } from "@/components/providers/StoreSettingsProvider";

const ADMIN_NAV = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutGrid },
  {
    href: "/admin/orders",
    label: "Orders & Kitchen",
    icon: ShoppingCart,
    badge: 5,
  },
  { href: "/admin/inventory", label: "Inventory", icon: Package },
  { href: "/admin/addproduct", label: "Add Product", icon: Plus },
  {
    href: "/admin/custom-orders",
    label: "Custom Requests",
    icon: MessageSquare,
  },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/coupons", label: "Coupons", icon: Ticket },
  { href: "/admin/sales", label: "Sales Reports", icon: BarChart3 },
  { href: "/admin/settings", label: "Store Settings", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { settings } = useStoreSettings();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    toast.success("Signed out of Admin Portal");
    router.push("/admin/login");
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#2B1714] text-[#F7F0E8] w-[240px]">
      {/* Brand Header */}
      <div className="px-5 pt-6 pb-5 border-b border-[#F7F0E8]/10">
        <Link
          href="/admin/dashboard"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5"
        >
          <Crown size={20} className="text-[#D5B477] shrink-0" strokeWidth={1.75} />
          <div>
            <span className="font-serif font-bold text-base tracking-wide uppercase block leading-none">
              {settings.shop_name}
            </span>
            <span className="inline-block mt-1.5 px-2 py-0.5 rounded-full bg-[#D5B477]/20 text-[#D5B477] text-[9px] font-bold tracking-[0.16em] uppercase">
              Admin
            </span>
          </div>
        </Link>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {ADMIN_NAV.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`relative flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors ${
                active
                  ? "text-white font-semibold"
                  : "text-[#F7F0E8]/75 hover:text-white hover:bg-white/5"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="admin-sidebar-active"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-[#C97859] -z-0 shadow-xs"
                />
              )}
              <span className="relative z-10 flex items-center gap-3">
                <Icon size={16} strokeWidth={1.75} />
                <span>{item.label}</span>
              </span>
              {item.badge !== undefined && (
                <span
                  className={`relative z-10 min-w-[20px] h-5 px-1.5 rounded-full text-[10px] font-bold flex items-center justify-center ${
                    active
                      ? "bg-white text-[#C97859]"
                      : "bg-[#C97859] text-white"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-[#F7F0E8]/10 space-y-3">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 text-xs text-[#F7F0E8]/75 hover:text-[#D5B477] transition-colors px-1"
        >
          <span>View Live Store</span>
          <ArrowUpRight size={14} />
        </Link>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F7F0E8]/10">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#C97859] text-white text-xs font-bold flex items-center justify-center shrink-0">
              A
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">
                Store Admin
              </p>
              <p className="text-[10px] text-[#6F8B70] font-medium">Online</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            title="Logout"
            aria-label="Logout"
            className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-[#F7F0E8]/70 hover:text-[#C97859] cursor-pointer transition-colors"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 z-30 w-[240px] no-print">
        {sidebarContent}
      </aside>

      {/* Mobile / Tablet Top Bar */}
      <header className="lg:hidden sticky top-0 z-30 bg-[#2B1714] text-[#F7F0E8] px-4 h-14 flex items-center justify-between border-b border-[#F7F0E8]/10 no-print">
        <Link href="/admin/dashboard" className="flex items-center gap-2">
          <Crown size={18} className="text-[#D5B477]" />
          <span className="font-serif font-bold text-sm tracking-wide uppercase">
            {settings.shop_name} Admin
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open admin menu"
          className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center cursor-pointer"
        >
          <Menu size={18} />
        </button>
      </header>

      {/* Mobile Collapsible Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex no-print">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="relative z-10 flex h-full"
            >
              {sidebarContent}
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close admin menu"
                className="m-3 w-9 h-9 rounded-full bg-white text-[#2B1714] flex items-center justify-center shadow-md cursor-pointer btn-tactile"
              >
                <X size={18} />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
