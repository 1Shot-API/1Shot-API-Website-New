const SUB_AGENTS = [
  { label: "Research", scope: "$200/wk" },
  { label: "Vendor payments", scope: "$500/wk" },
  { label: "Scheduling", scope: "$100/wk" },
] as const;

function NodeCard({
  eyebrow,
  label,
  scope,
  tone = "default",
}: {
  eyebrow: string;
  label: string;
  scope: string;
  tone?: "default" | "primary" | "accent";
}) {
  const styles = {
    default: "border-slate-200 bg-white",
    primary: "border-[#239aaa]/40 bg-[#eef8f9]",
    accent: "border-slate-200 bg-slate-50/80",
  };

  return (
    <div
      className={`h-full rounded-xl border px-3 py-3 text-center shadow-sm sm:px-4 sm:py-3.5 ${styles[tone]}`}
    >
      <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">
        {eyebrow}
      </p>
      <p className="text-sm font-semibold text-slate-800">{label}</p>
      <p className="mt-1 text-[11px] font-bold uppercase tracking-wide text-[#239aaa] sm:text-xs">
        {scope}
      </p>
    </div>
  );
}

export function SessionKeyRedelegationDiagram() {
  return (
    <figure className="my-2">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 bg-[#eef8f9] px-5 py-4 sm:px-8">
          <p className="text-[10px] font-label font-bold uppercase tracking-[0.25em] text-[#239aaa]">
            ERC-7710 redelegation chain
          </p>
          <p className="mt-1 font-headline text-sm font-semibold text-slate-900 sm:text-base">
            One parent delegation, multiple narrower child permissions
          </p>
        </div>

        <div
          className="px-5 py-7 sm:px-8 sm:py-8"
          role="img"
          aria-label="Example ERC-7710 redelegation chain where the user approves once, an orchestrator receives a monthly budget, and three sub-agents receive narrower weekly slices. Each hop may only maintain or reduce scope."
        >
          <div className="mx-auto flex max-w-xl flex-col items-center">
            <div className="w-full max-w-[240px]">
              <NodeCard
                eyebrow="Delegator"
                label="User"
                scope="Approves once"
                tone="default"
              />
            </div>

            <div
              className="flex h-16 flex-col items-center justify-center"
              aria-hidden
            >
              <div className="h-4 w-px bg-[#239aaa]/40" />
              <span className="rounded-full border border-[#239aaa]/25 bg-[#eef8f9] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#1d7f8d]">
                Parent delegation
              </span>
              <div className="h-4 w-px bg-[#239aaa]/40" />
            </div>

            <div className="w-full max-w-[300px]">
              <NodeCard
                eyebrow="Parent delegate"
                label="Orchestrator agent"
                scope="$2,000/mo USDC"
                tone="primary"
              />
            </div>

            <div
              className="flex h-16 flex-col items-center justify-center"
              aria-hidden
            >
              <div className="h-4 w-px bg-slate-300" />
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-slate-500">
                Child redelegations derived from parent
              </span>
              <div className="h-4 w-px bg-slate-300" />
            </div>

            <div className="relative w-full">
              <div
                className="absolute left-1/2 top-0 hidden h-px w-[66.666%] -translate-x-1/2 bg-slate-300 sm:block"
                aria-hidden
              />
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-3 sm:pt-4">
                {SUB_AGENTS.map((agent) => (
                  <li key={agent.label} className="relative sm:pt-3">
                    <div
                      className="absolute left-1/2 top-0 hidden h-3 w-px -translate-x-1/2 bg-slate-200 sm:block"
                      aria-hidden
                    />
                    <NodeCard
                      eyebrow="Child delegate"
                      label={`${agent.label} sub-agent`}
                      scope={agent.scope}
                      tone="accent"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs leading-relaxed text-slate-500">
        The orchestrator derives each child redelegation from the user-approved
        parent. Every child inherits the parent&apos;s caveats and may add tighter
        restrictions.
      </figcaption>
    </figure>
  );
}
