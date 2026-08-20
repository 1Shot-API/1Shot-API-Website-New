import {
  buildHomepageMarkdown,
  HOME_ARCHITECTURE_TRUST_POINTS,
  HOME_BENEFITS_HEADING,
  HOME_JOURNEY_EYEBROW,
  HOME_JOURNEY_HEADING,
  HOME_OKX_EYEBROW,
  HOME_OKX_SECTION_HEADING,
  HOME_OWS_PROXY_CODE_SAMPLE,
  HOME_TECH_EYEBROW,
  HOME_TECH_HEADING,
  HOME_USE_CASES_HEADING,
} from "../app/lib/markdown/home-page-content.ts";
import { absoluteUrl } from "../app/lib/site.ts";

function assert(condition: boolean, message: string): void {
  if (!condition) {
    console.error(message);
    process.exitCode = 1;
  }
}

const markdown = buildHomepageMarkdown();

const removedStrings = [
  "Infrastructure powering OKX Wallet's Gas Station",
  "Plug the 1Shot MCP into your coding agent",
  "First-class support for EIP-7702 and EIP-7710",
  "Customer story",
] as const;

for (const text of removedStrings) {
  assert(
    !markdown.includes(text),
    `Homepage markdown still contains removed content: ${text}`,
  );
}

const requiredStrings = [
  HOME_JOURNEY_EYEBROW,
  HOME_JOURNEY_HEADING,
  HOME_BENEFITS_HEADING,
  HOME_OKX_EYEBROW,
  HOME_OKX_SECTION_HEADING,
  HOME_USE_CASES_HEADING,
  HOME_TECH_EYEBROW,
  HOME_TECH_HEADING,
  HOME_OWS_PROXY_CODE_SAMPLE,
  "## Discover",
] as const;

for (const text of requiredStrings) {
  assert(
    markdown.includes(text),
    `Homepage markdown missing required content: ${text}`,
  );
}

const gasAbstractionPoint = HOME_ARCHITECTURE_TRUST_POINTS[2];
assert(
  "href" in gasAbstractionPoint,
  "Gas abstraction trust point must include href for markdown link check",
);
assert(
  markdown.includes(
    `[${gasAbstractionPoint.title}](${absoluteUrl(gasAbstractionPoint.href)})`,
  ),
  "Homepage markdown must link the gas abstraction architecture trust point",
);

assert(
  markdown.includes("Relayer keys protected by Google Cloud KMS"),
  "Homepage markdown must nest KMS evidence under the gas abstraction point",
);

if (process.exitCode === 1) {
  console.error("Homepage markdown alignment check failed.");
  process.exit(1);
}

console.log("Homepage markdown alignment OK.");
