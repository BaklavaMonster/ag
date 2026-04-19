import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Andie Grande — Art Catalog",
  description:
    "A curated digital catalog of artworks by Andie Grande (1953–2024). Fiber art, religious paintings, abstract compositions, and sculpture.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-neutral-900 font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-neutral-100 py-8 text-center text-xs text-neutral-400 tracking-wide">
          © Andie Grande Estate. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
