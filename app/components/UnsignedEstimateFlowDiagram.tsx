import { Icon } from "./Icon";

const ROWS = [
  {
    id: "two-signatures",
    title: "Two signatures",
    summary: "A fee-table guess, then a correction",
    steps: [
      { id: "guess", label: "Guess", detail: "Fee table", icon: "payments" },
      { id: "sign-guess", label: "Sign", detail: "That amount", icon: "draw" },
      { id: "mismatch", label: "Mismatch", detail: "Real gas differs", icon: "sync" },
      { id: "sign-again", label: "Sign again", detail: "Corrected fee", icon: "fingerprint" },
    ],
  },
  {
    id: "one-signature",
    title: "One signature",
    summary: "Quote the call, then sign it",
    steps: [
      { id: "estimate", label: "Estimate", detail: "Zero signature", icon: "code" },
      { id: "show", label: "Show fee", detail: "Simulated gas", icon: "payments" },
      { id: "sign", label: "Sign", detail: "Once", icon: "fingerprint" },
      { id: "send", label: "Send", detail: "Real signature", icon: "check_circle" },
    ],
  },
] as const;

export function UnsignedEstimateFlowDiagram() {
  return (
    <figure className="my-2">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-[#eef8f9] via-white to-white shadow-sm">
        <div className="border-b border-slate-200/80 bg-[#eef8f9]/80 px-5 py-3.5 sm:px-8">
          <p className="text-[10px] font-label font-bold uppercase tracking-[0.25em] text-[#239aaa]">
            What the user is asked to sign
          </p>
        </div>
        <div className="space-y-6 px-5 py-6 sm:px-8 sm:py-7">
          {ROWS.map((row) => (
            <div key={row.id}>
              <p className="font-headline text-sm font-semibold text-slate-900">
                {row.title}
              </p>
              <p className="mb-3 text-xs text-slate-500">{row.summary}</p>
              <div
                className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-2"
                aria-label={`${row.title}: ${row.steps.map((step) => step.label).join(", ")}`}
              >
                {row.steps.map((step, index) => (
                  <div
                    key={step.id}
                    className="flex items-center gap-3 sm:contents"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-slate-200/80 bg-white px-3 py-3 shadow-sm sm:flex-col sm:px-3 sm:py-4 sm:text-center">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#239aaa] text-white">
                        <Icon name={step.icon} className="text-[16px]" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-headline text-sm font-semibold text-slate-900">
                          {step.label}
                        </p>
                        <p className="text-xs text-slate-500">{step.detail}</p>
                      </div>
                    </div>
                    {index < row.steps.length - 1 ? (
                      <Icon
                        name="arrow_forward"
                        aria-hidden
                        className="hidden shrink-0 text-[#239aaa] sm:block sm:text-lg"
                      />
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs leading-relaxed text-slate-500">
        A guessed fee changes the signed calldata, so the user approves twice.
        An unsigned estimate shows the simulated fee first.
      </figcaption>
    </figure>
  );
}
