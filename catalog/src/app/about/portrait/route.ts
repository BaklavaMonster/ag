import sharp from "sharp";
import { studioPortrait } from "../../../content/artist";
import { getStudioPortraitPath } from "../../../lib/data";

export async function GET() {
  const file = getStudioPortraitPath();
  if (!file) return new Response(null, { status: 404 });

  const portrait = await sharp(file)
    .extract(studioPortrait.crop)
    .resize(studioPortrait.width, studioPortrait.height)
    .jpeg({ quality: 90 })
    .toBuffer();

  return new Response(new Uint8Array(portrait), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
