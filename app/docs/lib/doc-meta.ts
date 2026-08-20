import type { DocPage } from "../docs-content";

export const META_DESCRIPTION_MIN = 120;
export const META_DESCRIPTION_MAX = 160;

export function sanitizeForMeta(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function flattenSectionsForMeta(doc: DocPage): string {
  return doc.sections
    .flatMap((s) => [...(s.paragraphs ?? []), ...(s.bullets ?? [])])
    .join(" ");
}

export function truncateAtWordBoundary(text: string, max: number): string {
  if (text.length <= max) return text;
  const slice = text.slice(0, max - 1);
  const lastSpace = slice.lastIndexOf(" ");
  if (lastSpace > max * 0.6) {
    return `${slice.slice(0, lastSpace)}…`;
  }
  return `${slice}…`;
}

export function docMetaDescription(doc: DocPage): string {
  let text = doc.description.trim() ? sanitizeForMeta(doc.description) : "";

  if (text.length > META_DESCRIPTION_MAX) {
    return truncateAtWordBoundary(text, META_DESCRIPTION_MAX);
  }

  if (text.length >= META_DESCRIPTION_MIN) {
    return text;
  }

  const flattened = sanitizeForMeta(flattenSectionsForMeta(doc));

  if (flattened.length >= META_DESCRIPTION_MIN) {
    return flattened.length > META_DESCRIPTION_MAX
      ? truncateAtWordBoundary(flattened, META_DESCRIPTION_MAX)
      : flattened;
  }

  const best = [text, flattened]
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)[0];

  if (best) {
    return best.length > META_DESCRIPTION_MAX
      ? truncateAtWordBoundary(best, META_DESCRIPTION_MAX)
      : best;
  }

  return doc.title;
}
