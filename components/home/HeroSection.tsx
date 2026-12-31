"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Star, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useStoreSettings } from "@/components/providers/StoreSettingsProvider";
import SafeImage from "@/components/shared/SafeImage";

const OCCASION_CHIPS = [
  { label: "Birthday", href: "/menu?occasion=Birthday" },
  { label: "Anniversary", href: "/menu?occasion=Anniversary" },
  { label: "Eggless", href: "/menu?eggless=true" },
  { label: "Kids", href: "/menu?occasion=Kids" },
];

export default function HeroSection() {
  const router = useRouter();
  const { settings } = useStoreSettings();
  const [activeChip, setActiveChip] = useState("Birthday");

  return (
    <section className="relative w-full md:min-h-[560px] lg:min-h-[620px] bg-[#E8D6C5]/60 overflow-hidden md:flex md:items-center">
      {/* Mobile Visual Banner (shows full cake clearly on small screens) */}
      <div className="relative h-60 sm:h-72 w-full md:hidden overflow-hidden">
        <SafeImage
          src="/assets/home/hero-cake.png"
          alt={`${settings.shop_name} signature floral chocolate drip cake`}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F7F0E8] to-transparent" />
      </div>

      {/* Desktop Full-Bleed Hero Background */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="hidden md:block absolute inset-0"
      >
        <SafeImage
          src="/assets/home/hero-cake.png"
          alt={`${settings.shop_name} signature floral chocolate drip cake`}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F7F0E8]/75 via-[#F7F0E8]/25 to-transparent" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 -mt-8 pb-8 md:mt-0 md:py-14 lg:py-16 w-full">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-lg bg-white/92 md:bg-white/82 backdrop-blur-md border border-[#E5D6C9] rounded-2xl p-5 sm:p-8 lg:p-10 shadow-[0_20px_50px_-15px_rgba(43,23,20,0.12)]"
        >
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.35 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBC9C4]/65 text-[#2B1714] text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase mb-3.5"
          >
            <Star size={11} className="fill-[#C97859] text-[#C97859]" />
            <span>{settings.tagline}</span>
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.4 }}
            className="font-serif font-bold text-3xl sm:text-5xl lg:text-[54px] text-[#2B1714] leading-[1.08] tracking-tight"
          >
            Sweetness, <br />
            Elevated.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.4 }}
            className="text-xs sm:text-[15px] text-[#5D514B] mt-3.5 leading-relaxed"
          >
            Handcrafted celebration cakes designed with modern pastry artistry,
            organic heirloom flavors, and seasonal botanicals.
          </motion.p>

          {/* Occasion Chips */}
          <div className="flex flex-wrap gap-2 mt-4 sm:mt-5">
            {OCCASION_CHIPS.map((chip) => {
              const isActive = activeChip === chip.label;
              return (
                <motion.button
                  key={chip.label}
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => {
                    setActiveChip(chip.label);
                    router.push(chip.href);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#C97859] text-white shadow-xs"
                      : "bg-white/90 text-[#2B1714] border border-[#E5D6C9] hover:bg-[#F1E4D8]"
                  }`}
                >
                  {chip.label}
                </motion.button>
              );
            })}
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-3 mt-5 sm:mt-6">
            <Link
              href="/menu"
              className="group px-6 py-3 rounded-full bg-[#2B1714] hover:bg-[#3f231e] text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors btn-tactile"
            >
              <span>Order Now</span>
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/custom-cake"
              className="px-5 py-3 rounded-full border border-[#2B1714]/30 bg-white/75 hover:bg-white text-[#2B1714] text-xs sm:text-sm font-medium transition-colors btn-tactile"
            >
              Explore Bespoke Atelier
            </Link>
          </div>

          {/* Trust Line */}
          <div className="mt-5 pt-4 border-t border-[#E5D6C9]/80 flex flex-wrap items-center gap-2 text-xs text-[#5D514B]">
            <Star size={14} className="fill-[#D5B477] text-[#D5B477]" />
            <span className="font-semibold text-[#2B1714]">4.9</span>
            <span>(14,200+ Reviews) · Same-Day White-Glove Hand Delivery</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
