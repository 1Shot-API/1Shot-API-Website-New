"use client";

import Link from "next/link";
import {
  ArrowLeftRightIcon,
  BanknoteIcon,
  ChevronRightIcon,
  CoinsIcon,
  LandmarkIcon,
  PenLineIcon,
  PlusCircleIcon,
  RepeatIcon,
  ScanEyeIcon,
  ShieldIcon,
} from "lucide-react";
import type { SignMode } from "../constants/signDemo";
import { Separator } from "./ui/separator";
import { hrefForTestSection } from "../lib/playgroundAnchors";
import { cn } from "../lib/utils";
import type { TestActionSection, UsdcMode } from "./WalletActions";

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
  label: string;
  icon: typeof PenLineIcon;
  subtitle: string;
};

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
    {
      section: "focus",
      label: "Focus mode",
      icon: ScanEyeIcon,
      subtitle: "General",
    },
    {
      section: "addAsset",
      label: "Add Asset",
      icon: PlusCircleIcon,
      subtitle: "Presets",
    },
    {
      section: "onrampBridge",
      label: "Bridge",
      icon: LandmarkIcon,
      subtitle: "CCTP",
    },
    {
      section: "onramp",
      label: "Onramp",
      icon: BanknoteIcon,
      subtitle: "USDC",
    },
  ];

  const actionItems: SidebarItem[] = [
    {
      section: "signing",
      label: "Signing",
      icon: PenLineIcon,
      subtitle: signModeLabel(signMode),
    },
    {
      section: "transfers",
      label: "Transfers",
      icon: ArrowLeftRightIcon,
      subtitle: usdcModeLabel(usdcMode, tokenSymbol),
    },
    {
      section: "delegations",
      label: "Delegations",
      icon: ShieldIcon,
      subtitle:
        sessionGrantCount > 0
          ? `${sessionGrantCount} grant${sessionGrantCount === 1 ? "" : "s"}`
          : "EIP-7715",
    },
    {
      section: "swaps",
      label: "Swaps",
      icon: RepeatIcon,
      subtitle: "LiFi",
    },
    {
      section: "x402",
      label: "x402",
      icon: CoinsIcon,
      subtitle: "Demo",
    },
  ];

  function renderRow(item: SidebarItem) {
    const Icon = item.icon;
    const isActive = activeSection === item.section;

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
          <span className="min-w-0 flex-1 font-medium">{item.label}</span>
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
      <div className="border-border shrink-0 border-b px-4 py-4">
        <p className="text-muted-foreground text-[11px] font-semibold tracking-[0.14em] uppercase">
          Wallet Actions
        </p>
      </div>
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
