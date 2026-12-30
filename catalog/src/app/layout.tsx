import type { Metadata } from "next";
import Link from "next/link";
import { Inter } from "next/font/google";
import "./globals.css";
import { archiveLinks, documents } from "../content/archive";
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
          <nav aria-label="Footer" className="mx-auto mb-4 grid max-w-xs grid-cols-2 justify-items-center gap-x-3 gap-y-4 px-4 text-neutral-600 sm:flex sm:max-w-none sm:justify-center sm:gap-x-6">
            {documents.map(({ label, href }) => (
              <a key={href} href={href} download className="hover:underline">{label}</a>
            ))}
            {archiveLinks.map(({ label, href }) => (
              <a key={label} href={href} className="hover:underline">{label}</a>
            ))}
            <Link href="/contact" className="hover:underline">Contact</Link>
          </nav>
          © Andie Grande Estate. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
