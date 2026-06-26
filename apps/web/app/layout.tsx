import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { rootCssVariables } from "@/lib/theme-css";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Amazon Touch — Tap to Refill",
  description:
    "Tap an NFC zone in your home and reorder household essentials in under 10 seconds. No wake word, no barcode scanning.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: rootCssVariables() }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
