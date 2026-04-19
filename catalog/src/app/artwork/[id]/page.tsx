import { notFound } from "next/navigation";
import { getArtwork, getArtworks } from "../../../lib/data";
import ArtworkDetail from "../../../components/ArtworkDetail";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const artworks = getArtworks();
  return artworks.map((a) => ({ id: a.id }));
}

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

  return <ArtworkDetail artwork={artwork} />;
}
