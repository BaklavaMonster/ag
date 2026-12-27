"use client";

import WorkFilterLink from "./WorkFilterLink";
import { useEffect, useRef } from "react";
import { WorkFilter, WORK_FILTERS } from "../lib/types";

interface CategoryFilterProps {
  selected: WorkFilter;
  counts: Record<string, number>;
}

export default function CategoryFilter({
  selected,
  counts,
}: CategoryFilterProps) {
  const selectedLink = useRef<HTMLAnchorElement>(null);

  // A category opened from Home may initially be off-screen on a phone.
  useEffect(() => {
    const link = selectedLink.current;
    const row = link?.parentElement;
    if (!link || !row) return;
    if (link.offsetLeft < row.scrollLeft ||
        link.offsetLeft + link.offsetWidth > row.scrollLeft + row.clientWidth) {
      row.scrollLeft = link.offsetLeft;
    }
  }, [selected]);

  return (
    <div
      role="group"
      aria-label="Artwork categories"
      className="relative flex w-full gap-2 overflow-x-auto xl:w-auto"
    >
      {WORK_FILTERS.map((cat) => {
        const count = counts[cat] ?? 0;
        const isActive = selected === cat;
        return (
          <WorkFilterLink
            key={cat}
            ref={isActive ? selectedLink : null}
            filter={cat}
            aria-current={isActive ? "page" : undefined}
            className={`
              shrink-0 whitespace-nowrap focus-visible:outline-offset-[-2px] px-4 py-2 text-xs tracking-widest uppercase border transition-all
              ${
                isActive
                  ? "bg-neutral-900 text-white border-neutral-900"
                  : "bg-white text-neutral-500 border-neutral-200 hover:border-neutral-400 hover:text-neutral-700"
              }
            `}
          >
            {cat}
            <span className="ml-1.5 text-[10px] opacity-60">{count}</span>
          </WorkFilterLink>
        );
      })}
    </div>
  );
}
