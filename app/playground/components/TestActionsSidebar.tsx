"use client";

import Link from "next/link";
import { ChevronRightIcon, FlaskConicalIcon } from "lucide-react";
import type { SignMode } from "../constants/signDemo";
import {
  TEST_ACTION_SECTION_ICONS,
  testActionSectionLabel,
} from "../constants/testActionSections";
import { hrefForTestSection } from "../lib/playgroundAnchors";
import { cn } from "../lib/utils";
import type { TestActionSection, UsdcMode } from "./WalletActions";
import { PlaygroundAsideSectionHeader } from "./PlaygroundAsideSectionHeader";
import { Separator } from "./ui/separator";

const NAV_ROW_CLASS = cn(
  "flex w-full items-center gap-3 rounded-md border-l-4 border-transparent px-3 py-2.5 text-left text-sm transition-colors",
  "hover:bg-[#e0f2f4] hover:text-slate-900",
  "data-active:border-[#239aaa] data-active:bg-[#e0f2f4]/60 data-active:text-[#1d7f8d]",
);

function signModeLabel(mode: SignMode): string {
  switch (mode) {
    case "message":
      return "Message";
    case "typedData":
      return "EIP-712";
    case "siwe":
      return "SIWE";
  }
}

function usdcModeLabel(mode: UsdcMode, tokenSymbol: string): string {
  return mode === "send" ? `Send ${tokenSymbol}` : "Balance";
}

type SidebarItem = {
  section: TestActionSection;
  subtitle: string;
};

function sidebarItem(
  section: TestActionSection,
  subtitle: string,
): SidebarItem {
  return { section, subtitle };
}

export interface ITestActionsSidebarProps {
  activeSection: TestActionSection;
  onSectionChange: (section: TestActionSection) => void;
  signMode: SignMode;
  usdcMode: UsdcMode;
  tokenSymbol: string;
  sessionGrantCount: number;
}

export function TestActionsSidebar({
  activeSection,
  onSectionChange,
  signMode,
  usdcMode,
  tokenSymbol,
  sessionGrantCount,
}: ITestActionsSidebarProps) {
  const hostControls: SidebarItem[] = [
    sidebarItem("focus", "General"),
    sidebarItem("addAsset", "Presets"),
    sidebarItem("onrampBridge", "CCTP"),
    sidebarItem("onramp", "USDC"),
  ];

  const actionItems: SidebarItem[] = [
    sidebarItem("signing", signModeLabel(signMode)),
    sidebarItem("transfers", usdcModeLabel(usdcMode, tokenSymbol)),
    sidebarItem(
      "delegations",
      sessionGrantCount > 0
        ? `${sessionGrantCount} grant${sessionGrantCount === 1 ? "" : "s"}`
        : "EIP-7715",
    ),
    sidebarItem("swaps", "LiFi"),
    sidebarItem("x402", "Demo"),
  ];

  function renderRow(item: SidebarItem) {
    const Icon = TEST_ACTION_SECTION_ICONS[item.section];
    const isActive = activeSection === item.section;
    const label = testActionSectionLabel(item.section);

    return (
      <li key={item.section}>
        <Link
          href={hrefForTestSection(item.section)}
          data-active={isActive ? "" : undefined}
          className={NAV_ROW_CLASS}
          aria-current={isActive ? "page" : undefined}
          onClick={(event) => {
            event.preventDefault();
            onSectionChange(item.section);
          }}
        >
          <Icon className="size-[18px] shrink-0 text-slate-500" />
          <span className="min-w-0 flex-1 font-medium">{label}</span>
          <span className="text-muted-foreground flex shrink-0 items-center gap-1 text-xs">
            {item.subtitle}
            <ChevronRightIcon className="size-3.5 opacity-60" />
          </span>
        </Link>
      </li>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <PlaygroundAsideSectionHeader icon={FlaskConicalIcon} title="Test">
        Wallet stays hidden until needed. Use the actions below to exercise
        EIP-1193. See{" "}
        <Link
          href="/docs/quickstarts/1shot-wallet"
          className="text-primary underline underline-offset-2"
        >
          Quickstart: 1Shot Wallet
        </Link>{" "}
        to integrate.
      </PlaygroundAsideSectionHeader>
      <nav
        aria-label="Wallet actions"
        className="min-h-0 flex-1 overflow-y-auto py-3"
      >
        <ul className="m-0 flex list-none flex-col gap-1 px-2 py-0">
          {hostControls.map(renderRow)}
        </ul>
        <Separator className="my-3" />
        <ul className="m-0 flex list-none flex-col gap-1 px-2 py-0">
          {actionItems.map(renderRow)}
        </ul>
      </nav>
    </div>
  );
}
