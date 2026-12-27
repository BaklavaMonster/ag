"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Artwork, Category, CATEGORIES } from "../lib/types";
import CategoryFilter from "./CategoryFilter";
import SearchBar from "./SearchBar";
import ArtworkCard from "./ArtworkCard";

interface GalleryProps {
  artworks: Artwork[];
}

export default function Gallery({ artworks }: GalleryProps) {
  const params = useSearchParams();
  const category = CATEGORIES.find((value) => value === params.get("category")) ?? "All";

  function setCategory(value: Category) {
    const url = new URL(window.location.href);
    if (value === "All") url.searchParams.delete("category");
    else url.searchParams.set("category", value);
    window.history.replaceState(null, "", url);
  }

  const [search, setSearch] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: artworks.length };
    for (const a of artworks) {
      c[a.category] = (c[a.category] || 0) + 1;
    }
    return c;
  }, [artworks]);

  const filtered = useMemo(() => {
    let result = artworks;

    if (category !== "All") {
      result = result.filter((a) => a.category === category);
    }

    if (availableOnly) {
      result = result.filter((a) => a.availability);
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
  }, [artworks, category, search, availableOnly]);

  return (
    <div>
      {/* Controls */}
      <div className="space-y-4 mb-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <CategoryFilter
              selected={category}
              onSelect={setCategory}
              counts={counts}
            />
            <button
              onClick={() => setAvailableOnly((v) => !v)}
              className={`
                px-4 py-2 text-xs tracking-widest uppercase border transition-all
                ${availableOnly
                  ? "bg-green-700 text-white border-green-700"
                  : "bg-white text-green-700 border-green-300 hover:border-green-500"}
              `}
            >
              Available
            </button>
          </div>
          <div className="w-full sm:w-72">
            <SearchBar value={search} onChange={setSearch} />
          </div>
        </div>
      </div>

      {/* Results count */}
      <p className="text-xs text-neutral-400 mb-6 tracking-wide">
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
          No artworks found.
        </div>
      )}
    </div>
  );
}
