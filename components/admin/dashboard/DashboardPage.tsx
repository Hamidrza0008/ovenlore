"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Calendar,
  TrendingUp,
  ArrowRight,
  AlertTriangle,
} from "lucide-react";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  MOCK_ADMIN_ORDERS,
  REVENUE_SERIES_7D,
  TOP_SELLING_CAKES,
} from "@/lib/admin-mock-data";
import { formatINR } from "@/lib/formatters";

export default function DashboardPage() {
  const [range, setRange] = useState("Today · Dec 27");
  const maxSold = Math.max(...TOP_SELLING_CAKES.map((c) => c.sold));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="font-serif font-bold text-3xl text-[#2B1714]">
          Bakery Overview
        </h1>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex items-center bg-white border border-[#E5D6C9] rounded-full px-3.5 py-2 text-xs font-medium text-[#2B1714] gap-2">
            <Calendar size={14} className="text-[#5D514B]" />
            <select
              value={range}
              onChange={(e) => setRange(e.target.value)}
              className="bg-transparent focus:outline-none cursor-pointer"
            >
              <option>Today · Dec 27</option>
              <option>Last 7 Days</option>
              <option>This Month</option>
            </select>
          </div>

          <Link
            href="/admin/addproduct"
            className="px-4 py-2 rounded-full bg-[#C97859] hover:bg-[#b56648] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
          >
            <Plus size={14} />
            <span>Add Product</span>
          </Link>
        </div>
      </div>

      {/* Row 1: 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 space-y-2">
          <p className="text-xs font-medium text-[#5D514B]">
            Today&apos;s Revenue
          </p>
          <p className="text-2xl sm:text-3xl font-bold text-[#2B1714] tabular-nums">
            ₹42,850
          </p>
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#6F8B70]/15 text-[#6F8B70] text-[11px] font-semibold">
            +14.2% vs yesterday
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 space-y-2">
          <p className="text-xs font-medium text-[#5D514B]">Active Orders</p>
          <p className="text-2xl sm:text-3xl font-bold text-[#2B1714] tabular-nums">
            18
          </p>
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EBC9C4]/60 text-[#C97859] text-[11px] font-semibold">
            5 Baking Now
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 space-y-2">
          <p className="text-xs font-medium text-[#5D514B]">
            Average Order Value
          </p>
          <p className="text-2xl sm:text-3xl font-bold text-[#2B1714] tabular-nums">
            ₹1,480
          </p>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#D5B477]/25 text-[#2B1714] text-[11px] font-semibold">
            <TrendingUp size={12} className="text-[#C97859]" />
            <span>Healthy Ticket</span>
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 space-y-2">
          <p className="text-xs font-medium text-[#5D514B]">Low Stock Alerts</p>
          <p className="text-2xl sm:text-3xl font-bold text-[#2B1714] tabular-nums">
            3 Items
          </p>
          <Link
            href="/admin/inventory"
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EBC9C4]/60 text-[#C97859] text-[11px] font-semibold hover:bg-[#EBC9C4]"
          >
            <AlertTriangle size={11} />
            <span>Action Needed</span>
          </Link>
        </div>
      </div>

      {/* Row 2: Chart + Top Selling Cakes */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.7fr_1fr] gap-5">
        {/* 7-Day Revenue & Orders Trend */}
        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="font-semibold text-base text-[#2B1714]">
              7-Day Revenue &amp; Orders Trend
            </h2>
            <div className="flex items-center gap-4 text-xs text-[#5D514B]">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C97859]" />
                Revenue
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
                <defs>
                  <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C97859" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#C97859" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5D6C9" vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "#5D514B", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#5D514B", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#2B1714",
                    borderColor: "#2B1714",
                    borderRadius: "12px",
                    color: "#F7F0E8",
                    fontSize: "12px",
                  }}
                  formatter={(value, name) => [
                    name === "revenue" ? formatINR(Number(value)) : value,
                    name === "revenue" ? "Revenue" : "Orders",
                  ]}
                />
                <Bar
                  dataKey="orders"
                  barSize={14}
                  fill="#2B1714"
                  radius={[6, 6, 0, 0]}
                  yAxisId={0}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#C97859"
                  strokeWidth={2.5}
                  fill="url(#revFill)"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Selling Cakes */}
        <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-6 flex flex-col justify-between">
          <h2 className="font-semibold text-base text-[#2B1714] mb-4">
            Top Selling Cakes
          </h2>
          <div className="space-y-4 flex-1 flex flex-col justify-center">
            {TOP_SELLING_CAKES.map((cake) => {
              const pct = Math.round((cake.sold / maxSold) * 100);
              return (
                <div key={cake.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#2B1714]">
                      {cake.name}
                    </span>
                    <span className="text-[#5D514B] font-medium">
                      {cake.sold} sold
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#F1E4D8] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: cake.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Row 3: Live Recent Orders */}
      <div className="bg-white rounded-2xl border border-[#E5D6C9] p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-base text-[#2B1714]">
            Live Recent Orders
          </h2>
          <Link
            href="/admin/orders"
            className="text-xs font-medium text-[#C97859] hover:underline inline-flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-[#E5D6C9] text-[11px] font-semibold text-[#5D514B] uppercase tracking-wider">
                <th className="py-2.5 pr-4">Order ID</th>
                <th className="py-2.5 pr-4">Customer</th>
                <th className="py-2.5 pr-4">Cake &amp; Weight</th>
                <th className="py-2.5 pr-4">Slot</th>
                <th className="py-2.5 pr-4">Payment</th>
                <th className="py-2.5 pr-4">Status</th>
                <th className="py-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5D6C9]/60 text-xs">
              {MOCK_ADMIN_ORDERS.slice(0, 5).map((order) => (
                <tr key={order.id} className="hover:bg-[#F7F0E8]/40">
                  <td className="py-3 pr-4 font-bold text-[#2B1714]">
                    {order.order_code}
                  </td>
                  <td className="py-3 pr-4 text-[#2B1714]">
                    {order.customer_name}
                  </td>
                  <td className="py-3 pr-4 text-[#5D514B]">
                    {order.cake_name} · {order.weight}
                  </td>
                  <td className="py-3 pr-4 text-[#5D514B]">
                    {order.delivery_slot}
                  </td>
                  <td className="py-3 pr-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                        order.payment_status === "Paid"
                          ? "bg-[#6F8B70]/15 text-[#6F8B70]"
                          : "bg-[#F1E4D8] text-[#5D514B]"
                      }`}
                    >
                      {order.payment_status === "Paid" ? "Paid UPI" : "COD"}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#EBC9C4]/50 text-[#C97859] text-[11px] font-medium">
                      {order.order_status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <Link
                      href="/admin/orders"
                      className="text-[#C97859] font-medium hover:underline"
                    >
                      View →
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
