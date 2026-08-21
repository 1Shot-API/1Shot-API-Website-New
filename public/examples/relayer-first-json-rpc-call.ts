/**
 * Dev script: build a Base Sepolia ERC-7710 bundle (delegation + USDC transfers) and POST it to
 * relayer_send7710Transaction, then poll relayer_getStatus.
 *
 * Loads variables from `scripts/.env`.
 *
 * Env: DELEGATOR_PRIVATE_KEY — EOA that owns the delegator address (defaults to inline dev key).
 *      RELAYER_URL — default https://relayer.1shotapi.dev/relayers
 *      RELAYER_7710_AUTHORIZE — if "true", include EIP-7702 authorizationList
 *      DELEGATION_SECRET — optional; default sample secret reused on every send
 *
 * Flow follows MetaMask's guide:
 * https://docs.metamask.io/smart-accounts-kit/guides/delegation/execute-on-smart-accounts-behalf/
 *
 * Delegation scope: use {@link ScopeType.FunctionCall} (USDC + `transfer` selector) so batched
 * executions match the caveat enforcers. {@link ScopeType.Erc20TransferAmount} with relayer
 * batch mode can revert on-chain with `CaveatEnforcer:invalid-call-type`.
 */
import "./loadScriptsEnv.ts";
import { privateKeyHexFromEnv } from "./privateKeyEnv.ts";
import {
  labeledLine,
  logPollLine,
  printJsonBlock,
  relayStatusLabel,
  section,
  subBanner,
} from "./scriptLog.ts";
import { randomBytes } from "node:crypto";
import {
  createDelegation,
  ScopeType,
  Implementation,
  toMetaMaskSmartAccount,
} from "@metamask/smart-accounts-kit";
import {
  createPublicClient,
  http,
  encodeFunctionData,
  erc20Abi,
  getAddress,
} from "viem";
import { baseSepolia as chain } from "viem/chains";
import { privateKeyToAccount } from "viem/accounts";
import { bytesToHex } from "viem/utils";

const RELAYER_URL =
  process.env.RELAYER_URL ?? "https://relayer.1shotapi.dev/relayers";
const RELAYER_7710_AUTHORIZE =
  process.env.RELAYER_7710_AUTHORIZE?.toLowerCase() === "true";
const DELEGATION_SECRET =
  process.env.DELEGATION_SECRET ??
  "ChooseYourOwnSecretValueAndReuseItButDon'tRevealIt";

/** Recursively make delegation / caveat structs JSON-serializable for JSON-RPC. */
function toRelayerJson(value: unknown): unknown {
  if (value === null || value === undefined) {
    return value;
  }
  if (typeof value === "bigint") {
    return `0x${value.toString(16)}`;
  }
  if (value instanceof Uint8Array) {
    return bytesToHex(value);
  }
  if (Array.isArray(value)) {
    return value.map(toRelayerJson);
  }
  if (typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = toRelayerJson(v);
    }
    return out;
  }
  return value;
}

// Setup some constants for the script.
const targetWalletAddress = "0xf1ef956eff4181Ce913b664713515996858B9Ca9";
const feeCollectorAddress = "0xE936e8FAf4A5655469182A49a505055B71C17604";
const destinationWalletAddress = "0x3e6a2f0CBA03d293B54c9fCF354948903007a798";

// Set the amount of USDC to transfer. We'll do a transfer as the work payload, and another transfer for the fee.
const feeAmount = 10_000n; // 0.01 USDC (6 decimals)
const workAmount = 20_000n; // 0.02 USDC

const statelessDelegatorImplementationAddress =
  "0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B";

const usdcAddress = "0x036CbD53842c5426634e7929541eC2318f3dCF7e" as const;

const delegatorPk =
  privateKeyHexFromEnv(process.env.DELEGATOR_PRIVATE_KEY) ??
  ("0x2b47a5044e71eb2fa1a34043e87f51ab6490b98889f54d91d15b1f4cadb1d9b2" as const);

