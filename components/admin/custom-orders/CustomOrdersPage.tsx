"use client";

import React, { useMemo, useState } from "react";
import { Calendar, ArrowRight, MessageCircle } from "lucide-react";
import toast from "react-hot-toast";
import { formatINR } from "@/lib/formatters";
import { useStoreSettings } from "@/components/providers/StoreSettingsProvider";
import SafeImage from "@/components/shared/SafeImage";

type RequestStatus = "New" | "Quoted" | "Confirmed" | "Completed";

interface CustomRequest {
  id: number;
  request_code: string;
  customer_name: string;
  customer_phone: string;
  event_date: string;
  tiers_shape: string;
  weight: string;
  flavor: string;
  is_eggless: boolean;
  theme: string;
  message: string;
  image: string;
  quote: number;
  status: RequestStatus;
}

const INITIAL_REQUESTS: CustomRequest[] = [
  {
    id: 1,
    request_code: "#REQ-109",
    customer_name: "Riya Kapoor",
    customer_phone: "+91 98201 55432",
    event_date: "Dec 30, 2026",
    tiers_shape: "2-Tier",
    weight: "2kg",
    flavor: "Belgian Chocolate",
    is_eggless: true,
    theme: "Ivory & Blush Roses",
    message: "Happy 25th Anniversary Mom & Dad",
    image: "/assets/home/custom-studio-banner.png",
    quote: 3600,
    status: "New",
  },
  {
    id: 2,
    request_code: "#REQ-110",
    customer_name: "Meera Nair",
    customer_phone: "+91 98760 44128",
    event_date: "Jan 2, 2027",
    tiers_shape: "2-Tier",
    weight: "2.5kg",
    flavor: "Strawberry Vanilla",
    is_eggless: true,
    theme: "Pastel Butterfly Garden",
    message: "Happy 6th Birthday Diya!",
    image: "/assets/products/strawberry-rose.png",
    quote: 4200,
    status: "New",
  },
  {
    id: 3,
    request_code: "#REQ-111",
    customer_name: "Kabir Malhotra",
    customer_phone: "+91 91234 78901",
    event_date: "Jan 4, 2027",
    tiers_shape: "Heart",
    weight: "1.5kg",
    flavor: "Red Velvet",
    is_eggless: false,
    theme: "Vintage Gold Pearls",
    message: "Forever Yours",
    image: "/assets/products/red-velvet.png",
    quote: 2850,
    status: "New",
  },
  {
    id: 4,
    request_code: "#REQ-112",
    customer_name: "Sneha Verma",
    customer_phone: "+91 97654 22190",
    event_date: "Jan 8, 2027",
    tiers_shape: "3-Tier",
    weight: "4kg",
    flavor: "Pistachio Rose",
    is_eggless: true,
    theme: "Sage Botanical",
    message: "Sneha & Arjun · Engaged",
    image: "/assets/products/pistachio-white-choc.png",
    quote: 7400,
    status: "New",
  },
];

