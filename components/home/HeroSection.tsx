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
    <section className="relative w-full min-h-[540px] lg:min-h-[600px] bg-[#E8D6C5]/60 overflow-hidden flex items-center">
      {/* Full-bleed Hero Background */}
      <div className="absolute inset-0">
        <SafeImage
          src="/assets/home/hero-cake.png"
          alt={`${settings.shop_name} signature floral chocolate drip cake`}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F7F0E8]/75 via-[#F7F0E8]/25 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 w-full">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-lg bg-white/82 backdrop-blur-md border border-[#E5D6C9] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_-15px_rgba(43,23,20,0.12)]"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBC9C4]/65 text-[#2B1714] text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase mb-4">
            <Star size={11} className="fill-[#C97859] text-[#C97859]" />
            <span>{settings.tagline}</span>
          </span>

          <h1 className="font-serif font-bold text-4xl sm:text-5xl lg:text-[54px] text-[#2B1714] leading-[1.08] tracking-tight">
            Sweetness, <br />
            Elevated.
          </h1>

          <p className="text-sm sm:text-[15px] text-[#5D514B] mt-4 leading-relaxed">
            Handcrafted celebration cakes designed with modern pastry artistry,
            organic heirloom flavors, and seasonal botanicals.
          </p>

          {/* Occasion Chips */}
          <div className="flex flex-wrap gap-2 mt-5">
            {OCCASION_CHIPS.map((chip) => {
              const isActive = activeChip === chip.label;
              return (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => {
                    setActiveChip(chip.label);
                    router.push(chip.href);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#C97859] text-white"
                      : "bg-white/90 text-[#2B1714] border border-[#E5D6C9] hover:bg-[#F1E4D8]"
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <Link
              href="/menu"
              className="px-6 py-3 rounded-full bg-[#2B1714] hover:bg-[#3f231e] text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors"
            >
              <span>Order Now</span>
              <ArrowRight size={15} />
            </Link>

            <Link
              href="/custom-cake"
              className="px-5 py-3 rounded-full border border-[#2B1714]/30 bg-white/70 hover:bg-white text-[#2B1714] text-xs sm:text-sm font-medium transition-colors"
            >
              Explore Bespoke Atelier
            </Link>
          </div>

          {/* Trust Line */}
          <div className="mt-6 pt-4 border-t border-[#E5D6C9]/80 flex flex-wrap items-center gap-2 text-xs text-[#5D514B]">
            <Star size={14} className="fill-[#D5B477] text-[#D5B477]" />
            <span className="font-semibold text-[#2B1714]">4.9</span>
            <span>(14,200+ Reviews) · Same-Day White-Glove Hand Delivery</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
