"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X, CakeSlice } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import ProductCard from "@/components/shared/ProductCard";
import FilterSidebar, { type MenuFiltersState } from "./FilterSidebar";

export default function MenuPage() {
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [sort, setSort] = useState("bestsellers");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const [filters, setFilters] = useState<MenuFiltersState>({
    egglessOnly: searchParams.get("eggless") === "true",
    category: searchParams.get("category") || "all",
    occasion: searchParams.get("occasion") || "",
    weight: "",
    maxPrice: 5000,
  });

  const resetFilters = () => {
    setSearch("");
    setFilters({
      egglessOnly: false,
      category: "all",
      occasion: "",
      weight: "",
      maxPrice: 5000,
    });
  };

  const filteredProducts = useMemo(() => {
    let list = MOCK_PRODUCTS.filter((p) => p.category !== "gifting");

    if (filters.egglessOnly) {
      list = list.filter((p) => p.is_eggless_available);
    }
    if (filters.category !== "all") {
      list = list.filter((p) => p.category === filters.category);
    }
    if (filters.occasion) {
      list = list.filter((p) => p.occasion_tags.includes(filters.occasion));
    }
    if (filters.weight) {
      list = list.filter((p) =>
        p.variants_json.some((v) => v.weight === filters.weight)
      );
    }
    list = list.filter((p) => p.base_price <= filters.maxPrice);

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (sort === "price_asc") {
      list = [...list].sort((a, b) => a.base_price - b.base_price);
    } else if (sort === "price_desc") {
      list = [...list].sort((a, b) => b.base_price - a.base_price);
    } else if (sort === "rating") {
      list = [...list].sort((a, b) => b.rating_avg - a.rating_avg);
    }

    return list;
  }, [filters, search, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Breadcrumb */}
      <div className="text-xs text-[#5D514B] mb-4 flex items-center gap-1.5">
        <Link href="/" className="hover:text-[#2B1714]">
          Home
        </Link>
        <span>/</span>
        <span className="text-[#2B1714] font-medium">Menu</span>
      </div>

      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-[#2B1714]">
            Our Artisanal Menu
          </h1>
          <p className="text-xs sm:text-sm text-[#5D514B] mt-1">
            Handcrafted daily with organic ingredients &amp; eggless options.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-64">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5D514B]"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search cakes, flavors..."
              className="w-full pl-9 pr-4 py-2 rounded-full bg-white border border-[#E5D6C9] text-xs sm:text-sm text-[#2B1714] placeholder:text-[#5D514B]/60 focus:outline-none focus:ring-2 focus:ring-[#C97859]"
            />
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-4 py-2 rounded-full bg-white border border-[#E5D6C9] text-xs sm:text-sm font-medium text-[#2B1714] focus:outline-none cursor-pointer"
          >
            <option value="bestsellers">Sort: Bestsellers</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden px-4 py-2 rounded-full bg-[#2B1714] text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <SlidersHorizontal size={14} />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Catalog */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-7 items-start">
        <aside className="hidden lg:block sticky top-24">
          <FilterSidebar
            filters={filters}
            onChange={setFilters}
            onReset={resetFilters}
          />
        </aside>

        <div>
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E5D6C9] py-16 px-6 text-center">
              <div className="w-14 h-14 rounded-full bg-[#F1E4D8] text-[#C97859] flex items-center justify-center mx-auto mb-3">
                <CakeSlice size={24} />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#2B1714]">
                No cakes match your filters
              </h3>
              <p className="text-xs text-[#5D514B] mt-1 mb-5">
                Try clearing a few filters or exploring all our creations.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-full bg-[#2B1714] text-white text-xs font-medium cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  showEgglessBadge
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Bottom Sheet */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex items-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 bg-[#2B1714]/40 backdrop-blur-xs"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="relative z-10 w-full max-h-[85vh] overflow-y-auto bg-[#F7F0E8] rounded-t-2xl p-4 pb-8"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-serif font-bold text-lg text-[#2B1714]">
                  Filter Menu
                </span>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-8 h-8 rounded-full bg-white border border-[#E5D6C9] flex items-center justify-center"
                >
                  <X size={16} />
                </button>
              </div>
              <FilterSidebar
                filters={filters}
                onChange={setFilters}
                onReset={resetFilters}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
