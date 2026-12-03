import type { WalletConnectTabMode } from "./requestClaims";
import type { VerifyState } from "./verify";

export type ConsentProposal = {
  id: number;
  name: string;
  url: string;
  verify: VerifyState;
};

export type ConsentRequest = {
  id: number;
  topic: string;
  method: string;
  name: string;
  url: string;
  verify: VerifyState;
};

export type SessionSummary = {
  topic: string;
  name: string;
  url: string;
  /** Learned from a dApp tab: the app opens its own 1Shot tab per request. */
  opensOwnTabs: boolean;
};

export type ReturnTarget = {
  name: string;
  url: string;
};

export type WalletConnectHandlers = {
  onProposal: (proposal: ConsentProposal | null) => void;
  onRequest: (request: ConsentRequest | null) => void;
  onSessions: (sessions: SessionSummary[]) => void;
  onStatus: (message: string | null, isError?: boolean) => void;
  onReturn: (target: ReturnTarget) => void;
  /** Requests this tab is currently asking the user to confirm. */
  onWaiting: (count: number) => void;
};

export type WalletConnectActions = {
  mode: WalletConnectTabMode;
  approveProposal: () => Promise<void>;
  rejectProposal: () => Promise<void>;
  rejectRequest: () => Promise<void>;
  disconnect: (topic: string) => Promise<void>;
  stop: () => void;
};
