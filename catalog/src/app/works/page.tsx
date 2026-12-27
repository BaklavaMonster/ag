import { getArtworks } from "../../lib/data";
import Gallery from "../../components/Gallery";

export const dynamic = "force-dynamic";

export default function Works() {
  const artworks = getArtworks();

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <Gallery artworks={artworks} />
    </div>
  );
}
