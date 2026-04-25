import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "../../components/Nav";
import { Footer } from "../../components/Footer";
import { JsonLd } from "../../components/JsonLd";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from "../../lib/site";
import {
  enrichFunctions,
  fetchContractAbi,
  fetchPromptById,
} from "../../lib/prompts";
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
  const previewImage = prompt.image
    ? absoluteUrl(prompt.image)
    : absoluteUrl(DEFAULT_OG_IMAGE);
  const imageAlt = prompt.image ? prompt.name : DEFAULT_OG_IMAGE_ALT;

  return {
    title: { absolute: listTitle },
    description,
    alternates: { canonical: pagePath },
    openGraph: {
      title: listTitle,
      description,
      url: absoluteUrl(pagePath),
      type: "article",
      images: [{ url: previewImage, alt: imageAlt }],
    },
    twitter: {
      title: listTitle,
      description,
      images: [{ url: previewImage, alt: imageAlt }],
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
        : absoluteUrl(DEFAULT_OG_IMAGE),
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
      { "@type": "ListItem", position: 2, name: "1Shot Prompts", item: `${SITE_URL}/1shotprompts` },
      { "@type": "ListItem", position: 3, name: prompt.name, item: absoluteUrl(pagePath) },
    ],
  };

  return (
    <>
      <JsonLd data={[promptJsonLd, breadcrumbJsonLd]} />
      <Nav />
      <main className="pt-20">
        <PromptDetail
          prompt={{ ...prompt, functions: enriched }}
          abi={abi}
        />
      </main>
      <Footer />
    </>
  );
}
