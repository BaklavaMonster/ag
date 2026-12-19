import fs from "fs";
import path from "path";
import { getDataDir } from "../../../lib/data";

export const dynamic = "force-dynamic";

const CONTENT_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await params;
  const [folder, ...rest] = segments;

  // Only image folders are exposed, never cards/.
  if ((folder !== "small" && folder !== "large") || rest.length === 0) {
    return new Response("Not found", { status: 404 });
  }

  const root = path.resolve(getDataDir(), "pictures", folder);
  const file = path.resolve(root, ...rest);
  const type = CONTENT_TYPES[path.extname(file).toLowerCase()];
  if (!type || !file.startsWith(root + path.sep) || !fs.existsSync(file)) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(new Uint8Array(fs.readFileSync(file)), {
    headers: {
      "Content-Type": type,
      "Cache-Control": "public, max-age=86400",
    },
  });
}
