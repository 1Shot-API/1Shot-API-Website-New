import { Icon } from "./Icon";
import { PermissionsCard } from "./HeroCards";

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
  comingSoon?: boolean;
};

const features: Feature[] = [
  {
    id: "account-abstraction",
    title: "Account Abstraction",
    body: "Native EIP-7702 and EIP-7710 support for gasless transactions and delegated transaction execution. Built-in permission context storage.",
  },
  {
    id: "smart-contract-skills",
    title: "0 Fee On-Ramping",
    body: "Let your users on-ramp from fiat to USDC with 0 fees via Circle. Built directly into the 1Shot embedded wallet, no separate developer account needed.",
    wide: true,
    comingSoon: true,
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

const FEATURE_GRADIENT_CLASS: Record<Feature["id"], string> = {
  "account-abstraction": "use-case-hero-gradient",
  "smart-contract-skills": "use-case-automate-gradient",
  "mev-protection": "use-case-identity-gradient",
  "relayer-keys": "feature-gradient-relayer",
  analytics: "feature-gradient-analytics",
};

const COMPACT_FEATURE_IDS = new Set<Feature["id"]>([
  "mev-protection",
  "relayer-keys",
  "analytics",
]);

function isCompactFeature(id: Feature["id"]): boolean {
  return COMPACT_FEATURE_IDS.has(id);
}

export function FeatureGrid() {
  return (
    <section
      id="features"
      className="py-14 md:py-20 px-5 sm:px-8 bg-white border-b border-slate-100"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mx-auto mb-8 md:mb-10 text-center">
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
              className={`flex flex-col overflow-hidden rounded-2xl border border-[#239aaa] px-6 pt-7 sm:px-8 sm:pt-8 ${FEATURE_GRADIENT_CLASS[feature.id]}${
                isCompactFeature(feature.id)
                  ? " min-h-[272px] sm:min-h-[288px]"
                  : " min-h-[340px] sm:min-h-[360px]"
              }${feature.wide ? " sm:col-span-2 lg:col-span-2" : ""}${
                isCompactFeature(feature.id) ? " pb-5 sm:pb-6" : " pb-0"
              }`}
            >
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <h3 className="font-headline text-xl font-semibold text-slate-900">
                  {feature.title}
                </h3>
                {feature.comingSoon ? (
                  <span className="inline-flex items-center rounded-full border border-slate-200 bg-white/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-600">
                    Coming soon
                  </span>
                ) : null}
              </div>
              <p
                className={`text-slate-600 text-sm md:text-[15px] leading-relaxed${
                  feature.wide ? " max-w-2xl" : " max-w-md"
                }`}
              >
                {feature.body}
              </p>
              <div
                className={
                  feature.id === "relayer-keys" ||
                  feature.id === "smart-contract-skills"
                    ? "relative mt-4 flex flex-1 items-center justify-center sm:mt-5"
                    : isCompactFeature(feature.id)
                      ? "relative mt-4 flex items-end justify-center sm:mt-5"
                      : "relative mt-auto flex flex-1 items-end justify-center pt-8 pb-0"
                }
                aria-hidden
              >
                {feature.id === "relayer-keys" ||
                feature.id === "smart-contract-skills" ? (
                  <FeatureVisual id={feature.id} />
                ) : isCompactFeature(feature.id) ? (
                  <div className="w-full">
                    <FeatureVisual id={feature.id} />
                  </div>
                ) : (
                  <div className="w-full translate-y-3 sm:translate-y-4">
                    <FeatureVisual id={feature.id} />
                  </div>
                )}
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
          <PermissionsCard compact />
        </div>
      );

    case "smart-contract-skills":
      return (
        <div className="mx-auto flex w-full max-w-2xl flex-wrap items-center justify-center gap-4 py-2 sm:gap-5 md:gap-6">
          <img
            src="/images/logos/platforms/circle-logo-stacked.svg"
            alt="Circle"
            width={84}
            height={111}
            className="h-[84px] w-auto shrink-0 sm:h-[96px] md:h-[108px]"
          />
          <Icon
            name="add"
            className="shrink-0 text-[24px] leading-none text-slate-400 sm:text-[28px]"
          />
          <img
            src="/images/logos/platforms/USDC%20Lockup.svg"
            alt="USDC"
            width={180}
            height={52}
            className="h-12 w-auto shrink-0 sm:h-14 md:h-16"
          />
          <Icon
            name="add"
            className="shrink-0 text-[24px] leading-none text-slate-400 sm:text-[28px]"
          />
          <img
            src="/images/logos/platforms/Arc_Logo_Black.svg"
            alt="Arc"
            width={140}
            height={48}
            className="h-11 w-auto shrink-0 sm:h-[52px] md:h-14"
          />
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
        <div className="flex items-center justify-center gap-4 sm:gap-5">
          <img
            src="/images/logos/platforms/icons8-google-cloud.svg"
            alt="Google Cloud"
            width={72}
            height={72}
            className="h-[72px] w-[72px] shrink-0 sm:h-20 sm:w-20"
          />
          <img
            src="/images/logos/platforms/Key%20Management%20Service.svg"
            alt="Google Cloud Key Management Service"
            width={72}
            height={72}
            className="h-[72px] w-[72px] shrink-0 sm:h-20 sm:w-20"
          />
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
