import { Icon } from "./Icon";

const FLOW_STEPS = [
  {
    label: "Send",
    detail: "100 USDC",
    icon: "payments" as const,
  },
  {
    label: "Confirm",
    detail: "Approve once",
    icon: "fingerprint" as const,
  },
  {
    label: "Done",
    detail: "Onchain",
    icon: "check_circle" as const,
  },
] as const;

export function GasAbstractionUserFlowDiagram() {
  return (
    <figure className="my-2">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-[#eef8f9] via-white to-white shadow-sm">
        <div className="border-b border-slate-200/80 bg-[#eef8f9]/80 px-5 py-3.5 sm:px-8">
          <p className="text-[10px] font-label font-bold uppercase tracking-[0.25em] text-[#239aaa]">
            What the user sees
          </p>
        </div>

        <div
          className="flex flex-col items-stretch gap-3 px-5 py-6 sm:flex-row sm:items-center sm:justify-center sm:gap-4 sm:px-8 sm:py-7"
          aria-label="Simple gas abstraction flow: send USDC, confirm, done"
        >
          {FLOW_STEPS.map((step, index) => (
            <div key={step.label} className="flex items-center gap-3 sm:contents">
              <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3 shadow-sm sm:flex-col sm:px-5 sm:py-4 sm:text-center">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#239aaa] text-white">
                  <Icon name={step.icon} className="text-[18px]" />
                </div>
                <div className="min-w-0">
                  <p className="font-headline text-base font-semibold text-slate-900">
                    {step.label}
                  </p>
                  <p className="text-sm text-slate-500">{step.detail}</p>
                </div>
              </div>
              {index < FLOW_STEPS.length - 1 ? (
                <Icon
                  name="arrow_forward"
                  aria-hidden
                  className="hidden shrink-0 text-[#239aaa] sm:block sm:text-xl"
                />
              ) : null}
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs leading-relaxed text-slate-500">
        The user experience of gas abstraction can look this simple — one asset,
        one approval, no native gas token.
      </figcaption>
    </figure>
  );
}
