import { Icon } from "./Icon";

const STEPS = [
  { id: "app", label: "Your app", detail: "Asks for a signature", icon: "web" },
  { id: "wallet", label: "1Shot Wallet", detail: "Looks up a descriptor", icon: "verified_user" },
  { id: "relayer", label: "Public Relayer", detail: "Serves one format", icon: "dns" },
  { id: "registry", label: "ERC-7730 registry", detail: "Hourly mirror", icon: "read_more" },
] as const;

export function ClearSigningLookupDiagram() {
  return (
    <figure className="my-2">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-[#eef8f9] via-white to-white shadow-sm">
        <div className="border-b border-slate-200/80 bg-[#eef8f9]/80 px-5 py-3.5 sm:px-8">
          <p className="text-[10px] font-label font-bold uppercase tracking-[0.25em] text-[#239aaa]">
            Clear signing lookup
          </p>
        </div>
        <div
          className="flex flex-col items-stretch gap-3 px-5 py-6 sm:flex-row sm:items-center sm:gap-2 sm:px-8"
          aria-label="Your app asks the wallet to sign. The wallet looks up a descriptor on the public relayer, which mirrors the ERC-7730 registry."
        >
          {STEPS.map((step, index) => (
            <div key={step.id} className="flex items-center gap-3 sm:contents">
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
              {index < STEPS.length - 1 ? (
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
      <figcaption className="mt-3 text-center text-xs leading-relaxed text-slate-500">
        The host sends the request as usual. The wallet asks the relayer, which
        answers from its mirror of the Ethereum clear-signing registry.
      </figcaption>
    </figure>
  );
}
