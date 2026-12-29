import React from "react";
import AdminSidebar from "@/components/admin/shared/AdminSidebar";

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F7F0E8] text-[#2B1714]">
      <AdminSidebar />
      <div className="lg:pl-[240px]">
        <main className="p-4 sm:p-6 lg:p-8 max-w-[1400px] mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
