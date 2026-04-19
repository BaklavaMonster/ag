import fs from "fs";
import path from "path";
import { Artwork, Category } from "./types";

function parseCSVLine(line: string): string[] {
  const fields: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        current += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        current += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        fields.push(current.trim());
        current = "";
      } else {
        current += ch;
      }
    }
  }
  fields.push(current.trim());
  return fields;
}

function classifyCategory(description: string, id: string): Category {
  const desc = description.toLowerCase();

  // Religious: Eglise Saint-Laurent series, biblical themes, liturgical
  if (
    desc.includes("eglise saint-laurent") ||
    desc.includes("église saint-laurent") ||
    desc.includes("carême") ||
    desc.includes("avent") ||
    desc.includes("pentecôte") ||
    desc.includes("toussaint") ||
    desc.includes("nativité") ||
    desc.includes("résurrection") ||
    desc.includes("christ") ||
    desc.includes("trinité") ||
    desc.includes("rameaux") ||
    desc.includes("agneau") ||
    desc.includes("pasteur") ||
    desc.includes("lourdes") ||
    desc.includes("epiphanie") ||
    desc.includes("passion") ||
    desc.includes("sacrement") ||
    desc.includes("visitation") ||
    desc.includes("baptême") ||
    desc.includes("rois mages") ||
    desc.includes("croix glorieuse") ||
    desc.includes("esprit saint") ||
    desc.includes("assomption") ||
    desc.includes("scène biblique") ||
    desc.includes("temps liturgiques") ||
    desc.includes("temps ordinaire") ||
    desc.includes("reposoir") ||
    desc.includes("gethsemani") ||
    desc.includes("les trois croix") ||
    desc.includes("béatitudes") ||
    desc.includes("multiplication des pains")
  ) {
    return "Religious";
  }

  // Fiber Art: assemblage, tressage, sisal, fiber
  if (
    desc.includes("assemblage et tressage") ||
    desc.includes("ficelle") ||
    desc.includes("sisal") ||
    desc.includes("fibre") ||
    desc.includes("fiber") ||
    desc.includes("fibres") ||
    desc.includes("toile de jute") ||
    desc.includes("tressage")
  ) {
    return "Fiber Art";
  }

  // Sculpture: sculpture, vase, plâtre, terre cuite, kintsugi, PVC
  if (
    desc.includes("sculpture") ||
    desc.includes("vase") ||
    desc.includes("plâtre") ||
    desc.includes("terre cuite") ||
    desc.includes("kintsugi") ||
    desc.includes("tube de pvc") ||
    desc.includes("troncs") ||
    desc.includes("coupelles")
  ) {
    return "Sculpture";
  }

  // Drawing: dessins, crayon, fusain, aquarelle, études
  if (
    desc.includes("dessins") ||
    desc.includes("dessin") ||
    desc.includes("fusain") ||
    (desc.includes("aquarelle") && desc.includes("crayon")) ||
    desc.includes("carnets de dessins") ||
    desc.includes("études au crayon")
  ) {
    return "Drawing";
  }

  // Mixed Media: technique mixte, collage
  if (desc.includes("technique mixte") || desc.includes("collage")) {
    return "Mixed Media";
  }

  // Default: Abstract (paintings)
  return "Abstract";
}

function extractTitle(description: string): string {
  // Remove artist prefix "Andie GRANDE (1953-2024) "
  let title = description.replace(/^Andie GRANDE \(1953-2024\)\s*/i, "");

  // Try to extract a named title before the medium description
  // Patterns: "Title Acrylique sur...", "Title, year Acrylique sur..."
  const mediumPatterns = [
    /^(.+?)\s+(?:Acrylique|Huile|Technique mixte|Assemblage|Aquarelle|Monogrammée|Signée|Sculpture)/,
    /^(.+?)(?:\s+\d{2,3}\s*x\s*\d{2,3})/,
  ];

  for (const pattern of mediumPatterns) {
    const match = title.match(pattern);
    if (match && match[1]) {
      const extracted = match[1].replace(/,\s*\d{4}\s*$/, "").trim();
      if (extracted.length > 2 && extracted.length < 100) {
        return extracted;
      }
    }
  }

  // Fallback: use first meaningful part
  const parts = title.split(/\.\s/);
  if (parts[0] && parts[0].length < 100) {
    return parts[0].replace(/,\s*\d{4}\s*$/, "").trim();
  }

  return title.slice(0, 80).trim();
}

function extractMedium(description: string): string {
  const desc = description.replace(/^Andie GRANDE \(1953-2024\)\s*/i, "");

  const mediums = [
    "Assemblage et tressage",
    "Technique mixte et collage sur toile de jute",
    "Technique mixte et collage sur toile",
    "Technique mixte et collage",
    "Technique mixte",
    "Acrylique sur toile de jute",
    "Acrylique sur toile",
    "Huile sur toile",
    "Aquarelle et crayon sur papier",
    "Sculpture",
  ];

  for (const medium of mediums) {
    if (desc.toLowerCase().includes(medium.toLowerCase())) {
      return medium;
    }
  }

  return "Mixed media";
}

