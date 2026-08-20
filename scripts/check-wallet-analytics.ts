import {
  buildWalletGaParams,
  walletEventToGaEventName,
  type WalletAnalyticsSurface,
} from "../app/lib/wallet-analytics.ts";
import type { IOWSAnalyticsEvent } from "@1shotapi/ows-types";

function assert(condition: boolean, message: string): void {
  if (!condition) {
    console.error(message);
    process.exitCode = 1;
  }
}

function makeEvent(
  overrides: Partial<IOWSAnalyticsEvent> & Pick<IOWSAnalyticsEvent, "name">,
): IOWSAnalyticsEvent {
  return {
    eventId: "00000000-0000-4000-8000-000000000001" as IOWSAnalyticsEvent["eventId"],
    timestamp: 1_700_000_000 as IOWSAnalyticsEvent["timestamp"],
    hostDomain: "www.1shotapi.com" as IOWSAnalyticsEvent["hostDomain"],
    ...overrides,
  };
}

assert(
  walletEventToGaEventName("PersonalSign") === "wallet_personal_sign",
  "PersonalSign should map to wallet_personal_sign",
);

assert(
  walletEventToGaEventName("TransactionSubmitFailed") ===
    "wallet_transaction_submit_failed",
  "TransactionSubmitFailed should map to wallet_transaction_submit_failed",
);

const richEvent = makeEvent({
  name: "TransactionSubmitted",
  accountAddress: "0xabc" as never,
  to: "0xdef" as never,
  txHash: "0x123" as never,
  chainId: "0x1" as never,
  durationMs: 42,
  methodId: "0xa9059cbb",
});

const params = buildWalletGaParams(richEvent, "playground");

assert(params.chain_id === "0x1", "chain_id should be forwarded");
assert(params.duration_ms === 42, "duration_ms should be forwarded");
assert(params.method_id === "0xa9059cbb", "method_id should be forwarded");
assert(params.wallet_surface === "playground", "wallet_surface should be set");
assert(
  params.wallet_event_name === "TransactionSubmitted",
  "wallet_event_name should mirror event.name",
);
assert(
  !("accountAddress" in params) &&
    !("account_address" in params) &&
    !("to" in params) &&
    !("tx_hash" in params) &&
    !("txHash" in params),
  "PII fields must not appear in GA params",
);

const surfaces: WalletAnalyticsSurface[] = [
  "homepage",
  "wallet_page",
  "playground",
];
for (const surface of surfaces) {
  const surfaceParams = buildWalletGaParams(
    makeEvent({ name: "PersonalSignCancelled" }),
    surface,
  );
  assert(
    surfaceParams.wallet_surface === surface,
    `wallet_surface should be ${surface}`,
  );
}

const gtagCalls: unknown[][] = [];
Object.defineProperty(globalThis, "window", {
  configurable: true,
  writable: true,
  value: {
    gtag: (...args: unknown[]) => {
      gtagCalls.push(args);
    },
  },
});

const { trackWalletAnalyticsEvent } = await import(
  "../app/lib/wallet-analytics.ts"
);

trackWalletAnalyticsEvent(
  makeEvent({ name: "AccountCreated", accountAddress: "0xsecret" as never }),
  "homepage",
);

assert(gtagCalls.length === 1, "trackWalletAnalyticsEvent should call gtag once");
assert(gtagCalls[0]?.[0] === "event", "gtag first arg should be event");
assert(
  gtagCalls[0]?.[1] === "wallet_account_created",
  "gtag event name should be wallet_account_created",
);
const gtagParams = gtagCalls[0]?.[2] as Record<string, unknown>;
assert(
  gtagParams?.wallet_surface === "homepage",
  "gtag params should include wallet_surface",
);
assert(
  !("accountAddress" in gtagParams) && !("account_address" in gtagParams),
  "gtag params must not include account address",
);

if (process.exitCode === 1) {
  console.error("Wallet analytics check failed.");
  process.exit(1);
}

console.log("Wallet analytics checks OK.");
