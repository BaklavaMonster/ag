export interface Artwork {
  id: string;
  title: string;
  category: Category;
  dimensions: string;
  medium: string;
  description: string;
  images: string[];
  largeImages: string[];
  year?: string;
  tags: string[];
  location: string;
  availability: boolean;
}

export type Category = "Fiber Art" | "Religious" | "Abstract" | "Sculpture" | "Mixed Media" | "Drawing" | "All";

export const PUBLIC_CATEGORIES = [
  "Fibre Art",
  "Painting",
  "Collage",
  "Sculpture",
  "Sacred Art",
] as const;

export type PublicCategory = (typeof PUBLIC_CATEGORIES)[number];
export const WORK_FILTERS = ["All", ...PUBLIC_CATEGORIES] as const;
export type WorkFilter = (typeof WORK_FILTERS)[number];

// The catalogue assigns a single category. Medium and tags never override it.
export const CATEGORY_MAP: Record<Category, WorkFilter> = {
  All: "All",
  Religious: "Sacred Art",
  "Fiber Art": "Fibre Art",
  Abstract: "Painting",
  Drawing: "Painting",
  "Mixed Media": "Collage",
  Sculpture: "Sculpture",
};

export function resolveWorkFilter(value: string | null): WorkFilter {
  // Keep existing URLs that use the catalogue's original category names.
  if (value && Object.hasOwn(CATEGORY_MAP, value)) {
    return CATEGORY_MAP[value as Category];
  }
  return WORK_FILTERS.find((filter) => filter === value) ?? "All";
}
