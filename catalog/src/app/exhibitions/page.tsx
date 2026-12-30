import Image from "next/image";
import Link from "next/link";
import ArchiveOverview from "../../components/ArchiveOverview";
import EditorialPage from "../../components/EditorialPage";
import { exhibitionHighlights, exhibitions } from "../../content/archive";
import { getPage } from "../../lib/artist";
import styles from "./overview.module.css";
import { getProjectPreview } from "./projects";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return { title: getPage("exhibitions").title };
}

async function SelectedProjects() {
  const previews = await Promise.all(exhibitions.projects.map(({ id, preview }) => getProjectPreview(id, preview)));
  const projects = previews.filter(project => project !== null);
  if (!projects.length) return null;

  return (
    <section aria-labelledby="selected-exhibitions" className={styles.selected}>
      <h2 id="selected-exhibitions" className="scroll-mt-36">
        {exhibitions.projectsTitle}
      </h2>
      <div className={styles.projects}>
        {projects.map(({ id, title, photo, venue, date }) => (
          <Link
            key={id}
            id={id}
            href={`/exhibitions/${id}`}
            className={`${styles.project} group scroll-mt-36 focus-visible:outline-offset-4`}
            style={{ flexGrow: photo ? photo.width / photo.height : 1 }}
          >
            {photo && (
              <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
            )}
            <div className="only:col-span-full">
              <h3 className="text-pretty decoration-1 underline-offset-4 group-hover:underline">
                {title}
                <span aria-hidden="true" className="text-lg font-light leading-none text-neutral-600">→</span>
              </h3>
              <p className="text-pretty">
                {venue}
                {date && (
                  <span className={date.includes("–") ? styles.range : undefined}>
                    <span> · </span>{date}
                  </span>
                )}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

type Props = { searchParams: Promise<{ history?: string }> };

export default async function ExhibitionsPage({ searchParams }: Props) {
  const { title, sections: [history, ...groups] } = getPage("exhibitions");
  if (!title || history?.id !== "exhibition-history") return <EditorialPage name="exhibitions" />;
  const showFullHistory = (await searchParams).history === "full";

  return (
    <ArchiveOverview
      id={history.id}
      title={title}
      sectionTitle={history.title}
      fullLabel={exhibitions.fullHistory}
      showFull={showFullHistory}
      groups={groups}
      highlights={exhibitionHighlights.map(({ year, title, venue, shortLocation, location }) => ({
        year,
        title,
        detail: `${venue}, ${shortLocation ?? location.split(",")[0]}`,
      }))}
    >
      <SelectedProjects />
    </ArchiveOverview>
  );
}
