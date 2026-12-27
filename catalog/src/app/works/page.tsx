import { getArtworks } from "../../lib/data";
import Gallery from "../../components/Gallery";

export const dynamic = "force-dynamic";

export default function Works() {
  const artworks = getArtworks();

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Hero */}
      <div className="mb-16 max-w-2xl">
        <h2 className="text-3xl font-light tracking-tight text-neutral-800 mb-3">
          Andie Grande
        </h2>
        <p className="text-sm text-neutral-400 leading-relaxed">
          1953 – 2024 &nbsp;·&nbsp; Fibre art, painting, sculpture
        </p>
      </div>

      <Gallery artworks={artworks} />
    </div>
  );
}
