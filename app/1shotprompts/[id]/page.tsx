import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "../../components/Nav";
import { Footer } from "../../components/Footer";
import { JsonLd } from "../../components/JsonLd";
import { SITE_NAME, SITE_URL, absoluteUrl } from "../../lib/site";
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
  const title = `${prompt.name} | 1Shot Prompts`;
  const description =
    prompt.description ||
    `Explore the ${prompt.name} smart contract prompt on 1Shot API.`;
  return {
    title,
    description,
    alternates: { canonical: pagePath },
    openGraph: {
      title,
      description,
      url: absoluteUrl(pagePath),
      type: "article",
      images: prompt.image ? [prompt.image] : undefined,
    },
    twitter: {
      title,
      description,
      images: prompt.image ? [prompt.image] : undefined,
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
  const description =
    prompt.description ||
    `Explore the ${prompt.name} smart contract prompt on 1Shot API.`;

  const promptJsonLd = {
    "@type": "TechArticle",
    headline: prompt.name,
    description,
    url: absoluteUrl(pagePath),
    image: prompt.image ? [prompt.image] : undefined,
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
