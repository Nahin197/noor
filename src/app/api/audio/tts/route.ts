import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth/session";

const MAX_TEXT_LENGTH = 1200;
const CHUNK_MAX_LENGTH = 180;

function sanitizeArabicForSpeech(input: string): string {
  return input
    .replace(/[۝•]/g, "، ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_TEXT_LENGTH);
}

function splitSpeechChunks(text: string): string[] {
  if (text.length <= CHUNK_MAX_LENGTH) return [text];

  const chunks: string[] = [];
  let remaining = text;

  while (remaining.length > CHUNK_MAX_LENGTH) {
    let splitAt = -1;
    const slice = remaining.slice(0, CHUNK_MAX_LENGTH);

    for (const sep of ["،", "؛", ".", " "]) {
      const idx = slice.lastIndexOf(sep);
      if (idx > 40) {
        splitAt = idx + 1;
        break;
      }
    }

    if (splitAt === -1) {
      splitAt = CHUNK_MAX_LENGTH;
    }

    const part = remaining.slice(0, splitAt).trim();
    if (part) chunks.push(part);
    remaining = remaining.slice(splitAt).trim();
  }

  if (remaining) chunks.push(remaining);
  return chunks;
}

async function fetchTtsChunk(chunk: string): Promise<Uint8Array> {
  const upstreamUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=ar&client=tw-ob&q=${encodeURIComponent(
    chunk
  )}`;
  const res = await fetch(upstreamUrl, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      Referer: "https://translate.google.com/",
    },
    next: { revalidate: 604800 },
  });

  if (!res.ok) {
    throw new Error(`TTS upstream failed with status ${res.status}`);
  }

  const buffer = await res.arrayBuffer();
  return new Uint8Array(buffer);
}

export async function GET(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const rawText = searchParams.get("text") ?? "";
  const cleanText = sanitizeArabicForSpeech(rawText);

  if (!cleanText) {
    return NextResponse.json(
      { error: "Missing Arabic text parameter." },
      { status: 400 }
    );
  }

  try {
    const chunks = splitSpeechChunks(cleanText);
    const buffers = await Promise.all(chunks.map(fetchTtsChunk));

    const totalLength = buffers.reduce((sum, b) => sum + b.byteLength, 0);
    const merged = new Uint8Array(totalLength);
    let offset = 0;
    for (const buf of buffers) {
      merged.set(buf, offset);
      offset += buf.byteLength;
    }

    const rangeHeader = request.headers.get("range");
    if (rangeHeader) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
      if (match) {
        const start = match[1] ? Number.parseInt(match[1], 10) : 0;
        const end = match[2]
          ? Math.min(Number.parseInt(match[2], 10), totalLength - 1)
          : totalLength - 1;

        if (
          Number.isFinite(start) &&
          Number.isFinite(end) &&
          start >= 0 &&
          start <= end &&
          start < totalLength
        ) {
          const sliced = merged.slice(start, end + 1);
          return new Response(sliced, {
            status: 206,
            headers: {
              "Content-Type": "audio/mpeg",
              "Content-Length": String(sliced.byteLength),
              "Content-Range": `bytes ${start}-${end}/${totalLength}`,
              "Accept-Ranges": "bytes",
              "Cache-Control": "private, max-age=604800",
            },
          });
        }
      }
    }

    return new Response(merged, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": String(totalLength),
        "Accept-Ranges": "bytes",
        "Cache-Control": "private, max-age=604800",
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not synthesize Arabic audio.",
      },
      { status: 502 }
    );
  }
}
