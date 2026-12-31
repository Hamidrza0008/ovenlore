"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import ProductCard from "@/components/shared/ProductCard";

export default function BestsellersSection() {
  const bestsellers = MOCK_PRODUCTS.filter((p) => p.is_featured).slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-18">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 sm:mb-8">
        <div>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#2B1714]">
            Shop by Craving
          </h2>
          <p className="text-xs sm:text-sm text-[#5D514B] mt-1">
            Our most coveted handcrafted creations, freshly baked to order
          </p>
        </div>

        <Link
          href="/menu"
          className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#C97859] hover:underline"
        >
          <span>Explore All Cakes</span>
          <ArrowRight
            size={14}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {bestsellers.map((product, idx) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.38, delay: idx * 0.06 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
