const SKILLS_OWNER = "1Shot-API";
const SKILLS_REPO = "skills";
const SKILLS_REF = "main";

export const WELL_KNOWN_SKILLS_PREFIX = "/.well-known/skills";
export const WELL_KNOWN_AGENT_SKILLS_PREFIX = "/.well-known/agent-skills";
export const SKILLS_RAW_BASE = `https://raw.githubusercontent.com/${SKILLS_OWNER}/${SKILLS_REPO}/refs/heads/${SKILLS_REF}`;
const SKILLS_CONTENTS_API = `https://api.github.com/repos/${SKILLS_OWNER}/${SKILLS_REPO}/contents`;

type FallbackSkill = {
  slug: string;
  name: string;
  description: string;
};

const FALLBACK_SKILLS: FallbackSkill[] = [
  {
    slug: "public-relayer",
    name: "public-relayer",
    description:
      "Guides coding agents in buliding gas abstraction applications using 1Shot API's public relayer.",
  },
  {
    slug: "1shot-wallet",
    name: "1shot-wallet",
    description:
      "Integrate the 1Shot embedded wallet (OWS Host Layer) with @1shotapi/ows-provider — OWSProxy, EIP-1193, credentials, and configure theming.",
  },
  {
    slug: "1shot-api",
    name: "1shot-api",
    description:
      "Guides coding agents in building TypeScript projects with the 1Shot API SDK for wallets, contracts, delegations, execution, and payments.",
  },
  {
    slug: "ows-branding-layer",
    name: "ows-branding-layer",
    description:
      "Build an Open Wallet Standard (OWS) Branding Layer with @1shotapi/ows-wallet-utils, ows-signer-utils, ows-types, and optional ows-oid4.",
  },
  {
    slug: "webauthn-prf-wallet",
    name: "webauthn-prf-wallet",
    description:
      "Build an iframe-isolated, passkey-derived Ethereum wallet using the WebAuthn PRF extension.",
  },
  {
    slug: "unit-tests",
    name: "unit-tests",
    description:
      "Authors Jest unit tests for TypeScript services using testdouble, neverthrow ResultAsync, and a structured mocks class.",
  },
];

export type PublishedSkill = {
  slug: string;
  name: string;
  description: string;
  path: string;
  sourceUrl: string;
};

type GitHubContentsNode = {
  name: string;
  type: "file" | "dir" | "symlink" | "submodule";
};

type SkillFrontmatter = {
  name?: string;
  description?: string;
};

export function skillPath(slug: string, resourcePath = "SKILL.md"): string {
  return `${WELL_KNOWN_SKILLS_PREFIX}/${slug}/${resourcePath}`;
}

function parseFrontmatter(markdown: string): SkillFrontmatter {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const lines = match[1].split(/\r?\n/);

  const out: SkillFrontmatter = {};
  let activeKey: "name" | "description" | null = null;

  for (const line of lines) {
    const keyMatch = line.match(/^(name|description):\s*(.*)$/);
    if (keyMatch) {
      const key = keyMatch[1] as "name" | "description";
      const value = keyMatch[2].trim();
      out[key] = value ? value : undefined;
      activeKey = key;
      continue;
    }

    if (
      activeKey &&
      /^\s+/.test(line) &&
      typeof out[activeKey] === "string" &&
      out[activeKey]
    ) {
      out[activeKey] = `${out[activeKey]} ${line.trim()}`;
      continue;
    }

    activeKey = null;
  }

  return out;
}

async function listRemoteSkillSlugs(): Promise<string[]> {
  const res = await fetch(SKILLS_CONTENTS_API, {
    headers: { Accept: "application/vnd.github+json" },
    next: { revalidate: 3600 },
  });
  if (!res.ok) {
    throw new Error(`skills directory listing failed: ${res.status}`);
  }

  const nodes = (await res.json()) as GitHubContentsNode[];
  return nodes
    .filter((n) => n.type === "dir" && !n.name.startsWith("."))
    .map((n) => n.name)
    .sort();
}

async function loadSkillFromRaw(slug: string): Promise<PublishedSkill | null> {
  const sourceUrl = `${SKILLS_RAW_BASE}/${slug}/SKILL.md`;
  const res = await fetch(sourceUrl, {
    headers: { Accept: "text/markdown, text/plain;q=0.9, */*;q=0.8" },
    next: { revalidate: 3600 },
  });
  if (!res.ok) return null;

  const markdown = await res.text();
  const metadata = parseFrontmatter(markdown);
  return {
    slug,
    name: metadata.name?.trim() || slug,
    description:
      metadata.description?.trim() || `Skill published by ${SKILLS_OWNER}.`,
    path: skillPath(slug, "SKILL.md"),
    sourceUrl,
  };
}

function fallbackPublishedSkills(): PublishedSkill[] {
  return FALLBACK_SKILLS.map((skill) => ({
    slug: skill.slug,
    name: skill.name,
    description: skill.description,
    path: skillPath(skill.slug, "SKILL.md"),
    sourceUrl: `${SKILLS_RAW_BASE}/${skill.slug}/SKILL.md`,
  }));
}

export async function fetchPublishedSkills(): Promise<PublishedSkill[]> {
  try {
    const slugs = await listRemoteSkillSlugs();
    const loaded = await Promise.all(slugs.map((slug) => loadSkillFromRaw(slug)));
    const skills = loaded.filter((skill): skill is PublishedSkill => Boolean(skill));
    return skills.length ? skills : fallbackPublishedSkills();
  } catch {
    return fallbackPublishedSkills();
  }
}