const delegatorAddress = "0x3109f4ebB0d5E915447975e43E9e0e368bf7bD66" as const;

// Now we setup the delegator account- IE, the wallet account, which will sign the delegation and on whose behalf the work will be done.
const delegatorAccount = privateKeyToAccount(delegatorPk);

if (delegatorAddress.toLowerCase() !== delegatorAccount.address.toLowerCase()) {
  throw new Error("Delegator address does not match DELEGATOR_PRIVATE_KEY");
}

section("Relay7710 self-sponsored · Base Sepolia (single-chain)");
subBanner("Configuration");
labeledLine("RELAYER_URL", RELAYER_URL);
labeledLine("Chain", `Base Sepolia (chain ID ${String(chain.id)})`);
labeledLine("RELAYER_7710_AUTHORIZE", String(RELAYER_7710_AUTHORIZE));
labeledLine(
  "Fee payment (atoms)",
  `${feeAmount.toString()} (USDC 6 decimals)`,
);
labeledLine(
  "Work payment (atoms)",
  `${workAmount.toString()} (USDC 6 decimals)`,
);

subBanner("Delegator");
labeledLine("Smart account address", delegatorAddress);
labeledLine("Signer EOA", delegatorAccount.address);

const publicClient = createPublicClient({
  chain,
  transport: http(),
});

const delegatorSmartAccount = await toMetaMaskSmartAccount({
  client: publicClient as never,
  implementation: Implementation.Stateless7702,
  address: delegatorAddress,
  signer: { account: delegatorAccount },
});

// If the delegator account has not already been upgraded to the Metamask Smart Account, we need to do so
// We can include the authorization in the relayer request, and even sign delegations before it's done.
// It just needs to be upgraded before the delegation is redeemed.
let authorizationList: unknown[] | undefined;
if (RELAYER_7710_AUTHORIZE) {
  const authNonce = await publicClient.getTransactionCount({
    address: delegatorAddress,
    blockTag: "pending",
  });

  /** EIP-7702: viem hashes as `keccak256(0x05 || rlp([chainId, address, nonce]))` and signs (same as relayer recovery). */
  const signedAuthorization = await delegatorAccount.signAuthorization({
    chainId: chain.id,
    contractAddress: getAddress(statelessDelegatorImplementationAddress),
    nonce: authNonce,
  });

  // viem returns `v` as bigint; relayer payload only needs/yields yParity+r+s.
  const { address, chainId, nonce, r, s, yParity } = signedAuthorization;
  authorizationList = [{ address, chainId, nonce, r, s, yParity }];
  subBanner("EIP-7702 authorization");
  labeledLine("Mode", "Enabled (delegator account)");
  printJsonBlock("authorizationList entry", authorizationList[0]);
} else {
  subBanner("EIP-7702 authorization");
  labeledLine(
    "Mode",
    "Disabled (set RELAYER_7710_AUTHORIZE=true to include delegation upgrade)",
  );
}

const delegationSalt = bytesToHex(
  Uint8Array.from(randomBytes(32)),
) as `0x${string}`;

const delegation = createDelegation({
  to: targetWalletAddress as `0x${string}`,
  from: delegatorSmartAccount.address,
  environment: delegatorSmartAccount.environment,
  salt: delegationSalt,
  scope: {
    type: ScopeType.Erc20TransferAmount,
    tokenAddress: usdcAddress as `0x${string}`,
    maxAmount: feeAmount + workAmount, // We are transferring 30000 USDC, but the caveat enforcer requires 1 more to avoid revert
  },
});

subBanner("Sign delegation");
console.log("  Signing with delegator smart account…");
const delegationSignature = await delegatorSmartAccount.signDelegation({
  delegation,
});

const signedDelegation = {
  ...delegation,
  signature: delegationSignature,
};

