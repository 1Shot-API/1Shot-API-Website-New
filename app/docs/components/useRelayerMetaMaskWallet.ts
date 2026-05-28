"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { getAddress } from "viem";
import type { Address } from "viem";
import {
  accountMismatchMessage,
  fetchActiveAccount,
  getMetaMaskProvider,
  subscribeAccountsChanged,
  type MetaMaskProvider,
} from "./relayerWalletUtils";

type UseRelayerMetaMaskWalletOptions = {
  chainId?: string;
  onStatus?: (message: string) => void;
};

export function useRelayerMetaMaskWallet(options: UseRelayerMetaMaskWalletOptions = {}) {
  const { chainId, onStatus } = options;
  const [walletAddress, setWalletAddress] = useState<Address | null>(null);
  const [activeAddress, setActiveAddress] = useState<Address | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [working, setWorking] = useState(false);

  const accountMismatch = useMemo(() => {
    if (!walletAddress || !activeAddress) return false;
    return walletAddress !== activeAddress;
  }, [walletAddress, activeAddress]);

  const syncActiveAccount = useCallback(async (provider: MetaMaskProvider) => {
    const active = await fetchActiveAccount(provider);
    setActiveAddress(active);
    return active;
  }, []);

  const handleAccountsChanged = useCallback(
    (accounts: string[]) => {
      if (!accounts.length) {
        setWalletAddress(null);
        setActiveAddress(null);
        setIsConnected(false);
        onStatus?.("MetaMask disconnected. Connect again to continue.");
        return;
      }

      const nextActive = getAddress(String(accounts[0]));
      setActiveAddress(nextActive);

      if (walletAddress && nextActive !== walletAddress) {
        onStatus?.(accountMismatchMessage(walletAddress, nextActive));
      } else if (walletAddress && nextActive === walletAddress) {
        onStatus?.(`Wallet connected (${walletAddress}). Ready to sign.`);
      }
    },
    [walletAddress, onStatus],
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    let provider: MetaMaskProvider;
    try {
      provider = getMetaMaskProvider();
    } catch {
      return;
    }

    const unsubscribe = subscribeAccountsChanged(provider, handleAccountsChanged);

    const onFocus = () => {
      if (!isConnected || !walletAddress) return;
      void syncActiveAccount(provider).then((active) => {
        if (active && walletAddress && active !== walletAddress) {
          onStatus?.(accountMismatchMessage(walletAddress, active));
        }
      });
    };

    window.addEventListener("focus", onFocus);
    return () => {
      unsubscribe();
      window.removeEventListener("focus", onFocus);
    };
  }, [handleAccountsChanged, isConnected, walletAddress, syncActiveAccount, onStatus]);

  const onConnect = useCallback(async () => {
    setWorking(true);
    try {
      const provider = getMetaMaskProvider();
      const requested = await provider.request({ method: "eth_requestAccounts" });
      const requestedAccounts = Array.isArray(requested) ? requested : [];
      if (!requestedAccounts.length) throw new Error("No MetaMask account authorized.");

      const connectedAddress = getAddress(String(requestedAccounts[0]));
      setWalletAddress(connectedAddress);
      setActiveAddress(connectedAddress);
      setIsConnected(true);

      if (chainId) {
        try {
          await provider.request({
            method: "wallet_switchEthereumChain",
            params: [{ chainId: `0x${Number(chainId).toString(16)}` }],
          });
        } catch {
          // Non-fatal: user may stay on a different chain while still signing locally.
        }
      }

      await syncActiveAccount(provider);
      onStatus?.(`Wallet connected (${connectedAddress}). Ready to sign.`);
    } catch (error) {
      setWalletAddress(null);
      setActiveAddress(null);
      setIsConnected(false);
      onStatus?.(error instanceof Error ? error.message : "Wallet connection failed.");
    } finally {
      setWorking(false);
    }
  }, [chainId, onStatus, syncActiveAccount]);

  return {
    walletAddress,
    activeAddress,
    accountMismatch,
    isConnected,
    working,
    onConnect,
    getProvider: getMetaMaskProvider,
  };
}
