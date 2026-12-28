"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Sparkles,
  Gift,
  User,
  MessageCircle,
  X,
  ChevronRight,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/redux/store";
import { closeMoreSheet } from "@/redux/slices/uiSlice";
import { useStoreSettings } from "@/components/providers/StoreSettingsProvider";

export default function MoreBottomSheet() {
  const dispatch = useDispatch();
  const isOpen = useSelector((state: RootState) => state.ui.isMoreSheetOpen);
  const { settings } = useStoreSettings();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dispatch(closeMoreSheet());
    };
    if (isOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, dispatch]);

  const items = [
    {
      href: "/custom-cake",
      label: "Custom Cake Studio",
      sub: "Design your bespoke tiered cake",
      icon: Sparkles,
    },
    {
      href: "/gifting",
      label: "Gifting & Hampers",
      sub: "Curated luxury celebration boxes",
      icon: Gift,
    },
    {
      href: "/profile",
      label: "My Profile & Addresses",
      sub: "Account, saved addresses & favorites",
      icon: User,
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex items-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(closeMoreSheet())}
            className="fixed inset-0 bg-[#2B1714]/40 backdrop-blur-xs"
          />

          {/* Bottom Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="relative w-full bg-[#F7F0E8] rounded-t-2xl border-t border-[#E5D6C9] p-5 pb-8 z-10 shadow-2xl"
          >
            <div className="w-10 h-1 bg-[#E5D6C9] rounded-full mx-auto mb-4" />

            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif font-bold text-lg text-[#2B1714]">
                Explore {settings.shop_name}
              </h3>
              <button
                type="button"
                onClick={() => dispatch(closeMoreSheet())}
                aria-label="Close"
                className="w-8 h-8 rounded-full bg-white border border-[#E5D6C9] flex items-center justify-center text-[#2B1714]"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-2.5">
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => dispatch(closeMoreSheet())}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-[#E5D6C9] active:scale-[0.99] transition-transform"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#F1E4D8] text-[#C97859] flex items-center justify-center">
                        <Icon size={18} strokeWidth={1.75} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#2B1714]">
                          {item.label}
                        </p>
                        <p className="text-xs text-[#5D514B]">{item.sub}</p>
                      </div>
                    </div>
                    <ChevronRight size={18} className="text-[#5D514B]" />
                  </Link>
                );
              })}

              <a
                href={`https://wa.me/${settings.whatsapp_number}`}
                target="_blank"
                rel="noreferrer"
                onClick={() => dispatch(closeMoreSheet())}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-[#2B1714] text-[#F7F0E8]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#C97859] text-white flex items-center justify-center">
                    <MessageCircle size={18} strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">
                      WhatsApp Pastry Support
                    </p>
                    <p className="text-xs text-[#F7F0E8]/75">
                      {settings.phone}
                    </p>
                  </div>
                </div>
                <ChevronRight size={18} />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
