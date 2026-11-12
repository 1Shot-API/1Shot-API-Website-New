import type { EIP1193Provider } from "@1shotapi/ows-provider";
import { EVMAccountAddress, EVMChainId } from "@1shotapi/ows-types";
import { x402Client } from "@x402/core/client";
import { x402HTTPClient } from "@x402/core/http";
import type { PaymentRequired, PaymentRequirements } from "@x402/core/types";
import { registerExactEvmScheme } from "@x402/evm/exact/client";
import { getAddress } from "viem";

import { HOST_CHAINS } from "../components/WalletActions";

import { createX402Eip1193Signer } from "./createX402Eip1193Signer";

const PROXY_PATH = "/playground/x402/proxy";

export function jsonSafeStringify(value: unknown, space?: number): string {
  return JSON.stringify(
    value,
    (_, entry) => (typeof entry === "bigint" ? entry.toString() : entry),
    space,
  );
}

export type X402ProxyEncoding = "text" | "json" | "base64";

export interface IX402ProxyResponse {
  status: number;
  body: string | object;
  contentType: string;
  encoding: X402ProxyEncoding;
  headers: Record<string, string>;
}

export type X402DisplayMode = "json" | "text" | "image";

export interface IX402PurchaseResult {
  status: number;
  contentType: string;
  displayMode: X402DisplayMode;
  displayText: string;
  imageDataUrl?: string;
  settlementHeader?: unknown;
  rawBody: unknown;
}

export interface IX402PaymentSummary {
  scheme: string;
  network: string;
  networkLabel: string;
  chainIdHex: string | null;
  asset: string;
  amount: string;
  amountFormatted: string | null;
  payTo: string;
  assetTransferMethod: string | null;
  supported: boolean;
  unsupportedReason: string | null;
}

function headerLookup(
  headers: Record<string, string>,
  name: string,
): string | null {
  const lower = name.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === lower) {
      return value;
    }
  }
  return null;
}

export async function fetchViaProxy(
  url: string,
  headers?: Record<string, string>,
): Promise<IX402ProxyResponse> {
  const response = await fetch(PROXY_PATH, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ url, headers }),
  });

  const envelope = (await response.json()) as {
    error?: string;
    status?: number;
    body?: string | object;
    contentType?: string;
    encoding?: X402ProxyEncoding;
    headers?: Record<string, string>;
  };

  if (!response.ok) {
    throw new Error(envelope.error ?? `Proxy request failed (${response.status}).`);
  }

  if (typeof envelope.status !== "number") {
    throw new Error("Proxy returned an invalid response.");
  }

  return {
    status: envelope.status,
    body: envelope.body ?? "",
    contentType: envelope.contentType ?? "application/octet-stream",
    encoding: envelope.encoding ?? "text",
    headers: envelope.headers ?? {},
  };
}

function parseProxyBody(proxy: IX402ProxyResponse): unknown {
  if (proxy.encoding === "json" && proxy.body && typeof proxy.body === "object") {
    return proxy.body;
  }
  if (proxy.encoding === "text" && typeof proxy.body === "string") {
    return proxy.body;
  }
  return proxy.body;
}

export function parsePaymentRequired(proxy: IX402ProxyResponse): PaymentRequired {
  if (proxy.status !== 402) {
    throw new Error(
      proxy.status === 200
        ? "Resource did not require payment (HTTP 200)."
        : `Expected HTTP 402, received ${proxy.status}.`,
    );
  }

  const httpClient = new x402HTTPClient(new x402Client());
  try {
    return httpClient.getPaymentRequiredResponse(
      (name) => headerLookup(proxy.headers, name),
      parseProxyBody(proxy),
    );
  } catch (error) {
    throw new Error(
      error instanceof Error
        ? error.message
        : "Could not parse x402 payment requirements.",
    );
  }
}

function caip2ToHexChainId(network: string): string | null {
  const match = /^eip155:(\d+)$/.exec(network);
  if (!match) {
    return null;
  }
  const id = Number(match[1]);
  if (!Number.isFinite(id)) {
    return null;
  }
  return `0x${id.toString(16)}` as `0x${string}`;
}

