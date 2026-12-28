"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Star, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { useStoreSettings } from "@/components/providers/StoreSettingsProvider";
import AuthSplitLayout from "./AuthSplitLayout";

export default function LoginPage() {
  const router = useRouter();
  const { settings } = useStoreSettings();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || password.length < 6) {
      toast.error("Please enter valid credentials (min 6 char password)");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success(`Welcome back to ${settings.shop_name}!`);
      router.push("/");
    }, 450);
  };

  return (
    <AuthSplitLayout
      imageSrc="/assets/auth/login-cake.png"
      imageAlt="Artisanal Belgian chocolate berry cake"
      overlayContent={
        <div className="bg-[#F7F0E8]/92 backdrop-blur-md border border-[#E5D6C9] rounded-2xl px-6 py-5 max-w-md text-center shadow-lg">
          <div className="flex justify-center gap-1 mb-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                size={15}
                className="fill-[#D5B477] text-[#D5B477]"
              />
            ))}
          </div>
          <p className="font-serif italic text-[#2B1714] text-base leading-relaxed">
            &ldquo;The freshest Belgian chocolate cake we&apos;ve ever ordered —
            delivered right on time.&rdquo;
          </p>
        </div>
      }
    >
      <div className="text-center mb-6">
        <h1 className="font-serif font-bold text-2xl sm:text-3xl text-[#2B1714]">
          Welcome Back
        </h1>
        <p className="text-xs sm:text-sm text-[#5D514B] mt-1.5">
          Sign in to track your orders, saved addresses &amp; rewards.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
            Email or Mobile Number
          </label>
          <input
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="Email or 10-digit phone"
            className="w-full px-4 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714] placeholder:text-[#5D514B]/60 focus:outline-none focus:ring-2 focus:ring-[#C97859]"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-[#2B1714]">
              Password
            </label>
            <button
              type="button"
              onClick={() =>
                toast("Password reset link will be sent in backend phase")
              }
              className="text-xs font-medium text-[#C97859] hover:underline cursor-pointer"
            >
              Forgot Password?
            </button>
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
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
          <span>{loading ? "Signing In..." : "Sign In"}</span>
          <ArrowRight size={16} />
        </button>
      </form>

      <p className="text-center text-xs text-[#5D514B] mt-5">
        New to {settings.shop_name}?{" "}
        <Link
          href="/signup"
          className="font-semibold text-[#C97859] hover:underline"
        >
          Create an account
        </Link>
      </p>
    </AuthSplitLayout>
  );
}
