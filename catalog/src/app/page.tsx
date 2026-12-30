import Image from "next/image";
import Link from "next/link";
import { home } from "../content/home";
import { getArtwork, getPortraitPath } from "../lib/data";
import { PUBLIC_CATEGORIES } from "../lib/types";

export const dynamic = "force-dynamic";

const heading = "text-3xl lg:text-4xl font-light tracking-tight text-neutral-800";
const action = "inline-block text-xs uppercase tracking-widest text-neutral-700 border-b border-neutral-300 pb-1 hover:border-neutral-900 hover:text-neutral-900";
const prose = "max-w-[68ch] space-y-5 text-base lg:text-lg leading-relaxed text-neutral-600";

export default function Home() {
  const hero = getArtwork(home.heroId);
  const { enquiries } = home;
  const portrait = getPortraitPath(home.portrait.filename) ? home.portrait : home.fallbackPortrait;

  return (
    <div id="homepage">
      {hero?.largeImages[0] && (
        <Link
          href={`/artwork/${hero.id}`}
          className="relative block h-[clamp(220px,60vw,320px)] overflow-hidden lg:h-[clamp(350px,29vw,450px)]"
        >
          <Image
            src={hero.largeImages[0]}
            alt={`Detail of ${hero.title}${hero.year ? `, ${hero.year}` : ""}`}
            fill
            loading="eager"
            className="scale-[1.12] object-cover object-[48%_40%] md:object-[50%_38%]"
          />
        </Link>
      )}

      <div className="max-w-[1440px] mx-auto px-6 pt-10 pb-16 lg:pb-24 space-y-16 lg:space-y-24">
        <section className="text-center first:mb-10 lg:first:mb-12">
          <h2 className="text-[clamp(2.5rem,5vw,4rem)] leading-tight font-light tracking-tight text-neutral-800">
            {home.artist}
          </h2>
          <p className="mt-1 text-base lg:text-lg font-bold text-neutral-500">{home.lifespan}</p>
          <p className="max-w-xl mx-auto mt-3 text-base lg:text-lg leading-relaxed text-neutral-600">
            {home.tagline}
          </p>
        </section>

        <section className="grid max-w-6xl mx-auto gap-y-5 lg:grid-cols-[9fr_11fr] lg:gap-x-8 lg:gap-y-2 xl:gap-x-16">
          <figure className="mx-auto w-[90%] max-w-[25rem] lg:contents">
            <Image
              src={portrait.src}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              style={{ aspectRatio: `${portrait.width} / ${portrait.height}` }}
              className="w-full h-auto object-cover object-top lg:self-end"
            />
            {portrait.credit && (
              <figcaption className="mt-2 text-xs text-neutral-500 lg:mt-0 lg:row-start-2">{portrait.credit}</figcaption>
            )}
          </figure>
          <div className="flex flex-col items-start gap-3 text-base text-neutral-600 xl:gap-4 xl:text-lg">
            {home.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <figure className="border-l border-neutral-300 pl-5">
              <blockquote className="text-pretty text-lg font-light italic leading-relaxed text-neutral-800 lg:text-xl">
                {home.quote.text}
              </blockquote>
              <figcaption className="mt-2 text-sm text-neutral-600">
                {home.quote.attribution}
              </figcaption>
            </figure>
            <Link href="/about" className={`${action} mt-auto`}>{home.discover}</Link>
          </div>
        </section>

        <section className="space-y-8 text-center">
          <h2 id="explore-work" className={heading}>{home.exploreTitle}</h2>
          <div
            role="region"
            aria-labelledby="explore-work"
            tabIndex={0}
            className="grid grid-flow-col auto-cols-[calc((100%_-_2rem)/2.3)] gap-4 overflow-x-auto snap-x snap-mandatory sm:auto-cols-[calc((100%_-_3rem)/3.3)] lg:grid-cols-5 lg:gap-8"
          >
            {PUBLIC_CATEGORIES.map((category) => {
              const work = getArtwork(home.categoryArtworkIds[category]);
              return (
                <Link
                  key={category}
                  href={{ pathname: "/works", query: { category } }}
                  className="group min-w-0 snap-start last:snap-end focus-visible:outline-offset-[-2px]"
                >
                  <div className="relative aspect-square">
                    {work?.images[0] && (
                      <Image src={work.images[0]} alt={work.title} fill className="object-contain" />
                    )}
                  </div>
                  <h3 className="mt-4 text-lg font-light text-neutral-800 group-hover:underline underline-offset-4">
                    {category}
                  </h3>
                </Link>
              );
            })}
          </div>
          <Link href="/works" className={action}>{home.viewAll}</Link>
        </section>

        <section aria-labelledby="exhibitions" className="grid gap-5 border-t border-neutral-200 pt-8 lg:grid-cols-3 lg:gap-8">
          <h2 id="exhibitions" className={heading}>{home.exhibitionsTitle}</h2>
          <div className="max-w-[68ch] text-neutral-600 lg:col-span-2 lg:text-lg">
            <ol className="divide-y divide-neutral-100">
              {home.exhibitions.map(({ year, title, venue, location }) => (
                <li key={year} className="grid grid-cols-[5.25rem_1fr] items-start gap-3 py-3 first:pt-0 sm:grid-cols-[7rem_1fr] sm:gap-6">
                  <span className="whitespace-nowrap text-sm leading-6 tabular-nums text-neutral-500 sm:text-base">{year}</span>
                  <div>
                    <p className="text-neutral-800">{title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed">
                      {venue && `${venue} — `}{location}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <Link href={home.history.href} className={`${action} mt-3`}>{home.history.label}</Link>

            <h3 className="mt-6 border-t border-neutral-200 pt-5 text-xl font-light text-neutral-800">
              {home.collectionsTitle}
            </h3>
            <ul className="mt-2">
              {home.collections.map(({ name, artwork, creationYear, sourceUrl }) => (
                <li key={sourceUrl}>
                  <a href={sourceUrl} className="text-neutral-800 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900">
                    {name}
                  </a>
                  <p className="mt-1 text-sm"><cite>{artwork}</cite>, {creationYear}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <section className="bg-[#f8f7f3] px-6 py-16 text-center">
        <div className={`${prose} mx-auto`}>
          <h2 className={heading}>{enquiries.title}</h2>
          <p>{enquiries.text}</p>
          <button type="button" popoverTarget="estate-contact" className={`${action} cursor-pointer`}>
            {enquiries.label}
          </button>
          <div
            id="estate-contact"
            popover="auto"
            role="dialog"
            aria-labelledby="contact-title"
            className="text-sm fixed inset-0 m-auto w-80 max-w-[90vw] border border-neutral-200 bg-white p-6 text-neutral-700 text-left backdrop:bg-black/15"
          >
            <button
              type="button"
              popoverTarget="estate-contact"
              popoverTargetAction="hide"
              aria-label="Close"
              className="absolute right-1 top-1 size-11 cursor-pointer text-xl text-neutral-500 hover:text-neutral-900"
            >
              ×
            </button>
            <h3 id="contact-title" className="pr-6 text-lg font-light">{enquiries.label}</h3>
            <address className="mt-4 not-italic">
              <p>{enquiries.name}</p>
              <a href={`tel:${enquiries.phone}`} className="block w-fit py-2 underline underline-offset-4">
                {enquiries.phone}
              </a>
              <a href={`mailto:${enquiries.email}`} className="block w-fit py-2 underline underline-offset-4">
                {enquiries.email}
              </a>
            </address>
          </div>
        </div>
      </section>
    </div>
  );
}
