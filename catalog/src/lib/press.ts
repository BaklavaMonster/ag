import { press } from "../content/archive";
import { getPage, type ArtistBlock } from "./artist";

// Press and publication entries use “year — *title*, credit” or a linked title.
// Preserve the original list when a section uses a different format.
function datedList(block: ArtistBlock): ArtistBlock {
  if (block.type !== "list") return block;
  const entries = [];
  for (const item of block.items) {
    const match = item.match(/^(\d{4}(?: and \d{4})?) — (\*[^*]+\*|\[[^\]]+\]\(https:\/\/[^\s)]+\)), (.+)$/);
    if (!match) return block;
    const [, date, title, detail] = match;
    entries.push({ date, title, detail });
  }
  return { type: "chronology", entries };
}

export function getPressArchive() {
  const { title, sections } = getPage("press");
  const groups = sections.map(section => ({ ...section, blocks: section.blocks.map(datedList) }));
  const coverage = groups.find(group => group.id === "press-coverage");
  const articles = coverage?.blocks.flatMap(block => block.type === "chronology" ? block.entries : []) ?? [];

  const highlights = press.featuredSources.flatMap(source => {
    const entry = articles.find(article => article.detail.includes(source));
    if (!entry) return [];

    // Promote the article link from the credit when the title isn't already linked.
    const href = entry.detail.match(/\]\((https:\/\/[^\s)]+)\)/)?.[1];
    const text = entry.title.replace(/^\*([^*]+)\*$/, "$1");
    const title = href && !text.startsWith("[") ? `[${text}](${href})` : text;
    const interviewer = entry.detail.match(/interview with (.+?) for /i)?.[1];
    const detail = interviewer ? `${source} · Interview with ${interviewer}` : source;
    return [{ year: entry.date, title, detail }];
  });

  return { title, groups, highlights };
}
