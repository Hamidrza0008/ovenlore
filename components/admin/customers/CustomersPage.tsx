"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Download, Users, RefreshCw, Sparkles } from "lucide-react";
import toast from "react-hot-toast";
import { formatINR } from "@/lib/formatters";

interface CustomerRow {
  id: number;
  initials: string;
  name: string;
  email: string;
  phone: string;
  total_orders: number;
  lifetime_spend: number;
  last_order_date: string;
  tier: "VIP" | "Regular";
}

const MOCK_CUSTOMERS: CustomerRow[] = [
  {
    id: 1,
    initials: "AS",
    name: "Aarav Sharma",
    email: "aarav@example.com",
    phone: "+91 98765 43210",
    total_orders: 12,
    lifetime_spend: 18450,
    last_order_date: "Dec 27, 2026",
    tier: "VIP",
  },
  {
    id: 2,
    initials: "PM",
    name: "Priya Mehta",
    email: "priya.m@example.com",
    phone: "+91 98210 45678",
    total_orders: 9,
    lifetime_spend: 14290,
    last_order_date: "Dec 26, 2026",
    tier: "VIP",
  },
  {
    id: 3,
    initials: "RK",
    name: "Rohan Kapoor",
    email: "rohan.k@example.com",
    phone: "+91 97690 12345",
    total_orders: 4,
    lifetime_spend: 5640,
    last_order_date: "Dec 24, 2026",
    tier: "Regular",
  },
  {
    id: 4,
    initials: "AD",
    name: "Ananya Desai",
    email: "ananya.d@example.com",
    phone: "+91 91678 98765",
    total_orders: 8,
    lifetime_spend: 11920,
    last_order_date: "Dec 22, 2026",
    tier: "VIP",
  },
  {
    id: 5,
    initials: "MN",
    name: "Meera Nair",
    email: "meera.n@example.com",
    phone: "+91 98760 44128",
    total_orders: 6,
    lifetime_spend: 9480,
    last_order_date: "Dec 19, 2026",
    tier: "VIP",
  },
  {
    id: 6,
    initials: "KM",
    name: "Kabir Malhotra",
    email: "kabir.m@example.com",
    phone: "+91 91234 78901",
    total_orders: 2,
    lifetime_spend: 2848,
    last_order_date: "Dec 15, 2026",
    tier: "Regular",
  },
];

export default function CustomersPage() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search.trim()) return MOCK_CUSTOMERS;
    const q = search.toLowerCase();
    return MOCK_CUSTOMERS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q)
    );
  }, [search]);

  const handleExportCsv = () => {
    const header = [
      "Name",
      "Email",
      "Phone",
      "Total Orders",
      "Lifetime Spend (INR)",
      "Last Order",
      "Tier",
    ];
    const rows = filtered.map((c) => [
      c.name,
      c.email,
      c.phone,
      c.total_orders,
      c.lifetime_spend,
      c.last_order_date,
      c.tier,
    ]);
    const csv =
      "\uFEFF" +
      [header, ...rows]
        .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
        .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ovenlore-customers.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Customers CSV exported!");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="font-serif font-bold text-3xl text-[#2B1714]">
          Customers Directory
        </h1>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-64">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5D514B]"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone or email..."
              className="w-full pl-9 pr-4 py-2 rounded-full bg-white border border-[#E5D6C9] text-xs text-[#2B1714] focus:outline-none focus:ring-2 focus:ring-[#C97859]"
            />
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="px-4 py-2 rounded-full bg-white border border-[#E5D6C9] hover:bg-[#F1E4D8] text-xs font-medium text-[#2B1714] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Download size={14} />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* 3 Mini Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 space-y-2">
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#5D514B]">
            <span className="w-8 h-8 rounded-full bg-[#F1E4D8] text-[#C97859] flex items-center justify-center">
              <Users size={15} />
            </span>
            <span>Total Customers</span>
          </div>
          <p className="text-2xl font-bold text-[#2B1714] tabular-nums">
            1,248
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 space-y-2">
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#5D514B]">
            <span className="w-8 h-8 rounded-full bg-[#6F8B70]/15 text-[#6F8B70] flex items-center justify-center">
              <RefreshCw size={15} />
            </span>
            <span>Repeat Buyers</span>
          </div>
          <div className="flex items-center gap-2.5">
            <p className="text-2xl font-bold text-[#2B1714] tabular-nums">
              64%
            </p>
            <span className="px-2.5 py-0.5 rounded-full bg-[#6F8B70]/15 text-[#6F8B70] text-[11px] font-semibold">
              Loyal Base
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 space-y-2">
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#5D514B]">
            <span className="w-8 h-8 rounded-full bg-[#D5B477]/25 text-[#C97859] flex items-center justify-center">
              <Sparkles size={15} />
            </span>
            <span>Avg. Lifetime Value</span>
          </div>
          <div className="flex items-center gap-2.5">
            <p className="text-2xl font-bold text-[#2B1714] tabular-nums">
              ₹4,850
            </p>
            <span className="px-2.5 py-0.5 rounded-full bg-[#D5B477]/25 text-[#2B1714] text-[11px] font-semibold">
              Top Tier
            </span>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-[#E5D6C9] text-[11px] font-semibold text-[#5D514B] uppercase tracking-wider">
                <th className="py-3 pr-4">Customer</th>
                <th className="py-3 pr-4">Phone</th>
                <th className="py-3 pr-4">Total Orders</th>
                <th className="py-3 pr-4">Lifetime Spend</th>
                <th className="py-3 pr-4">Last Order Date</th>
                <th className="py-3 pr-4">Tier</th>
                <th className="py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5D6C9]/60 text-xs">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-[#F7F0E8]/40">
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#2B1714] text-[#F7F0E8] font-bold text-xs flex items-center justify-center shrink-0">
                        {c.initials}
                      </div>
                      <div>
                        <p className="font-semibold text-[#2B1714]">
                          {c.name}
                        </p>
                        <p className="text-[11px] text-[#5D514B]">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 pr-4 text-[#5D514B]">{c.phone}</td>
                  <td className="py-3.5 pr-4 font-semibold text-[#2B1714] tabular-nums">
                    {c.total_orders}
                  </td>
                  <td className="py-3.5 pr-4 font-bold text-[#2B1714] tabular-nums">
                    {formatINR(c.lifetime_spend)}
                  </td>
                  <td className="py-3.5 pr-4 text-[#5D514B]">
                    {c.last_order_date}
                  </td>
                  <td className="py-3.5 pr-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        c.tier === "VIP"
                          ? "bg-[#D5B477] text-[#2B1714]"
                          : "bg-[#E8D6C5] text-[#5D514B]"
                      }`}
                    >
                      {c.tier}
                    </span>
                  </td>
                  <td className="py-3.5 text-right">
                    <Link
                      href="/admin/orders"
                      className="text-[#C97859] font-medium hover:underline"
                    >
                      View Orders →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
