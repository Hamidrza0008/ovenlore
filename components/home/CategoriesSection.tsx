"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SafeImage from "@/components/shared/SafeImage";

const CATEGORIES = [
  {
    title: "Signature Cakes",
    href: "/menu?category=signature",
    image: "/assets/home/cat-signature.png",
  },
  {
    title: "Eggless Specials",
    href: "/menu?eggless=true",
    image: "/assets/home/cat-eggless.png",
  },
  {
    title: "Pastries & Tarts",
    href: "/menu?category=pastries",
    image: "/assets/home/cat-pastries.png",
  },
  {
    title: "Luxury Gift Hampers",
    href: "/gifting",
    image: "/assets/home/cat-hampers.png",
  },
];

export default function CategoriesSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-14 sm:pb-18">
      <div className="mb-8">
        <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#2B1714]">
          Curated Categories
        </h2>
        <p className="text-xs sm:text-sm text-[#5D514B] mt-1">
          Explore our artisanal baking collections
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.title}
            href={cat.href}
            className="group bg-white rounded-2xl border border-[#E5D6C9] p-3 transition-all duration-300 hover:shadow-[0_12px_30px_-10px_rgba(43,23,20,0.12)]"
          >
            <div className="aspect-[4/3] rounded-xl bg-[#F1E4D8] overflow-hidden mb-3">
              <SafeImage
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
              />
            </div>
            <div className="flex items-center justify-between px-1 py-0.5">
              <span className="font-semibold text-xs sm:text-sm text-[#2B1714]">
                {cat.title}
              </span>
              <ArrowRight
                size={15}
                className="text-[#5D514B] group-hover:text-[#C97859] group-hover:translate-x-0.5 transition-all"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
