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

export const CATEGORIES: Category[] = [
  "All",
  "Fiber Art",
  "Religious",
  "Abstract",
  "Mixed Media",
  "Sculpture",
  "Drawing",
];

export function categoryLabel(category: Category) {
  return category === "Fiber Art" ? "Fibre Art" : category;
}
