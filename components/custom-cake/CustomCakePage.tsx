"use client";

import React, { useMemo, useState } from "react";
import {
  Upload,
  Check,
  Calendar,
  MessageCircle,
  ArrowRight,
  Sparkles,
  Circle,
  Heart,
  Layers,
} from "lucide-react";
import toast from "react-hot-toast";
import { formatINR } from "@/lib/formatters";
import { useStoreSettings } from "@/components/providers/StoreSettingsProvider";
import SafeImage from "@/components/shared/SafeImage";

const SHAPES = [
  { id: "Round", label: "Round", icon: Circle },
  { id: "Heart", label: "Heart", icon: Heart },
  { id: "2-Tier", label: "2-Tier", icon: Layers },
  { id: "3-Tier", label: "3-Tier", icon: Layers },
];

const WEIGHTS = [
  { label: "1kg", kg: 1, serves: "10–12" },
  { label: "2kg", kg: 2, serves: "20–25" },
  { label: "3kg", kg: 3, serves: "30–35" },
  { label: "5kg+", kg: 5, serves: "50+" },
];

const FLAVORS = [
  "Belgian Chocolate",
  "Red Velvet",
  "Lotus Biscoff",
  "Pistachio Rose",
  "Fresh Berry",
];

const PALETTE = [
  { name: "Ivory & Blush Gold", hex: "#F7F0E8" },
  { name: "Rose Blush", hex: "#EBC9C4" },
  { name: "Champagne Gold", hex: "#D5B477" },
  { name: "Sage Botanical", hex: "#6F8B70" },
  { name: "Cocoa Espresso", hex: "#5D3A32" },
];

