import Link from "next/link";
import { FileTextIcon, LifeBuoyIcon, SquareTerminalIcon } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { WalletActions, type IWalletActionsProps } from "./WalletActions";
import { cn } from "../lib/utils";

function TestPanelHeader({ className }: { className?: string }) {
  return (
    <div className={cn(className)}>
      <div className="flex items-center gap-2.5">
        <SquareTerminalIcon className="text-primary size-6 shrink-0" />
        <h2 className="font-heading text-2xl font-semibold">
          Wallet Integration Test
        </h2>
      </div>
      <p className="text-muted-foreground mt-1.5 text-sm">
        Exercise connect (`eth_requestAccounts`), personal_sign, eth_signTypedData_v4,
        SIWE, chain switch, ERC-20 reads, and EIP-7715 delegations. The wallet flyout
        stays hidden until an action needs it.
      </p>
    </div>
  );
}

function TestPanelFooter({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "text-muted-foreground bg-muted/50 flex flex-col gap-3 text-xs sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <span className="flex items-center gap-2">
        <span className="size-2 shrink-0 rounded-full bg-green-500" />
        Service Online: v1.0.4-stable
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

/** Test mode: EIP-1193 actions with the branding wallet hidden. */
export function TestPanel(props: IWalletActionsProps) {
  return (
    <div className="flex w-full flex-1 flex-col md:mx-auto md:max-w-2xl md:p-6">
      <div className="bg-background flex min-h-0 flex-1 flex-col md:hidden">
        <TestPanelHeader className="border-border border-b px-4 py-4" />
        <div className="min-h-0 flex-1 px-4 py-4">
          <WalletActions {...props} />
        </div>
        <TestPanelFooter className="border-border border-t px-4 py-3" />
      </div>

      <Card className="hidden shadow-lg shadow-slate-200/50 md:flex">
        <CardHeader className="border-b">
          <TestPanelHeader />
        </CardHeader>
        <CardContent>
          <WalletActions {...props} />
        </CardContent>
        <CardFooter>
          <TestPanelFooter className="w-full" />
        </CardFooter>
      </Card>
    </div>
  );
}
