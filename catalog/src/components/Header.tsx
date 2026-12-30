import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-neutral-100">
      <nav className="max-w-7xl [body:has(#homepage)_&]:max-w-[1440px] mx-auto px-6 py-4 flex flex-col gap-3 lg:flex-row items-center justify-between">
        <Link href="/" className="group">
          <h1 className="text-lg font-light tracking-[0.2em] uppercase text-neutral-800 group-hover:text-neutral-600">
            Andie Grande
          </h1>
        </Link>
        <div className="grid w-full max-w-sm grid-cols-3 items-center justify-items-center gap-x-2 gap-y-2 sm:flex sm:w-auto sm:max-w-none sm:gap-6 whitespace-nowrap text-xs tracking-widest max-[380px]:tracking-normal uppercase text-neutral-500">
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
            The Artist
          </Link>
          <Link href="/exhibitions" className="hover:text-neutral-900 transition-colors">
            Exhibitions
          </Link>
          <Link href="/press" className="hover:text-neutral-900 transition-colors">
            Press
          </Link>
          <Link href="/contact" className="hover:text-neutral-900 transition-colors">
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
