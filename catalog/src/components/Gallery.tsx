"use client";

import { useState, useMemo } from "react";
import WorkFilterLink from "./WorkFilterLink";
import { useSearchParams } from "next/navigation";
import { Artwork, CATEGORY_MAP, resolveWorkFilter } from "../lib/types";
import { categoryIntroductions, worksHeading, worksSubtitle } from "../content/works";
import CategoryFilter from "./CategoryFilter";
import SearchBar from "./SearchBar";
import ArtworkCard from "./ArtworkCard";

interface GalleryProps {
  artworks: Artwork[];
}

export default function Gallery({ artworks }: GalleryProps) {
  const params = useSearchParams();
  const category = resolveWorkFilter(params.get("category"));
  const introduction = category === "All" ? null : categoryIntroductions[category];
  const availableOnly = params.get("available") === "1";

  const [search, setSearch] = useState("");
  const works = useMemo(
    () => availableOnly ? artworks.filter((work) => work.availability) : artworks,
    [artworks, availableOnly]
  );

  const counts = useMemo(() => {
    const totals: Record<string, number> = { All: works.length };
    for (const work of works) {
      const filter = CATEGORY_MAP[work.category];
      totals[filter] = (totals[filter] ?? 0) + 1;
    }
    return totals;
  }, [works]);

  const filtered = useMemo(() => {
    let result = works;

    if (category !== "All") {
      result = result.filter((work) => CATEGORY_MAP[work.category] === category);
    }

    if (search.trim()) {
      const q = search.toLowerCase().trim();
      result = result.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q) ||
          a.medium.toLowerCase().includes(q) ||
          a.tags.some((t) => t.toLowerCase().includes(q)) ||
          a.id.includes(q)
      );
    }

    return result;
  }, [works, category, search]);

  return (
    <div>
      <header className={introduction ? "mb-8 max-w-[700px] text-left" : "mb-16 max-w-2xl"}>
        <h2 className="text-3xl font-light tracking-tight text-neutral-800">
          {worksHeading}
        </h2>
        <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
          {worksSubtitle}
        </p>
        {introduction && (
          <p className="mt-3 text-base leading-relaxed text-neutral-600">
            {introduction.introduction}
          </p>
        )}
      </header>

      {/* Controls */}
      <div className="mb-10 flex flex-wrap items-center gap-3">
        <CategoryFilter selected={category} counts={counts} />
        <WorkFilterLink
          filter="Available"
          aria-label={availableOnly ? "Remove Available filter" : "Show available works only"}
          className={`
            px-4 py-2 text-xs tracking-widest uppercase border transition-all
            ${availableOnly
              ? "bg-green-700 text-white border-green-700"
              : "bg-white text-green-700 border-green-300 hover:border-green-500"}
          `}
        >
          Available
        </WorkFilterLink>
        <div className="ml-auto min-w-0 flex-1 sm:max-w-72">
          <SearchBar value={search} onChange={setSearch} />
        </div>
      </div>

      {/* Results count */}
      <p role="status" className="text-xs text-neutral-400 mb-6 tracking-wide">
        {filtered.length} {filtered.length === 1 ? "work" : "works"}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-neutral-400 text-sm">
          {availableOnly && !search.trim()
            ? "No works are available with the current filters."
            : "No artworks found."}
        </div>
      )}
    </div>
  );
}