export default function CustomCakePage() {
  const { settings } = useStoreSettings();
  const [step, setStep] = useState(1);
  const [shape, setShape] = useState("2-Tier");
  const [weight, setWeight] = useState("2kg");
  const [flavor, setFlavor] = useState("Belgian Chocolate");
  const [isEggless, setIsEggless] = useState(true);
  const [themeColor, setThemeColor] = useState("Ivory & Blush Gold");
  const [cakeMessage, setCakeMessage] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [instructions, setInstructions] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const estimate = useMemo(() => {
    const kg = WEIGHTS.find((w) => w.label === weight)?.kg || 2;
    let total = kg * 1200;
    if (shape === "2-Tier") total += 600;
    if (shape === "3-Tier") total += 1200;
    if (
      ["Belgian Chocolate", "Lotus Biscoff", "Pistachio Rose"].includes(flavor)
    ) {
      total += kg * 200;
    }
    return { min: total, max: total + 500 };
  }, [shape, weight, flavor]);

  const serves = WEIGHTS.find((w) => w.label === weight)?.serves || "20–25";

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5MB");
      return;
    }
    setPreviewUrl(URL.createObjectURL(file));
    toast.success("Inspiration photo attached!");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventDate || !customerName.trim() || customerPhone.trim().length < 10) {
      setStep(4);
      toast.error("Please enter event date, your name, and 10-digit phone");
      return;
    }
    const code = `#REQ-${Math.floor(100 + Math.random() * 900)}`;
    setSubmittedCode(code);
    toast.success(`Custom request ${code} submitted!`);
  };

  if (submittedCode) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-8 sm:p-10 space-y-4 shadow-sm">
          <div className="w-14 h-14 rounded-full bg-[#6F8B70]/15 text-[#6F8B70] flex items-center justify-center mx-auto">
            <Check size={28} />
          </div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C97859]">
            Request Received
          </span>
          <h1 className="font-serif font-bold text-3xl text-[#2B1714]">
            Thank You, {customerName}!
          </h1>
          <p className="text-sm text-[#5D514B]">
            Your bespoke cake inquiry{" "}
            <span className="font-bold text-[#2B1714]">{submittedCode}</span>{" "}
            has been sent to our Head Pastry Chef. We&apos;ll confirm your final
            quote within 30 minutes.
          </p>
          <div className="bg-[#F7F0E8] rounded-xl p-4 text-xs text-[#2B1714] space-y-1">
            <p>
              <strong>Spec:</strong> {shape} · {weight} · {flavor} (
              {isEggless ? "100% Eggless" : "Classic"})
            </p>
            <p>
              <strong>Estimated Range:</strong> {formatINR(estimate.min)} –{" "}
              {formatINR(estimate.max)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSubmittedCode(null)}
            className="px-6 py-2.5 rounded-full bg-[#2B1714] text-white text-xs font-medium cursor-pointer"
          >
            Design Another Cake
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Header */}
      <div className="mb-8">
        <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C97859] block mb-1">
          Bespoke Patisserie
        </span>
        <h1 className="font-serif font-bold text-3xl sm:text-4xl text-[#2B1714]">
          Dream It. We Bake It.
        </h1>
        <p className="text-xs sm:text-sm text-[#5D514B] mt-1">
          Build your custom wedding, birthday, or milestone cake in 4 simple
          steps.
        </p>
      </div>

      {/* 2-Column Builder */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-7 items-start"
      >
        {/* Left Form Card */}
        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-7 space-y-7">
          {/* Step Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 border-b border-[#E5D6C9] pb-4">
            {[
              { id: 1, label: "1. Shape & Size" },
              { id: 2, label: "2. Flavor & Eggless" },
              { id: 3, label: "3. Design & Photo" },
              { id: 4, label: "4. Event Date" },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStep(s.id)}
                className={`text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  step === s.id
                    ? "bg-[#F1E4D8] text-[#C97859]"
                    : "text-[#5D514B] hover:bg-[#F7F0E8]"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Step 1: Shape & Weight */}
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold text-[#2B1714] mb-2.5">
                Shape &amp; Tier
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {SHAPES.map((s) => {
                  const Icon = s.icon;
                  const active = shape === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setShape(s.id)}
                      className={`relative p-4 rounded-xl border text-center flex flex-col items-center gap-2 transition-all cursor-pointer ${
                        active
                          ? "bg-[#F1E4D8] border-[#C97859] text-[#2B1714]"
                          : "bg-white border-[#E5D6C9] text-[#5D514B] hover:border-[#C97859]/50"
                      }`}
                    >
                      {active && (
                        <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-[#C97859] text-white flex items-center justify-center">
                          <Check size={10} />
                        </span>
                      )}
                      <Icon
                        size={22}
                        className={active ? "text-[#C97859]" : "text-[#5D514B]"}
                        strokeWidth={1.6}
                      />
                      <span className="text-xs font-semibold">{s.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#2B1714] mb-2">Weight</p>
              <div className="flex flex-wrap gap-2">
                {WEIGHTS.map((w) => (
                  <button
                    key={w.label}
                    type="button"
                    onClick={() => setWeight(w.label)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      weight === w.label
                        ? "bg-[#C97859] text-white border-[#C97859]"
                        : "bg-white text-[#2B1714] border-[#E5D6C9] hover:bg-[#F7F0E8]"
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Step 2: Flavor & Eggless */}
          <div className="space-y-3 pt-2 border-t border-[#E5D6C9]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#2B1714]">
                Flavor &amp; Filling
              </p>
              <label className="flex items-center gap-2 cursor-pointer">
                <span className="text-xs font-medium text-[#2B1714]">
                  100% Eggless
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isEggless}
                  onClick={() => setIsEggless((e) => !e)}
                  className={`w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                    isEggless ? "bg-[#6F8B70]" : "bg-[#E5D6C9]"
                  }`}
                >
                  <span
                    className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                      isEggless ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </label>
            </div>

            <div className="flex flex-wrap gap-2">
              {FLAVORS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFlavor(f)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    flavor === f
                      ? "bg-[#2B1714] text-white border-[#2B1714]"
                      : "bg-white text-[#2B1714] border-[#E5D6C9] hover:bg-[#F7F0E8]"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Photo, Color & Message */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E5D6C9]">
            <div>
              <p className="text-xs font-semibold text-[#2B1714] mb-2">
                Theme &amp; Reference Photo
              </p>
              <label className="flex flex-col items-center justify-center gap-1.5 h-24 rounded-xl border border-dashed border-[#C97859]/60 bg-[#F1E4D8]/60 hover:bg-[#F1E4D8] cursor-pointer px-4 text-center transition-colors">
                <Upload size={18} className="text-[#C97859]" />
                <span className="text-xs text-[#5D514B]">
                  {previewUrl
                    ? "Inspiration photo attached ✓"
                    : "Drop inspiration photo or click to upload"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#2B1714] mb-2">
                Color Palette
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {PALETTE.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    title={c.name}
                    onClick={() => setThemeColor(c.name)}
                    className={`w-8 h-8 rounded-full border-2 transition-transform cursor-pointer ${
                      themeColor === c.name
                        ? "border-[#C97859] scale-110"
                        : "border-[#E5D6C9]"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
              <p className="text-[11px] text-[#5D514B] mt-2">{themeColor}</p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
              Message on Cake
            </label>
            <input
              type="text"
              value={cakeMessage}
              onChange={(e) => setCakeMessage(e.target.value)}
              placeholder="e.g. Happy 25th Anniversary!"
              className="w-full px-4 py-2.5 rounded-xl border border-[#E5D6C9] text-sm text-[#2B1714] placeholder:text-[#5D514B]/60 focus:outline-none focus:ring-2 focus:ring-[#C97859]"
            />
          </div>

          {/* Step 4: Event Date & Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[#E5D6C9]">
            <div>
              <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
                Event Date *
              </label>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5D6C9] text-xs text-[#2B1714] focus:outline-none focus:ring-2 focus:ring-[#C97859]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
                Your Name *
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Full Name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5D6C9] text-xs text-[#2B1714] focus:outline-none focus:ring-2 focus:ring-[#C97859]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
                Phone Number *
              </label>
              <input
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="10-digit mobile"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5D6C9] text-xs text-[#2B1714] focus:outline-none focus:ring-2 focus:ring-[#C97859]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2B1714] mb-1.5">
              Special Instructions (Optional)
            </label>
            <textarea
              rows={2}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="Flowers, fondant theme, dietary notes..."
              className="w-full px-4 py-2.5 rounded-xl border border-[#E5D6C9] text-xs text-[#2B1714] placeholder:text-[#5D514B]/60 focus:outline-none focus:ring-2 focus:ring-[#C97859]"
            />
          </div>
        </div>

        {/* Right Sticky Summary */}
        <aside className="bg-[#E8D6C5] rounded-2xl border border-[#E5D6C9] p-5 sm:p-6 space-y-5 lg:sticky lg:top-24">
          <div className="aspect-[4/3] rounded-xl bg-[#F1E4D8] overflow-hidden">
            <SafeImage
              src={previewUrl || "/assets/home/custom-studio-banner.png"}
              alt="Custom cake preview"
            />
          </div>

          <div>
            <h3 className="font-serif font-bold text-xl text-[#2B1714] mb-3 flex items-center gap-2">
              <Sparkles size={16} className="text-[#C97859]" />
              <span>Your Custom Specification</span>
            </h3>

            <dl className="space-y-2.5 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-[#5D514B]">Tiers &amp; Weight</dt>
                <dd className="font-semibold text-[#2B1714]">
                  {shape} · {weight} (Serves {serves})
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#5D514B]">Flavor</dt>
                <dd className="font-semibold text-[#2B1714]">
                  {flavor} · {isEggless ? "100% Eggless" : "Classic"}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#5D514B]">Theme</dt>
                <dd className="font-semibold text-[#2B1714]">{themeColor}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#5D514B]">Delivery Date</dt>
                <dd className="font-semibold text-[#C97859] flex items-center gap-1">
                  <Calendar size={12} />
                  <span>{eventDate || "Select Date"}</span>
                </dd>
              </div>
            </dl>
          </div>

          <div className="bg-white rounded-xl border border-[#E5D6C9] p-4">
            <p className="text-sm font-bold text-[#2B1714] tabular-nums">
              Estimated Total: {formatINR(estimate.min)} –{" "}
              {formatINR(estimate.max)}
            </p>
            <p className="text-[11px] text-[#5D514B] mt-0.5">
              Final quote confirmed by Head Chef within 30 mins.
            </p>
          </div>

          <div className="space-y-2.5">
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#2B1714] hover:bg-[#3f231e] text-white text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Submit Custom Request</span>
              <ArrowRight size={15} />
            </button>

            <a
              href={`https://wa.me/${settings.whatsapp_number}?text=${encodeURIComponent(
                `Hi ${settings.shop_name}, I'd like to discuss a custom ${shape} ${weight} ${flavor} cake.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 rounded-full border border-[#2B1714]/30 bg-white/70 hover:bg-white text-[#2B1714] text-xs font-medium flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle size={15} />
              <span>Chat with Pastry Chef</span>
            </a>
          </div>
        </aside>
      </form>
    </div>
  );
}
