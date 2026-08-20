import {
  DOC_PAGES,
  DOC_PATHS,
  type DocPage,
} from "../app/docs/docs-content.ts";
import {
  docMetaDescription,
  META_DESCRIPTION_MAX,
  META_DESCRIPTION_MIN,
  sanitizeForMeta,
} from "../app/docs/lib/doc-meta.ts";

const MARKDOWN_LINK_PATTERN = /\[([^\]]+)\]\([^)]+\)/;

function assert(condition: boolean, message: string): void {
  if (!condition) {
    console.error(message);
    process.exitCode = 1;
  }
}

for (const path of DOC_PATHS) {
  const doc = DOC_PAGES[path] as DocPage;

  if (doc.draft) {
    continue;
  }

  assert(
    !MARKDOWN_LINK_PATTERN.test(doc.description),
    `[${path}] description contains markdown link syntax`,
  );

  const meta = docMetaDescription(doc);
  const len = meta.length;

  assert(
    len >= META_DESCRIPTION_MIN && len <= META_DESCRIPTION_MAX,
    `[${path}] meta description length ${len} (expected ${META_DESCRIPTION_MIN}-${META_DESCRIPTION_MAX}): ${meta}`,
  );

  assert(
    meta === sanitizeForMeta(meta),
    `[${path}] meta description contains unsanitized markdown`,
  );
}

for (const path of DOC_PATHS) {
  const doc = DOC_PAGES[path] as DocPage;
  const hasDraftMarker = doc.sections.some(
    (section) => section.heading === "Draft content to add",
  );

  if (hasDraftMarker) {
    assert(
      doc.draft === true,
      `[${path}] has "Draft content to add" but draft flag is not set`,
    );
  }
}

if (process.exitCode === 1) {
  console.error("Doc meta description check failed.");
  process.exit(1);
}

console.log(
  `Doc meta descriptions OK (${DOC_PATHS.filter((p) => !DOC_PAGES[p]?.draft).length} indexable pages).`,
);