export default function CustomOrdersPage() {
  const { settings } = useStoreSettings();
  const [requests, setRequests] = useState<CustomRequest[]>(INITIAL_REQUESTS);
  const [activeTab, setActiveTab] = useState<RequestStatus>("New");

  const counts = useMemo(() => {
    const map: Record<RequestStatus, number> = {
      New: 0,
      Quoted: 0,
      Confirmed: 0,
      Completed: 0,
    };
    for (const r of requests) map[r.status] += 1;
    return map;
  }, [requests]);

  const filtered = requests.filter((r) => r.status === activeTab);

  const updateQuote = (id: number, value: number) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, quote: value } : r))
    );
  };

  const approveAndQuote = (req: CustomRequest) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === req.id ? { ...r, status: "Quoted" } : r))
    );
    toast.success(
      `Quote ${formatINR(req.quote)} approved for ${req.request_code}`
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif font-bold text-3xl text-[#2B1714]">
          Custom Cake Requests
        </h1>
        <p className="text-xs sm:text-sm text-[#5D514B] mt-1">
          Review bespoke inquiries, inspiration photos &amp; send price quotes.
        </p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-[#E5D6C9] p-2 flex flex-wrap gap-1.5">
        {(
          [
            { id: "New", label: `New Inquiries (${counts.New})` },
            { id: "Quoted", label: `Quoted / Pending Payment (${counts.Quoted})` },
            { id: "Confirmed", label: `Confirmed (${counts.Confirmed})` },
            { id: "Completed", label: `Completed (${counts.Completed})` },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
              activeTab === t.id
                ? "bg-[#2B1714] text-white"
                : "text-[#5D514B] hover:bg-[#F7F0E8] hover:text-[#2B1714]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E5D6C9] py-14 text-center">
          <p className="font-serif font-bold text-lg text-[#2B1714]">
            No requests in {activeTab}
          </p>
          <p className="text-xs text-[#5D514B] mt-1">
            Switch tabs above to view other bespoke inquiries.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {filtered.map((req) => (
            <div
              key={req.id}
              className="bg-white rounded-2xl border border-[#E5D6C9] overflow-hidden flex flex-col justify-between"
            >
              <div className="p-5 flex flex-col sm:flex-row gap-4">
                <div className="w-full sm:w-32 h-40 sm:h-36 rounded-xl bg-[#F1E4D8] overflow-hidden shrink-0">
                  <SafeImage src={req.image} alt={req.request_code} />
                </div>

                <div className="flex-1 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-base text-[#2B1714]">
                        {req.request_code}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F1E4D8] text-[#5D514B] text-[11px] font-medium inline-flex items-center gap-1">
                        <Calendar size={11} />
                        {req.event_date}
                      </span>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        req.status === "New"
                          ? "bg-[#C97859] text-white"
                          : "bg-[#6F8B70] text-white"
                      }`}
                    >
                      {req.status === "New" ? "Awaiting Quote" : req.status}
                    </span>
                  </div>

                  <p className="text-xs font-medium text-[#2B1714]">
                    {req.customer_name} ·{" "}
                    <span className="text-[#5D514B]">{req.customer_phone}</span>
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {[req.tiers_shape, req.weight, req.flavor].map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full border border-[#E5D6C9] text-[11px] text-[#2B1714]"
                      >
                        {tag}
                      </span>
                    ))}
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                        req.is_eggless
                          ? "bg-[#6F8B70] text-white"
                          : "bg-[#F1E4D8] text-[#5D514B]"
                      }`}
                    >
                      {req.is_eggless ? "100% Eggless" : "With Egg"}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full border border-[#E5D6C9] text-[11px] text-[#5D514B]">
                      Theme: {req.theme}
                    </span>
                  </div>

                  {req.message && (
                    <p className="px-3 py-1.5 rounded-lg bg-[#F1E4D8]/70 text-[11px] text-[#2B1714]">
                      Message: {req.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Quote Footer */}
              <div className="bg-[#E8D6C5]/65 border-t border-[#E5D6C9] px-5 py-3.5 flex flex-wrap items-center gap-2.5">
                <div className="flex items-center bg-white border border-[#E5D6C9] rounded-full px-3.5 py-1.5 flex-1 min-w-[160px]">
                  <span className="text-xs text-[#5D514B] mr-1.5">
                    Final Quote (₹
                  </span>
                  <input
                    type="number"
                    value={req.quote}
                    onChange={(e) =>
                      updateQuote(req.id, Number(e.target.value))
                    }
                    className="w-20 text-xs font-bold text-[#2B1714] focus:outline-none"
                  />
                  <span className="text-xs text-[#5D514B]">)</span>
                </div>

                <button
                  type="button"
                  onClick={() => approveAndQuote(req)}
                  className="px-4 py-2 rounded-full bg-[#2B1714] hover:bg-[#3f231e] text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Approve &amp; Send Quote</span>
                  <ArrowRight size={13} />
                </button>

                <a
                  href={`https://wa.me/${settings.whatsapp_number}?text=${encodeURIComponent(
                    `Hi ${req.customer_name}, your custom cake request ${req.request_code} (${req.tiers_shape} ${req.weight} ${req.flavor}) is quoted at ${formatINR(req.quote)}.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Send quote on WhatsApp"
                  className="w-9 h-9 rounded-full bg-[#6F8B70] hover:bg-[#5e785f] text-white flex items-center justify-center shrink-0 transition-colors"
                >
                  <MessageCircle size={15} />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
