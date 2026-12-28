import React, { Suspense } from "react";
import MenuPage from "@/components/menu/MenuPage";

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="h-10 w-64 rounded-xl skeleton-shimmer mb-6" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-80 rounded-2xl skeleton-shimmer" />
            ))}
          </div>
        </div>
      }
    >
      <MenuPage />
    </Suspense>
  );
}
