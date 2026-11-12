import {
  META_DESCRIPTION_MAX,
  sanitizeForMeta,
  truncateAtWordBoundary,
} from "../../lib/meta-description.ts";
import type { DocPage } from "../docs-content";

export { sanitizeForMeta };

export const META_DESCRIPTION_MIN = 120;
export { META_DESCRIPTION_MAX };

function flattenSectionsForMeta(doc: DocPage): string {
  return doc.sections
    .flatMap((s) => [...(s.paragraphs ?? []), ...(s.bullets ?? [])])
    .join(" ");
}

export function docMetaDescription(doc: DocPage): string {
  const text = doc.description.trim() ? sanitizeForMeta(doc.description) : "";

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
