export const META_DESCRIPTION_MAX = 160;

export function sanitizeForMeta(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function truncateAtWordBoundary(
  text: string,
  max: number = META_DESCRIPTION_MAX,
): string {
  if (text.length <= max) return text;
  const slice = text.slice(0, max - 1);
  const lastSpace = slice.lastIndexOf(" ");
  if (lastSpace > max * 0.6) {
    return `${slice.slice(0, lastSpace)}…`;
  }
  return `${slice}…`;
}

/** Truncate plain marketing copy for HTML meta description tags. */
export function pageMetaDescription(text: string): string {
  const clean = sanitizeForMeta(text);
  if (clean.length <= META_DESCRIPTION_MAX) return clean;
  return truncateAtWordBoundary(clean, META_DESCRIPTION_MAX);
}
