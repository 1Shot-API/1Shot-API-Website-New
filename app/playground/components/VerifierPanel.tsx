import {
  FileTextIcon,
  LifeBuoyIcon,
  ShieldCheckIcon,
  WalletIcon,
} from "lucide-react";
import Link from "next/link";

import { cn } from "../lib/utils";
import type { CustodyStep, MockVerifierResult } from "../oid4/validate";

import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "./ui/card";


export interface IVerifierPanelProps {
  ready: boolean;
  busy: boolean;
  requestUri: string;
  status: string;
  statusIsError: boolean;
  statusIsOk: boolean;
  validation: MockVerifierResult | null;
  rawJson: string | null;
  walletVisible: boolean;
  /** OID4 request URI is on loopback — wallet needs Local Network Access. */
  loopbackOid4?: boolean;
  onRequestPresentation: () => void;
  onToggleWallet: () => void;
}

function CustodyList({ steps }: { steps: CustodyStep[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {steps.map((step) => (
        <li
          key={step.id}
          className={`flex gap-2.5 rounded-lg border p-2.5 text-sm ${
            step.ok
              ? "border-green-200 bg-green-50/80"
              : "border-red-200 bg-red-50/80"
          }`}
        >
          <span
            className={`mt-0.5 size-5 shrink-0 text-center font-semibold ${
              step.ok ? "text-green-700" : "text-red-700"
            }`}
            aria-hidden="true"
          >
            {step.ok ? "✓" : "✗"}
          </span>
          <div className="min-w-0">
            <p className="text-foreground font-medium">{step.label}</p>
            <p className="text-muted-foreground mt-0.5 text-xs break-all">
              {step.detail}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function ClaimCards({ claims }: { claims: Record<string, unknown> }) {
  const entries = Object.entries(claims);
  if (entries.length === 0) {
    return (
      <p className="text-muted-foreground text-sm">
        No disclosed claim values available.
      </p>
    );
  }
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {entries.map(([name, value]) => (
        <article
          key={name}
          className="bg-background rounded-lg border px-3 py-2"
        >
          <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
            {name}
          </p>
          <p className="text-foreground mt-0.5 font-mono text-sm break-all">
            {typeof value === "string" ||
            typeof value === "boolean" ||
            typeof value === "number"
              ? String(value)
              : JSON.stringify(value)}
          </p>
        </article>
      ))}
    </div>
  );
}

function VerifierPanelHeader({ className }: { className?: string }) {
  return (
    <div className={cn(className)}>
      <div className="flex items-center gap-2.5">
        <ShieldCheckIcon className="text-primary size-6 shrink-0" />
        <h2 className="font-heading text-2xl font-semibold">
          Credential Verifier
        </h2>
      </div>
      <p className="text-muted-foreground mt-1.5 text-sm">
        Request a presentation (OID4VP) of the demo KYC credential. Issue first
        if the wallet is empty, then verify custody and claims here. See{" "}
        <Link
          href="/docs/embedded-wallet/verifiable-credentials"
          className="text-primary underline underline-offset-2"
        >
          Embedded Wallet: Verifiable Credentials
        </Link>{" "}
        for the full OID4VP integration guide.
      </p>
    </div>
  );
}

function VerifierPanelFooter({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "text-muted-foreground bg-muted/50 flex flex-col gap-3 text-xs sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <span className="flex items-center gap-2">
        <span className="size-2 shrink-0 rounded-full bg-green-500" />
        Demo OID4VP verifier
      </span>
      <span className="flex items-center gap-4">
        <Link
          href="/docs"
          className="hover:text-foreground flex items-center gap-1.5 no-underline"
        >
          <FileTextIcon className="size-3.5" />
          API Docs
        </Link>
        <a
          href="mailto:info@1shotapi.com"
          className="hover:text-foreground flex items-center gap-1.5 no-underline"
        >
          <LifeBuoyIcon className="size-3.5" />
          Support
        </a>
      </span>
    </div>
  );
}

function VerifierPanelBody({
  ready,
  busy,
  requestUri,
  status,
  statusIsError,
  statusIsOk,
  validation,
  rawJson,
  walletVisible,
  loopbackOid4,
  onRequestPresentation,
  onToggleWallet,
}: IVerifierPanelProps) {
  return (
    <div className="flex flex-col gap-5">
      {loopbackOid4 ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-950">
          OID4 endpoints are on localhost; the hosted wallet must fetch them.
          Hard-reload this page, click Request presentation, and{" "}
          <strong className="font-semibold">Allow</strong> Chrome’s Local Network
          Access prompt. If no prompt appears, open Site settings → Local network
          access for this origin, or tunnel with HTTPS and set{" "}
          <code className="font-mono text-xs">
            NEXT_PUBLIC_OID4_PUBLIC_ORIGIN
          </code>
          .
        </div>
      ) : null}
      <div className="bg-muted rounded-lg p-3">
        <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
          Request URI
        </p>
        <p className="text-foreground mt-1 font-mono text-xs break-all">
          {requestUri || "…"}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          className="border-[#239aaa] bg-[#239aaa] text-white hover:bg-[#1d7f8d]"
          disabled={!ready || busy || !requestUri}
          onClick={onRequestPresentation}
        >
          Request presentation
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={!ready}
          onClick={onToggleWallet}
        >
          <WalletIcon className="size-4" />
          {walletVisible ? "Hide Wallet" : "Show Wallet"}
        </Button>
      </div>

      <div
        className={`rounded-lg border px-3 py-2 text-sm ${
          statusIsError
            ? "border-red-200 bg-red-50 text-red-800"
            : statusIsOk
              ? "border-green-200 bg-green-50 text-green-800"
              : "border-border bg-muted text-muted-foreground"
        }`}
        aria-live="polite"
      >
        {status || "Idle"}
      </div>

      {validation ? (
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-muted-foreground mb-2 text-xs font-semibold tracking-wide uppercase">
              Chain of custody
            </p>
            <CustodyList steps={validation.custody} />
          </div>

          <div>
            <p className="text-muted-foreground mb-2 text-xs font-semibold tracking-wide uppercase">
              Credential
            </p>
            <dl className="bg-muted grid gap-2 rounded-lg p-3 text-sm sm:grid-cols-2">
              {(
                [
                  ["Type (vct)", validation.vct ?? "—"],
                  ["Issuer (iss)", validation.issuer ?? "—"],
                  ["Format", validation.format],
                  ["Holder thumbprint", validation.holderThumbprint ?? "—"],
                  ...(validation.kb
                    ? ([
                        ["kb+jwt nonce", validation.kb.nonce ?? "—"],
                        ["kb+jwt aud", validation.kb.aud ?? "—"],
                      ] as const)
                    : []),
                ] as const
              ).map(([dt, dd]) => (
                <div key={dt}>
                  <dt className="text-muted-foreground text-xs">{dt}</dt>
                  <dd className="text-foreground font-mono text-xs break-all">
                    {dd}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <p className="text-muted-foreground mb-2 text-xs font-semibold tracking-wide uppercase">
              Disclosed claims
            </p>
            <ClaimCards claims={validation.disclosedClaims} />
          </div>
        </div>
      ) : null}

      <div className="bg-muted overflow-hidden rounded-lg p-3">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground text-xs">Raw result</span>
          <span className="text-primary font-mono text-xs">JSON</span>
        </div>
        <pre className="text-muted-foreground mt-2 max-h-64 overflow-auto font-mono text-xs break-all whitespace-pre-wrap">
          {rawJson ?? (
            <span className="text-muted-foreground italic">
              {"// Waiting for presentation…"}
            </span>
          )}
        </pre>
      </div>
    </div>
  );
}

export function VerifierPanel(props: IVerifierPanelProps) {
  return (
    <div
      id="playground-verify"
      data-playground-panel="verify"
      className="flex w-full flex-1 flex-col md:mx-auto md:max-w-2xl md:p-6"
    >
      <div className="bg-background flex min-h-0 flex-1 flex-col md:hidden">
        <VerifierPanelHeader className="border-border border-b px-4 py-4" />
        <div className="min-h-0 flex-1 px-4 py-4">
          <VerifierPanelBody {...props} />
        </div>
        <VerifierPanelFooter className="border-border border-t px-4 py-3" />
      </div>

      <Card className="hidden shadow-lg shadow-slate-200/50 md:flex">
        <CardHeader className="border-b">
          <VerifierPanelHeader />
        </CardHeader>
        <CardContent className="pt-6">
          <VerifierPanelBody {...props} />
        </CardContent>
        <CardFooter>
          <VerifierPanelFooter className="w-full" />
        </CardFooter>
      </Card>
    </div>
  );
}
