import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-neutral-100">
      <nav className="max-w-7xl [body:has(#homepage)_&]:max-w-[1440px] mx-auto px-6 py-4 flex flex-col gap-3 sm:flex-row items-center justify-between">
        <Link href="/" className="group">
          <h1 className="text-lg font-light tracking-[0.2em] uppercase text-neutral-800 group-hover:text-neutral-600">
            Andie Grande
          </h1>
        </Link>
        <div className="flex items-center gap-2 sm:gap-6 text-xs tracking-widest uppercase text-neutral-500">
          <Link
            href="/"
            className="hover:text-neutral-900 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/works"
            className="hover:text-neutral-900 transition-colors"
          >
            Works
          </Link>
          <Link
            href="/about"
            className="hover:text-neutral-900 transition-colors"
          >
            About
          </Link>
          <a
            href="/api/catalog"
            download
            className="hover:text-neutral-900 transition-colors flex items-center gap-1.5"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Catalogue
          </a>
        </div>
      </nav>
    </header>
  );
}
