"use client";

import React, { useState } from "react";
import { Upload, Crown } from "lucide-react";
import toast from "react-hot-toast";
import { useStoreSettings } from "@/components/providers/StoreSettingsProvider";

const ALL_SLOTS = [
  "10 AM – 1 PM",
  "1 PM – 5 PM",
  "5 PM – 9 PM",
  "Midnight (11 PM – 12 AM)",
];

export default function SettingsPage() {
  const { settings, setSettings } = useStoreSettings();
  const [form, setForm] = useState(settings);

  const toggleSlot = (slot: string) => {
    const exists = form.delivery_slots.includes(slot);
    setForm({
      ...form,
      delivery_slots: exists
        ? form.delivery_slots.filter((s) => s !== slot)
        : [...form.delivery_slots, slot],
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSettings(form);
    toast.success("Store settings saved & applied live!");
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif font-bold text-3xl text-[#2B1714]">
            Store Settings &amp; White-Label
          </h1>
          <p className="text-xs sm:text-sm text-[#5D514B] mt-1">
            Customize brand identity, delivery slots, taxes &amp; store
            availability.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2.5 bg-white border border-[#E5D6C9] rounded-full px-4 py-2">
            <button
              type="button"
              role="switch"
              aria-checked={form.is_store_open}
              onClick={() =>
                setForm({ ...form, is_store_open: !form.is_store_open })
              }
              className={`w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                form.is_store_open ? "bg-[#6F8B70]" : "bg-[#E5D6C9]"
              }`}
            >
              <span
                className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                  form.is_store_open ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
            <span className="text-xs font-medium text-[#2B1714]">
              {form.is_store_open
                ? "Store Open — Accepting Orders"
                : "Store Closed"}
            </span>
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-full bg-[#2B1714] hover:bg-[#3f231e] text-white text-xs font-medium cursor-pointer transition-colors"
          >
            Save All Settings
          </button>
        </div>
      </div>

      {/* 2-Column Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Card 1: Branding & Contact */}
        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-base text-[#2B1714]">
              Branding &amp; Contact
            </h2>
            <span className="px-3 py-0.5 rounded-full bg-[#D5B477] text-[#2B1714] text-[11px] font-semibold">
              White-Label Ready
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#2B1714] mb-1">
                Shop Name
              </label>
              <input
                type="text"
                value={form.shop_name}
                onChange={(e) =>
                  setForm({ ...form, shop_name: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2B1714] mb-1">
                Tagline
              </label>
              <input
                type="text"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
              Logo Upload
            </label>
            <label className="flex items-center gap-4 p-4 rounded-xl border border-dashed border-[#C97859]/60 bg-[#F1E4D8]/60 hover:bg-[#F1E4D8] cursor-pointer transition-colors">
              <div className="w-12 h-12 rounded-xl bg-white border border-[#E5D6C9] flex items-center justify-center text-[#D5B477] shrink-0">
                <Crown size={22} />
              </div>
              <div className="text-xs">
                <p className="font-medium text-[#2B1714] flex items-center gap-1.5">
                  <Upload size={14} className="text-[#C97859]" />
                  <span>Drop logo or click to upload</span>
                </p>
                <p className="text-[11px] text-[#5D514B]">
                  PNG, SVG up to 5MB
                </p>
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={() => toast.success("Logo preview updated!")}
                className="hidden"
              />
            </label>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2B1714] mb-1">
              Support Phone / WhatsApp Number
            </label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2B1714] mb-1">
              Store Address
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2B1714] mb-1">
              GSTIN Number
            </label>
            <input
              type="text"
              value={form.gstin}
              onChange={(e) => setForm({ ...form, gstin: e.target.value })}
              placeholder="Enter 15-digit GSTIN"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714]"
            />
          </div>
        </div>

        {/* Right Stack: Delivery Slots + Tax & Payment */}
        <div className="space-y-6">
          {/* Card 2: Delivery Slots & Charges */}
          <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-6 space-y-4">
            <h2 className="font-semibold text-base text-[#2B1714]">
              Delivery Slots &amp; Charges
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#2B1714] mb-1">
                  Free Delivery Min (₹)
                </label>
                <input
                  type="number"
                  value={form.free_delivery_min}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      free_delivery_min: Number(e.target.value),
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#E5D6C9] text-sm"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#2B1714] mb-1">
                  Standard Fee (₹)
                </label>
                <input
                  type="number"
                  value={form.delivery_fee}
                  onChange={(e) =>
                    setForm({ ...form, delivery_fee: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#E5D6C9] text-sm"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#2B1714] mb-1">
                  Midnight Fee (₹)
                </label>
                <input
                  type="number"
                  value={form.midnight_fee}
                  onChange={(e) =>
                    setForm({ ...form, midnight_fee: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#E5D6C9] text-sm"
                />
              </div>
            </div>

            <div className="pt-2">
              <p className="text-xs font-semibold text-[#2B1714] mb-2.5">
                Active Time Slots
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ALL_SLOTS.map((slot) => {
                  const active = form.delivery_slots.includes(slot);
                  return (
                    <div
                      key={slot}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-[#E5D6C9]"
                    >
                      <span className="text-xs font-medium text-[#2B1714]">
                        {slot}
                      </span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={active}
                        onClick={() => toggleSlot(slot)}
                        className={`w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                          active ? "bg-[#6F8B70]" : "bg-[#E5D6C9]"
                        }`}
                      >
                        <span
                          className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                            active ? "translate-x-5" : "translate-x-0"
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Card 3: Tax & Payment Config */}
          <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-6 space-y-4">
            <h2 className="font-semibold text-base text-[#2B1714]">
              Tax &amp; Payment Config
            </h2>

            <div>
              <label className="block text-xs font-semibold text-[#2B1714] mb-1">
                GST / Tax %
              </label>
              <input
                type="number"
                value={form.gst_percent}
                onChange={(e) =>
                  setForm({ ...form, gst_percent: Number(e.target.value) })
                }
                className="w-40 px-3.5 py-2 rounded-xl border border-[#E5D6C9] text-sm"
              />
            </div>

            <div className="space-y-3 pt-2 border-t border-[#E5D6C9]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#2B1714]">
                  Razorpay Online Payments (UPI / Cards)
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={form.razorpay_enabled}
                  onClick={() =>
                    setForm({
                      ...form,
                      razorpay_enabled: !form.razorpay_enabled,
                    })
                  }
                  className={`w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                    form.razorpay_enabled ? "bg-[#6F8B70]" : "bg-[#E5D6C9]"
                  }`}
                >
                  <span
                    className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                      form.razorpay_enabled ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#2B1714]">
                  Cash on Delivery (COD)
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={form.cod_enabled}
                  onClick={() =>
                    setForm({ ...form, cod_enabled: !form.cod_enabled })
                  }
                  className={`w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                    form.cod_enabled ? "bg-[#6F8B70]" : "bg-[#E5D6C9]"
                  }`}
                >
                  <span
                    className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                      form.cod_enabled ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
