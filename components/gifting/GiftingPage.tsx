"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, Gift } from "lucide-react";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { useStoreSettings } from "@/components/providers/StoreSettingsProvider";
import ProductCard from "@/components/shared/ProductCard";
import SafeImage from "@/components/shared/SafeImage";

const GIFTING_TABS = [
  { id: "all", label: "All Hampers" },
  { id: "birthday", label: "Birthday Boxes" },
  { id: "corporate", label: "Corporate Gifting" },
  { id: "under999", label: "Under ₹999" },
];

export default function GiftingPage() {
  const { settings } = useStoreSettings();
  const [activeTab, setActiveTab] = useState("all");

  const hampers = useMemo(() => {
    const base = MOCK_PRODUCTS.filter((p) => p.category === "gifting");
    if (activeTab === "under999") {
      return base.filter((p) => p.base_price <= 999);
    }
    if (activeTab === "birthday") {
      return base.filter((p) => p.occasion_tags.includes("Birthday"));
    }
    if (activeTab === "corporate") {
      return base.filter((p) => p.base_price >= 1199);
    }
    return base;
  }, [activeTab]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12">
      {/* Editorial Hero Banner */}
      <div className="bg-[#E8D6C5] rounded-2xl border border-[#E5D6C9] overflow-hidden grid grid-cols-1 lg:grid-cols-2 items-center">
        <div className="p-7 sm:p-10 space-y-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C97859]">
            <Gift size={13} />
            <span>Curated Celebration Boxes</span>
          </span>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-[#2B1714] leading-tight">
            Gifts Worth Remembering
          </h1>
          <p className="text-sm text-[#5D514B] leading-relaxed max-w-md">
            Ribbon-wrapped pastry boxes, gourmet Belgian brownies, jar cakes,
            and bespoke corporate hampers delivered with a handwritten note.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {GIFTING_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-[#2B1714] text-white"
                    : "bg-white/85 text-[#2B1714] border border-[#E5D6C9] hover:bg-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="h-64 sm:h-80 lg:h-[360px] bg-[#F1E4D8] overflow-hidden">
          <SafeImage
            src="/assets/gifting/gifting-hero.png"
            alt="Luxury ribbon-tied patisserie gift hampers"
          />
        </div>
      </div>

      {/* Hampers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {hampers.map((item) => (
          <ProductCard key={item.id} product={item} showEgglessBadge />
        ))}
      </div>

      {/* Corporate Bulk Banner */}
      <div className="bg-[#2B1714] text-[#F7F0E8] rounded-2xl p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D5B477]">
            Bulk &amp; Event Gifting
          </span>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl">
            Planning Corporate or Wedding Favors? (25+ Boxes)
          </h2>
          <p className="text-xs sm:text-sm text-[#F7F0E8]/75">
            Custom ribbon colors, branded gift cards, and multi-address
            pan-city delivery handled end-to-end.
          </p>
        </div>

        <a
          href={`https://wa.me/${settings.whatsapp_number}?text=${encodeURIComponent(
            `Hi ${settings.shop_name}, we would like a bulk quote for 25+ gifting hampers.`
          )}`}
          target="_blank"
          rel="noreferrer"
          className="px-6 py-3 rounded-full bg-[#C97859] hover:bg-[#b56648] text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 shrink-0 transition-colors"
        >
          <span>Request Bulk Quote</span>
          <ArrowRight size={15} />
        </a>
      </div>
    </div>
  );
}
