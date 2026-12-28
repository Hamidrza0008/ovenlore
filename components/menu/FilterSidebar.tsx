"use client";

import React from "react";
import { formatINR } from "@/lib/formatters";

export interface MenuFiltersState {
  egglessOnly: boolean;
  category: string;
  occasion: string;
  weight: string;
  maxPrice: number;
}

interface FilterSidebarProps {
  filters: MenuFiltersState;
  onChange: (next: MenuFiltersState) => void;
  onReset: () => void;
}

const CATEGORIES = [
  { id: "all", label: "All Cakes" },
  { id: "chocolate", label: "Chocolate & Truffle" },
  { id: "fruit-berry", label: "Fresh Fruit & Berry" },
  { id: "signature", label: "Signature & Classic" },
  { id: "wedding", label: "Wedding & Tiered" },
  { id: "pastries", label: "Pastries & Tarts" },
];

const OCCASIONS = ["Birthday", "Anniversary", "Kids", "Wedding"];
const WEIGHTS = ["500g", "1kg", "2kg"];

export default function FilterSidebar({
  filters,
  onChange,
  onReset,
}: FilterSidebarProps) {
  return (
    <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-serif font-bold text-lg text-[#2B1714]">Filters</h3>
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-medium text-[#C97859] hover:underline cursor-pointer"
        >
          Reset
        </button>
      </div>

      {/* 100% Eggless Toggle */}
      <div className="flex items-center justify-between py-2 border-y border-[#E5D6C9]">
        <span className="text-xs font-semibold text-[#2B1714]">
          100% Eggless Only
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={filters.egglessOnly}
          onClick={() =>
            onChange({ ...filters, egglessOnly: !filters.egglessOnly })
          }
          className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
            filters.egglessOnly ? "bg-[#6F8B70]" : "bg-[#E5D6C9]"
          }`}
        >
          <span
            className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
              filters.egglessOnly ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      {/* Categories */}
      <div>
        <p className="text-xs font-semibold text-[#2B1714] mb-2.5">
          Categories
        </p>
        <div className="space-y-2">
          {CATEGORIES.map((c) => {
            const active = filters.category === c.id;
            return (
              <label
                key={c.id}
                className="flex items-center gap-2.5 text-xs text-[#5D514B] hover:text-[#2B1714] cursor-pointer"
              >
                <input
                  type="radio"
                  name="menu-category"
                  checked={active}
                  onChange={() => onChange({ ...filters, category: c.id })}
                  className="accent-[#2B1714]"
                />
                <span className={active ? "font-semibold text-[#2B1714]" : ""}>
                  {c.label}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Occasion Pills */}
      <div>
        <p className="text-xs font-semibold text-[#2B1714] mb-2.5">Occasion</p>
        <div className="flex flex-wrap gap-1.5">
          {OCCASIONS.map((occ) => {
            const active = filters.occasion === occ;
            return (
              <button
                key={occ}
                type="button"
                onClick={() =>
                  onChange({ ...filters, occasion: active ? "" : occ })
                }
                className={`px-3 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#2B1714] text-white border-[#2B1714]"
                    : "bg-[#F7F0E8] text-[#5D514B] border-[#E5D6C9] hover:border-[#C97859]"
                }`}
              >
                {occ}
              </button>
            );
          })}
        </div>
      </div>

      {/* Weight Pills */}
      <div>
        <p className="text-xs font-semibold text-[#2B1714] mb-2.5">
          Size / Weight
        </p>
        <div className="flex flex-wrap gap-1.5">
          {WEIGHTS.map((w) => {
            const active = filters.weight === w;
            return (
              <button
                key={w}
                type="button"
                onClick={() =>
                  onChange({ ...filters, weight: active ? "" : w })
                }
                className={`px-3 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#C97859] text-white border-[#C97859]"
                    : "bg-[#F7F0E8] text-[#5D514B] border-[#E5D6C9]"
                }`}
              >
                {w}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-semibold text-[#2B1714]">Max Price</span>
          <span className="font-bold text-[#C97859] tabular-nums">
            {formatINR(filters.maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={300}
          max={5000}
          step={100}
          value={filters.maxPrice}
          onChange={(e) =>
            onChange({ ...filters, maxPrice: Number(e.target.value) })
          }
          className="w-full accent-[#C97859] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-[#5D514B] mt-1">
          <span>₹300</span>
          <span>₹5,000</span>
        </div>
      </div>
    </div>
  );
}
