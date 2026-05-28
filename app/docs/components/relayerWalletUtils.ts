import { getAddress } from "viem";
import type { Address } from "viem";

export type MetaMaskProvider = {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
  on?: (event: "accountsChanged", handler: (accounts: string[]) => void) => void;
  removeListener?: (event: "accountsChanged", handler: (accounts: string[]) => void) => void;
};

export function getMetaMaskProvider(): MetaMaskProvider {
  if (typeof window === "undefined") {
    throw new Error("MetaMask is only available in the browser.");
  }
  const provider = (window as Window & { ethereum?: MetaMaskProvider }).ethereum;
  if (!provider) {
    throw new Error("MetaMask extension not detected.");
  }
  return provider;
}

export function formatShortAddress(address: Address): string {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

export async function fetchActiveAccount(provider: MetaMaskProvider): Promise<Address | null> {
  const accounts = await provider.request({ method: "eth_accounts" });
  if (!Array.isArray(accounts) || !accounts.length) return null;
  return getAddress(String(accounts[0]));
}

export function accountMismatchMessage(connected: Address, active: Address): string {
  return `MetaMask active account (${formatShortAddress(active)}) differs from connected account (${formatShortAddress(connected)}). Switch accounts in MetaMask or click Reconnect.`;
}

export async function assertActiveAccountMatches(
  expected: Address,
  provider: MetaMaskProvider,
): Promise<void> {
  const active = await fetchActiveAccount(provider);
  if (!active) {
    throw new Error("No MetaMask account is active. Connect again.");
  }
  if (active !== getAddress(expected)) {
    throw new Error(accountMismatchMessage(expected, active));
  }
}

export function assertDelegationDelegator(decoded: unknown[], expected: Address): void {
  const first = decoded[0] as { delegator?: string } | undefined;
  if (!first?.delegator) {
    throw new Error("Delegation missing delegator field.");
  }
  const delegator = getAddress(first.delegator as Address);
  const connected = getAddress(expected);
  if (delegator !== connected) {
    throw new Error(
      `Signed delegation is for ${delegator}, but you connected ${connected}. Switch MetaMask to the connected account or click Reconnect.`,
    );
  }
}

export function subscribeAccountsChanged(
  provider: MetaMaskProvider,
  handler: (accounts: string[]) => void,
): () => void {
  if (typeof provider.on === "function") {
    provider.on("accountsChanged", handler);
    return () => provider.removeListener?.("accountsChanged", handler);
  }
  return () => undefined;
}
