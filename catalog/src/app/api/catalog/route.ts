import { NextResponse } from "next/server";
import { getArtworks } from "../../../lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  const artworks = getArtworks();

  // Generate a simple text-based catalog for download
  // This creates a nicely formatted text catalog
  const lines: string[] = [];
  lines.push("═══════════════════════════════════════════════════════════════");
  lines.push("");
  lines.push("                      ANDIE GRANDE");
  lines.push("                      (1953–2024)");
  lines.push("");
  lines.push("                   Art Catalog");
  lines.push("");
  lines.push("═══════════════════════════════════════════════════════════════");
  lines.push("");
  lines.push("");

  const categories = [...new Set(artworks.map((a) => a.category))];

  for (const category of categories) {
    const categoryArtworks = artworks.filter((a) => a.category === category);

    lines.push("───────────────────────────────────────────────────────────────");
    lines.push(`  ${category.toUpperCase()}  (${categoryArtworks.length} works)`);
    lines.push("───────────────────────────────────────────────────────────────");
    lines.push("");

    for (const artwork of categoryArtworks) {
      lines.push(`  AG-${artwork.id}  ${artwork.title}`);
      lines.push(`  Medium: ${artwork.medium}`);
      if (artwork.dimensions) {
        lines.push(`  Dimensions: ${artwork.dimensions}`);
      }
      if (artwork.year) {
        lines.push(`  Year: ${artwork.year}`);
      }
      lines.push("");
    }
    lines.push("");
  }

  lines.push("═══════════════════════════════════════════════════════════════");
  lines.push(`  Total: ${artworks.length} works`);
  lines.push(`  Generated: ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}`);
  lines.push("  © Andie Grande Estate. All rights reserved.");
  lines.push("═══════════════════════════════════════════════════════════════");

  const content = lines.join("\n");

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": 'attachment; filename="andie-grande-catalog.txt"',
    },
  });
}
