import { renderNoorIconImage } from "@/lib/pwa/icon-image";

const ALLOWED_SIZES = new Set([192, 512]);

export async function GET(
  request: Request,
  context: { params: Promise<{ size: string }> }
) {
  const { size } = await context.params;
  const parsed = Number.parseInt(size, 10);
  const dimension = ALLOWED_SIZES.has(parsed) ? parsed : 192;
  const maskable = new URL(request.url).searchParams.get("maskable") === "1";

  const image = renderNoorIconImage(dimension, { maskable });
  image.headers.set("Cache-Control", "public, max-age=31536000, immutable");
  return image;
}
