import { Icon } from "./Icon";

type Feature = {
  icon: string;
  title: string;
  body: string;
  span: string;
  size: "lg" | "sm";
  pattern?: boolean;
};

const features: Feature[] = [
  {
    icon: "token",
    title: "Account Abstraction",
    body: "Native EIP-7702 and EIP-7710 support for gasless transactions and delegated transaction execution. Built-in permission context storage.",
    span: "md:col-span-3",
    size: "lg",
  },
  {
    icon: "smart_toy",
    title: "Smart Contract Skills",
    body: "Curated prompts allow agentic coding tools to build with smart contracts across a variety of blockchains while minimizing token usage and guessing solutions.",
    span: "md:col-span-3",
    size: "lg",
  },
  {
    icon: "bolt",
    title: "Built-in MEV Protection",
    body: "Transactions are automatically routed through the optimal MEV-protected RPC providers.",
    span: "md:col-span-2",
    size: "sm",
  },
  {
    icon: "key",
    title: "Relayer Key Management",
    body: "1Shot API relayer keys are hosted in Google KMS and provide low-latency transaction relaying for your user and agent-facing applications.",
    span: "md:col-span-2",
    size: "sm",
  },
  {
    icon: "monitoring",
    title: "Real-time Analytics",
    body: "Full historical visibility into your function calls, gas usage, and transaction status.",
    span: "md:col-span-2",
    size: "sm",
  },
];

export function FeatureGrid() {
  return (
    <section id="features" className="py-32 px-8 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-4xl font-semibold text-slate-900 mb-4 font-headline">
          Engineered for Performance
        </h2>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">
          The full-stack platform for building sovereign agents, smart wallets,
          neobanks, and unstoppable money flows.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        {features.map((f) => (
          <FeatureCard key={f.title} feature={f} />
        ))}
      </div>
    </section>
  );
}

function FeatureCard({ feature }: { feature: Feature }) {
  const isLarge = feature.size === "lg";
  const padding = isLarge ? "p-10" : "p-8";
  const radius = isLarge ? "rounded-[2rem]" : "rounded-[1.5rem]";
  const iconSize = isLarge ? "w-14 h-14" : "w-12 h-12";
  const iconRadius = isLarge ? "rounded-2xl" : "rounded-xl";
  const iconTextSize = isLarge ? "text-4xl" : "text-3xl";
  const iconMargin = isLarge ? "mb-8" : "mb-6";
  const titleSize = isLarge ? "text-2xl mb-4" : "text-xl mb-3";
  const bodySize = isLarge ? "" : "text-sm";

  return (
    <div
      className={`${feature.span} bg-white ${padding} ${radius} border border-slate-100 shadow-sm hover:shadow-md hover:border-cyan-200 transition-all group ${
        feature.pattern ? "overflow-hidden relative" : ""
      }`}
    >
      <div className={feature.pattern ? "z-10 relative" : ""}>
        <div
          className={`${iconSize} bg-cyan-50 ${iconRadius} flex items-center justify-center ${iconMargin} group-hover:scale-110 transition-transform`}
        >
          <Icon
            name={feature.icon}
            className={`text-[#239aaa] ${iconTextSize}`}
          />
        </div>
        <h3 className={`${titleSize} font-semibold text-slate-900`}>
          {feature.title}
        </h3>
        <p className={`${bodySize} text-slate-500 leading-relaxed`}>
          {feature.body}
        </p>
      </div>
      {feature.pattern ? (
        <img
          alt=""
          aria-hidden="true"
          width={192}
          height={192}
          loading="lazy"
          decoding="async"
          className="absolute bottom-0 right-0 w-48 h-48 object-cover opacity-5 group-hover:opacity-10 transition-opacity"
          src="/images/tech-pattern.jpg"
        />
      ) : null}
    </div>
  );
}
