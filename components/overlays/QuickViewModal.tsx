"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Star, Plus, Minus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import type { RootState } from "@/redux/store";
import { closeQuickView, openCart } from "@/redux/slices/uiSlice";
import { addToCart } from "@/redux/slices/cartSlice";
import { formatINR } from "@/lib/formatters";
import SafeImage from "@/components/shared/SafeImage";

export default function QuickViewModal() {
  const dispatch = useDispatch();
  const product = useSelector((state: RootState) => state.ui.quickViewProduct);

  const [weightIdx, setWeightIdx] = useState(0);
  const [isEggless, setIsEggless] = useState(true);
  const [cakeMessage, setCakeMessage] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setWeightIdx(0);
      setIsEggless(product.is_eggless_available);
      setCakeMessage("");
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dispatch(closeQuickView());
    };
    if (product) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, dispatch]);

  if (!product) return null;

  const variants = product.variants_json?.length
    ? product.variants_json
    : [{ weight: "500g", price: product.base_price }];
  const activeVariant = variants[weightIdx] || variants[0];

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.image,
        weight: activeVariant.weight,
        price: activeVariant.price,
        isEggless,
        cakeMessage: cakeMessage.trim(),
        addons: [],
        quantity,
      })
    );
    toast.success(`${product.name} added to bag`);
    dispatch(closeQuickView());
    dispatch(openCart());
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => dispatch(closeQuickView())}
          className="fixed inset-0 bg-[#2B1714]/45 backdrop-blur-xs"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 8 }}
          className="relative z-10 w-full max-w-4xl bg-white rounded-2xl border border-[#E5D6C9] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
        >
          <button
            type="button"
            onClick={() => dispatch(closeQuickView())}
            aria-label="Close quick view"
            className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-[#F7F0E8] border border-[#E5D6C9] flex items-center justify-center text-[#2B1714] hover:bg-[#E8D6C5] cursor-pointer"
          >
            <X size={16} />
          </button>

          {/* Left Image */}
          <div className="relative bg-[#F1E4D8] aspect-square md:aspect-auto md:min-h-[420px]">
            <SafeImage src={product.image} alt={product.name} />
            <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-white/95 text-xs font-semibold text-[#2B1714] flex items-center gap-1 shadow-xs">
              <span>{product.rating_avg.toFixed(1)}</span>
              <Star size={12} className="fill-[#D5B477] text-[#D5B477]" />
            </span>
          </div>

          {/* Right Configurator */}
          <div className="p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              {product.is_eggless_available && (
                <span className="inline-block px-3 py-1 rounded-full bg-[#6F8B70]/15 text-[#6F8B70] text-xs font-medium">
                  100% Eggless Available
                </span>
              )}

              <div>
                <h2 className="font-serif font-bold text-2xl text-[#2B1714]">
                  {product.name}
                </h2>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="font-bold text-xl text-[#2B1714] tabular-nums">
                    {formatINR(activeVariant.price)}
                  </span>
                  <span className="text-xs text-[#5D514B]">
                    Inclusive of taxes
                  </span>
                </div>
              </div>

              <p className="text-sm text-[#5D514B] leading-relaxed">
                {product.description}
              </p>

              {/* Weight */}
              <div>
                <p className="text-xs font-semibold text-[#2B1714] mb-2">
                  Select Weight
                </p>
                <div className="flex flex-wrap gap-2">
                  {variants.map((v, idx) => (
                    <button
                      key={v.weight}
                      type="button"
                      onClick={() => setWeightIdx(idx)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        idx === weightIdx
                          ? "bg-[#C97859] text-white border-[#C97859]"
                          : "bg-white text-[#2B1714] border-[#E5D6C9] hover:bg-[#F7F0E8]"
                      }`}
                    >
                      {v.weight}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dietary */}
              <div>
                <p className="text-xs font-semibold text-[#2B1714] mb-2">
                  Dietary Preference
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEggless(true)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium border cursor-pointer ${
                      isEggless
                        ? "bg-[#6F8B70]/15 text-[#6F8B70] border-[#6F8B70]"
                        : "bg-white text-[#5D514B] border-[#E5D6C9]"
                    }`}
                  >
                    ● Eggless
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEggless(false)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium border cursor-pointer ${
                      !isEggless
                        ? "bg-[#2B1714] text-white border-[#2B1714]"
                        : "bg-white text-[#5D514B] border-[#E5D6C9]"
                    }`}
                  >
                    With Egg
                  </button>
                </div>
              </div>

              {/* Message */}
              <div>
                <p className="text-xs font-semibold text-[#2B1714] mb-1.5">
                  Message on cake (optional)
                </p>
                <input
                  type="text"
                  maxLength={50}
                  value={cakeMessage}
                  onChange={(e) => setCakeMessage(e.target.value)}
                  placeholder="e.g. Happy Birthday!"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714] placeholder:text-[#5D514B]/60 focus:outline-none focus:ring-2 focus:ring-[#C97859]"
                />
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex items-center border border-[#E5D6C9] rounded-full px-2.5 py-1.5 gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="text-[#5D514B] hover:text-[#2B1714] cursor-pointer"
                >
                  <Minus size={14} />
                </button>
                <span className="text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="text-[#5D514B] hover:text-[#2B1714] cursor-pointer"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 py-2.5 px-5 rounded-full bg-[#2B1714] hover:bg-[#3f231e] text-white text-sm font-medium cursor-pointer transition-colors"
              >
                Add to Cart — {formatINR(activeVariant.price * quantity)}
              </button>

              <Link
                href={`/product/${product.slug}`}
                onClick={() => dispatch(closeQuickView())}
                className="text-xs font-medium text-[#C97859] hover:underline"
              >
                View Full Details →
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
