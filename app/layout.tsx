import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import ReduxProvider from "@/redux/ReduxProvider";
import { StoreSettingsProvider } from "@/components/providers/StoreSettingsProvider";
import LayoutWrapper from "@/components/layout/LayoutWrapper";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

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
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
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
