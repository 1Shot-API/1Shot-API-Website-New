import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "../../components/Nav";
import { Footer } from "../../components/Footer";
import { Icon } from "../../components/Icon";
import { JsonLd } from "../../components/JsonLd";
import { OpenApiRenderer } from "../components/OpenApiRenderer";
import { SITE_NAME, SITE_URL, TWITTER_CARD_BASE, absoluteUrl } from "../../lib/site";
import { DOC_NAV_GROUPS, DOC_PAGES, type DocPage } from "../docs-content";

function toDocPath(slug?: string[]): string {
  if (!slug || !slug.length) return "/docs";
  return `/docs/${slug.join("/")}`;
}

function getDoc(path: string): DocPage | undefined {
  return DOC_PAGES[path];
}

type RouteParams = {
  params: Promise<{ slug?: string[] }>;
};

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { slug } = await params;
  const path = toDocPath(slug);
  const doc = getDoc(path);
  if (!doc) {
    return { title: "Not found", robots: { index: false, follow: false } };
  }

  const title = `${doc.title} | 1Shot Docs`;
  return {
    title,
    description: doc.description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: doc.description,
      url: absoluteUrl(path),
      type: "article",
      siteName: SITE_NAME,
    },
    twitter: {
      ...TWITTER_CARD_BASE,
      title,
      description: doc.description,
    },
  };
}