function networkLabel(network: string, chainIdHex: string | null): string {
  if (chainIdHex) {
    const known = HOST_CHAINS.find(
      (chain) => chain.value.toLowerCase() === chainIdHex.toLowerCase(),
    );
    if (known) {
      return known.label;
    }
  }
  return network;
}

function tokenDecimalsFromExtra(extra: Record<string, unknown> | null): number {
  if (!extra) {
    return 6;
  }
  const raw =
    extra.decimals ?? extra.tokenDecimals ?? extra.assetDecimals ?? null;
  if (typeof raw === "number" && Number.isInteger(raw) && raw >= 0) {
    return raw;
  }
  if (typeof raw === "string" && /^\d+$/.test(raw)) {
    return Number.parseInt(raw, 10);
  }
  return 6;
}

function formatAtomicAmount(amount: string, decimals = 6): string | null {
  try {
    const value = BigInt(amount);
    const whole = value / 10n ** BigInt(decimals);
    const fraction = value % 10n ** BigInt(decimals);
    const fractionStr = fraction.toString().padStart(decimals, "0").replace(/0+$/, "");
    return fractionStr ? `${whole}.${fractionStr}` : `${whole}`;
  } catch {
    return null;
  }
}

function summarizeRequirement(
  requirement: PaymentRequirements,
): IX402PaymentSummary {
  const network = String(requirement.network);
  const chainIdHex = caip2ToHexChainId(network);
  const extra =
    requirement.extra && typeof requirement.extra === "object"
      ? (requirement.extra as Record<string, unknown>)
      : null;
  const assetTransferMethod =
    extra && typeof extra.assetTransferMethod === "string"
      ? extra.assetTransferMethod
      : null;
  const scheme = String(requirement.scheme ?? "exact");

  let supported = scheme === "exact";
  let unsupportedReason: string | null = null;

  if (!network.startsWith("eip155:")) {
    supported = false;
    unsupportedReason = "Only EVM (eip155) networks are supported in this demo.";
  } else if (scheme !== "exact") {
    supported = false;
    unsupportedReason = `Scheme "${scheme}" is not supported yet. Use exact + EIP-3009.`;
  } else if (
    assetTransferMethod &&
    assetTransferMethod !== "erc3009" &&
    assetTransferMethod !== "eip3009"
  ) {
    supported = false;
    unsupportedReason = `Asset transfer method "${assetTransferMethod}" is not supported. Use EIP-3009.`;
  }

  const amount = String(requirement.amount ?? "0");
  const amountFormatted = formatAtomicAmount(
    amount,
    tokenDecimalsFromExtra(extra),
  );

  return {
    scheme,
    network,
    networkLabel: networkLabel(network, chainIdHex),
    chainIdHex,
    asset: String(requirement.asset ?? ""),
    amount,
    amountFormatted,
    payTo: String(requirement.payTo ?? ""),
    assetTransferMethod,
    supported,
    unsupportedReason,
  };
}

export function formatPaymentRequired(
  paymentRequired: PaymentRequired,
): IX402PaymentSummary[] {
  const accepts = Array.isArray(paymentRequired.accepts)
    ? paymentRequired.accepts
    : [];
  if (accepts.length === 0) {
    throw new Error("Payment required response has no accepted payment options.");
  }
  return accepts.map((requirement) => summarizeRequirement(requirement));
}

export function paymentRequiredSupportsWallet(
  summaries: IX402PaymentSummary[],
): { supported: boolean; reason: string | null } {
  const firstSupported = summaries.find((summary) => summary.supported);
  if (firstSupported) {
    return { supported: true, reason: null };
  }
  return {
    supported: false,
    reason:
      summaries[0]?.unsupportedReason ??
      "No supported payment option for this wallet demo.",
  };
}

