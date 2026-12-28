"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Crown } from "lucide-react";
import { useStoreSettings } from "@/components/providers/StoreSettingsProvider";
import SafeImage from "@/components/shared/SafeImage";

interface AuthSplitLayoutProps {
  imageSrc: string;
  imageAlt: string;
  overlayContent: React.ReactNode;
  children: React.ReactNode;
}

export default function AuthSplitLayout({
  imageSrc,
  imageAlt,
  overlayContent,
  children,
}: AuthSplitLayoutProps) {
  const { settings } = useStoreSettings();

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#F7F0E8]">
      {/* Left Visual Showcase */}
      <div className="relative hidden lg:block overflow-hidden bg-[#E8D6C5]">
        <SafeImage
          src={imageSrc}
          alt={imageAlt}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-x-8 bottom-8 flex justify-center">
          {overlayContent}
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex flex-col min-h-screen px-4 sm:px-8 py-6">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5D514B] hover:text-[#2B1714] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Store</span>
          </Link>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center py-6">
          <Link href="/" className="flex items-center gap-2.5 mb-6">
            <Crown size={22} className="text-[#D5B477]" strokeWidth={1.75} />
            <div className="leading-none">
              <span className="font-serif font-bold text-xl tracking-wide text-[#2B1714] uppercase block">
                {settings.shop_name}
              </span>
              <span className="text-[10px] tracking-[0.18em] text-[#5D514B] uppercase">
                Est. 2024
              </span>
            </div>
          </Link>

          <div className="w-full max-w-md bg-white rounded-2xl border border-[#E5D6C9] p-6 sm:p-8 shadow-sm">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
