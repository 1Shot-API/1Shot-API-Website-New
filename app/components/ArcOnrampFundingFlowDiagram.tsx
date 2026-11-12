import { Fragment } from "react";

import { Icon } from "./Icon";

type FlowItem = {
  label: string;
  detail: string;
  icon?: string;
  logo?: string;
  logoClassName?: string;
  optional?: boolean;
};

type FlowPhase = {
  eyebrow: string;
  items: readonly FlowItem[];
};

const FLOW_PHASES: readonly FlowPhase[] = [
  {
    eyebrow: "Your product",
    items: [
      {
        label: "Add funds",
        detail: "Request from your app",
        icon: "web",
      },
      {
        label: "1Shot Wallet",
        detail: "Session + self-custody",
        logo: "/favicon.svg",
        logoClassName: "size-7",
      },
    ],
  },
  {
    eyebrow: "Fiat rails",
    items: [
      {
        label: "Arc Onramp Kit",
        detail: "Hosted purchase UI",
        logo: "/images/logos/networks/Arc_network.png",
        logoClassName: "size-7",
      },
      {
        label: "Verify & pay",
        detail: "KYC by Transak",
        logo: "/images/logos/platforms/Transack-logo.jpeg",
        logoClassName: "size-7 rounded-sm",
      },
    ],
  },
  {
    eyebrow: "User's wallet",
    items: [
      {
        label: "USDC delivered",
        detail: "Into the wallet address",
        logo: "/images/logos/tokens/CircleUSDC.svg",
        logoClassName: "size-7",
      },
      {
        label: "CCTP bridge",
        detail: "Optional cross-chain hop",
        logo: "/images/logos/platforms/circle-logo-stacked.svg",
        logoClassName: "size-7",
        optional: true,
      },
    ],
  },
];

function PhaseCard({ phase }: { phase: FlowPhase }) {
  return (
    <div className="flex-1 rounded-xl border border-slate-200/70 bg-white/90 p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <p className="text-[10px] font-label font-bold uppercase tracking-[0.16em] text-[#239aaa]">
        {phase.eyebrow}
      </p>
      <ul className="mt-3 space-y-3">
        {phase.items.map((item) => (
          <li
            key={item.label}
            className={`flex items-start gap-2.5 ${
              item.optional
                ? "border-t border-dashed border-slate-200 pt-3"
                : ""
            }`}
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center">
              {item.logo ? (
                <img
                  src={item.logo}
                  alt=""
                  aria-hidden
                  className={`object-contain ${item.logoClassName ?? "size-7"} ${
                    item.optional ? "opacity-60" : ""
                  }`}
                />
              ) : (
                <Icon
                  name={item.icon ?? "circle"}
                  className={`text-2xl ${
                    item.optional ? "text-slate-400" : "text-[#239aaa]"
                  }`}
                />
              )}
            </span>
            <span className="min-w-0 pt-0.5">
              <span
                className={`block font-headline text-sm font-semibold leading-tight ${
                  item.optional ? "text-slate-500" : "text-slate-900"
                }`}
              >
                {item.label}
              </span>
              <span className="mt-0.5 block text-[13px] leading-snug text-slate-500">
                {item.detail}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ArcOnrampFundingFlowDiagram() {
  return (
    <figure className="my-2">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-[#eef8f9] via-white to-white shadow-sm">
        <div className="border-b border-slate-200/70 bg-[#eef8f9]/70 px-5 py-3 sm:px-6">
          <p className="text-[10px] font-label font-bold uppercase tracking-[0.22em] text-[#239aaa]">
            Funding path stays in your product
          </p>
        </div>

        <div
          className="flex flex-col items-stretch gap-1.5 p-4 sm:p-5 md:flex-row md:gap-2"
          aria-label="Fiat to USDC funding flow through Arc Onramp Kit with optional CCTP bridging"
        >
          {FLOW_PHASES.map((phase, index) => (
            <Fragment key={phase.eyebrow}>
              <PhaseCard phase={phase} />
              {index < FLOW_PHASES.length - 1 ? (
                <div
                  aria-hidden
                  className="flex shrink-0 items-center justify-center px-1 text-[#239aaa]/70"
                >
                  <Icon name="arrow_downward" className="text-lg md:hidden" />
                  <Icon
                    name="arrow_forward"
                    className="hidden text-lg md:block"
                  />
                </div>
              ) : null}
            </Fragment>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs leading-relaxed text-slate-500">
        Application → 1Shot on-ramp request → Arc Onramp Kit → payment and
        verification → USDC to the user&apos;s wallet → optional CCTP bridging.
      </figcaption>
    </figure>
  );
}
