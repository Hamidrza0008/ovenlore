"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Crown, Globe, Phone, Share2 } from "lucide-react";
import toast from "react-hot-toast";
import { useStoreSettings } from "@/components/providers/StoreSettingsProvider";

export default function Footer() {
  const { settings } = useStoreSettings();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }
    toast.success(`Subscribed to ${settings.shop_name} updates!`);
    setEmail("");
  };

  return (
    <footer className="bg-[#2B1714] text-[#F7F0E8] pt-14 pb-24 md:pb-10 mt-16 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#F7F0E8]/15">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <Crown size={20} className="text-[#D5B477]" strokeWidth={1.75} />
              <span className="font-serif font-bold text-xl tracking-wide uppercase">
                {settings.shop_name}
              </span>
            </div>
            <p className="text-sm text-[#F7F0E8]/75 leading-relaxed">
              Artisanal celebration cakes and luxury patisserie crafted fresh
              daily for unforgettable moments.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[Globe, Phone, Share2].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  aria-label="Social link"
                  className="w-9 h-9 rounded-full border border-[#F7F0E8]/20 flex items-center justify-center text-[#F7F0E8]/80 hover:border-[#C97859] hover:text-[#C97859] transition-colors"
                >
                  <Icon size={16} strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-4 text-[#D5B477]">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F7F0E8]/75">
              <li>
                <Link href="/menu" className="hover:text-white transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link
                  href="/custom-cake"
                  className="hover:text-white transition-colors"
                >
                  Custom Cakes
                </Link>
              </li>
              <li>
                <Link
                  href="/gifting"
                  className="hover:text-white transition-colors"
                >
                  Gifting &amp; Hampers
                </Link>
              </li>
              <li>
                <Link
                  href="/orders"
                  className="hover:text-white transition-colors"
                >
                  Track Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-4 text-[#D5B477]">
              Policies &amp; Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F7F0E8]/75">
              <li>{settings.address}</li>
              <li>Phone: {settings.phone}</li>
              <li>
                <a
                  href={`https://wa.me/${settings.whatsapp_number}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#C97859] transition-colors"
                >
                  WhatsApp Support
                </a>
              </li>
              <li>Hours: 8:00 AM – 10:00 PM</li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-4 text-[#D5B477]">
              Join the Atelier Club
            </h4>
            <p className="text-sm text-[#F7F0E8]/75 mb-4">
              Receive seasonal cake releases and exclusive celebration offers.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="w-full px-4 py-2.5 rounded-full bg-white text-[#2B1714] text-sm placeholder:text-[#5D514B]/70 focus:outline-none focus:ring-2 focus:ring-[#C97859]"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-[#C97859] hover:bg-[#b56648] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-[#F7F0E8]/60">
          © {new Date().getFullYear()} {settings.shop_name}. All Rights
          Reserved. Crafted with modern pastry artistry.
        </div>
      </div>
    </footer>
  );
}
