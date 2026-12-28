"use client";

import React from "react";
import { ChefHat, Leaf, Truck, Star } from "lucide-react";
import { useStoreSettings } from "@/components/providers/StoreSettingsProvider";

const PILLARS = [
  {
    icon: ChefHat,
    title: "100% Freshly Baked Daily",
    desc: "Baked from scratch each morning with organic, premium ingredients.",
  },
  {
    icon: Leaf,
    title: "Eggless & Custom Options",
    desc: "Tailored to your dietary preferences with zero compromise on flavor.",
  },
  {
    icon: Truck,
    title: "90-Min Safe Hand Delivery",
    desc: "Temperature-controlled hand delivery across the city in pristine condition.",
  },
];

const REVIEWS = [
  {
    quote:
      "The Strawberry Rose cake was a masterpiece! Perfectly balanced sweetness.",
    author: "Priya S.",
  },
  {
    quote:
      "Ordered a custom cake for our anniversary. Stunning details, tasted divine!",
    author: "Rohan M.",
  },
  {
    quote:
      "Delivery was on time and the chocolate cake arrived in pristine condition.",
    author: "Ananya K.",
  },
];

export default function TrustAndReviews() {
  const { settings } = useStoreSettings();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-8 space-y-12">
      <div>
        <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C97859] block mb-1">
          The Patisserie Standard
        </span>
        <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#2B1714]">
          Why {settings.shop_name}
        </h2>
        <p className="text-xs sm:text-sm text-[#5D514B] mt-1">
          Crafted with passion, delivered with care
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-7">
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[#F1E4D8] border border-[#E5D6C9] flex items-center justify-center text-[#C97859] shrink-0">
                  <Icon size={20} strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-[#2B1714]">
                    {p.title}
                  </h3>
                  <p className="text-xs text-[#5D514B] mt-1 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#2B1714] mb-5">
          Loved by Thousands
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {REVIEWS.map((r) => (
            <div
              key={r.author}
              className="bg-white rounded-2xl border border-[#E5D6C9] p-5 space-y-3"
            >
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    size={13}
                    className="fill-[#D5B477] text-[#D5B477]"
                  />
                ))}
              </div>
              <p className="text-sm text-[#2B1714] leading-relaxed">
                {r.quote}
              </p>
              <p className="text-xs text-[#5D514B]">
                {r.author} · Verified Buyer
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
