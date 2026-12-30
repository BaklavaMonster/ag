import { notFound } from "next/navigation";
import { getArtwork } from "../../../lib/data";
import { home } from "../../../content/home";
import ArtworkDetail from "../../../components/ArtworkDetail";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const artwork = getArtwork(id);
  if (!artwork) return { title: "Not Found" };

  return {
    title: `${artwork.title} — Andie Grande`,
    description: artwork.description.slice(0, 160),
    openGraph: {
      title: `${artwork.title} — Andie Grande`,
      description: artwork.description.slice(0, 160),
      images: artwork.images[0] ? [artwork.images[0]] : [],
    },
  };
}

export default async function ArtworkPage({ params }: Props) {
  const { id } = await params;
  const artwork = getArtwork(id);

  if (!artwork) {
    notFound();
  }

  const subject = `Enquiry — ${home.artist}, ${artwork.title} AG-${artwork.id}`;
  const enquiryHref = `mailto:${home.enquiries.email}?subject=${encodeURIComponent(subject)}`;

  return <ArtworkDetail artwork={artwork} enquiryHref={enquiryHref} />;
}
