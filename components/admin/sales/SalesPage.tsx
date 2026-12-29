"use client";

import React, { useState } from "react";
import { Download, Calendar } from "lucide-react";
import toast from "react-hot-toast";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { REVENUE_SERIES_7D } from "@/lib/admin-mock-data";
import { formatINR } from "@/lib/formatters";

const CATEGORY_BREAKDOWN = [
  { name: "Signature Cakes", value: 34, color: "#C97859" },
  { name: "Chocolate", value: 26, color: "#2B1714" },
  { name: "Fruit & Berry", value: 18, color: "#6F8B70" },
  { name: "Custom Cakes", value: 14, color: "#D5B477" },
  { name: "Hampers", value: 8, color: "#E8D6C5" },
];

export default function SalesPage() {
  const [range, setRange] = useState("30 Days");

  const handleExport = () => {
    const header = [
      "Date",
      "Orders Count",
      "Gross Total (INR)",
      "Coupon Discounts (INR)",
      "GST 5% (INR)",
      "Net Payout (INR)",
    ];
    const rows = [...REVENUE_SERIES_7D].reverse().map((d) => [
      d.date,
      d.orders,
      d.revenue,
      d.discounts,
      d.gst,
      d.revenue - d.discounts,
    ]);
    const csv =
      "\uFEFF" +
      [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ovenlore-sales-report.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Sales CSV exported!");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <h1 className="font-serif font-bold text-3xl text-[#2B1714]">
          Sales &amp; Financial Reports
        </h1>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex flex-wrap items-center bg-white border border-[#E5D6C9] rounded-full p-1 text-xs font-medium">
            {["Last 7 Days", "30 Days", "This Month", "Custom Range"].map(
              (r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRange(r)}
                  className={`px-3.5 py-1.5 rounded-full cursor-pointer inline-flex items-center gap-1.5 transition-colors ${
                    range === r
                      ? "bg-[#2B1714] text-white"
                      : "text-[#5D514B] hover:text-[#2B1714]"
                  }`}
                >
                  {r === "Custom Range" && <Calendar size={12} />}
                  <span>{r}</span>
                </button>
              )
            )}
          </div>

          <button
            type="button"
            onClick={handleExport}
            className="px-4 py-2.5 rounded-full bg-[#C97859] hover:bg-[#b56648] text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Download size={14} />
            <span>Export CSV / Excel</span>
          </button>
        </div>
      </div>

      {/* 4 Financial KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 space-y-2">
          <p className="text-xs font-medium text-[#5D514B]">Gross Revenue</p>
          <p className="text-2xl font-bold text-[#2B1714] tabular-nums">
            ₹4,82,900
          </p>
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#6F8B70]/15 text-[#6F8B70] text-[11px] font-semibold">
            +18.4%
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 space-y-2">
          <p className="text-xs font-medium text-[#5D514B]">
            Net Sales (After Discounts)
          </p>
          <p className="text-2xl font-bold text-[#2B1714] tabular-nums">
            ₹4,51,200
          </p>
          <p className="text-[11px] text-[#5D514B]">Discounts: -₹31,700</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 space-y-2">
          <p className="text-xs font-medium text-[#5D514B]">
            Online (UPI/Cards)
          </p>
          <p className="text-xl sm:text-2xl font-bold text-[#2B1714] tabular-nums">
            74% (₹3,33,888)
          </p>
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#6F8B70]/15 text-[#6F8B70] text-[11px] font-semibold">
            74% Online
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 space-y-2">
          <p className="text-xs font-medium text-[#5D514B]">
            Cash on Delivery (COD)
          </p>
          <p className="text-xl sm:text-2xl font-bold text-[#2B1714] tabular-nums">
            26% (₹1,17,312)
          </p>
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E8D6C5] text-[#5D514B] text-[11px] font-semibold">
            26% COD
          </span>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.65fr_1fr] gap-5">
        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="font-semibold text-base text-[#2B1714]">
              Daily Revenue &amp; Order Volume
            </h2>
            <div className="flex items-center gap-4 text-xs text-[#5D514B]">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C97859]" />
                Revenue (₹)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2B1714]" />
                Orders
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={REVENUE_SERIES_7D}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#E5D6C9"
                  vertical={false}
                />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "#5D514B", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="left"
                  tick={{ fill: "#5D514B", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fill: "#5D514B", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#2B1714",
                    borderColor: "#2B1714",
                    borderRadius: "12px",
                    color: "#F7F0E8",
                    fontSize: "12px",
                  }}
                />
                <Bar
                  yAxisId="left"
                  dataKey="revenue"
                  barSize={18}
                  fill="#C97859"
                  radius={[6, 6, 0, 0]}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="orders"
                  stroke="#2B1714"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#2B1714", stroke: "#FFFFFF", strokeWidth: 1.5 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue by Category Donut */}
        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-6">
          <h2 className="font-semibold text-base text-[#2B1714] mb-4">
            Revenue by Category
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 items-center gap-4">
            <div className="h-48 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={CATEGORY_BREAKDOWN}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={52}
                    outerRadius={76}
                    paddingAngle={2}
                  >
                    {CATEGORY_BREAKDOWN.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="font-bold text-sm text-[#2B1714]">
                  ₹4,82,900
                </span>
                <span className="text-[10px] text-[#5D514B]">Total Revenue</span>
              </div>
            </div>

            <div className="space-y-2.5 text-xs">
              {CATEGORY_BREAKDOWN.map((c) => (
                <div
                  key={c.name}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="flex items-center gap-2 text-[#5D514B]">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: c.color }}
                    />
                    <span>{c.name}</span>
                  </span>
                  <span className="font-bold text-[#2B1714] tabular-nums">
                    {c.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Settlement & Tax Summary Table */}
      <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-base text-[#2B1714]">
            Settlement &amp; Tax Summary
          </h2>
          <span className="text-xs text-[#5D514B]">Dec 21 – Dec 27, 2026</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[660px]">
            <thead>
              <tr className="border-b border-[#E5D6C9] text-[11px] font-semibold text-[#5D514B] uppercase tracking-wider">
                <th className="py-2.5 pr-4">Date</th>
                <th className="py-2.5 pr-4">Orders Count</th>
                <th className="py-2.5 pr-4">Gross Total</th>
                <th className="py-2.5 pr-4">Coupon Discounts</th>
                <th className="py-2.5 pr-4">GST (5%)</th>
                <th className="py-2.5 text-right">Net Payout</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5D6C9]/60 text-xs">
              {[...REVENUE_SERIES_7D].reverse().map((row) => (
                <tr key={row.date} className="hover:bg-[#F7F0E8]/40">
                  <td className="py-3 pr-4 font-medium text-[#2B1714]">
                    {row.date}, 2026
                  </td>
                  <td className="py-3 pr-4 tabular-nums text-[#2B1714]">
                    {row.orders}
                  </td>
                  <td className="py-3 pr-4 tabular-nums text-[#2B1714]">
                    {formatINR(row.revenue)}
                  </td>
                  <td className="py-3 pr-4 tabular-nums text-[#C97859]">
                    -{formatINR(row.discounts)}
                  </td>
                  <td className="py-3 pr-4 tabular-nums text-[#5D514B]">
                    {formatINR(row.gst)}
                  </td>
                  <td className="py-3 text-right font-bold tabular-nums text-[#2B1714]">
                    {formatINR(row.revenue - row.discounts)}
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
