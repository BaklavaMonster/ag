import Image from "next/image";
import Link from "next/link";
import { home } from "../content/home";
import { getArtwork } from "../lib/data";
import { PUBLIC_CATEGORIES } from "../lib/types";

export const dynamic = "force-dynamic";

const heading = "text-3xl lg:text-4xl font-light tracking-tight text-neutral-800";
const action = "inline-block text-xs uppercase tracking-widest text-neutral-700 border-b border-neutral-300 pb-1 hover:border-neutral-900 hover:text-neutral-900";
const prose = "max-w-[68ch] space-y-5 text-base lg:text-lg leading-relaxed text-neutral-600";

export default function Home() {
  const hero = getArtwork(home.heroId);
  const { portrait, enquiries } = home;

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
        <section className="text-center">
          <h2 className="text-[clamp(2.5rem,5vw,4rem)] leading-tight font-light tracking-tight text-neutral-800">
            {home.artist}
          </h2>
          <p className="mt-1 text-base lg:text-lg text-neutral-500">{home.lifespan}</p>
          <p className="max-w-xl mx-auto mt-3 text-base lg:text-lg leading-relaxed text-neutral-600">
            {home.tagline}
          </p>
        </section>

        <section className="grid md:grid-cols-[2fr_3fr] items-center gap-8 lg:gap-20 max-w-6xl mx-auto">
          <figure>
            <Image src={portrait.src} alt={portrait.alt} width={820} height={956} className="w-full h-auto" />
            <figcaption className="mt-2 text-xs text-neutral-500">{portrait.credit}</figcaption>
          </figure>
          <div className={prose}>
            <h2 className={heading}>{home.introductionTitle}</h2>
            {home.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <Link href="/about" className={action}>{home.discover}</Link>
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

        <section className="border-t border-neutral-100 pt-12 grid gap-8 lg:grid-cols-3">
          <h2 className={heading}>{home.exhibitionsTitle}</h2>
          <div className={`${prose} lg:col-span-2`}>
            <ol className="space-y-6">
              {home.exhibitions.map(({ year, title, venue, location }) => (
                <li key={year} className="flex gap-5 sm:gap-10">
                  <span className="text-neutral-500 tabular-nums">{year}</span>
                  <div>
                    <p className="text-neutral-800">{title}</p>
                    <p className="text-sm mt-1">{venue}, {location}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p>{home.collection}</p>
            <Link href="/about#exhibitions" className={action}>{home.history}</Link>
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
