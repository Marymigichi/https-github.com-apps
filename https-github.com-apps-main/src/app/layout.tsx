import type { Metadata } from "next";
import { Nunito, Quicksand } from "next/font/google";
import { CartProvider } from "@/lib/cart-context";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Jomwami Contractors | Construction Materials & Services",
  description: "Order construction materials online - Cement, Steel, Bricks, Roofing, and more. Also available: Building construction, Swimming pools, Hotels, Roads, and all construction services.",
  keywords: "construction materials, building materials, cement, steel, bricks, roofing, swimming pools, contractors, Kenya",
  authors: [{ name: "Jomwami Contractors" }],
  openGraph: {
    title: "Jomwami Contractors",
    description: "Your trusted construction partner since 2019",
    type: "website",
  },
  manifest: "/manifest.json",
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body className={`${nunito.variable} ${quicksand.variable}`}>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
