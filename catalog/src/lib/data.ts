import fs from "fs";
import path from "path";
import { Artwork, Category } from "./types";

const VALID_CATEGORIES: Category[] = [
  "Fiber Art",
  "Religious",
  "Abstract",
  "Sculpture",
  "Mixed Media",
  "Drawing",
];

// Holds about.md, cards/ and pictures/{small,large}; mount a volume here in Kubernetes.
export function getDataDir(): string {
  return (
    process.env.DATA_DIR ||
    path.join(/* turbopackIgnore: true */ process.cwd(), "data")
  );
}

export function getAboutMarkdown(): string {
  const file = path.join(getDataDir(), "about.md");
  return fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "";
}

function parseCardFile(filePath: string): Artwork | null {
  const raw = fs.readFileSync(filePath, "utf-8");

  // Extract frontmatter id
  const fmMatch = raw.match(/^---\s*\n([\s\S]*?)\n---/);
  if (!fmMatch) return null;
  const idMatch = fmMatch[1].match(/id:\s*"?(\d+)"?/);
  if (!idMatch) return null;
  const id = idMatch[1];

  function getSection(name: string): string {
    const regex = new RegExp(`## ${name}\\n([\\s\\S]*?)(?=\\n## |$)`);
    const match = raw.match(regex);
    return match ? match[1].trim() : "";
  }

  // Title from the H1
  const titleMatch = raw.match(/^# (.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : `AG-${id}`;

  const category = getSection("Category") as Category;
  if (!VALID_CATEGORIES.includes(category)) return null;

  const medium = getSection("Medium");
  const dimensions = getSection("Dimensions");
  const yearSection = getSection("Year");
  const year = yearSection || undefined;
  const description = getSection("Description");
  const tagsRaw = getSection("Tags");
  const tags = tagsRaw
    ? tagsRaw.split(",").map((t) => t.trim()).filter(Boolean)
    : [];

  const imagesRaw = getSection("Images");
  const imageFiles = imagesRaw
    .split("\n")
    .map((line) => line.replace(/^-\s*/, "").trim())
    .filter((f) => f && f !== "(none)");
  const images = imageFiles.map((f) => `/pictures/small/${f}`);
  const largeImages = imageFiles.map((f) => `/pictures/large/${f}`);

  const location = getSection("Location") || "(unspecified)";
  const availabilityRaw = getSection("Availability").toLowerCase();
  const availability = availabilityRaw !== "no";

  if (availability) {
    tags.push("available");
  }

  return {
    id,
    title,
    category,
    dimensions: dimensions === "(not specified)" ? "" : dimensions,
    medium,
    description,
    images,
    largeImages,
    year,
    tags,
    location,
    availability,
  };
}

let cachedArtworks: Artwork[] | null = null;

export function getArtworks(): Artwork[] {
  if (cachedArtworks) return cachedArtworks;

  const cardsDir = path.join(getDataDir(), "cards");
  if (!fs.existsSync(cardsDir)) return [];

  const files = fs.readdirSync(cardsDir).filter((f) => f.endsWith(".md"));
  const artworks: Artwork[] = [];

  for (const file of files) {
    const artwork = parseCardFile(path.join(cardsDir, file));
    if (artwork) artworks.push(artwork);
  }

  // Sort by numeric id
  artworks.sort((a, b) => Number(a.id) - Number(b.id));

  cachedArtworks = artworks;
  return artworks;
}

export function getArtwork(id: string): Artwork | undefined {
  return getArtworks().find((a) => a.id === id);
}

export function getCategories(): Category[] {
  return [
    "All",
    "Fiber Art",
    "Religious",
    "Abstract",
    "Mixed Media",
    "Sculpture",
    "Drawing",
  ];
}