// Now we encode the calldata for the fee and work transfers.
const feeCalldata = encodeFunctionData({
  abi: erc20Abi,
  functionName: "transfer",
  args: [feeCollectorAddress as `0x${string}`, feeAmount],
});

const workCalldata = encodeFunctionData({
  abi: erc20Abi,
  functionName: "transfer",
  args: [destinationWalletAddress as `0x${string}`, workAmount],
});

// Construct the body of the request to the relayer.
const sendBody = {
  jsonrpc: "2.0" as const,
  id: 1,
  method: "relayer_send7710Transaction",
  params: {
    chainId: String(chain.id),
    ...(authorizationList ? { authorizationList } : {}),
    delegationSecret: DELEGATION_SECRET,
    transactions: [
      {
        permissionContext: [toRelayerJson(signedDelegation)],
        executions: [
          {
            target: usdcAddress,
            value: "0",
            data: feeCalldata,
          },
          {
            target: usdcAddress,
            value: "0",
            data: workCalldata,
          },
        ],
      },
    ],
  },
};

subBanner("Submit · relayer_send7710Transaction");
labeledLine("HTTP", `POST ${RELAYER_URL}`);
labeledLine(
  "Calldata batches",
  "1× permissionContext with fee transfer + work transfer (same delegation scope)",
);

const sendRes = await fetch(RELAYER_URL, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(sendBody),
});

const sendJson: unknown = await sendRes.json();

subBanner("Relayer JSON-RPC response");
labeledLine("HTTP status", String(sendRes.status));
printJsonBlock("Body", sendJson);

if (!sendRes.ok) {
  throw new Error(`HTTP ${sendRes.status}: ${JSON.stringify(sendJson)}`);
}

const sendParsed = sendJson as {
  result?: string;
  error?: { code: number; message: string; data?: unknown };
};
if (sendParsed.error != null) {
  throw new Error(
    `JSON-RPC error: ${sendParsed.error.message} ${JSON.stringify(sendParsed.error.data ?? "")}`,
  );
}

const taskId = sendParsed.result;
if (taskId == null || !taskId.startsWith("0x")) {
  throw new Error(
    `Unexpected result (expected task id): ${JSON.stringify(sendJson)}`,
  );
}

subBanner("Task");
labeledLine("Task ID", taskId);

const pollIntervalMs = 3000;
const deadline = Date.now() + 5 * 60 * 1000;

subBanner("Poll · relayer_getStatus");
labeledLine("Interval", "every 3s (give up after ~5 min)");

while (Date.now() < deadline) {
  const statusBody = {
    jsonrpc: "2.0" as const,
    id: 2,
    method: "relayer_getStatus",
    params: {
      id: taskId,
      logs: true,
    },
  };

  const statusRes = await fetch(RELAYER_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(statusBody),
  });

  const statusJson: unknown = await statusRes.json();
  const statusParsed = statusJson as {
    result?: { status: number; message?: string; hash?: string };
    error?: { message: string };
  };

  if (statusParsed.error != null) {
    console.error(JSON.stringify(statusParsed.error, null, 2));
  } else if (statusParsed.result != null) {
    const st = statusParsed.result.status;
    logPollLine(taskId, st, statusParsed.result.hash);
    // 100 Pending, 110 Submitted, 200 Confirmed, 400 Rejected, 500 Reverted
    if (st === 200) {
      subBanner("Result");
      labeledLine("Status", `${relayStatusLabel(st)} (${st}) — confirmed`);
      if (statusParsed.result.hash != null) {
        labeledLine("Transaction hash", statusParsed.result.hash);
      }
      break;
    }
    if (st === 400) {
      throw new Error(
        `Rejected: ${statusParsed.result.message ?? JSON.stringify(statusParsed.result)}`,
      );
    }
    if (st === 500) {
      throw new Error(`Reverted: ${JSON.stringify(statusParsed.result)}`);
    }
  }

  await new Promise((r) => setTimeout(r, pollIntervalMs));
}
