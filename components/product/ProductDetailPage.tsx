"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Star,
  Heart,
  Plus,
  Minus,
  Truck,
  ChefHat,
  Check,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import {
  MOCK_PRODUCTS,
  CELEBRATION_ADDONS,
  type Product,
} from "@/lib/mock-data";
import { addToCart } from "@/redux/slices/cartSlice";
import { openCart } from "@/redux/slices/uiSlice";
import { formatINR } from "@/lib/formatters";
import SafeImage from "@/components/shared/SafeImage";
import ProductCard from "@/components/shared/ProductCard";

interface ProductDetailPageProps {
  idOrSlug: string;
}

const SAMPLE_REVIEWS = [
  {
    id: 1,
    author: "Ananya M.",
    rating: 5,
    comment:
      "Decadently rich dark chocolate ganache without being overly sweet. Arrived perfectly chilled!",
  },
  {
    id: 2,
    author: "Rohan K.",
    rating: 5,
    comment:
      "Ordered the 1kg eggless option for my sister's birthday and everyone loved the layers.",
  },
];

export default function ProductDetailPage({
  idOrSlug,
}: ProductDetailPageProps) {
  const dispatch = useDispatch();

  const product: Product = useMemo(() => {
    const found = MOCK_PRODUCTS.find(
      (p) => p.slug === idOrSlug || String(p.id) === idOrSlug
    );
    return found || MOCK_PRODUCTS[0];
  }, [idOrSlug]);

  const variants = product.variants_json?.length
    ? product.variants_json
    : [{ weight: "500g", price: product.base_price }];

  const [activeThumb, setActiveThumb] = useState(0);
  const [weightIdx, setWeightIdx] = useState(0);
  const [isEggless, setIsEggless] = useState(product.is_eggless_available);
  const [cakeMessage, setCakeMessage] = useState("");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);

  const activeVariant = variants[weightIdx] || variants[0];
  const addonsList = CELEBRATION_ADDONS.filter((a) =>
    selectedAddons.includes(a.id)
  );
  const addonsTotal = addonsList.reduce((s, a) => s + a.price, 0);
  const unitTotal = activeVariant.price + addonsTotal;

  const gallery =
    product.gallery_json.length >= 4
      ? product.gallery_json
      : [
          product.image,
          product.image,
          product.image,
          product.image,
        ];

  const related = MOCK_PRODUCTS.filter(
    (p) => p.id !== product.id && p.category !== "gifting"
  ).slice(0, 4);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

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
        addons: addonsList,
        quantity,
      })
    );
    toast.success(`${product.name} added to bag`);
    dispatch(openCart());
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-14">
      {/* Breadcrumb */}
      <div className="text-xs text-[#5D514B] flex items-center gap-1.5">
        <Link href="/" className="hover:text-[#2B1714]">
          Home
        </Link>
        <span>/</span>
        <Link href="/menu" className="hover:text-[#2B1714]">
          Menu
        </Link>
        <span>/</span>
        <span className="text-[#2B1714] font-medium truncate">
          {product.name}
        </span>
      </div>

      {/* Main 2-Column Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* Left Gallery */}
        <div className="space-y-3.5">
          <div className="relative aspect-[4/3] sm:aspect-square rounded-2xl bg-[#F1E4D8] border border-[#E5D6C9] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeThumb}
                initial={{ opacity: 0.5, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.5 }}
                transition={{ duration: 0.2 }}
                className="w-full h-full"
              >
                <SafeImage
                  src={gallery[activeThumb] || product.image}
                  alt={product.name}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {gallery.slice(0, 4).map((img, idx) => (
              <motion.button
                key={idx}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => setActiveThumb(idx)}
                className={`aspect-square rounded-xl bg-[#F1E4D8] overflow-hidden border-2 transition-all cursor-pointer ${
                  activeThumb === idx
                    ? "border-[#C97859]"
                    : "border-[#E5D6C9] opacity-80 hover:opacity-100"
                }`}
              >
                <SafeImage src={img} alt={`${product.name} view ${idx + 1}`} />
              </motion.button>
            ))}
          </div>
        </div>

        {/* Right Configurator */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {product.is_eggless_available && (
              <span className="px-3 py-1 rounded-full bg-[#6F8B70] text-white text-xs font-medium">
                100% Eggless Option
              </span>
            )}
            <span className="px-3 py-1 rounded-full bg-[#D5B477]/25 text-[#2B1714] text-xs font-semibold flex items-center gap-1">
              <Star size={12} className="fill-[#D5B477] text-[#D5B477]" />
              <span>
                {product.rating_avg.toFixed(1)} ({product.review_count} Reviews)
              </span>
            </span>
          </div>

          <div>
            <h1 className="font-serif font-bold text-3xl sm:text-4xl text-[#2B1714]">
              {product.name}
            </h1>
            <div className="flex items-baseline gap-2.5 mt-2">
              <span className="font-bold text-2xl sm:text-3xl text-[#2B1714] tabular-nums">
                {formatINR(activeVariant.price)}
              </span>
              <span className="text-xs text-[#5D514B]">Inclusive of taxes</span>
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
                  className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    idx === weightIdx
                      ? "bg-[#C97859] text-white border-[#C97859]"
                      : "bg-white text-[#2B1714] border-[#E5D6C9] hover:bg-[#F1E4D8]"
                  }`}
                >
                  {v.weight} · {formatINR(v.price)}
                </button>
              ))}
            </div>
          </div>

          {/* Dietary */}
          <div>
            <p className="text-xs font-semibold text-[#2B1714] mb-2">
              Dietary Preference
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setIsEggless(true)}
                className={`px-4 py-2 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                  isEggless
                    ? "bg-[#6F8B70] text-white border-[#6F8B70]"
                    : "bg-white text-[#5D514B] border-[#E5D6C9]"
                }`}
              >
                ● 100% Eggless
              </button>
              <button
                type="button"
                onClick={() => setIsEggless(false)}
                className={`px-4 py-2 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                  !isEggless
                    ? "bg-[#2B1714] text-white border-[#2B1714]"
                    : "bg-white text-[#5D514B] border-[#E5D6C9]"
                }`}
              >
                Classic (With Egg)
              </button>
            </div>
          </div>

          {/* Cake Message */}
          <div>
            <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
              Message on Cake
            </label>
            <input
              type="text"
              maxLength={50}
              value={cakeMessage}
              onChange={(e) => setCakeMessage(e.target.value)}
              placeholder="Write a message on cake (e.g. Happy Birthday!)"
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E5D6C9] text-sm text-[#2B1714] placeholder:text-[#5D514B]/60 focus:outline-none focus:ring-2 focus:ring-[#C97859]"
            />
          </div>

          {/* Celebration Add-ons */}
          <div>
            <p className="text-xs font-semibold text-[#2B1714] mb-2">
              Celebration Add-ons
            </p>
            <div className="flex flex-wrap gap-2">
              {CELEBRATION_ADDONS.map((addon) => {
                const active = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium border flex items-center gap-1.5 cursor-pointer transition-colors ${
                      active
                        ? "bg-[#F1E4D8] border-[#C97859] text-[#2B1714]"
                        : "bg-white border-[#E5D6C9] text-[#5D514B]"
                    }`}
                  >
                    {active && <Check size={13} className="text-[#C97859]" />}
                    <span>
                      {addon.name} +{formatINR(addon.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="flex items-center bg-white border border-[#E5D6C9] rounded-full px-3 py-2 gap-4">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="text-[#5D514B] hover:text-[#2B1714] cursor-pointer"
              >
                <Minus size={15} />
              </button>
              <span className="text-sm font-bold tabular-nums">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="text-[#5D514B] hover:text-[#2B1714] cursor-pointer"
              >
                <Plus size={15} />
              </button>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className="flex-1 min-w-[200px] py-3 px-6 rounded-full bg-[#2B1714] hover:bg-[#3f231e] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Add to Cart — {formatINR(unitTotal * quantity)}
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.85 }}
              animate={wishlisted ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.25 }}
              onClick={() => {
                setWishlisted((w) => !w);
                toast.success(
                  wishlisted ? "Removed from favorites" : "Saved to favorites"
                );
              }}
              aria-label="Save to wishlist"
              className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                wishlisted
                  ? "bg-[#EBC9C4] border-[#C97859] text-[#C97859]"
                  : "bg-white border-[#E5D6C9] text-[#5D514B] hover:text-[#C97859]"
              }`}
            >
              <Heart size={18} className={wishlisted ? "fill-[#C97859]" : ""} />
            </motion.button>
          </div>

          {/* Trust Micro-Line */}
          <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-[#5D514B]">
            <span className="flex items-center gap-1.5">
              <Truck size={15} className="text-[#C97859]" />
              Same-Day 90-Min Delivery
            </span>
            <span className="flex items-center gap-1.5">
              <ChefHat size={15} className="text-[#C97859]" />
              Baked Fresh to Order
            </span>
          </div>
        </div>
      </div>

      {/* Customer Reviews */}
      <section className="pt-4 border-t border-[#E5D6C9]">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-serif font-bold text-2xl text-[#2B1714]">
              Customer Reviews
            </h2>
            <div className="flex items-center gap-2 mt-1 text-xs text-[#5D514B]">
              <span className="font-bold text-sm text-[#2B1714]">
                {product.rating_avg.toFixed(1)} out of 5
              </span>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    size={13}
                    className="fill-[#D5B477] text-[#D5B477]"
                  />
                ))}
              </div>
              <span>{product.review_count} Reviews</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SAMPLE_REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-2xl border border-[#E5D6C9] p-5 space-y-2.5"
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
                {rev.comment}
              </p>
              <p className="text-xs text-[#5D514B]">
                {rev.author} · Verified Buyer
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products */}
      <section>
        <h2 className="font-serif font-bold text-2xl text-[#2B1714] mb-5">
          You May Also Love
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
