"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, Plus, Check, Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { addToCart } from "@/redux/slices/cartSlice";
import { openQuickView } from "@/redux/slices/uiSlice";
import { formatINR } from "@/lib/formatters";
import type { Product } from "@/lib/mock-data";
import SafeImage from "./SafeImage";

interface ProductCardProps {
  product: Product;
  showEgglessBadge?: boolean;
}

export default function ProductCard({
  product,
  showEgglessBadge = false,
}: ProductCardProps) {
  const dispatch = useDispatch();
  const variants = product.variants_json?.length
    ? product.variants_json
    : [{ weight: "500g", price: product.base_price }];

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const activeVariant = variants[selectedIdx] || variants[0];

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(
      addToCart({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.image,
        weight: activeVariant.weight,
        price: activeVariant.price,
        isEggless: product.is_eggless_available,
        cakeMessage: "",
        addons: [],
        quantity: 1,
      })
    );
    setBurstKey((k) => k + 1);
    setJustAdded(true);
    toast.success(`${product.name} (${activeVariant.weight}) added to bag`);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group bg-[#FFFFFF] rounded-2xl border border-[#E5D6C9] p-3.5 flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_16px_34px_-12px_rgba(43,23,20,0.14)]"
    >
      <div>
        {/* Image Frame */}
        <div
          onClick={() => dispatch(openQuickView(product))}
          className="relative aspect-square rounded-xl bg-[#F1E4D8] overflow-hidden cursor-pointer mb-3.5"
        >
          <SafeImage
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />

          {/* Quick View hover pill (Desktop) */}
          <div className="hidden sm:flex absolute inset-x-0 bottom-2.5 justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-250 pointer-events-none">
            <span className="px-3 py-1 rounded-full bg-[#2B1714]/85 backdrop-blur-xs text-[#F7F0E8] text-[11px] font-medium flex items-center gap-1.5 shadow-sm">
              <Eye size={12} />
              <span>Quick View</span>
            </span>
          </div>

          {showEgglessBadge && product.is_eggless_available && (
            <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#FFFFFF]/90 backdrop-blur-xs text-[#6F8B70] text-[11px] font-medium border border-[#E5D6C9]">
              Eggless
            </span>
          )}

          <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-[#FFFFFF]/95 backdrop-blur-xs text-[#2B1714] text-xs font-semibold flex items-center gap-1 shadow-xs">
            <span>{product.rating_avg.toFixed(1)}</span>
            <Star
              size={11}
              className="fill-[#D5B477] text-[#D5B477]"
              strokeWidth={1.75}
            />
          </span>
        </div>

        {/* Weight Selector Pills */}
        <div className="flex flex-wrap gap-1.5 mb-2">
          {variants.slice(0, 3).map((v, idx) => (
            <motion.button
              key={v.weight}
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setSelectedIdx(idx)}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                idx === selectedIdx
                  ? "bg-[#C97859] text-white shadow-xs"
                  : "bg-[#F1E4D8] text-[#5D514B] hover:bg-[#E8D6C5]"
              }`}
            >
              {v.weight}
            </motion.button>
          ))}
        </div>

        {/* Title */}
        <Link
          href={`/product/${product.slug}`}
          className="block font-semibold text-sm sm:text-[15px] text-[#2B1714] hover:text-[#C97859] transition-colors line-clamp-2 min-h-[2.5rem]"
        >
          {product.name}
        </Link>
      </div>

      {/* Price + Add to Cart with Click After-Effect */}
      <div className="pt-3 mt-2 flex items-center justify-between gap-2">
        <AnimatePresence mode="wait">
          <motion.span
            key={activeVariant.price}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="font-bold text-base sm:text-lg text-[#2B1714] tabular-nums"
          >
            {formatINR(activeVariant.price)}
          </motion.span>
        </AnimatePresence>

        <motion.button
          type="button"
          whileTap={{ scale: 0.93 }}
          onClick={handleAdd}
          className={`relative px-3.5 py-2 rounded-full text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
            justAdded
              ? "bg-[#6F8B70] text-white"
              : "bg-[#C97859] hover:bg-[#b56648] text-white"
          }`}
        >
          {burstKey > 0 && (
            <span
              key={burstKey}
              className="absolute inset-0 rounded-full border-2 border-[#6F8B70] animate-tap-ring pointer-events-none"
            />
          )}
          <AnimatePresence mode="wait">
            {justAdded ? (
              <motion.span
                key="added"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-1.5"
              >
                <Check size={14} strokeWidth={2.2} />
                <span>Added</span>
              </motion.span>
            ) : (
              <motion.span
                key="add"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-1.5"
              >
                <Plus size={14} strokeWidth={2} />
                <span>Add to Cart</span>
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.div>
  );
}
