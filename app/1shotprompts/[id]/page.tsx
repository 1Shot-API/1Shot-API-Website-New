import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "../../components/Nav";
import { Footer } from "../../components/Footer";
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
    };
  }
  return {
    title: `${prompt.name} | 1Shot Prompts`,
    description:
      prompt.description ||
      `Explore the ${prompt.name} smart contract prompt on 1Shot API.`,
    openGraph: {
      title: `${prompt.name} | 1Shot Prompts`,
      description: prompt.description,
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

  return (
    <>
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
