const FLOW_STEPS = [
  {
    step: 1,
    label: "User approves",
    detail: "Wallet prompts for execution permission (ERC-7715)",
  },
  {
    step: 2,
    label: "Delegation created",
    detail: "Signed permission with caveats stored",
  },
  {
    step: 3,
    label: "App or agent acts",
    detail: "Submits work within granted bounds",
  },
  {
    step: 4,
    label: "Relayer executes",
    detail: "Gas abstraction without broadening authority",
  },
  {
    step: 5,
    label: "Policy enforced",
    detail: "Onchain redemption checks delegation + caveats",
  },
] as const;

export function SessionKeyDelegationFlowDiagram() {
  return (
    <figure className="my-2">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 bg-[#eef8f9] px-5 py-4 sm:px-8">
          <p className="text-[10px] font-label font-bold uppercase tracking-[0.25em] text-[#239aaa]">
            Session flow
          </p>
          <p className="mt-1 font-headline text-sm font-semibold text-slate-900 sm:text-base">
            From one informed approval to enforced onchain action
          </p>
        </div>

        <div className="px-5 py-6 sm:px-8 sm:py-7">
          <div className="relative">
            <div
              className="absolute inset-x-4 top-4 hidden h-px bg-slate-200 lg:block"
              aria-hidden
            />
            <ol
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3"
              aria-label="Session key flow from user approval through onchain policy enforcement"
            >
              {FLOW_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="flex items-start gap-3 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
                >
                  <span
                    className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#239aaa] text-xs font-bold text-white"
                    aria-hidden
                  >
                    {item.step}
                  </span>
                  <div className="min-w-0 lg:mt-2.5">
                    <p className="text-sm font-semibold text-slate-800">
                      {item.label}
                    </p>
                    <p className="mt-1 text-[12px] leading-snug text-slate-500">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs leading-relaxed text-slate-500">
        Authorization (session key / delegation) and execution (relayer) remain
        separate layers—the relayer submits transactions without expanding the
        granted permission.
      </figcaption>
    </figure>
  );
}
