import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { archiveLinks } from "../content/archive";
import Header from "../components/Header";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Andie Grande — Art Catalogue",
  description:
    "A curated digital catalogue of artworks by Andie Grande (1953–2024). Fibre art, religious paintings, abstract compositions, and sculpture.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-neutral-900 font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-neutral-100 py-8 text-center text-xs text-neutral-400 tracking-wide">
          <div className="mb-4 flex justify-center gap-6 text-neutral-600">
            {archiveLinks.map(({ label, href }) => (
              <a key={label} href={href} className="hover:underline">{label}</a>
            ))}
          </div>
          © Andie Grande Estate. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
