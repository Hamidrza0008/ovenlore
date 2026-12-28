"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MobileBottomBar from "./MobileBottomBar";
import MoreBottomSheet from "./MoreBottomSheet";
import CartDrawer from "@/components/overlays/CartDrawer";
import QuickViewModal from "@/components/overlays/QuickViewModal";
import SearchModal from "@/components/overlays/SearchModal";

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");
  const isAuthRoute = pathname === "/login" || pathname === "/signup";

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F0E8]">
      {!isAuthRoute && <Navbar />}
      <main className={`flex-1 ${!isAuthRoute ? "pb-20 md:pb-0" : ""}`}>
        {children}
      </main>
      {!isAuthRoute && <Footer />}
      {!isAuthRoute && <MobileBottomBar />}
      {!isAuthRoute && <MoreBottomSheet />}
      <CartDrawer />
      <QuickViewModal />
      <SearchModal />
    </div>
  );
}
