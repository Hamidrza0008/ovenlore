"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import SafeImage from "@/components/shared/SafeImage";

export default function CustomStudioBanner() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12 sm:pb-18">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="bg-[#E8D6C5] rounded-2xl border border-[#E5D6C9] overflow-hidden grid grid-cols-1 lg:grid-cols-2 items-center"
      >
        <div className="p-7 sm:p-10 lg:p-12 space-y-4">
          <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#5D514B] block">
            Bespoke Custom Cake Studio
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#2B1714] leading-tight">
            Dream It. We Bake It.
          </h2>
          <p className="text-sm text-[#5D514B] leading-relaxed max-w-md">
            From multi-tiered wedding masterpieces to whimsical custom theme
            cakes, our master pastry chefs bring your imagination to life with
            bespoke flavors and intricate craftsmanship.
          </p>
          <div className="pt-2">
            <Link
              href="/custom-cake"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2B1714] hover:bg-[#3f231e] text-white text-xs sm:text-sm font-medium transition-colors btn-tactile"
            >
              <span>Design Your Cake</span>
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        <div className="h-64 sm:h-80 lg:h-[340px] bg-[#F1E4D8] overflow-hidden group">
          <SafeImage
            src="/assets/home/custom-studio-banner.png"
            alt="Bespoke multi-tier floral celebration cake"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      </motion.div>
    </section>
  );
}
