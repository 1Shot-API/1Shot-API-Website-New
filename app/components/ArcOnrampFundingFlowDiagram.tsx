import { Icon } from "./Icon";

const FLOW_STEPS = [
  {
    label: "Your application",
    detail: "Add funds in context",
    icon: "web" as const,
  },
  {
    label: "1Shot onramp",
    detail: "Session + wallet address",
    icon: "account_balance_wallet" as const,
  },
  {
    label: "Arc Onramp Kit",
    detail: "Fiat purchase UI",
    icon: "payments" as const,
  },
  {
    label: "Verify & pay",
    detail: "Processor KYC",
    icon: "verified_user" as const,
  },
  {
    label: "USDC delivered",
    detail: "User wallet address",
    icon: "currency_exchange" as const,
  },
  {
    label: "CCTP bridge",
    detail: "Optional cross-chain",
    icon: "swap_horiz" as const,
    optional: true,
  },
] as const;

export function ArcOnrampFundingFlowDiagram() {
  return (
    <figure className="my-2">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-[#eef8f9] via-white to-white shadow-sm">
        <div className="border-b border-slate-200/80 bg-[#eef8f9]/80 px-5 py-3.5 sm:px-8">
          <p className="text-[10px] font-label font-bold uppercase tracking-[0.25em] text-[#239aaa]">
            Funding stays in the product
          </p>
        </div>

        <div
          className="grid grid-cols-1 gap-3 px-5 py-6 sm:grid-cols-2 lg:grid-cols-3 sm:px-8 sm:py-7"
          aria-label="Fiat to USDC funding flow through Arc Onramp Kit with optional CCTP bridging"
        >
          {FLOW_STEPS.map((step, index) => (
            <div
              key={step.label}
              className={`relative flex items-start gap-3 rounded-xl border bg-white px-4 py-3 shadow-sm ${
                step.optional
                  ? "border-dashed border-slate-300"
                  : "border-slate-200/80"
              }`}
            >
              <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-full ${
                  step.optional
                    ? "bg-slate-100 text-slate-500"
                    : "bg-[#239aaa] text-white"
                }`}
              >
                <Icon name={step.icon} className="text-[18px]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-headline text-sm font-semibold text-slate-900 sm:text-base">
                  {step.label}
                  {step.optional ? (
                    <span className="ml-1.5 text-[10px] font-label font-bold uppercase tracking-wider text-slate-400">
                      Optional
                    </span>
                  ) : null}
                </p>
                <p className="text-xs text-slate-500 sm:text-sm">{step.detail}</p>
              </div>
              {index < FLOW_STEPS.length - 1 ? (
                <Icon
                  name="arrow_forward"
                  aria-hidden
                  className="absolute -bottom-5 left-1/2 hidden -translate-x-1/2 text-[#239aaa] lg:hidden"
                />
              ) : null}
            </div>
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
