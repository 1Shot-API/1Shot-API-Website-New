import { Icon } from "./Icon";

type Feature = {
  id:
    | "account-abstraction"
    | "smart-contract-skills"
    | "mev-protection"
    | "relayer-keys"
    | "analytics";
  title: string;
  body: string;
  wide?: boolean;
};

const features: Feature[] = [
  {
    id: "account-abstraction",
    title: "Account Abstraction",
    body: "Native EIP-7702 and EIP-7710 support for gasless transactions and delegated transaction execution. Built-in permission context storage.",
  },
  {
    id: "smart-contract-skills",
    title: "Smart Contract Skills",
    body: "Curated prompts allow agentic coding tools to build with smart contracts across a variety of blockchains while minimizing token usage and guessing solutions.",
    wide: true,
  },
  {
    id: "mev-protection",
    title: "Built-in MEV Protection",
    body: "Transactions are automatically routed through the optimal MEV-protected RPC providers.",
  },
  {
    id: "relayer-keys",
    title: "Relayer Key Management",
    body: "1Shot API relayer keys are hosted in Google KMS and provide low-latency transaction relaying for your user and agent-facing applications.",
  },
  {
    id: "analytics",
    title: "Real-time Analytics",
    body: "Full historical visibility into your function calls, gas usage, and transaction status.",
  },
];

export function FeatureGrid() {
  return (
    <section
      id="features"
      className="py-16 md:py-24 px-5 sm:px-8 bg-white border-b border-slate-100"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mx-auto mb-10 md:mb-14 text-center">
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 tracking-tight leading-tight mb-4">
            Engineered for Performance
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            The full-stack platform for building sovereign agents, smart wallets,
            neobanks, and unstoppable money flows.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {features.map((feature) => (
            <article
              key={feature.id}
              className={`flex min-h-[340px] flex-col overflow-hidden rounded-2xl border border-[#239aaa] bg-[#eef8f9] px-6 pt-7 pb-0 sm:min-h-[360px] sm:px-8 sm:pt-8${
                feature.wide ? " sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <h3 className="font-headline text-xl font-semibold text-slate-900 mb-2">
                {feature.title}
              </h3>
              <p
                className={`text-slate-600 text-sm md:text-[15px] leading-relaxed${
                  feature.wide ? " max-w-2xl" : " max-w-md"
                }`}
              >
                {feature.body}
              </p>
              <div
                className="relative mt-auto flex flex-1 items-end justify-center pt-8 pb-0"
                aria-hidden
              >
                <div className="w-full translate-y-3 sm:translate-y-4">
                  <FeatureVisual id={feature.id} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureVisual({ id }: { id: Feature["id"] }) {
  switch (id) {
    case "account-abstraction":
      return (
        <div className="relative mx-auto w-full max-w-[280px]">
          <div className="rounded-2xl bg-white p-4 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5">
            <div className="mb-3 text-[11px] font-medium text-slate-500">
              Gasless + delegated execution
            </div>
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-center text-[11px] font-semibold text-slate-800">
                EOA
              </div>
              <span className="text-[#239aaa] text-xs font-bold">→</span>
              <div className="rounded-xl border-2 border-[#239aaa] bg-[#e8f6f8] px-2.5 py-2 text-center text-[10px] font-bold leading-tight text-[#1d7f8d]">
                7702 + 7710
              </div>
            </div>
            <div className="mt-3 rounded-xl bg-emerald-50 px-3 py-2 text-center text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-100">
              Permission context stored
            </div>
          </div>
        </div>
      );

    case "smart-contract-skills":
      return (
        <div className="relative mx-auto w-full max-w-[300px]">
          <div className="overflow-hidden rounded-2xl bg-white shadow-[0_12px_40px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5">
            <div className="flex items-center gap-1.5 border-b border-slate-100 px-3.5 py-2.5">
              <span className="h-2 w-2 rounded-full bg-slate-200" />
              <span className="h-2 w-2 rounded-full bg-slate-200" />
              <span className="h-2 w-2 rounded-full bg-slate-200" />
              <span className="ml-2 text-[10px] font-medium text-slate-400">
                agent skill
              </span>
            </div>
            <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[11px] leading-5 sm:text-[12px]">
              <code>
                <span className="text-slate-400">prompt </span>
                <span className="text-[#c2410c]">{"{"}</span>
                {"\n"}
                <span className="text-slate-800">{'  "chain": '}</span>
                <span className="text-[#b45309]">&quot;base&quot;</span>
                <span className="text-slate-800">,</span>
                {"\n"}
                <span className="text-slate-800">{'  "contract": '}</span>
                <span className="text-[#b45309]">&quot;ERC20&quot;</span>
                {"\n"}
                <span className="text-[#c2410c]">{"}"}</span>
              </code>
            </pre>
          </div>
        </div>
      );

    case "mev-protection":
      return (
        <div className="relative mx-auto w-full max-w-[280px]">
          <div className="rounded-2xl bg-white p-4 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[11px] font-medium text-slate-500">
                Transaction route
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wide text-[#239aaa]">
                Protected
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5">
                <span className="text-[11px] text-slate-500">Public mempool</span>
                <Icon name="block" className="text-[16px] text-rose-500" />
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#e8f6f8] px-3 py-2.5 ring-1 ring-[#239aaa]/25">
                <span className="text-[11px] text-slate-500">MEV-safe RPC</span>
                <Icon name="check_circle" className="text-[16px] text-[#239aaa]" />
              </div>
            </div>
          </div>
        </div>
      );

    case "relayer-keys":
      return (
        <div className="relative mx-auto w-full max-w-[280px]">
          <div className="rounded-2xl bg-white p-4 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[11px] font-medium text-slate-500">
                Relayer signing
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wide text-[#239aaa]">
                KMS
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5">
                <span className="text-[11px] text-slate-500">Key material</span>
                <span className="text-sm font-semibold text-slate-900">
                  Isolated
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#e8f6f8] px-3 py-2.5 ring-1 ring-[#239aaa]/25">
                <span className="text-[11px] text-slate-500">Latency</span>
                <span className="text-sm font-semibold text-slate-900">
                  Low
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    case "analytics":
      return (
        <div className="relative mx-auto w-full max-w-[280px]">
          <div className="rounded-2xl bg-white p-4 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5">
            <div className="mb-3 text-[11px] font-medium text-slate-500">
              Live transaction feed
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                <span className="text-[11px] font-semibold text-slate-800">
                  relayer_send7710
                </span>
                <span className="text-[10px] font-bold text-emerald-600">
                  confirmed
                </span>
              </div>
              <div className="flex items-end justify-between gap-1.5 px-1 pt-1">
                {[40, 65, 52, 78, 60].map((h, i) => (
                  <div
                    key={i}
                    className="w-full rounded-sm bg-[#239aaa]/20"
                    style={{ height: `${h}px` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      );
  }
}
