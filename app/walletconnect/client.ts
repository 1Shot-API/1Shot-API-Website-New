import {
  EWalletPresentationMode,
  OWSProxy,
} from "@1shotapi/ows-provider";

import { WALLET_IFRAME_URL } from "../lib/embedded-wallet-url";
import { subscribeWalletAnalytics } from "../lib/wallet-analytics";

import { readWalletConnectLaunch } from "./link";
import { WALLET_PANEL_HEIGHT, WALLET_PANEL_WIDTH } from "./panel";
import { WALLETCONNECT_PROJECT_ID } from "./projectId";
import { startWalletConnectSession } from "./session";
import type { WalletConnectActions, WalletConnectHandlers } from "./types";

export async function mountWalletConnectHost(
  container: HTMLElement,
  handlers: WalletConnectHandlers,
): Promise<WalletConnectActions> {
  const proxy = await OWSProxy.create(container, WALLET_IFRAME_URL, {
    presentationMode: EWalletPresentationMode.Inline,
    walletSizeX: WALLET_PANEL_WIDTH,
    walletSizeY: WALLET_PANEL_HEIGHT,
  });

  try {
    await proxy.rpc("configure", {
      copy: { productName: "1Shot Wallet" },
    });
  } catch (error) {
    console.warn("[walletconnect] configure failed", error);
  }

  const unsubscribe = subscribeWalletAnalytics(proxy, "walletconnect");

  const stopProxy = () => {
    unsubscribe();
    proxy.destroy();
  };

  if (!WALLETCONNECT_PROJECT_ID) {
    handlers.onStatus("WalletConnect is not configured.", true);
    return {
      approveProposal: async () => {},
      rejectProposal: async () => {},
      rejectRequest: async () => {},
      disconnect: async () => {},
      stop: stopProxy,
    };
  }

  try {
    const launch = readWalletConnectLaunch(
      window.location.search,
      window.location.hash,
    );
    const session = await startWalletConnectSession({
      proxy,
      projectId: WALLETCONNECT_PROJECT_ID,
      launch,
      handlers,
    });
    return {
      ...session,
      stop() {
        session.stop();
        stopProxy();
      },
    };
  } catch (error) {
    stopProxy();
    throw error;
  }
}
