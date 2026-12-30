import { cache } from "react";
import { artistPageTitle } from "../content/artist";
import { getPageMarkdown, type EditorialPageName } from "./data";

type Entry = { date: string; title: string; detail: string };
export type ArtistBlock =
  | { type: "heading" | "paragraph" | "quote"; text: string }
  | { type: "list"; items: string[] }
  | { type: "chronology"; entries: Entry[] };

function parseBlocks(body: string): ArtistBlock[] {
  const blocks: ArtistBlock[] = [];
  for (const chunk of body.trim().split(/\n\s*\n/)) {
    if (chunk.startsWith("### ")) {
      blocks.push({ type: "heading", text: chunk.slice(4) });
    } else if (chunk.startsWith("> ")) {
      blocks.push({ type: "quote", text: chunk.replace(/^> /gm, "") });
    } else if (chunk.startsWith("- ")) {
      blocks.push({ type: "list", items: chunk.slice(2).split(/\n- /) });
    } else if (chunk.startsWith("|")) {
      // Exhibition and commission tables share the same three-column layout.
      const entries = chunk.split("\n").slice(2).flatMap((row) => {
        const [date, title, detail] = row.split("|").slice(1).map(cell => cell.trim());
        return date && title && detail ? [{ date, title, detail }] : [];
      });
      blocks.push({ type: "chronology", entries });
    } else if (chunk) {
      blocks.push({ type: "paragraph", text: chunk });
    }
  }
  return blocks;
}

// Only read public sections, stopping before any source notes or implementation appendix.
export function parsePage(markdown: string) {
  const [text] = markdown.replace(/\r\n/g, "\n").split(/^<!--|^---\s*$/m, 1);
  const [intro, ...parts] = text.trim().split(/^## /m);
  const title = intro.match(/^# (.+)$/m)?.[1]?.trim();
  const sections = [];
  for (const part of parts) {
    const [heading, ...lines] = part.split("\n");
    const body = lines.join("\n");
    const image = body.match(/^!\[([^\]]+)\]\((\/about\/portrait|\/images\/[\w.-]+)\)$/m);
    const id = heading.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
    sections.push({
      id,
      title: heading.trim(),
      portrait: image ? { caption: image[1], src: image[2] } : null,
      blocks: parseBlocks(image ? body.replace(image[0], "") : body),
    });
  }
  return { title, sections };
}

// Share a single read between page metadata and rendering for this request.
export const getPage = cache((name: EditorialPageName) => {
  const page = parsePage(getPageMarkdown(name));
  // The biography can start at "## Biography" without a separate page heading.
  if (name === "artist" && !page.title && page.sections.length) {
    return { ...page, title: artistPageTitle };
  }
  return page;
});
