"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Ticket, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { useStoreSettings } from "@/components/providers/StoreSettingsProvider";
import AuthSplitLayout from "./AuthSplitLayout";

export default function SignupPage() {
  const router = useRouter();
  const { settings } = useStoreSettings();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || !email.includes("@") || phone.length < 10 || password.length < 6) {
      toast.error("Please fill all 4 fields properly");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Account created! Use code WELCOME10 for 10% off");
      router.push("/");
    }, 450);
  };

  return (
    <AuthSplitLayout
      imageSrc="/assets/auth/signup-cake.png"
      imageAlt="Floral tiered celebration cake"
      overlayContent={
        <div className="bg-[#6F8B70] text-white rounded-xl px-5 py-3 flex items-center gap-2.5 shadow-lg text-sm font-medium">
          <Ticket size={16} />
          <span>Get 10% Off Your First Order · Code: WELCOME10</span>
        </div>
      }
    >
      <div className="text-center mb-6">
        <h1 className="font-serif font-bold text-2xl sm:text-3xl text-[#2B1714]">
          Create Your Account
        </h1>
        <p className="text-xs sm:text-sm text-[#5D514B] mt-1.5">
          Join {settings.shop_name} to track orders, save addresses &amp; unlock
          rewards.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
            Full Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            className="w-full px-4 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714] placeholder:text-[#5D514B]/60 focus:outline-none focus:ring-2 focus:ring-[#C97859]"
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
            placeholder="10-digit mobile number"
            className="w-full px-4 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714] placeholder:text-[#5D514B]/60 focus:outline-none focus:ring-2 focus:ring-[#C97859]"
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
            placeholder="Enter your email address"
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
              placeholder="Create a password (min 6 chars)"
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
          className="w-full py-3 rounded-full bg-[#C97859] hover:bg-[#b56648] text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
        >
          <span>{loading ? "Creating Account..." : "Create Account"}</span>
          <ArrowRight size={16} />
        </button>
      </form>

      <p className="text-center text-xs text-[#5D514B] mt-5">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-[#C97859] hover:underline"
        >
          Sign In
        </Link>
      </p>
    </AuthSplitLayout>
  );
}
