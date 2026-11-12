import Link from "next/link";
import type { ReactNode } from "react";

import { Icon } from "./Icon";

const architectureDocLinkClass =
  "text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]";

type BrowserFrameProps = {
  url: string;
  layer: string;
  accent?: boolean;
  children: ReactNode;
};

function BrowserFrame({ url, layer, accent, children }: BrowserFrameProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl border bg-white shadow-sm ${
        accent ? "border-[#239aaa]" : "border-slate-200"
      }`}
    >
      <div
        className={`flex items-center gap-2 border-b px-3 py-2 sm:px-3.5 ${
          accent
            ? "border-[#239aaa]/30 bg-[#eef8f9]"
            : "border-slate-100 bg-slate-50"
        }`}
      >
        <div className="flex shrink-0 gap-1.5" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-red-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
        </div>
        <div className="min-w-0 flex-1 truncate rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[10px] text-slate-600 sm:text-[11px]">
          {url}
        </div>
        <span
          className={`hidden shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] sm:inline ${
            accent
              ? "bg-[#239aaa] text-white"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {layer}
        </span>
      </div>
      <div className="p-3 sm:p-4">{children}</div>
    </div>
  );
}

function Capability({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-2 text-[12px] leading-snug text-slate-600 sm:text-[13px]">
      <Icon
        name="chevron_right"
        className="mt-[1px] shrink-0 text-[14px] leading-none text-[#239aaa]"
      />
      <span>{children}</span>
    </li>
  );
}

export function PermissionlessWalletDiagram() {
  return (
    <figure>
      <BrowserFrame url="https://example.com" layer="Host">
        <p className="mb-2 font-headline text-sm font-semibold text-slate-900 sm:text-[15px]">
          Your app&apos;s frontend
        </p>
        <ul className="mb-3 space-y-1.5">
          <Capability>Your product, your brand, your session</Capability>
          <Capability>
            Receives addresses and signatures only — never key material
          </Capability>
        </ul>

        <div className="pl-3 sm:pl-8">
          <BrowserFrame url="https://wallet.1shotapi.com" layer="Branding">
            <p className="mb-2 font-headline text-sm font-semibold text-slate-900 sm:text-[15px]">
              Wallet interface iframe
            </p>
            <ul className="mb-3 space-y-1.5">
              <Capability>UI/UX presentation</Capability>
              <Capability>EIP-1193 signing interface</Capability>
              <Capability>Built-in Circle Onramp</Capability>
            </ul>

            <div className="pl-3 sm:pl-8">
              <BrowserFrame
                url="https://wallet.1shotapi.com/signer"
                layer="Signing"
                accent
              >
                <p className="mb-2 font-headline text-sm font-semibold text-slate-900 sm:text-[15px]">
                  Signing core iframe
                </p>
                <ul className="space-y-1.5">
                  <Capability>
                    Pure JavaScript cryptographic signing
                  </Capability>
                  <Capability>WebAuthn ceremonies</Capability>
                </ul>
                <div className="mt-3 flex items-center gap-2 rounded-lg border border-[#239aaa]/40 bg-[#eef8f9] px-2.5 py-2">
                  <Icon
                    name="lock"
                    className="shrink-0 text-[16px] leading-none text-[#239aaa]"
                  />
                  <span className="text-[11px] font-semibold leading-snug text-[#1d7f8d] sm:text-[12px]">
                    Keys are derived from the Webauthn PRF extension here and
                    never leave the user&apos;s device; i.e. no third-party
                    signing infrastructure.
                  </span>
                </div>
              </BrowserFrame>
            </div>
          </BrowserFrame>
        </div>
      </BrowserFrame>

      <figcaption className="mt-3 text-center text-xs leading-relaxed text-slate-600">
        Permissionless embedded wallets are enabled by the Webauthn PRF extension
        now supported by all major desktop and mobile browsers. Iframe and
        content security policy settings protect the keys from XSS when invoked.{" "}
        <Link
          href="/docs/embedded-wallet/architecture"
          className={architectureDocLinkClass}
        >
          Embedded Wallet: Architecture
        </Link>{" "}
        documents the Host → Branding → Signing model in depth.
      </figcaption>
    </figure>
  );
}
