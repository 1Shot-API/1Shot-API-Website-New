import { Icon } from "./Icon";

const ONRAMP_STEPS = [
  {
    label: "Payment method",
    icon: "credit_card",
    failure: "Unsupported method or rejected card",
  },
  {
    label: "Identity",
    icon: "badge",
    failure: "Verification fails or is abandoned",
  },
  {
    label: "Network",
    icon: "hub",
    failure: "Unfamiliar chain selector",
  },
  {
    label: "Transfer",
    icon: "swap_horiz",
    failure: "Manual wallet transfer required",
  },
  {
    label: "Gas",
    icon: "local_gas_station",
    failure: "Funded, but no native token to transact",
  },
] as const;

const ATTEMPT_DOTS = Array.from({ length: 9 }, (_, index) => index < 3);

export function StablecoinOnboardingFunnelDiagram() {
  return (
    <figure className="my-2">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-200 bg-[#eef8f9] px-5 py-6 sm:flex-row sm:items-center sm:gap-8 sm:px-8">
          <div className="shrink-0">
            <p className="mb-1 text-[10px] font-label font-bold uppercase tracking-[0.25em] text-[#239aaa]">
              Global average
            </p>
            <p className="font-headline text-4xl font-semibold leading-none text-slate-900 sm:text-5xl">
              1 in 3
            </p>
          </div>
          <div className="min-w-0">
            <div
              className="mb-2 flex flex-wrap gap-1.5"
              role="img"
              aria-label="Three of nine onramp attempts succeed"
            >
              {ATTEMPT_DOTS.map((succeeded, index) => (
                <span
                  key={index}
                  className={`h-3 w-3 rounded-full ${
                    succeeded
                      ? "bg-[#239aaa]"
                      : "border border-slate-300 bg-white"
                  }`}
                />
              ))}
            </div>
            <p className="text-sm leading-snug text-slate-600">
              Fiat onramp attempts that succeed end to end across Onramper
              client data
            </p>
          </div>
        </div>

        <div className="px-5 py-6 sm:px-8 sm:py-7">
          <p className="mb-5 font-headline text-sm font-semibold text-slate-900 sm:text-base">
            Every step is somewhere the journey can end
          </p>

          <div className="relative">
            <div
              className="absolute inset-x-4 top-4 hidden h-px bg-slate-200 md:block"
              aria-hidden
            />
            <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-5 md:gap-3">
              {ONRAMP_STEPS.map((step) => (
                <li
                  key={step.label}
                  className="flex items-start gap-3 md:flex-col md:items-center md:gap-0 md:text-center"
                >
                  <span
                    className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500"
                    aria-hidden
                  >
                    <Icon name={step.icon} className="text-[18px]" />
                  </span>
                  <div className="min-w-0 md:mt-2.5">
                    <p className="text-sm font-semibold text-slate-800">
                      {step.label}
                    </p>
                    <p className="mt-1 flex items-start gap-1 text-[12px] leading-snug text-slate-500 md:justify-center">
                      <Icon
                        name="close"
                        className="mt-[1px] shrink-0 text-[13px] leading-none text-red-400"
                        aria-hidden
                      />
                      <span>{step.failure}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <p className="mt-6 border-t border-slate-100 pt-4 text-sm text-slate-600">
            Success requires every step. Failure requires only one.
          </p>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs leading-relaxed text-slate-500">
        End-to-end success rate is the global average across Onramper client
        data. Individual steps show known failure modes, not measured per-step
        drop-off.
      </figcaption>
    </figure>
  );
}
