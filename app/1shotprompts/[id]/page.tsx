import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Footer } from "../../components/Footer";
import { JsonLd } from "../../components/JsonLd";
import { Nav } from "../../components/Nav";
import {
  enrichFunctions,
  fetchContractAbi,
  fetchPromptById,
} from "../../lib/prompts";
import {
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINK_PREVIEW,
  SOCIAL_LINK_PREVIEW_HEIGHT,
  SOCIAL_LINK_PREVIEW_WIDTH,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";

import { PromptDetail } from "./PromptDetail";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const prompt = await fetchPromptById(id);
  if (!prompt) {
    return {
      title: "Prompt not found | 1Shot Prompts",
      robots: { index: false, follow: false },
    };
  }
  const pagePath = `/1shotprompts/${id}`;
  const listTitle = `1Shot Prompts: ${prompt.name}`;
  const rawDescription =
    prompt.description?.trim() ||
    `Explore the ${prompt.name} smart contract prompt on 1Shot API.`;
  const description = rawDescription
    .replace(/\r?\n/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  /** Contract art is square; use Twitter "summary" (thumbnail + text) instead of a wide hero crop. */
  const hasSquareImage = Boolean(prompt.image);
  const openGraphImages = hasSquareImage
    ? [{ url: absoluteUrl(prompt.image!), alt: prompt.name }]
    : [
        {
          url: absoluteUrl(SOCIAL_LINK_PREVIEW),
          width: SOCIAL_LINK_PREVIEW_WIDTH,
          height: SOCIAL_LINK_PREVIEW_HEIGHT,
          alt: `1Shot Prompts: ${prompt.name}`,
        },
      ];
  const twitterImages = hasSquareImage
    ? [{ url: absoluteUrl(prompt.image!), alt: prompt.name }]
    : [
        {
          url: absoluteUrl(SOCIAL_LINK_PREVIEW),
          alt: `1Shot Prompts: ${prompt.name}`,
        },
      ];

  return {
    title: { absolute: listTitle },
    description,
    alternates: { canonical: pagePath },
    openGraph: {
      title: listTitle,
      description,
      url: absoluteUrl(pagePath),
      type: "article",
      images: openGraphImages,
    },
    twitter: {
      ...TWITTER_CARD_BASE,
      card: hasSquareImage ? "summary" : "summary_large_image",
      title: listTitle,
      description,
      images: twitterImages,
    },
  };
}

export default async function PromptDetailPage({ params }: PageProps) {
  const { id } = await params;
  const prompt = await fetchPromptById(id);
  if (!prompt) {
    notFound();
    return null;
  }

  const abi = await fetchContractAbi(prompt.chain, prompt.contractAddress);
  const enriched = enrichFunctions(prompt.functions ?? [], abi);

  const pagePath = `/1shotprompts/${id}`;
  const listTitle = `1Shot Prompts: ${prompt.name}`;
  const description =
    prompt.description?.trim() ||
    `Explore the ${prompt.name} smart contract prompt on 1Shot API.`;

  const promptJsonLd = {
    "@type": "TechArticle",
    headline: listTitle,
    description,
    url: absoluteUrl(pagePath),
    image: [
      prompt.image
        ? absoluteUrl(prompt.image)
        : absoluteUrl(SOCIAL_LINK_PREVIEW),
    ],
    dateModified: prompt.updatedAt,
    datePublished: prompt.createdAt,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: absoluteUrl(pagePath),
    keywords: prompt.tags?.length ? prompt.tags.join(", ") : undefined,
  };

  const breadcrumbJsonLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "1Shot Prompts",
        item: `${SITE_URL}/1shotprompts`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: prompt.name,
        item: absoluteUrl(pagePath),
      },
    ],
  };

  return (
    <>
      <JsonLd data={[promptJsonLd, breadcrumbJsonLd]} />
      <Nav />
      <main className="pt-20">
        <PromptDetail prompt={{ ...prompt, functions: enriched }} abi={abi} />
      </main>
      <Footer />
    </>
  );
}
