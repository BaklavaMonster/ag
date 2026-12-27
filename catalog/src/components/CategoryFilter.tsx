"use client";

import { Category, CATEGORIES, categoryLabel } from "../lib/types";

interface CategoryFilterProps {
  selected: Category;
  onSelect: (cat: Category) => void;
  counts: Record<string, number>;
}

export default function CategoryFilter({
  selected,
  onSelect,
  counts,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((cat) => {
        const count = cat === "All" ? counts["All"] || 0 : counts[cat] || 0;
        const isActive = selected === cat;
        return (
          <button
            key={cat}
            aria-pressed={isActive}
            onClick={() => onSelect(cat)}
            className={`
              px-4 py-2 text-xs tracking-widest uppercase border transition-all
              ${
                isActive
                  ? "bg-neutral-900 text-white border-neutral-900"
                  : "bg-white text-neutral-500 border-neutral-200 hover:border-neutral-400 hover:text-neutral-700"
              }
            `}
          >
            {categoryLabel(cat)}
            <span className="ml-1.5 text-[10px] opacity-60">{count}</span>
          </button>
        );
      })}
    </div>
  );
}
