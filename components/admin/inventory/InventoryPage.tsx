"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  AlertTriangle,
  Minus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import { MOCK_PRODUCTS, type Product } from "@/lib/mock-data";
import { formatINR } from "@/lib/formatters";
import SafeImage from "@/components/shared/SafeImage";

const CAT_FILTERS = [
  { id: "all", label: "All" },
  { id: "signature", label: "Signature Cakes" },
  { id: "chocolate", label: "Chocolate" },
  { id: "fruit-berry", label: "Fruit & Berry" },
  { id: "pastries", label: "Pastries" },
  { id: "gifting", label: "Gift Hampers" },
];

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [category, setCategory] = useState("all");
  const [lowStockOnly, setLowStockOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Product | null>(null);

  const lowStockCount = products.filter((p) => p.stock <= 3).length;

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (lowStockOnly && p.stock > 3) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          String(p.id).includes(q)
        );
      }
      return true;
    });
  }, [products, category, lowStockOnly, search]);

  const toggleActive = (id: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, is_active: !p.is_active } : p))
    );
    toast.success("Product visibility updated");
  };

  const adjustStock = (id: number, delta: number) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p
      )
    );
  };

  const handleDelete = (id: number, name: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    toast.success(`Removed ${name}`);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setProducts((prev) =>
      prev.map((p) => (p.id === editing.id ? editing : p))
    );
    toast.success(`Updated ${editing.name}`);
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif font-bold text-3xl text-[#2B1714]">
            Product Inventory
          </h1>
          <p className="text-xs sm:text-sm text-[#5D514B] mt-1">
            Manage catalog, weight variants, stock levels &amp; visibility.
          </p>
        </div>

        <Link
          href="/admin/addproduct"
          className="px-5 py-2.5 rounded-full bg-[#2B1714] hover:bg-[#3f231e] text-white text-xs font-medium inline-flex items-center gap-1.5 self-start sm:self-auto transition-colors"
        >
          <Plus size={15} />
          <span>Add New Cake</span>
        </Link>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative w-full lg:w-72">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5D514B]"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search cake, ID or category..."
            className="w-full pl-9 pr-4 py-2 rounded-full bg-white border border-[#E5D6C9] text-xs text-[#2B1714] focus:outline-none focus:ring-2 focus:ring-[#C97859]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {CAT_FILTERS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                category === c.id
                  ? "bg-[#2B1714] text-white border-[#2B1714]"
                  : "bg-white text-[#5D514B] border-[#E5D6C9] hover:text-[#2B1714]"
              }`}
            >
              {c.label}
              {c.id === "all" ? ` (${products.length})` : ""}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setLowStockOnly((l) => !l)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              lowStockOnly
                ? "bg-[#C97859] text-white border-[#C97859]"
                : "bg-[#EBC9C4]/50 text-[#C97859] border-[#EBC9C4]"
            }`}
          >
            <AlertTriangle size={12} />
            <span>Low Stock Only ({lowStockCount})</span>
          </button>
        </div>
      </div>

      {/* Inventory Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map((product) => {
          const isLow = product.stock <= 3;
          const v0 = product.variants_json[0];
          const v1 = product.variants_json[1];
          return (
            <div
              key={product.id}
              className={`bg-white rounded-2xl border border-[#E5D6C9] p-3.5 flex flex-col justify-between gap-3 ${
                !product.is_active ? "opacity-65" : ""
              }`}
            >
              <div>
                <div className="relative aspect-[4/3] rounded-xl bg-[#F1E4D8] overflow-hidden mb-3">
                  <SafeImage src={product.image} alt={product.name} />

                  {/* Active Toggle */}
                  <button
                    type="button"
                    onClick={() => toggleActive(product.id)}
                    className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[10px] font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs ${
                      product.is_active
                        ? "bg-white/95 text-[#6F8B70]"
                        : "bg-white/95 text-[#5D514B]"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        product.is_active ? "bg-[#6F8B70]" : "bg-[#5D514B]"
                      }`}
                    />
                    <span>{product.is_active ? "Active" : "Hidden"}</span>
                  </button>

                  {/* Stock Badge */}
                  <span
                    className={`absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-[10px] font-semibold shadow-xs ${
                      isLow
                        ? "bg-[#EBC9C4] text-[#2B1714]"
                        : "bg-white/95 text-[#6F8B70]"
                    }`}
                  >
                    {isLow
                      ? `Low: ${product.stock} left`
                      : `In Stock: ${product.stock}`}
                  </span>
                </div>

                <h3 className="font-semibold text-sm text-[#2B1714] line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-[11px] text-[#5D514B] capitalize mt-0.5">
                  {product.category.replace("-", " & ")} ·{" "}
                  {product.is_eggless_available ? "Eggless" : "Classic"}
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[#5D514B] tabular-nums">
                    {v0 ? `${v0.weight} ${formatINR(v0.price)}` : formatINR(product.base_price)}
                    {v1 ? ` · ${v1.weight} ${formatINR(v1.price)}` : ""}
                  </span>

                  <div className="flex items-center border border-[#E5D6C9] rounded-full px-1.5 py-0.5 gap-2">
                    <button
                      type="button"
                      onClick={() => adjustStock(product.id, -1)}
                      aria-label="Decrease stock"
                      className="text-[#5D514B] hover:text-[#2B1714] cursor-pointer"
                    >
                      <Minus size={11} />
                    </button>
                    <span className="text-xs font-bold text-[#2B1714] tabular-nums">
                      {product.stock}
                    </span>
                    <button
                      type="button"
                      onClick={() => adjustStock(product.id, 1)}
                      aria-label="Increase stock"
                      className="text-[#5D514B] hover:text-[#2B1714] cursor-pointer"
                    >
                      <Plus size={11} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing({ ...product })}
                    className="flex-1 py-2 rounded-xl bg-[#E8D6C5]/75 hover:bg-[#E8D6C5] text-[#2B1714] text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Pencil size={12} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(product.id, product.name)}
                    aria-label="Delete product"
                    className="w-9 h-8 rounded-xl border border-[#E5D6C9] flex items-center justify-center text-[#5D514B] hover:text-[#C97859] cursor-pointer"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit Product Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2B1714]/45 backdrop-blur-xs">
          <form
            onSubmit={handleSaveEdit}
            className="bg-white rounded-2xl border border-[#E5D6C9] max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-serif font-bold text-xl text-[#2B1714]">
                Edit Product
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="w-8 h-8 rounded-full bg-[#F7F0E8] flex items-center justify-center cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2B1714] mb-1">
                Product Name
              </label>
              <input
                type="text"
                value={editing.name}
                onChange={(e) =>
                  setEditing({ ...editing, name: e.target.value })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-[#E5D6C9] text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2B1714] mb-1">
                  Base Price (₹)
                </label>
                <input
                  type="number"
                  value={editing.base_price}
                  onChange={(e) => {
                    const price = Number(e.target.value);
                    const nextVariants = [...editing.variants_json];
                    if (nextVariants[0]) {
                      nextVariants[0] = { ...nextVariants[0], price };
                    }
                    setEditing({
                      ...editing,
                      base_price: price,
                      variants_json: nextVariants,
                    });
                  }}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E5D6C9] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2B1714] mb-1">
                  Stock
                </label>
                <input
                  type="number"
                  value={editing.stock}
                  onChange={(e) =>
                    setEditing({ ...editing, stock: Number(e.target.value) })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E5D6C9] text-sm"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs font-medium text-[#2B1714] cursor-pointer">
              <input
                type="checkbox"
                checked={editing.is_eggless_available}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    is_eggless_available: e.target.checked,
                  })
                }
                className="accent-[#6F8B70]"
              />
              <span>100% Eggless Available</span>
            </label>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-full border border-[#E5D6C9] text-xs font-medium cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#2B1714] text-white text-xs font-medium cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
