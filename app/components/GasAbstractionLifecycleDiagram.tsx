import type { IconName } from "../lib/icon-map";

import { Icon } from "./Icon";

const LIFECYCLE_STEPS = [
  {
    title: "Hold",
    body: "User holds USDC without native gas tokens.",
  },
  {
    title: "Initiate",
    body: "User starts send, pay, or deposit in your application.",
  },
  {
    title: "Confirm",
    body: "User approves with the fee shown in USDC—or none if sponsored.",
  },
  {
    title: "Execute",
    body: "Infrastructure pays native gas and submits the transaction.",
  },
] as const;

const STEP_ICONS: IconName[] = [
  "payments",
  "swap_horiz",
  "check_circle",
  "local_gas_station",
];

export function GasAbstractionLifecycleDiagram() {
  return (
    <figure className="my-2">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 bg-[#eef8f9] px-5 py-4 sm:px-8">
          <p className="text-[10px] font-label font-bold uppercase tracking-[0.25em] text-[#239aaa]">
            Gas abstraction lifecycle
          </p>
        </div>

        <div className="relative overflow-hidden p-6 sm:p-8">
          <ol
            className="relative grid gap-0 md:grid-cols-4 md:gap-6"
            aria-label="Gas abstraction lifecycle from holding USDC through onchain execution"
          >
            <div
              aria-hidden
              className="absolute bottom-8 left-5 top-8 w-0.5 bg-[#239aaa]/25 md:bottom-auto md:left-0 md:right-0 md:top-5 md:h-0.5 md:w-auto"
            />
            {LIFECYCLE_STEPS.map((step, index) => (
              <li
                key={step.title}
                className="relative flex gap-4 pb-8 last:pb-0 md:flex-col md:gap-3 md:pb-0 md:text-center"
              >
                <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#239aaa] text-sm font-semibold text-white md:mx-auto">
                  <span className="sr-only">Step {index + 1}</span>
                  <Icon name={STEP_ICONS[index]} className="text-[18px]" />
                </div>
                <div className="min-w-0 pt-0.5 md:pt-0">
                  <h3 className="mb-1 font-headline text-lg font-semibold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs leading-relaxed text-slate-500">
        Hold, initiate, confirm, execute — native gas payment happens at the
        final step.
      </figcaption>
    </figure>
  );
}
