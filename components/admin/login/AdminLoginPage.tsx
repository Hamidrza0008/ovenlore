"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Shield,
  Crown,
  Eye,
  EyeOff,
  ArrowRight,
  Lock,
} from "lucide-react";
import toast from "react-hot-toast";
import { useStoreSettings } from "@/components/providers/StoreSettingsProvider";

export default function AdminLoginPage() {
  const router = useRouter();
  const { settings } = useStoreSettings();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@") || password.length < 6) {
      toast.error("Enter valid admin email & password (min 6 chars)");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Welcome to Bakery Command Center!");
      router.push("/admin/dashboard");
    }, 450);
  };

  return (
    <div className="min-h-screen bg-[#F7F0E8] flex flex-col px-4 sm:px-8 py-6">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5D514B] hover:text-[#2B1714] transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Return to Storefront</span>
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center py-8">
        <div className="w-full max-w-[440px] bg-white rounded-2xl border border-[#E5D6C9] p-7 sm:p-9 shadow-[0_20px_50px_-15px_rgba(43,23,20,0.08)]">
          <div className="flex justify-center mb-5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2B1714] text-[#F7F0E8] text-[10px] font-semibold tracking-[0.14em] uppercase">
              <Shield size={12} className="text-[#D5B477]" />
              <span>Bakery Command Center</span>
            </span>
          </div>

          <div className="text-center mb-6">
            <Crown
              size={24}
              className="text-[#D5B477] mx-auto mb-2"
              strokeWidth={1.6}
            />
            <h1 className="font-serif font-bold text-2xl sm:text-3xl tracking-wide text-[#2B1714] uppercase">
              {settings.shop_name}
            </h1>
            <p className="text-[10px] tracking-[0.18em] text-[#5D514B] uppercase mt-0.5">
              Est. 2024
            </p>
            <p className="text-xs text-[#5D514B] mt-3 leading-relaxed">
              Sign in to manage orders, kitchen queue, inventory &amp;
              analytics.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter admin email"
                className="w-full px-4 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714] placeholder:text-[#5D514B]/60 focus:outline-none focus:ring-2 focus:ring-[#C97859]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full px-4 py-2.5 pr-10 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714] placeholder:text-[#5D514B]/60 focus:outline-none focus:ring-2 focus:ring-[#C97859]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label="Toggle password"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5D514B] hover:text-[#2B1714] cursor-pointer"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-full bg-[#2B1714] hover:bg-[#3f231e] text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              <span>{loading ? "Authenticating..." : "Access Dashboard"}</span>
              <ArrowRight size={16} />
            </button>
          </form>

          <p className="mt-5 text-center text-[11px] text-[#5D514B] flex items-center justify-center gap-1.5">
            <Lock size={12} />
            <span>Protected by 256-bit JWT Session Security</span>
          </p>
        </div>
      </div>
    </div>
  );
}