async function ensureWalletChain(
  provider: EIP1193Provider,
  account: string,
  chainIdHex: string,
): Promise<void> {
  const current = (await provider.request({ method: "eth_chainId" })) as string;
  if (current.toLowerCase() === chainIdHex.toLowerCase()) {
    return;
  }

  try {
    await provider.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: EVMChainId(chainIdHex as `0x${string}`) }],
    });
  } catch (error) {
    throw new Error(
      error instanceof Error
        ? `Switch to the required network before purchasing: ${error.message}`
        : "Switch to the required network before purchasing.",
    );
  }
}

function buildDisplayResult(
  proxy: IX402ProxyResponse,
  settlementHeader?: unknown,
): IX402PurchaseResult {
  const { contentType } = proxy;

  if (contentType.startsWith("image/") && proxy.encoding === "base64") {
    const base64 = typeof proxy.body === "string" ? proxy.body : "";
    const dataUrl = `data:${contentType};base64,${base64}`;
    return {
      status: proxy.status,
      contentType,
      displayMode: "image",
      displayText: dataUrl,
      imageDataUrl: dataUrl,
      settlementHeader,
      rawBody: proxy.body,
    };
  }

  if (proxy.encoding === "json" && proxy.body && typeof proxy.body === "object") {
    const text = jsonSafeStringify(proxy.body, 2);
    return {
      status: proxy.status,
      contentType,
      displayMode: "json",
      displayText: text,
      settlementHeader,
      rawBody: proxy.body,
    };
  }

  const text = typeof proxy.body === "string" ? proxy.body : String(proxy.body);
  return {
    status: proxy.status,
    contentType,
    displayMode: "text",
    displayText: text,
    settlementHeader,
    rawBody: proxy.body,
  };
}

export async function purchaseViaProxy({
  url,
  paymentRequired,
  provider,
  account,
}: {
  url: string;
  paymentRequired: PaymentRequired;
  provider: EIP1193Provider;
  account: string;
}): Promise<IX402PurchaseResult> {
  const summaries = formatPaymentRequired(paymentRequired);
  const { supported, reason } = paymentRequiredSupportsWallet(summaries);
  if (!supported) {
    throw new Error(reason ?? "Unsupported payment requirements.");
  }

  const selected = summaries.find((summary) => summary.supported);
  if (!selected?.chainIdHex) {
    throw new Error("Could not determine required EVM chain for payment.");
  }

  await ensureWalletChain(provider, account, selected.chainIdHex);

  const checksumAddress = getAddress(account) as `0x${string}`;
  const signer = createX402Eip1193Signer(provider, checksumAddress);

  const client = new x402Client();
  client.setSpendControls(false);
  registerExactEvmScheme(client, { signer });

  const httpClient = new x402HTTPClient(client);
  const paymentPayload = await httpClient.createPaymentPayload(paymentRequired);
  const paymentHeaders = httpClient.encodePaymentSignatureHeader(paymentPayload);

  const paidProxy = await fetchViaProxy(url, paymentHeaders);

  let settlementHeader: unknown;
  try {
    settlementHeader = httpClient.getPaymentSettleResponse((name) =>
      headerLookup(paidProxy.headers, name),
    );
  } catch {
    settlementHeader = undefined;
  }

  if (!paidProxy.status.toString().startsWith("2")) {
    const preview =
      typeof paidProxy.body === "string"
        ? paidProxy.body.slice(0, 200)
        : jsonSafeStringify(paidProxy.body).slice(0, 200);
    throw new Error(
      `Paid request failed with HTTP ${paidProxy.status}: ${preview}`,
    );
  }

  return buildDisplayResult(paidProxy, settlementHeader);
}

export async function ensureWalletAccount(
  provider: EIP1193Provider,
): Promise<string> {
  let accounts = (await provider.request({ method: "eth_accounts" })) as string[];
  if (!accounts[0]) {
    accounts = (await provider.request({
      method: "eth_requestAccounts",
    })) as string[];
  }
  const account = accounts[0];
  if (!account) {
    throw new Error("Connect your wallet before purchasing.");
  }
  return EVMAccountAddress(getAddress(account) as `0x${string}`);
}
