import type { ReactNode } from "react";
import { highlightsLabel } from "../content/archive";
import type { ArtistBlock } from "../lib/artist";
import Disclosure from "./Disclosure";
import { Block, Inline } from "./EditorialPage";
import styles from "./ArchiveOverview.module.css";

type Props = {
  id: string;
  title: string;
  sectionTitle?: string;
  fullLabel: string;
  highlights: { year: string; title: string; detail: string }[];
  groups: { id: string; title: string; blocks: ArtistBlock[] }[];
  showFull?: boolean;
  children?: ReactNode;
};

export default function ArchiveOverview({
  id, title, sectionTitle, fullLabel, highlights, groups, showFull = false, children,
}: Props) {
  const Heading = sectionTitle ? "h2" : "h1";

  return (
    <article className={`${styles.overview} text-neutral-800`}>
      {sectionTitle && <h1 className="sr-only">{title}</h1>}
      <section id={id} aria-labelledby="history-title" className={`${styles.history} scroll-mt-32 lg:scroll-mt-20`}>
        <Heading id="history-title">{sectionTitle ?? title}</Heading>
        <details open={showFull} className={`${styles.archive} text-neutral-600`}>
          <summary className="underline-offset-4 hover:underline">
            <span className={styles.expand}>{fullLabel}</span>
            <span className={styles.collapse}>{highlightsLabel}</span>
            <span aria-hidden="true" className={`${styles.expand} text-xl font-light`}>+</span>
            <span aria-hidden="true" className={`${styles.collapse} text-xl font-light`}>−</span>
          </summary>
          {groups.map(group => (
            <Disclosure key={group.id} id={group.id} title={group.title} open>
              <div className="space-y-2 text-sm leading-relaxed">
                {group.blocks.map((block, i) => <Block key={i} block={block} />)}
              </div>
            </Disclosure>
          ))}
        </details>
        <ol className={`${styles.highlights} divide-y divide-neutral-200 border-y border-neutral-200`}>
          {highlights.map(({ year, title, detail }) => (
            <li key={year + title}>
              <time className="tabular-nums">{year}</time>
              <span className="text-pretty"><Inline text={title} /></span>
              <span className={styles.detail}>{detail}</span>
            </li>
          ))}
        </ol>
      </section>
      {children}
    </article>
  );
}
