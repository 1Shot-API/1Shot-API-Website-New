import { Icon } from "./Icon";

function FlowCard({
  title,
  detail,
  tone = "default",
  eyebrow,
  className,
}: {
  title: string;
  detail?: string;
  tone?: "default" | "accent" | "hub";
  eyebrow?: string;
  className?: string;
}) {
  const toneClass = {
    default: "border border-slate-200 bg-white",
    accent: "border border-[#239aaa] bg-[#eef8f9]",
    hub: "border-2 border-[#239aaa] bg-white",
  }[tone];

  return (
    <div className={`rounded-xl px-3 py-2.5 text-center shadow-sm ${toneClass} ${className ?? ""}`}>
      {eyebrow ? (
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#1d7f8d] sm:hidden">
          {eyebrow}
        </p>
      ) : null}
      <p className="font-headline text-sm font-semibold text-slate-900">
        {title}
      </p>
      {detail ? (
        <p className="mt-0.5 text-balance text-xs leading-snug text-slate-500">{detail}</p>
      ) : null}
    </div>
  );
}

function Arrow({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center pt-1 text-[#239aaa]">
      <Icon name="arrow_downward" className="text-lg" />
      {label !== undefined ? (
        <p
          className={`h-4 text-[11px] font-medium leading-4 text-slate-500 ${
            label ? "" : "invisible"
          }`}
          aria-hidden={label ? undefined : true}
        >
          {label || "\u00A0"}
        </p>
      ) : null}
    </div>
  );
}

const DERIVATION_LABEL =
  "A passkey's WebAuthn PRF secret becomes one secp256k1 key. That key is the EVM address and the Bitcoin address. Solana's ed25519 key is derived from the secp256k1 key. The app receives addresses and signatures only.";

export function PasskeyThreeChainsDiagram() {
  return (
    <figure className="my-2" aria-label={DERIVATION_LABEL}>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="mx-auto max-w-sm">
          <FlowCard
            tone="accent"
            title="User's passkey"
            detail="Synced by iCloud or Google"
          />
          <Arrow />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-4 sm:px-5">
          <p className="mb-3 text-center text-[11px] font-medium leading-snug text-slate-500 sm:text-xs">
            Signing layer, isolated from your app and from 1Shot
          </p>
          <FlowCard
            title="Secret from WebAuthn PRF"
            detail="Only this passkey can reproduce it"
          />
          <div className="flex justify-center">
            <Arrow />
          </div>
          <FlowCard tone="hub" title="secp256k1 key" />

          <div className="sm:hidden">
            <Arrow />
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
            <div className="flex h-full flex-col">
              <div className="hidden sm:block">
                <Arrow label="" />
              </div>
              <FlowCard className="flex-1" title="EVM address" detail="0x" />
            </div>
            <div className="flex h-full flex-col">
              <div className="hidden sm:block">
                <Arrow label="" />
              </div>
              <FlowCard className="flex-1" title="Bitcoin address" detail="bc1q" />
            </div>
            <div className="flex h-full flex-col">
              <div className="hidden sm:block">
                <Arrow label="HKDF" />
              </div>
              <FlowCard
                className="flex-1"
                title="Solana address"
                detail="ed25519, from the secp256k1 key"
                eyebrow="HKDF"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-sm">
          <Arrow />
          <p className="mb-1 text-center text-[11px] font-medium leading-snug text-slate-500">
            Addresses and signatures only
          </p>
          <FlowCard title="Your app" detail="Receives addresses and signatures" />
        </div>
      </div>
      <figcaption className="sr-only">{DERIVATION_LABEL}</figcaption>
    </figure>
  );
}
