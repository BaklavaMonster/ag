import { Fragment } from "react";
import { getAboutMarkdown } from "../../lib/data";

export const dynamic = "force-dynamic";

// Supports **bold** and *italic* only.
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, i) => {
        if (part.startsWith("**")) {
          return (
            <strong key={i} className="text-neutral-800 font-medium">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

type Block =
  | { type: "h"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "p"; text: string };

function parseBlocks(md: string): Block[] {
  const blocks: Block[] = [];
  let para: string[] = [];
  const flush = () => {
    if (para.length) blocks.push({ type: "p", text: para.join(" ") });
    para = [];
  };

  for (const raw of md.split(/\r?\n/)) {
    const line = raw.trim();
    const last = blocks[blocks.length - 1];
    if (!line) {
      flush();
    } else if (/^#{1,6}\s/.test(line)) {
      flush();
      blocks.push({ type: "h", text: line.replace(/^#+\s*/, "") });
    } else if (/^[-*]\s/.test(line)) {
      flush();
      const item = line.replace(/^[-*]\s+/, "");
      if (last?.type === "ul") last.items.push(item);
      else blocks.push({ type: "ul", items: [item] });
    } else {
      para.push(line);
    }
  }
  flush();
  return blocks;
}

export default function AboutPage() {
  const blocks = parseBlocks(getAboutMarkdown());
  const firstHeading = blocks.findIndex((b) => b.type === "h");
  const intro = firstHeading === -1 ? blocks : blocks.slice(0, firstHeading);
  const rest = firstHeading === -1 ? [] : blocks.slice(firstHeading);

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-light tracking-tight text-neutral-800 mb-8">
        About the Artist
      </h2>

      <div className="space-y-6 text-sm text-neutral-600 leading-relaxed">
        {intro.map((b, i) =>
          b.type === "p" ? (
            <p key={i}>
              <Inline text={b.text} />
            </p>
          ) : null
        )}
      </div>

      {rest.length > 0 && (
        <div className="mt-12 pt-8 border-t border-neutral-100">
          {rest.map((b, i) => {
            if (b.type === "h") {
              return (
                <h3
                  key={i}
                  id={b.text === "Selected Exhibitions & Publications" ? "exhibitions" : undefined}
                  className="scroll-mt-28 text-xs tracking-widest uppercase text-neutral-400 mb-4"
                >
                  {b.text}
                </h3>
              );
            }
            if (b.type === "ul") {
              return (
                <ul key={i} className="space-y-2 text-sm text-neutral-600 mb-6">
                  {b.items.map((item, j) => (
                    <li key={j}>
                      <Inline text={item} />
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={i} className="text-sm text-neutral-600 leading-relaxed mb-4">
                <Inline text={b.text} />
              </p>
            );
          })}
        </div>
      )}
    </div>
  );
}
