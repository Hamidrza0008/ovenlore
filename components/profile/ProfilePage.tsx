"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  MapPin,
  PackageCheck,
  Heart,
  Sparkles,
  LogOut,
  Plus,
  Trash2,
} from "lucide-react";
import toast from "react-hot-toast";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import ProductCard from "@/components/shared/ProductCard";

interface AddressItem {
  id: number;
  label: string;
  address: string;
  phone: string;
  isDefault: boolean;
}

export default function ProfilePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<
    "profile" | "addresses" | "favorites" | "custom"
  >("profile");

  const [name, setName] = useState("Aarav Sharma");
  const [phone, setPhone] = useState("9876543210");
  const [email, setEmail] = useState("aarav@example.com");
  const [celebrationDate, setCelebrationDate] = useState("1998-08-15");

  const [addresses, setAddresses] = useState<AddressItem[]>([
    {
      id: 1,
      label: "Home",
      address: "14 Pali Hill, Bandra West, Mumbai 400050",
      phone: "+91 98765 43210",
      isDefault: true,
    },
    {
      id: 2,
      label: "Work / Office",
      address: "Suite 402, Maker Maxity, BKC, Mumbai 400051",
      phone: "+91 98765 43210",
      isDefault: false,
    },
  ]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Profile details saved!");
  };

  const setDefaultAddress = (id: number) => {
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, isDefault: a.id === id }))
    );
    toast.success("Default address updated");
  };

  const deleteAddress = (id: number) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    toast.success("Address removed");
  };

  const favorites = MOCK_PRODUCTS.slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-7 items-start">
        {/* Left Account Sidebar */}
        <aside className="bg-white rounded-2xl border border-[#E5D6C9] p-5 space-y-5">
          <div className="flex flex-col items-center text-center pb-4 border-b border-[#E5D6C9]">
            <div className="w-16 h-16 rounded-full bg-[#2B1714] text-[#F7F0E8] font-serif font-bold text-xl flex items-center justify-center mb-3">
              AS
            </div>
            <h2 className="font-serif font-bold text-lg text-[#2B1714]">
              {name}
            </h2>
            <p className="text-xs text-[#5D514B]">{email}</p>
            <span className="mt-2 px-3 py-0.5 rounded-full bg-[#D5B477]/30 text-[#2B1714] text-[11px] font-semibold">
              VIP Member
            </span>
          </div>

          <nav className="space-y-1.5">
            {[
              { id: "profile", label: "Profile Details", icon: User },
              { id: "addresses", label: "Saved Addresses", icon: MapPin },
            ].map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setActiveTab(item.id as "profile" | "addresses")
                  }
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
                    active
                      ? "bg-[#E8D6C5] text-[#2B1714] font-semibold"
                      : "text-[#5D514B] hover:bg-[#F7F0E8]"
                  }`}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <Link
              href="/orders"
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium text-[#5D514B] hover:bg-[#F7F0E8]"
            >
              <PackageCheck size={16} />
              <span>My Orders</span>
            </Link>

            <button
              type="button"
              onClick={() => setActiveTab("favorites")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
                activeTab === "favorites"
                  ? "bg-[#E8D6C5] text-[#2B1714] font-semibold"
                  : "text-[#5D514B] hover:bg-[#F7F0E8]"
              }`}
            >
              <Heart size={16} />
              <span>Saved Favorites ({favorites.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("custom")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
                activeTab === "custom"
                  ? "bg-[#E8D6C5] text-[#2B1714] font-semibold"
                  : "text-[#5D514B] hover:bg-[#F7F0E8]"
              }`}
            >
              <Sparkles size={16} />
              <span>Custom Cake Requests</span>
            </button>
          </nav>

          <div className="pt-3 border-t border-[#E5D6C9]">
            <button
              type="button"
              onClick={() => {
                toast.success("Logged out");
                router.push("/login");
              }}
              className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#C97859] hover:bg-[#EBC9C4]/30 cursor-pointer"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Right Content */}
        <div className="space-y-6">
          {(activeTab === "profile" || activeTab === "addresses") && (
            <>
              {/* Personal Info Card */}
              <form
                onSubmit={handleSaveProfile}
                className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-7 space-y-5"
              >
                <h1 className="font-serif font-bold text-2xl text-[#2B1714]">
                  Personal Information
                </h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714] focus:outline-none focus:ring-2 focus:ring-[#C97859]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714] focus:outline-none focus:ring-2 focus:ring-[#C97859]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714] focus:outline-none focus:ring-2 focus:ring-[#C97859]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
                      Special Celebration Date (Birthday / Anniversary)
                    </label>
                    <input
                      type="date"
                      value={celebrationDate}
                      onChange={(e) => setCelebrationDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714] focus:outline-none focus:ring-2 focus:ring-[#C97859]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#2B1714] hover:bg-[#3f231e] text-white text-xs font-medium cursor-pointer transition-colors"
                >
                  Save Changes
                </button>
              </form>

              {/* Saved Addresses Card */}
              <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-serif font-bold text-xl text-[#2B1714]">
                    Saved Addresses
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      setAddresses((prev) => [
                        ...prev,
                        {
                          id: Date.now(),
                          label: "Other",
                          address: "22 Marine Drive, Churchgate, Mumbai 400020",
                          phone: "+91 98765 43210",
                          isDefault: false,
                        },
                      ])
                    }
                    className="px-4 py-1.5 rounded-full border border-[#C97859] text-[#C97859] text-xs font-medium inline-flex items-center gap-1 hover:bg-[#F7F0E8] cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Add New Address</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="rounded-xl border border-[#E5D6C9] p-4 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm text-[#2B1714]">
                              {addr.label}
                            </span>
                            {addr.isDefault && (
                              <span className="px-2 py-0.5 rounded-full bg-[#6F8B70]/15 text-[#6F8B70] text-[10px] font-semibold">
                                Default
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => deleteAddress(addr.id)}
                            aria-label="Delete address"
                            className="text-[#5D514B] hover:text-[#C97859] cursor-pointer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <p className="text-xs text-[#5D514B] leading-relaxed">
                          {addr.address}
                        </p>
                        <p className="text-xs text-[#5D514B] mt-1">
                          {addr.phone}
                        </p>
                      </div>

                      {!addr.isDefault && (
                        <button
                          type="button"
                          onClick={() => setDefaultAddress(addr.id)}
                          className="text-left text-xs font-medium text-[#C97859] hover:underline cursor-pointer"
                        >
                          Set as Default
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === "favorites" && (
            <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-7 space-y-5">
              <h2 className="font-serif font-bold text-2xl text-[#2B1714]">
                Saved Favorites ({favorites.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {favorites.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}

          {activeTab === "custom" && (
            <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-7 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif font-bold text-2xl text-[#2B1714]">
                  Custom Cake Requests
                </h2>
                <Link
                  href="/custom-cake"
                  className="px-4 py-2 rounded-full bg-[#2B1714] text-white text-xs font-medium"
                >
                  + New Request
                </Link>
              </div>
              <div className="rounded-xl border border-[#E5D6C9] p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-bold text-sm text-[#2B1714]">
                    #REQ-109 · 2-Tier · 2kg Belgian Chocolate
                  </p>
                  <p className="text-xs text-[#5D514B]">
                    Event Date: Dec 30, 2026 · 100% Eggless
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#C97859]/15 text-[#C97859] text-xs font-semibold">
                  Quoted: ₹3,600
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
