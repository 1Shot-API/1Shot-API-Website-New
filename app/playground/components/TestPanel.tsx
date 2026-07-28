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

/** Test mode: EIP-1193 actions with the branding wallet hidden. */
export function TestPanel(props: IWalletActionsProps) {
  return (
    <div className="mx-auto w-full max-w-2xl p-4 sm:p-6">
      <Card className="shadow-lg shadow-slate-200/50">
        <CardHeader className="border-b">
          <div className="flex items-center gap-2.5">
            <SquareTerminalIcon className="text-primary size-6 shrink-0" />
            <CardTitle className="font-heading text-2xl font-semibold">
              Wallet Integration Test
            </CardTitle>
          </div>
          <CardDescription className="mt-1.5">
            Exercise connect, personal_sign, chain switch, and ERC-20 reads. The
            wallet flyout stays hidden until an action needs it.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <WalletActions {...props} />
        </CardContent>
        <CardFooter className="text-muted-foreground bg-muted/50 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs">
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
        </CardFooter>
      </Card>
    </div>
  );
}
