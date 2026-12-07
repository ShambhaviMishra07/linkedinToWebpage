const ALLOWED_HOST = "www.linkedin.com";
const ALLOWED_PATH_PREFIX = "/embed/feed/update/";
const DEFAULT_HEIGHT = 500;

export interface ParsedEmbed {
  id: string;
  embedUrl: string;
  height: number;
}

/**
 * Extracts and validates the iframe src from an official embed snippet.
 * Returns null for anything that is not a LinkedIn post embed URL.
 */
export function parseEmbedCode(raw: string): ParsedEmbed | null {
  const src = raw.match(/\ssrc=["']([^"']+)["']/i)?.[1];
  if (!src) return null;

  try {
    const url = new URL(src);
    const isValid =
      url.protocol === "https:" &&
      url.hostname === ALLOWED_HOST &&
      url.pathname.startsWith(ALLOWED_PATH_PREFIX);
    if (!isValid) return null;

    const id = decodeURIComponent(url.pathname.split("/").filter(Boolean).pop() ?? "");
    if (!id) return null;

    const parsedHeight = Number(raw.match(/\sheight=["']?(\d+)/i)?.[1]);
    const height = parsedHeight > 0 ? parsedHeight : DEFAULT_HEIGHT;

    return { id, embedUrl: url.toString(), height };
  } catch {
    return null;
  }
}