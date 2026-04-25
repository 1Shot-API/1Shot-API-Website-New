import type { Metadata } from "next";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { JsonLd } from "../components/JsonLd";
import {
  SOCIAL_LINK_PREVIEW,
  SOCIAL_LINK_PREVIEW_HEIGHT,
  SOCIAL_LINK_PREVIEW_WIDTH,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../lib/site";
import { fetchPromptList, fetchTags, PROMPTS_PAGE_SIZE } from "../lib/prompts";
import { PromptsGallery } from "./PromptsGallery";

const PATH = "/1shotprompts";
const TITLE = "1Shot Prompts | Smart Contracts with Context";
const DESCRIPTION =
  "A curated library of annotated smart contracts ready for your AI agents to build, deploy, and interact.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl(PATH),
    type: "website",
    images: [
      {
        url: absoluteUrl(SOCIAL_LINK_PREVIEW),
        width: SOCIAL_LINK_PREVIEW_WIDTH,
        height: SOCIAL_LINK_PREVIEW_HEIGHT,
        alt: TITLE,
      },
    ],
  },
  twitter: {
    ...TWITTER_CARD_BASE,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: absoluteUrl(SOCIAL_LINK_PREVIEW), alt: TITLE }],
  },
};

const COLLECTION_JSONLD = {
  "@type": "CollectionPage",
  name: TITLE,
  description: DESCRIPTION,
  url: absoluteUrl(PATH),
};

export default async function PromptsGalleryPage() {
  const [initialData, tags] = await Promise.all([
    fetchPromptList({ page: 1, pageSize: PROMPTS_PAGE_SIZE }),
    fetchTags(),
  ]);
  const initialPrompts = initialData.response ?? [];
  const initialTotal = initialData.total;

  return (
    <>
      <JsonLd data={COLLECTION_JSONLD} />
      <Nav />
      <main className="pt-20">
        <section className="relative py-24 px-8 overflow-hidden bg-slate-50">
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none opacity-[0.15]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, #94a3b8 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
          <div
            aria-hidden
            className="absolute top-0 right-0 w-[32rem] h-[32rem] bg-cyan-100/40 blur-[120px] rounded-full -mr-48 -mt-48 pointer-events-none"
          />
          <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 text-[#239aaa] font-bold text-xs uppercase tracking-widest mb-6 border border-cyan-100">
              <span className="material-symbols-outlined text-sm">
                auto_awesome
              </span>
              Curated Library
            </div>
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 max-w-4xl">
              1Shot{" "}
              <span className="bg-gradient-to-br from-[#239aaa] to-[#1d7f8d] bg-clip-text text-transparent">
                Prompts
              </span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">
              Smart Contracts with Context. Explore a library of annotated
              smart contracts ready for your AI agents to build, deploy, and
              interact.
            </p>
          </div>
        </section>

        <PromptsGallery
          initialPrompts={initialPrompts}
          initialTotal={initialTotal}
          tagOptions={tags}
        />
      </main>
      <Footer />
    </>
  );
}