function extractYear(description: string): string | undefined {
  // Look for explicit year like ", 2019" or ", (19)96"
  const yearMatch = description.match(/,?\s*(\d{4})\s/);
  if (yearMatch) return yearMatch[1];

  const shortYear = description.match(/\(19\)(\d{2})/);
  if (shortYear) return `19${shortYear[1]}`;

  return undefined;
}

function extractTags(description: string, category: Category): string[] {
  const tags: string[] = [category];
  const desc = description.toLowerCase();

  if (desc.includes("sisal")) tags.push("sisal");
  if (desc.includes("filets tubulaires")) tags.push("recycled materials");
  if (desc.includes("bouteilles")) tags.push("recycled bottles");
  if (desc.includes("toile de jute")) tags.push("burlap");
  if (desc.includes("papier bulle")) tags.push("bubble wrap");
  if (desc.includes("fibres synthétiques")) tags.push("synthetic fibers");
  if (desc.includes("collage")) tags.push("collage");
  if (desc.includes("raphia")) tags.push("raffia");
  if (desc.includes("coco")) tags.push("coconut fiber");
  if (desc.includes("acrylique")) tags.push("acrylic");
  if (desc.includes("huile")) tags.push("oil");
  if (desc.includes("aquarelle")) tags.push("watercolor");

  return [...new Set(tags)];
}

function findImages(lotId: string): string[] {
  const picturesDir = path.join(process.cwd(), "public", "pictures");
  if (!fs.existsSync(picturesDir)) return [];

  const files = fs.readdirSync(picturesDir);
  const images: string[] = [];

  // Match files like "lot 224.jpg", "lot 224b.jpg", "lot 224 (2).jpg"
  const lotPattern = new RegExp(
    `^lot\\s*${lotId}(?:\\s*\\(?[a-z0-9\\-]*\\)?)?(?:bis)?\\s*\\.jpg$`,
    "i"
  );

  // Also match just the number: "224.jpg", "224b.jpg"
  const numPattern = new RegExp(
    `^${lotId}(?:[a-z])?(?:\\s*\\([0-9\\-]+\\))?\\s*\\.jpg$`,
    "i"
  );

  for (const file of files) {
    if (lotPattern.test(file) || numPattern.test(file)) {
      images.push(`/pictures/${encodeURIComponent(file)}`);
    }
  }

  // Sort: main image first (no suffix), then alphabetically
  images.sort((a, b) => {
    const aBase = a.includes("b.jpg") || a.includes("bis") ? 1 : 0;
    const bBase = b.includes("b.jpg") || b.includes("bis") ? 1 : 0;
    if (aBase !== bBase) return aBase - bBase;
    return a.localeCompare(b);
  });

  return images;
}

let cachedArtworks: Artwork[] | null = null;

export function getArtworks(): Artwork[] {
  if (cachedArtworks) return cachedArtworks;

  const csvPath = path.join(process.cwd(), "src", "data", "inventory.csv");
  const raw = fs.readFileSync(csvPath, "utf-8");
  const lines = raw.split(/\r?\n/).filter((l) => l.trim());

  // Skip header
  const artworks: Artwork[] = [];
  for (let i = 1; i < lines.length; i++) {
    const fields = parseCSVLine(lines[i]);
    const id = fields[0];
    const description = fields[1] || "";
    const size = fields[2] || "";

    // Skip non-Andie items (lots 214-220 are other artists' books)
    if (!description.toLowerCase().includes("andie grande") && 
        !description.toLowerCase().includes("temps liturgiques")) {
      continue;
    }

    const category = classifyCategory(description, id);
    const images = findImages(id);

    artworks.push({
      id,
      title: extractTitle(description),
      category,
      dimensions: size,
      medium: extractMedium(description),
      description: cleanDescription(description),
      images,
      year: extractYear(description),
      tags: extractTags(description, category),
    });
  }

  cachedArtworks = artworks;
  return artworks;
}

function cleanDescription(raw: string): string {
  // Remove the long legal text that appears in lot 418
  let desc = raw.replace(/Frais de vente[\s\S]*$/, "").trim();
  // Remove artist prefix for cleaner display
  desc = desc.replace(/^Andie GRANDE \(1953-2024\)\s*/i, "");
  // Clean up extra spaces from OCR artifacts
  desc = desc.replace(/\s{2,}/g, " ").trim();
  return desc;
}

export function getArtwork(id: string): Artwork | undefined {
  return getArtworks().find((a) => a.id === id);
}

export function getCategories(): Category[] {
  return ["All", "Fiber Art", "Religious", "Abstract", "Mixed Media", "Sculpture", "Drawing"];
}
