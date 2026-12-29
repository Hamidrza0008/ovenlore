"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Upload, Plus } from "lucide-react";
import toast from "react-hot-toast";
import type { Product } from "@/lib/mock-data";
import ProductCard from "@/components/shared/ProductCard";

const OCCASIONS = ["Birthday", "Anniversary", "Kids", "Wedding"];

interface VariantRow {
  weight: string;
  price: number;
  enabled: boolean;
}

export default function AddProductPage() {
  const [name, setName] = useState("Triple Chocolate Overload");
  const [category, setCategory] = useState<Product["category"]>("chocolate");
  const [occasions, setOccasions] = useState<string[]>([
    "Birthday",
    "Anniversary",
  ]);
  const [description, setDescription] = useState(
    "Three layers of dark Belgian ganache, velvety cocoa sponge, and hand-curled chocolate shavings."
  );
  const [variants, setVariants] = useState<VariantRow[]>([
    { weight: "500g", price: 949, enabled: true },
    { weight: "1kg", price: 1799, enabled: true },
    { weight: "2kg", price: 3399, enabled: true },
  ]);
  const [stock, setStock] = useState(14);
  const [isEggless, setIsEggless] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);
  const [imageUrl, setImageUrl] = useState(
    "/assets/products/triple-chocolate.png"
  );

  const toggleOccasion = (tag: string) => {
    setOccasions((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5MB");
      return;
    }
    setImageUrl(URL.createObjectURL(file));
    toast.success("Product photo loaded!");
  };

  const activeVariants = variants
    .filter((v) => v.enabled)
    .map(({ weight, price }) => ({ weight, price: Number(price) || 0 }));

  const previewProduct: Product = {
    id: 999,
    name: name || "Untitled Cake",
    slug: "preview",
    category,
    occasion_tags: occasions,
    description,
    image: imageUrl,
    gallery_json: [imageUrl],
    base_price: activeVariants[0]?.price || 949,
    variants_json:
      activeVariants.length > 0 ? activeVariants : [{ weight: "500g", price: 949 }],
    is_eggless_available: isEggless,
    is_featured: isFeatured,
    is_active: true,
    stock,
    rating_avg: 4.9,
    review_count: 1,
  };

  const handlePublish = (asDraft: boolean) => {
    if (!name.trim()) {
      toast.error("Product name is required");
      return;
    }
    toast.success(
      asDraft
        ? `"${name}" saved as draft`
        : `"${name}" published to storefront!`
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/inventory"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5D514B] hover:text-[#2B1714] mb-1"
          >
            <ArrowLeft size={13} />
            <span>Back to Inventory</span>
          </Link>
          <h1 className="font-serif font-bold text-3xl text-[#2B1714]">
            Add New Creation
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => handlePublish(true)}
            className="px-4 py-2.5 rounded-full bg-white border border-[#E5D6C9] text-xs font-medium text-[#2B1714] hover:bg-[#F1E4D8] cursor-pointer"
          >
            Save as Draft
          </button>
          <button
            type="button"
            onClick={() => handlePublish(false)}
            className="px-5 py-2.5 rounded-full bg-[#2B1714] hover:bg-[#3f231e] text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Publish Product</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* 2-Column Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.65fr_1fr] gap-6 items-start">
        {/* Left Form */}
        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-7 space-y-6">
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#5D514B]">
            Basic Info
          </p>

          <div>
            <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
              Product Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714] focus:outline-none focus:ring-2 focus:ring-[#C97859]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as Product["category"])
                }
                className="w-full px-4 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714] bg-white focus:outline-none"
              >
                <option value="chocolate">Chocolate</option>
                <option value="signature">Signature Cakes</option>
                <option value="fruit-berry">Fruit &amp; Berry</option>
                <option value="wedding">Wedding &amp; Tiered</option>
                <option value="pastries">Pastries &amp; Tarts</option>
                <option value="gifting">Gift Hampers</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
                Occasion Tags
              </label>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {OCCASIONS.map((tag) => {
                  const active = occasions.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleOccasion(tag)}
                      className={`px-3 py-1 rounded-full text-xs font-medium border cursor-pointer ${
                        active
                          ? "bg-[#EBC9C4]/60 border-[#C97859] text-[#2B1714]"
                          : "bg-white border-[#E5D6C9] text-[#5D514B]"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714] focus:outline-none focus:ring-2 focus:ring-[#C97859]"
            />
          </div>

          {/* Weight Variants */}
          <div className="pt-2 border-t border-[#E5D6C9] space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-[#2B1714]">
                Weight Variants &amp; Pricing
              </p>
              <button
                type="button"
                onClick={() =>
                  setVariants((prev) => [
                    ...prev,
                    { weight: "3kg", price: 4899, enabled: true },
                  ])
                }
                className="text-xs font-medium text-[#C97859] inline-flex items-center gap-1 hover:underline cursor-pointer"
              >
                <Plus size={13} />
                <span>Add Weight</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {variants.map((v, idx) => (
                <div
                  key={`${v.weight}-${idx}`}
                  className="flex items-center justify-between gap-3 py-1.5 border-b border-[#E5D6C9]/60 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-[#F1E4D8] text-xs font-semibold text-[#2B1714] min-w-[54px] text-center">
                      {v.weight}
                    </span>
                    <div className="flex items-center border border-[#E5D6C9] rounded-xl px-3 py-1.5">
                      <span className="text-xs text-[#5D514B] mr-1">₹</span>
                      <input
                        type="number"
                        value={v.price}
                        onChange={(e) => {
                          const next = [...variants];
                          next[idx] = { ...v, price: Number(e.target.value) };
                          setVariants(next);
                        }}
                        className="w-24 text-sm font-semibold text-[#2B1714] focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={v.enabled}
                    onClick={() => {
                      const next = [...variants];
                      next[idx] = { ...v, enabled: !v.enabled };
                      setVariants(next);
                    }}
                    className={`w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                      v.enabled ? "bg-[#6F8B70]" : "bg-[#E5D6C9]"
                    }`}
                  >
                    <span
                      className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                        v.enabled ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Inventory & Dietary */}
          <div className="pt-2 border-t border-[#E5D6C9] space-y-4">
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#5D514B]">
              Inventory &amp; Dietary Settings
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <div>
                <label className="block text-xs font-semibold text-[#2B1714] mb-1">
                  Stock Quantity
                </label>
                <input
                  type="number"
                  value={stock}
                  onChange={(e) => setStock(Number(e.target.value))}
                  className="w-32 px-3.5 py-2 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714]"
                />
              </div>

              <label className="flex items-center gap-2.5 text-xs font-medium text-[#2B1714] cursor-pointer pt-4">
                <input
                  type="checkbox"
                  checked={isEggless}
                  onChange={(e) => setIsEggless(e.target.checked)}
                  className="accent-[#6F8B70]"
                />
                <span>100% Eggless Available</span>
              </label>

              <label className="flex items-center gap-2.5 text-xs font-medium text-[#2B1714] cursor-pointer pt-4">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="accent-[#D5B477]"
                />
                <span>Mark as Featured</span>
              </label>
            </div>
          </div>
        </div>

        {/* Right Media & Live Card Preview */}
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 space-y-3.5">
            <h2 className="font-semibold text-sm text-[#2B1714]">
              Product Media
            </h2>
            <label className="flex flex-col items-center justify-center gap-1.5 h-32 rounded-xl border border-dashed border-[#C97859]/60 bg-[#F1E4D8]/60 hover:bg-[#F1E4D8] cursor-pointer px-4 text-center transition-colors">
              <Upload size={20} className="text-[#C97859]" />
              <span className="text-xs font-medium text-[#2B1714]">
                Drop cake photo or click to upload
              </span>
              <span className="text-[11px] text-[#5D514B]">
                PNG, JPG up to 5MB
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFile}
                className="hidden"
              />
            </label>

            <div>
              <label className="block text-xs font-medium text-[#5D514B] mb-1">
                Or paste Image URL
              </label>
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3.5 py-2 rounded-xl border border-[#E5D6C9] text-xs text-[#2B1714]"
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-sm text-[#2B1714]">
                Live Storefront Preview
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#6F8B70]/15 text-[#6F8B70] text-[10px] font-semibold">
                ● Live
              </span>
            </div>
            <ProductCard product={previewProduct} showEgglessBadge />
          </div>
        </div>
      </div>
    </div>
  );
}
