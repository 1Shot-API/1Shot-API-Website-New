import { type LucideIcon ,
  ArrowLeftRightIcon,
  BanknoteIcon,
  CoinsIcon,
  LandmarkIcon,
  PenLineIcon,
  PlusCircleIcon,
  RepeatIcon,
  ScanEyeIcon,
  ShieldIcon,
  SproutIcon,
} from "lucide-react";

import type { TestActionSection } from "../components/WalletActions";

export type TestActionSectionMeta = {
  label: string;
  description: string;
};

export const TEST_ACTION_SECTIONS: Record<
  TestActionSection,
  TestActionSectionMeta
> = {
  focus: {
    label: "Focus mode",
    description:
      "Host-controlled shell: lock the wallet to one chain + asset, or restore general mode.",
  },
  addAsset: {
    label: "Add Asset",
    description:
      "Propose a tracked asset via addAsset (user must confirm in the wallet). Optional HTTPS iconUrl is shown after approval.",
  },
  onrampBridge: {
    label: "Bridge",
    description: "Open gasless CCTP USDC bridge via the host bridge RPC.",
  },
  onramp: {
    label: "Onramp",
    description: "Open Circle fiat onramp for USDC via the host onramp RPC.",
  },
  signing: {
    label: "Signing",
    description:
      "Exercise personal_sign, EIP-712 typed data, and SIWE message signing.",
  },
  transfers: {
    label: "Transfers",
    description:
      "Send relayer payment stablecoins on the selected chain. Balance updates automatically for the token you pick.",
  },
  delegations: {
    label: "Delegations",
    description:
      "Discover supported EIP-7715 permission types, configure a request, then grant via the wallet. The delegate address is the to field — use the 1Shot relayer targetAddress for direct redemption (Path B1).",
  },
  swaps: {
    label: "Swaps",
    description:
      "Cross-chain swaps demo powered by LI.FI using the embedded wallet provider with clear signing.",
  },
  yield: {
    label: "Yield",
    description:
      "Deposit Arc USDC into the Aave USDC vault. The wallet switches to Arc and tracks the vault token before the deposit.",
  },
  x402: {
    label: "x402",
    description:
      "Fetch paid resources and sign x402 payments with the connected wallet.",
  },
};

export const TEST_ACTION_SECTION_ICONS: Record<TestActionSection, LucideIcon> =
  {
    focus: ScanEyeIcon,
    addAsset: PlusCircleIcon,
    onrampBridge: LandmarkIcon,
    onramp: BanknoteIcon,
    signing: PenLineIcon,
    transfers: ArrowLeftRightIcon,
    delegations: ShieldIcon,
    swaps: RepeatIcon,
    yield: SproutIcon,
    x402: CoinsIcon,
  };

export function testActionSectionLabel(section: TestActionSection): string {
  return TEST_ACTION_SECTIONS[section].label;
}

export function testActionSectionDescription(
  section: TestActionSection,
): string {
  return TEST_ACTION_SECTIONS[section].description;
}

export function testActionSectionIcon(section: TestActionSection): LucideIcon {
  return TEST_ACTION_SECTION_ICONS[section];
}
