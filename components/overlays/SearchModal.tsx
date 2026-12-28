"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/redux/store";
import { closeSearch } from "@/redux/slices/uiSlice";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { formatINR } from "@/lib/formatters";
import SafeImage from "@/components/shared/SafeImage";

export default function SearchModal() {
  const dispatch = useDispatch();
  const isOpen = useSelector((state: RootState) => state.ui.isSearchOpen);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dispatch(closeSearch());
    };
    if (isOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, dispatch]);

  const filtered = query.trim()
    ? MOCK_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      )
    : MOCK_PRODUCTS.slice(0, 4);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(closeSearch())}
            className="fixed inset-0 bg-[#2B1714]/40 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="relative z-10 w-full max-w-lg bg-white rounded-2xl border border-[#E5D6C9] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[#E5D6C9]">
              <Search size={18} className="text-[#C97859]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search cakes, flavors, eggless..."
                className="flex-1 text-sm text-[#2B1714] placeholder:text-[#5D514B]/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => dispatch(closeSearch())}
                aria-label="Close search"
                className="w-8 h-8 rounded-full hover:bg-[#F7F0E8] flex items-center justify-center text-[#5D514B] cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-3 space-y-1.5 max-h-80 overflow-y-auto">
              <p className="px-2 text-[11px] font-medium text-[#5D514B] uppercase tracking-wider">
                {query ? "Suggested Results" : "Popular Cakes"}
              </p>

              {filtered.length === 0 ? (
                <p className="text-sm text-[#5D514B] py-6 text-center">
                  No cakes found for &ldquo;{query}&rdquo;
                </p>
              ) : (
                filtered.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    onClick={() => dispatch(closeSearch())}
                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#F7F0E8] transition-colors"
                  >
                    <div className="w-12 h-12 rounded-lg bg-[#F1E4D8] overflow-hidden shrink-0">
                      <SafeImage src={product.image} alt={product.name} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#2B1714] truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#5D514B]">
                        {formatINR(product.base_price)}
                      </p>
                    </div>
                  </Link>
                ))
              )}

              {query.trim() && (
                <Link
                  href={`/menu?search=${encodeURIComponent(query)}`}
                  onClick={() => dispatch(closeSearch())}
                  className="block text-center py-2 text-xs font-medium text-[#C97859] hover:underline border-t border-[#E5D6C9] mt-2"
                >
                  View all results for &ldquo;{query}&rdquo; →
                </Link>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
