import path from "node:path";
import { cache } from "react";
import sharp from "sharp";
import { parsePage, type ArtistBlock } from "../../lib/artist";
import { getDataDir, getPageMarkdown, type ExhibitionProject } from "../../lib/data";

// A photograph is a Markdown image, optionally linked to a catalogue entry,
// followed on the next line by its caption and any photography credit.
async function photograph(block: ArtistBlock) {
  if (block.type !== "paragraph") return null;
  const [image, ...caption] = block.text.split("\n");
  const linked = image.match(/^\[(.+)\]\((\/artwork\/\d+)\)$/);
  const match = (linked?.[1] ?? image).match(/^!\[([^\]]+)\]\((\/pictures\/small\/exhibitions\/[\w-]+\.jpg)\)$/);
  if (!match) return null;

  const [, alt, src] = match;
  try {
    const { width, height } = await sharp(path.join(getDataDir(), src)).metadata();
    return { src, alt, width, height, href: linked?.[2], caption: caption.join(" ") };
  } catch (error) {
    // A missing archival file must not make the exhibition history inaccessible.
    console.warn("Cannot load exhibition photograph", src, error);
    return null;
  }
}

export type Photograph = NonNullable<Awaited<ReturnType<typeof photograph>>>;

async function statementBlock(block: ArtistBlock) {
  if (block.type === "paragraph" && block.text.startsWith("![")) return photograph(block);
  return block;
}

const readProject = cache((name: ExhibitionProject) => {
  const { title, sections } = parsePage(getPageMarkdown(name));
  // Use section order so that editors can change the headings in Markdown.
  const [details, gallery, statement] = sections;
  if (!details || !title) return null;
  return { title, details, gallery, statement };
});

// Only inspect the selected photograph on the overview, not the entire gallery.
export async function getProjectPreview(id: ExhibitionProject, index: number) {
  const source = readProject(id);
  if (!source) return null;

  const { title, details, gallery } = source;
  const images = gallery?.blocks ?? [];
  let photo = images[index] ? await photograph(images[index]) : null;
  if (!photo && index !== 0 && images[0]) photo = await photograph(images[0]);

  const location = details.blocks.find(block => block.type === "list")?.items[0];
  const [venue, date] = location?.split(" · ") ?? [];
  return { id, title, photo, venue: venue?.replace(/, France$/, ""), date };
}

export const getProject = cache(async (name: ExhibitionProject) => {
  const source = readProject(name);
  if (!source) return null;
  const { title, details, gallery, statement } = source;

  const [cover, ...support] = await Promise.all((gallery?.blocks ?? []).map(photograph));
  const quoteIndex = details.blocks.findIndex(block => block.type === "quote");
  const quote = details.blocks[quoteIndex];
  const attribution = details.blocks[quoteIndex + 1];
  const description = quoteIndex < 0 ? details.blocks : details.blocks.slice(0, quoteIndex);

  return {
    id: name,
    title,
    heading: details.title,
    description,
    quotation: quote?.type === "quote" && attribution?.type === "paragraph"
      ? { text: quote.text, credit: attribution.text }
      : null,
    links: quoteIndex < 0 ? [] : details.blocks.slice(quoteIndex + 2),
    cover,
    support: support.filter(photo => photo !== null),
    statement: statement && {
      title: statement.title,
      blocks: (await Promise.all(statement.blocks.map(statementBlock))).filter(block => block !== null),
    },
  };
});

export type Project = NonNullable<Awaited<ReturnType<typeof getProject>>>;
