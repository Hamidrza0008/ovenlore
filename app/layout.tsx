import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import ReduxProvider from "@/redux/ReduxProvider";
import { StoreSettingsProvider } from "@/components/providers/StoreSettingsProvider";
import LayoutWrapper from "@/components/layout/LayoutWrapper";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ovenlore — Artisanal Patisserie & Custom Celebration Cakes",
  description:
    "Handcrafted celebration cakes, bespoke tiered masterpieces, and luxury gifting hampers delivered fresh.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F7F0E8] text-[#2B1714]">
        <ReduxProvider>
          <StoreSettingsProvider>
            <LayoutWrapper>{children}</LayoutWrapper>
            <Toaster
              position="top-right"
              toastOptions={{
                style: {
                  background: "#2B1714",
                  color: "#F7F0E8",
                  borderRadius: "999px",
                  fontSize: "13px",
                  padding: "10px 16px",
                },
                success: {
                  iconTheme: { primary: "#6F8B70", secondary: "#F7F0E8" },
                },
                error: {
                  iconTheme: { primary: "#C97859", secondary: "#F7F0E8" },
                },
              }}
            />
          </StoreSettingsProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
