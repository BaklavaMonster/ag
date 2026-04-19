"use client";

import { useState, useMemo } from "react";
import { Artwork, Category } from "../lib/types";
import CategoryFilter from "./CategoryFilter";
import SearchBar from "./SearchBar";
import ArtworkCard from "./ArtworkCard";

interface GalleryProps {
  artworks: Artwork[];
}

export default function Gallery({ artworks }: GalleryProps) {
  const [category, setCategory] = useState<Category>("All");
  const [search, setSearch] = useState("");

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
  }, [artworks, category, search]);

  return (
    <div>
      {/* Controls */}
      <div className="space-y-4 mb-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <CategoryFilter
            selected={category}
            onSelect={setCategory}
            counts={counts}
          />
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