export default async function DocsPage({ params }: RouteParams) {
  const { slug } = await params;
  const path = toDocPath(slug);
  const doc = getDoc(path);
  if (!doc) notFound();
  const isDevPlatformSpecPage = path === "/docs/api-reference/dev-platform";
  const isDocsHome = path === "/docs";

  const articleJsonLd = {
    "@type": "TechArticle",
    headline: doc.title,
    description: doc.description,
    url: absoluteUrl(path),
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: absoluteUrl("/favicon.svg") },
    },
    mainEntityOfPage: absoluteUrl(path),
    articleSection: doc.category,
    inLanguage: "en-US",
  };

  const breadcrumbJsonLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Docs", item: `${SITE_URL}/docs` },
      { "@type": "ListItem", position: 3, name: doc.title, item: absoluteUrl(path) },
    ],
  };

  const docsNav = (
    <nav className="space-y-5">
      {DOC_NAV_GROUPS.map((group) => (
        group.links.length === 1 ? (
          <div key={group.title}>
            {group.links.map((link) => {
              const active = link.href === path;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block rounded-md px-2.5 py-1.5 text-sm transition-colors ${
                    active
                      ? "bg-[#239aaa] text-white font-semibold"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        ) : (
          <details
            key={group.title}
            open={group.links.some((link) => link.href === path)}
            className="group"
          >
            <summary className="cursor-pointer list-none flex items-center justify-between rounded-md px-1 py-1.5 hover:bg-slate-100">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {group.title}
              </h3>
              <span className="material-symbols-outlined text-[16px] text-slate-400">
                expand_more
              </span>
            </summary>
            <ul className="space-y-1 mt-1.5">
              {group.links.map((link) => {
                const active = link.href === path;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`block rounded-md px-2.5 py-1.5 text-sm transition-colors ${
                        active
                          ? "bg-[#239aaa] text-white font-semibold"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </details>
        )
      ))}
    </nav>
  );

  return (
    <>
      <JsonLd data={[articleJsonLd, breadcrumbJsonLd]} />
      <Nav />
      <main className="pt-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-16 grid lg:grid-cols-[260px_1fr] gap-10">
          <details className="lg:hidden rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <summary className="cursor-pointer list-none flex items-center justify-between">
              <span className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa]">
                Docs Navigation
              </span>
              <span className="material-symbols-outlined text-slate-500">expand_more</span>
            </summary>
            <div className="mt-4 border-t border-slate-200 pt-4">{docsNav}</div>
          </details>

          <aside className="hidden lg:block lg:sticky lg:top-24 self-start h-fit rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
            <h2 className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-4">
              Docs
            </h2>
            {docsNav}
          </aside>

          <article className="max-w-3xl min-w-0">
            <header className="mb-9 border-b border-slate-200 pb-7">
              <p className="text-[10px] font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
                {doc.category}
              </p>
              <h1 className="font-headline text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3 leading-tight">
                {doc.title}
              </h1>
              <p className="text-slate-600 text-lg leading-relaxed">{doc.description}</p>
            </header>

            <div className="space-y-8 text-slate-700 leading-relaxed">
              {isDocsHome ? (
                <>
                  <section className="space-y-4">
                    <h2 className="font-headline text-2xl font-bold text-slate-900">
                      Choose your path
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Link
                        href="/docs/quickstarts/passkey-wallet-prf"
                        className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-cyan-200 hover:shadow-sm transition-all"
                      >
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-50 text-[#239aaa] mb-4">
                          <Icon name="fingerprint" className="text-[20px]" />
                        </div>
                        <h3 className="font-headline text-lg font-bold text-slate-900 mb-2">
                          Build an embedded wallet
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-3">
                          Start with a passkey-native wallet flow using WebAuthn PRF and iframe
                          isolation patterns.
                        </p>
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#239aaa]">
                          Open path
                          <Icon
                            name="arrow_forward"
                            className="text-base group-hover:translate-x-0.5 transition-transform"
                          />
                        </span>
                      </Link>

                      <Link
                        href="/docs/relayer/get-started/overview"
                        className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-cyan-200 hover:shadow-sm transition-all"
                      >
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-50 text-[#239aaa] mb-4">
                          <Icon name="local_gas_station" className="text-[20px]" />
                        </div>
                        <h3 className="font-headline text-lg font-bold text-slate-900 mb-2">
                          Sponsor gas (public relayer)
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-3">
                          Integrate the permissionless relayer with EIP-7702/7715 permission
                          contexts.
                        </p>
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#239aaa]">
                          Open path
                          <Icon
                            name="arrow_forward"
                            className="text-base group-hover:translate-x-0.5 transition-transform"
                          />
                        </span>
                      </Link>

                      <Link
                        href="/docs/tutorials/agent-permission-execution"
                        className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-cyan-200 hover:shadow-sm transition-all sm:col-span-2"
                      >
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-50 text-[#239aaa] mb-4">
                          <Icon name="smart_toy" className="text-[20px]" />
                        </div>
                        <h3 className="font-headline text-lg font-bold text-slate-900 mb-2">
                          Build an agent wallet with Conduit
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-3">
                          Build bounded agent execution flows with signed permissions and
                          non-custodial controls.
                        </p>
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#239aaa]">
                          Open path
                          <Icon
                            name="arrow_forward"
                            className="text-base group-hover:translate-x-0.5 transition-transform"
                          />
                        </span>
                      </Link>
                    </div>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-2xl font-bold text-slate-900">
                      Quick links
                    </h2>
                    <div className="grid sm:grid-cols-3 gap-3">
                      {[
                        {
                          label: "API reference",
                          href: "/docs/api-reference/dev-platform",
                          icon: "api",
                        },
                        {
                          label: "Skills",
                          href: "/docs/skills",
                          icon: "build",
                        },
                        {
                          label: "Quickstarts",
                          href: "/docs/quickstarts/passkey-wallet-prf",
                          icon: "rocket_launch",
                        },
                      ].map((quickLink) => (
                        <Link
                          key={quickLink.label}
                          href={quickLink.href}
                          className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 hover:bg-white hover:border-cyan-200 transition-colors"
                        >
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-50 text-[#239aaa] mb-2">
                            <Icon name={quickLink.icon} className="text-[18px]" />
                          </span>
                          <div className="text-sm font-semibold text-slate-800">
                            {quickLink.label}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </section>

                </>
              ) : null}

              {isDevPlatformSpecPage ? (
                <section className="space-y-4">
                  <div className="rounded-xl border border-cyan-200 bg-cyan-50 px-4 py-3 text-sm text-cyan-900 flex flex-wrap items-center justify-between gap-2">
                    <span>
                      Rendering live from <code>/openapi/m2mGatewaySpec.yaml</code>
                    </span>
                    <a
                      href="/openapi/m2mGatewaySpec.yaml"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#1d7f8d] hover:underline"
                    >
                      View raw YAML
                    </a>
                  </div>
                  <OpenApiRenderer specUrl="/openapi/m2mGatewaySpec.yaml" />
                </section>
              ) : null}

              {!isDocsHome ? (
                <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                  Draft documentation scaffold. Replace placeholder sections with production
                  content, code examples, and finalized API details.
                </div>
              ) : null}

              {doc.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2 className="font-headline text-xl font-bold text-slate-900">
                    {section.heading}
                  </h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets?.length ? (
                    <ul className="list-disc pl-6 space-y-1 marker:text-[#239aaa]">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}

