import Link from "next/link";
import {
  BadgeCheckIcon,
  FileTextIcon,
  LifeBuoyIcon,
  WalletIcon,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";

export interface IIssuerPanelProps {
  ready: boolean;
  busy: boolean;
  offerUri: string;
  status: string;
  statusIsError: boolean;
  receiptJson: string | null;
  walletVisible: boolean;
  /** OID4 offer URI is on loopback — wallet needs Local Network Access. */
  loopbackOid4?: boolean;
  onSendOffer: () => void;
  onToggleWallet: () => void;
}

export function IssuerPanel({
  ready,
  busy,
  offerUri,
  status,
  statusIsError,
  receiptJson,
  walletVisible,
  loopbackOid4 = false,
  onSendOffer,
  onToggleWallet,
}: IIssuerPanelProps) {
  return (
    <div className="mx-auto w-full max-w-2xl p-4 sm:p-6">
      <Card className="shadow-lg shadow-slate-200/50">
        <CardHeader className="border-b">
          <div className="flex items-center gap-2.5">
            <BadgeCheckIcon className="text-primary size-6 shrink-0" />
            <CardTitle className="font-heading text-2xl font-semibold">
              Credential Issuer
            </CardTitle>
          </div>
          <CardDescription className="mt-1.5">
            Send a demo KYC credential offer (OID4VCI) to the embedded wallet.
            Approve in the wallet to store an SD-JWT VC.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-5 pt-6">
          {loopbackOid4 ? (
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-950">
              OID4 endpoints are on localhost; the hosted wallet must fetch
              them. Hard-reload this page, click Send offer, and{" "}
              <strong className="font-semibold">Allow</strong> Chrome’s Local
              Network Access prompt. If no prompt appears, open Site settings →
              Local network access for this origin, or tunnel with HTTPS and set{" "}
              <code className="font-mono text-xs">
                NEXT_PUBLIC_OID4_PUBLIC_ORIGIN
              </code>
              .
            </div>
          ) : null}
          <div className="bg-muted rounded-lg p-3">
            <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
              Offer URI
            </p>
            <p className="text-foreground mt-1 font-mono text-xs break-all">
              {offerUri || "…"}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              className="border-[#239aaa] bg-[#239aaa] text-white hover:bg-[#1d7f8d]"
              disabled={!ready || busy || !offerUri}
              onClick={onSendOffer}
            >
              Send offer to wallet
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

          <div className="bg-muted overflow-hidden rounded-lg p-3">
            <div className="flex items-center justify-between">
              <span
                className={`text-xs ${statusIsError ? "text-destructive" : "text-muted-foreground"}`}
                aria-live="polite"
              >
                Status: {status || "Idle"}
              </span>
              <span className="text-primary font-mono text-xs">
                Credential Receipt
              </span>
            </div>
            <pre className="text-muted-foreground mt-2 max-h-64 overflow-auto font-mono text-xs break-all whitespace-pre-wrap">
              {receiptJson ?? (
                <span className="text-muted-foreground italic">
                  // Waiting for offer acceptance…
                </span>
              )}
            </pre>
          </div>
        </CardContent>
        <CardFooter className="text-muted-foreground bg-muted/50 justify-between text-xs">
          <span className="flex items-center gap-2">
            <span className="size-2 shrink-0 rounded-full bg-green-500" />
            Demo OID4VCI issuer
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
        </CardFooter>
      </Card>
    </div>
  );
}
