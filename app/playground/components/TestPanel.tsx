"use client";

import { FileTextIcon, LifeBuoyIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import {
  testActionSectionIcon,
  testActionSectionLabel,
} from "../constants/testActionSections";
import { cn } from "../lib/utils";

import { TestActionsSidebar } from "./TestActionsSidebar";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "./ui/card";
import {
  WalletActions,
  type IWalletActionsProps,
  type TestActionSection,
} from "./WalletActions";

type MobilePane = "actions" | "panel";

function TestPanelHeader({
  activeSection,
  className,
}: {
  activeSection: TestActionSection;
  className?: string;
}) {
  const Icon = testActionSectionIcon(activeSection);
  const title = testActionSectionLabel(activeSection);

  return (
    <div className={cn(className)}>
      <div className="flex items-center gap-2.5">
        <Icon className="text-primary size-6 shrink-0" />
        <h2 className="font-heading text-xl font-semibold sm:text-2xl">
          {title}
        </h2>
      </div>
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
        Service Online
      </span>
      <span className="flex items-center gap-4">
        <Link
          href="/docs/quickstarts/1shot-wallet"
          className="hover:text-foreground flex items-center gap-1.5 no-underline"
        >
          <FileTextIcon className="size-3.5" />
          Wallet Docs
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

export interface ITestPanelProps extends Omit<IWalletActionsProps, "activeSection"> {
  activeSection: TestActionSection;
  onSectionChange: (section: TestActionSection) => void;
}

/** Test mode: EIP-1193 actions with the branding wallet hidden. */
export function TestPanel({
  activeSection,
  onSectionChange,
  ...props
}: ITestPanelProps) {
  const [mobilePane, setMobilePane] = useState<MobilePane>("panel");

  const handleSectionChange = (section: TestActionSection) => {
    onSectionChange(section);
    setMobilePane("panel");
  };

  const selectedTransferToken = props.transferTokens.find(
    (token) =>
      props.transferTokenAddress &&
      token.address.toLowerCase() === props.transferTokenAddress.toLowerCase(),
  );
  const transferTokenSymbol = selectedTransferToken?.symbol ?? "";

  const walletActionsProps: IWalletActionsProps = {
    ...props,
    activeSection,
  };

  return (
    <div className="flex w-full flex-1 flex-col">
      <div className="border-border bg-background sticky top-[calc(var(--site-header-height)+3.5rem)] z-30 flex shrink-0 gap-2 border-b px-4 py-3 max-lg:shadow-sm lg:hidden">
        <Button
          type="button"
          variant={mobilePane === "actions" ? "default" : "outline"}
          className="flex-1"
          onClick={() => setMobilePane("actions")}
        >
          Actions
        </Button>
        <Button
          type="button"
          variant={mobilePane === "panel" ? "default" : "outline"}
          className="flex-1"
          onClick={() => setMobilePane("panel")}
        >
          Panel
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(22rem,26rem)_1fr] lg:items-start">
        <aside
          className={cn(
            "border-border bg-background flex min-w-0 flex-col border-r lg:sticky lg:top-[calc(var(--site-header-height)+3.5rem)] lg:max-h-[calc(100svh-var(--site-header-height)-3.5rem)] lg:min-w-[22rem] lg:overflow-hidden lg:self-start",
            mobilePane !== "actions" && "hidden lg:block",
          )}
          aria-label="Wallet action navigation"
        >
          <TestActionsSidebar
            activeSection={activeSection}
            onSectionChange={handleSectionChange}
            signMode={props.signMode}
            transferTokenSymbol={transferTokenSymbol}
            sessionGrantCount={props.sessionGrants.length}
          />
        </aside>

        <section
          className={cn(
            "relative flex min-w-0 flex-col bg-[#f8fafc]",
            mobilePane !== "panel" && "hidden lg:flex",
          )}
          aria-label="Wallet action panel"
        >
          <div className="flex flex-col p-4 lg:p-6">
            <Card className="w-full max-w-2xl overflow-visible shadow-lg shadow-slate-200/50">
              <CardHeader className="border-b">
                <TestPanelHeader activeSection={activeSection} />
              </CardHeader>
              <CardContent>
                <WalletActions {...walletActionsProps} />
              </CardContent>
              <CardFooter>
                <TestPanelFooter className="w-full" />
              </CardFooter>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
