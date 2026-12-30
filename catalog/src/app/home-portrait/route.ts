import { readFile } from "node:fs/promises";
import { home } from "../../content/home";
import { getPortraitPath } from "../../lib/data";

export async function GET() {
  const file = getPortraitPath(home.portrait.filename);
  if (!file) return new Response(null, { status: 404 });

  return new Response(new Uint8Array(await readFile(file)), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
