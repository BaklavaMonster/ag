import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Disclosure from "../../../components/Disclosure";
import { Block, Inline } from "../../../components/EditorialPage";
import { exhibitions } from "../../../content/archive";
import { getProject, type Photograph, type Project } from "../projects";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ project: string }> };

async function selectedProject(params: Props["params"]) {
  const { project } = await params;
  const entry = exhibitions.projects.find(({ id }) => id === project);
  if (!entry) notFound();
  const selected = await getProject(entry.id);
  if (!selected) notFound();
  return selected;
}

export async function generateMetadata({ params }: Props) {
  const project = await selectedProject(params);
  return { title: `${project.title} — Andie Grande` };
}

function Photo({ photo, priority = false }: { photo: Photograph; priority?: boolean }) {
  const { src, width, height, alt, caption, href } = photo;
  const figure = (
    <figure>
      <Image src={src} alt={alt} width={width} height={height} priority={priority} className="h-auto w-full" />
      <figcaption className="mt-2 text-xs leading-relaxed text-neutral-500">
        <Inline text={caption} />
      </figcaption>
    </figure>
  );
  return href ? (
    <Link href={href} className="block underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900">
      {figure}
    </Link>
  ) : figure;
}

function Statement({ project }: { project: Project }) {
  if (!project.statement) return null;
  return (
    <Disclosure title={project.statement.title}>
      <div className="mx-auto max-w-[68ch] space-y-5 leading-relaxed text-neutral-700">
        {project.statement.blocks.map((block, i) => "src" in block
          ? <Photo key={block.src} photo={block} />
          : <Block key={i} block={block} />)}
      </div>
    </Disclosure>
  );
}

function Introduction({ project, related = false }: { project: Project; related?: boolean }) {
  const Heading = related ? "h2" : "h1";
  return (
    <div className="space-y-4">
      {related && <p className="text-xs uppercase tracking-widest text-neutral-500">{project.heading}</p>}
      <Heading id={project.id} className="scroll-mt-32 text-3xl font-light tracking-tight text-neutral-800 lg:scroll-mt-16 lg:text-4xl">
        {project.title}
      </Heading>
      {project.description.map((block, i) => block.type === "list" ? (
        <ul key={i} className="space-y-1 text-sm">
          {block.items.map(item => <li key={item}><Inline text={item} /></li>)}
        </ul>
      ) : <Block key={i} block={block} />)}
    </div>
  );
}

function Quotation({ project }: { project: Project }) {
  if (!project.quotation) return null;
  return (
    <figure className="space-y-3">
      <blockquote className="whitespace-pre-line text-balance text-xl font-light leading-relaxed text-neutral-800 lg:text-2xl lg:leading-relaxed">
        {project.quotation.text}
      </blockquote>
      <figcaption className="text-sm"><Inline text={project.quotation.credit} /></figcaption>
    </figure>
  );
}

function LandscapeProject({ project }: { project: Project }) {
  const textFirst = project.id === "5-forget-me-not";
  const cover = project.cover && <Photo photo={project.cover} priority />;

  return (
    <section aria-labelledby={project.id} className="space-y-7 sm:space-y-10">
      {!textFirst && cover}
      <div className="grid items-center gap-6 md:grid-cols-[4fr_5fr] md:gap-12 lg:gap-20">
        <Introduction project={project} />
        <Quotation project={project} />
      </div>
      {textFirst && cover}
      {project.support.length > 0 && (
        <div className="flex flex-col gap-6 sm:flex-row sm:gap-4 lg:gap-6">
          {project.support.map(photo => (
            <div key={photo.src} className="min-w-0 sm:basis-0" style={{ flexGrow: photo.width / photo.height }}>
              <Photo photo={photo} />
            </div>
          ))}
        </div>
      )}
      <div>
        <Statement project={project} />
        {project.links.map((block, i) => <Block key={i} block={block} />)}
      </div>
    </section>
  );
}

function VerticalProject({ project, related }: { project: Project; related: Project | null }) {
  return (
    <section aria-labelledby={project.id} className="space-y-10 md:space-y-16">
      <div className="grid items-center gap-7 md:grid-cols-[2fr_3fr] md:gap-14 lg:gap-20">
        {project.cover && (
          <div className="mx-auto w-full max-w-[23rem]">
            <Photo photo={project.cover} priority />
          </div>
        )}
        <div className="space-y-8 only:col-span-full">
          <Introduction project={project} />
          {project.support.map(photo => <Photo key={photo.src} photo={photo} />)}
        </div>
      </div>
      {related && (
        <section aria-labelledby={related.id} className="space-y-7">
          <div className="grid items-center gap-7 md:grid-cols-2 md:gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div className="space-y-6 only:col-span-full">
              <Introduction project={related} related />
              <Quotation project={related} />
            </div>
            {related.cover && <Photo photo={related.cover} />}
          </div>
          <Statement project={related} />
        </section>
      )}
    </section>
  );
}

function BackToProjects() {
  return (
    <Link href="/exhibitions#selected-exhibitions" className="inline-block scroll-mt-32 text-[15px] leading-[22px] hover:underline underline-offset-4 lg:scroll-mt-20">
      <span aria-hidden="true">← </span>{exhibitions.projectsTitle}
    </Link>
  );
}

export default async function ProjectPage({ params }: Props) {
  const project = await selectedProject(params);
  return (
    <article className="mx-auto max-w-6xl space-y-6 px-5 pt-7 pb-[42px] leading-relaxed text-neutral-600 min-[681px]:px-6 min-[681px]:pt-[42px] min-[681px]:pb-16">
      <BackToProjects />
      {project.id === "anatomy-of-a-bottle"
        ? <VerticalProject project={project} related={await getProject("table-water")} />
        : <LandscapeProject project={project} />}
      <BackToProjects />
    </article>
  );
}
