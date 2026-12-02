import {
  EWalletPresentationMode,
  OWSProxy,
} from "@1shotapi/ows-provider";

import { WALLET_IFRAME_URL } from "../lib/embedded-wallet-url";
import { subscribeWalletAnalytics } from "../lib/wallet-analytics";

import type { WalletConnectLaunch } from "./link";
import { WALLET_PANEL_HEIGHT, WALLET_PANEL_WIDTH } from "./panel";
import { WALLETCONNECT_PROJECT_ID } from "./projectId";
import {
  tabModeForLaunch,
  type RequestClaims,
  type RequestLock,
  type WalletConnectTabMode,
} from "./requestClaims";
import { startWalletConnectSession } from "./session";
import type { WalletConnectActions, WalletConnectHandlers } from "./types";

function inertActions(
  mode: WalletConnectTabMode,
  stop: () => void,
): WalletConnectActions {
  return {
    mode,
    approveProposal: async () => {},
    rejectProposal: async () => {},
    rejectRequest: async () => {},
    disconnect: async () => {},
    stop,
  };
}

export async function mountWalletConnectHost(
  container: HTMLElement,
  claim: {
    launch: WalletConnectLaunch;
    claims: RequestClaims;
    requestLock: RequestLock | null;
  },
  handlers: WalletConnectHandlers,
): Promise<WalletConnectActions> {
  const { launch, claims, requestLock } = claim;
  const mode = tabModeForLaunch(launch);

  const releaseClaims = () => {
    requestLock?.release();
  };

  let proxy: OWSProxy;
  try {
    proxy = await OWSProxy.create(container, WALLET_IFRAME_URL, {
      presentationMode: EWalletPresentationMode.Inline,
      walletSizeX: WALLET_PANEL_WIDTH,
      walletSizeY: WALLET_PANEL_HEIGHT,
    });
  } catch (error) {
    releaseClaims();
    throw error;
  }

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
    releaseClaims();
    handlers.onStatus("WalletConnect is not configured.", true);
    return inertActions(mode, stopProxy);
  }

  try {
    const session = await startWalletConnectSession({
      proxy,
      projectId: WALLETCONNECT_PROJECT_ID,
      launch,
      mode,
      claims,
      requestLock,
      handlers,
    });
    return {
      ...session,
      mode,
      stop() {
        session.stop();
        stopProxy();
      },
    };
  } catch (error) {
    releaseClaims();
    stopProxy();
    throw error;
  }
}
