import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { studioPortrait } from "../content/artist";
import { getPage, type ArtistBlock } from "../lib/artist";
import { getStudioPortraitPath, type EditorialPageName } from "../lib/data";

export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^\s)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/);
  return parts.map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\((https:\/\/[^\s)]+|\/artwork\/\d+|\/works\?category=[\w+%-]+|#[\w-]+)\)$/);
    if (link) {
      const [, label, href] = link;
      const Anchor = href.startsWith("/") ? Link : "a";
      return (
        <Anchor key={i} href={href} className="text-neutral-800 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900">
          <Inline text={label} />
        </Anchor>
      );
    }
    if (part.startsWith("**")) {
      return <strong key={i} className="font-medium text-neutral-800">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function Block({ block }: { block: ArtistBlock }) {
  switch (block.type) {
    case "heading":
      return <h3 className="mt-8 first:mt-0 text-lg font-medium text-neutral-800">{block.text}</h3>;
    case "quote":
      return (
        <blockquote className="text-xl font-light leading-relaxed text-neutral-800 lg:text-2xl lg:leading-relaxed">
          <Inline text={block.text} />
        </blockquote>
      );
    case "paragraph":
      return <p><Inline text={block.text} /></p>;
    case "list":
      return (
        <ul className="divide-y divide-neutral-100">
          {block.items.map((item) => (
            <li key={item} className="py-3 first:pt-0 last:pb-0"><Inline text={item} /></li>
          ))}
        </ul>
      );
    case "chronology":
      return (
        <ol className="divide-y divide-neutral-100 text-sm leading-relaxed">
          {block.entries.map(({ date, title, detail }) => (
            <li key={date + title + detail} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-x-3 py-2.5 first:pt-0 last:pb-0 sm:grid-cols-[6.5rem_1fr]">
              <span className="tabular-nums whitespace-nowrap text-neutral-600">{date}</span>
              <div className="md:grid md:grid-cols-2 md:gap-x-6">
                <p className="text-neutral-800"><Inline text={title} /></p>
                <p><Inline text={detail} /></p>
              </div>
            </li>
          ))}
        </ol>
      );
  }
}

export default function EditorialPage({ name }: { name: EditorialPageName }) {
  const { title, sections } = getPage(name);
  if (!title || !sections.length) notFound();

  return (
    <article className="mx-auto max-w-5xl px-6 py-9 sm:py-12">
      <h1 className={name === "artist" ? "sr-only" : "mb-5 text-3xl font-light tracking-tight text-neutral-800 lg:text-4xl"}>
        {title}
      </h1>
      <nav aria-label="On this page" className="flex gap-x-6 gap-y-1 pb-5 text-sm text-neutral-600 max-sm:overflow-x-auto sm:flex-wrap">
        {sections.map(({ id, title }) => (
          <a key={id} href={`#${id}`} className="shrink-0 py-1 hover:text-neutral-900 hover:underline underline-offset-4">
            {title}
          </a>
        ))}
      </nav>

      {sections.map(({ id, title, blocks, portrait }) => (
        <section key={id} id={id} aria-labelledby={`${id}-title`}
          className="grid scroll-mt-32 gap-5 border-t border-neutral-200 py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:gap-9 md:py-9 lg:scroll-mt-16 lg:gap-14">
          <div>
            <h2 id={`${id}-title`} className={portrait ? "sr-only" : "text-2xl font-light tracking-tight text-neutral-800 text-balance"}>
              {title}
            </h2>
            {portrait && (portrait.src !== "/about/portrait" || getStudioPortraitPath()) && (
              <figure className="mx-auto max-w-48 md:max-w-none">
                <Image
                  src={portrait.src === "/about/portrait"
                    ? `${portrait.src}?v=${encodeURIComponent(studioPortrait.filename)}`
                    : portrait.src}
                  alt={portrait.caption}
                  width={studioPortrait.width}
                  height={studioPortrait.height}
                  className="w-full h-auto"
                />
                <figcaption className="mt-2 text-xs leading-relaxed text-neutral-500">
                  {portrait.caption}
                </figcaption>
              </figure>
            )}
          </div>
          <div className={`min-w-0 space-y-4 leading-relaxed text-neutral-600 ${id === "in-her-own-words" ? "text-sm" : "text-base"}`}>
            {blocks.map((block, i) => <Block key={i} block={block} />)}
          </div>
        </section>
      ))}
    </article>
  );
}
