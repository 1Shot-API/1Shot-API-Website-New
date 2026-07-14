/**
 * Dev script: build ERC-7710 bundles on Sepolia (fee USDC) + Base Sepolia (work USDC) and POST to
 * relayer_send7710TransactionMultichain, then poll relayer_getStatus for each task id.
 *
 * Work runs on Base Sepolia to keep execution gas low. Sepolia is used only for the fee leg because
 * multichain demos require two testnet chains on the dev relayer.
 *
 * Loads variables from `scripts/.env`.
 *
 * Env: DELEGATOR_PRIVATE_KEY — EOA that owns the delegator address (defaults to inline dev key).
 *      RELAYER_URL — default https://relayer.1shotapi.dev/relayers
 *      RELAYER_7710_AUTHORIZE — if "true", include EIP-7702 authorizationList per chain param
 *      DELEGATION_SECRET — optional; default sample secret reused on every send (same value on each chain param)
 *
 * Flow follows MetaMask's guide:
 * https://docs.metamask.io/smart-accounts-kit/guides/delegation/execute-on-smart-accounts-behalf/
 */
import "./loadScriptsEnv.ts";
import { privateKeyHexFromEnv } from "./privateKeyEnv.ts";
import {
  labeledLine,
  logPollLine,
  printJsonBlock,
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
import { baseSepolia, sepolia } from "viem/chains";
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

const targetWalletSepoliaAddress = "0x02c9979a75fbdbc3a77485024ab8b6474308591e";
const targetWalletBaseSepoliaAddress =
  "0xf1ef956eff4181Ce913b664713515996858B9Ca9";
const feeCollectorSepoliaAddress = "0xE936e8FAf4A5655469182A49a505055B71C17604";
const destinationWalletAddress = "0x3e6a2f0CBA03d293B54c9fCF354948903007a798";

const feeAmount = 10_000n; // 0.01 USDC (6 decimals) — paid on Sepolia
const workAmount = 20_000n; // 0.02 USDC — paid on Base Sepolia

const statelessDelegatorImplementationAddress =
  "0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B";

const usdcSepoliaAddress =
  "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238" as const;
const usdcBaseSepoliaAddress =
  "0x036CbD53842c5426634e7929541eC2318f3dCF7e" as const;

const delegatorPk =
  privateKeyHexFromEnv(process.env.DELEGATOR_PRIVATE_KEY) ??
  ("0x2b47a5044e71eb2fa1a34043e87f51ab6490b98889f54d91d15b1f4cadb1d9b2" as const);

const delegatorAddress = "0x3109f4ebB0d5E915447975e43E9e0e368bf7bD66" as const;

const delegatorAccount = privateKeyToAccount(delegatorPk);

if (delegatorAddress.toLowerCase() !== delegatorAccount.address.toLowerCase()) {
  throw new Error("Delegator address does not match DELEGATOR_PRIVATE_KEY");
}

section(
  "Relay7710 self-sponsored · Sepolia (fee) + Base Sepolia (work) multichain",
);
subBanner("Configuration");
labeledLine("RELAYER_URL", RELAYER_URL);
labeledLine(
  "Chains",
  `Sepolia (${String(sepolia.id)}) fee -> Base Sepolia (${String(baseSepolia.id)}) work`,
);
labeledLine("RELAYER_7710_AUTHORIZE", String(RELAYER_7710_AUTHORIZE));
labeledLine(
  "Fee on Sepolia (atoms)",
  `${feeAmount.toString()} (USDC 6 decimals)`,
);
labeledLine(
  "Work on Base Sepolia (atoms)",
  `${workAmount.toString()} (USDC 6 decimals)`,
);

subBanner("Delegator");
labeledLine("Smart account address", delegatorAddress);
labeledLine("Signer EOA", delegatorAccount.address);

const publicClientSepolia = createPublicClient({
  chain: sepolia,
  transport: http(),
});
const publicClientBaseSepolia = createPublicClient({
  chain: baseSepolia,
  transport: http(),
});

const delegatorSmartAccountSepolia = await toMetaMaskSmartAccount({
  client: publicClientSepolia,
  implementation: Implementation.Stateless7702,
  address: delegatorAddress,
  signer: { account: delegatorAccount },
});
// Base Sepolia and Sepolia viem clients are distinct `PublicClient` types; the kit accepts the same shape.
const delegatorSmartAccountBaseSepolia = await toMetaMaskSmartAccount({
  client: publicClientBaseSepolia as unknown as typeof publicClientSepolia,
  implementation: Implementation.Stateless7702,
  address: delegatorAddress,
  signer: { account: delegatorAccount },
});

type AuthEntry = {
  address: `0x${string}`;
  chainId: number;
  nonce: number;
  r: `0x${string}`;
  s: `0x${string}`;
  yParity: number;
};

function signedAuthToEntry(signed: {
  address: `0x${string}`;
  chainId: number;
  nonce: number;
  r: `0x${string}`;
  s: `0x${string}`;
  yParity?: number;
}): AuthEntry {
  const { address, chainId, nonce, r, s, yParity } = signed;
  return {
    address,
    chainId,
    nonce,
    r,
    s,
    yParity: yParity ?? 0,
  };
}

let authorizationListBaseSepolia: AuthEntry[] | undefined;
let authorizationListSepolia: AuthEntry[] | undefined;

if (RELAYER_7710_AUTHORIZE) {
  const nonceBase = await publicClientBaseSepolia.getTransactionCount({
    address: delegatorAddress,
    blockTag: "pending",
  });
  authorizationListBaseSepolia = [
    signedAuthToEntry(
      await delegatorAccount.signAuthorization({
        chainId: baseSepolia.id,
        contractAddress: getAddress(statelessDelegatorImplementationAddress),
        nonce: nonceBase,
      }),
    ),
  ];
  const nonceSepolia = await publicClientSepolia.getTransactionCount({
    address: delegatorAddress,
    blockTag: "pending",
  });
  authorizationListSepolia = [
    signedAuthToEntry(
      await delegatorAccount.signAuthorization({
        chainId: sepolia.id,
        contractAddress: getAddress(statelessDelegatorImplementationAddress),
        nonce: nonceSepolia,
      }),
    ),
  ];
  subBanner("EIP-7702 authorization");
  labeledLine("Mode", "Enabled (one entry per chain)");
  printJsonBlock("Base Sepolia entry", authorizationListBaseSepolia[0]);
  printJsonBlock("Sepolia entry", authorizationListSepolia[0]);
} else {
  subBanner("EIP-7702 authorization");
  labeledLine(
    "Mode",
    "Disabled (set RELAYER_7710_AUTHORIZE=true for per-chain entries)",
  );
}

const saltBaseSepolia = bytesToHex(
  Uint8Array.from(randomBytes(32)),
) as `0x${string}`;
const saltSepolia = bytesToHex(
  Uint8Array.from(randomBytes(32)),
) as `0x${string}`;

const delegationBaseSepolia = createDelegation({
  to: targetWalletBaseSepoliaAddress as `0x${string}`,
  from: delegatorSmartAccountBaseSepolia.address,
  environment: delegatorSmartAccountBaseSepolia.environment,
  salt: saltBaseSepolia,
  scope: {
    type: ScopeType.Erc20TransferAmount,
    tokenAddress: usdcBaseSepoliaAddress,
    maxAmount: workAmount,
  },
});

const delegationSepolia = createDelegation({
  to: targetWalletSepoliaAddress as `0x${string}`,
  from: delegatorSmartAccountSepolia.address,
  environment: delegatorSmartAccountSepolia.environment,
  salt: saltSepolia,
  scope: {
    type: ScopeType.Erc20TransferAmount,
    tokenAddress: usdcSepoliaAddress,
    maxAmount: feeAmount,
  },
});

subBanner("Sign delegations");
labeledLine(
  "Sepolia delegation",
  "fee transfer to collector (narrow scope)",
);
labeledLine(
  "Base Sepolia delegation",
  "USDC transfer to destination (narrow scope)",
);
console.log("");
console.log("  Signing Sepolia delegation (fee)...");
const sigSepolia = await delegatorSmartAccountSepolia.signDelegation({
  delegation: delegationSepolia,
});
const signedDelegationSepolia = {
  ...delegationSepolia,
  signature: sigSepolia,
};

console.log("  Signing Base Sepolia delegation (work)...");
const sigBase = await delegatorSmartAccountBaseSepolia.signDelegation({
  delegation: delegationBaseSepolia,
});
const signedDelegationBaseSepolia = {
  ...delegationBaseSepolia,
  signature: sigBase,
};

const feeCalldata = encodeFunctionData({
  abi: erc20Abi,
  functionName: "transfer",
  args: [feeCollectorSepoliaAddress as `0x${string}`, feeAmount],
});

const workCalldata = encodeFunctionData({
  abi: erc20Abi,
  functionName: "transfer",
  args: [destinationWalletAddress as `0x${string}`, workAmount],
});

/** Order: Sepolia (fee), then Base Sepolia (work) — matches relayer multichain compound job. */
const sendBody = {
  jsonrpc: "2.0" as const,
  id: 1,
  method: "relayer_send7710TransactionMultichain" as const,
  params: [
    {
      chainId: String(sepolia.id),
      delegationSecret: DELEGATION_SECRET,
      ...(authorizationListSepolia != null
        ? { authorizationList: authorizationListSepolia }
        : {}),
      transactions: [
        {
          permissionContext: [toRelayerJson(signedDelegationSepolia)],
          executions: [
            {
              target: usdcSepoliaAddress,
              value: "0",
              data: feeCalldata,
            },
          ],
        },
      ],
    },
    {
      chainId: String(baseSepolia.id),
      delegationSecret: DELEGATION_SECRET,
      ...(authorizationListBaseSepolia != null
        ? { authorizationList: authorizationListBaseSepolia }
        : {}),
      transactions: [
        {
          permissionContext: [toRelayerJson(signedDelegationBaseSepolia)],
          executions: [
            {
              target: usdcBaseSepoliaAddress,
              value: "0",
              data: workCalldata,
            },
          ],
        },
      ],
    },
  ],
};

subBanner("Submit · relayer_send7710TransactionMultichain");
labeledLine("HTTP", `POST ${RELAYER_URL}`);
labeledLine(
  "Params order",
  "param[0] Sepolia (fee USDC); param[1] Base Sepolia (work USDC)",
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
  result?: unknown;
  error?: { code: number; message: string; data?: unknown };
};
if (sendParsed.error != null) {
  throw new Error(
    `JSON-RPC error: ${sendParsed.error.message} ${JSON.stringify(sendParsed.error.data ?? "")}`,
  );
}

const rawResult = sendParsed.result;
if (!Array.isArray(rawResult)) {
  throw new Error(
    `Unexpected result (expected task id array): ${JSON.stringify(sendJson)}`,
  );
}
const taskIds = rawResult.filter(
  (id): id is string => typeof id === "string" && id.startsWith("0x"),
);
if (taskIds.length !== rawResult.length || taskIds.length !== 2) {
  throw new Error(
    `Unexpected task ids (expected two 0x-prefixed hex strings): ${JSON.stringify(rawResult)}`,
  );
}

const feeTaskId = taskIds[0]!;
const workTaskId = taskIds[1]!;
subBanner("Tasks");
labeledLine("Sepolia fee (param 0)", feeTaskId);
labeledLine("Base Sepolia work (param 1)", workTaskId);

const pollIntervalMs = 3000;
const deadline = Date.now() + 5 * 60 * 1000;
const pending = new Set(taskIds);

subBanner("Poll · relayer_getStatus");
labeledLine("Interval", "every 3s (give up after ~5 min)");

while (pending.size > 0 && Date.now() < deadline) {
  for (const taskId of [...pending]) {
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
      const roleTag =
        taskId === feeTaskId
          ? "Sepolia fee"
          : taskId === workTaskId
            ? "Base Sepolia work"
            : "?";
      logPollLine(taskId, st, statusParsed.result.hash, roleTag);
      if (st === 200) {
        pending.delete(taskId);
      }
      if (st === 400) {
        throw new Error(
          `Rejected (${taskId}): ${statusParsed.result.message ?? JSON.stringify(statusParsed.result)}`,
        );
      }
      if (st === 500) {
        throw new Error(
          `Reverted (${taskId}): ${JSON.stringify(statusParsed.result)}`,
        );
      }
    }
  }

  if (pending.size > 0) {
    await new Promise((r) => setTimeout(r, pollIntervalMs));
  }
}

if (pending.size > 0) {
  throw new Error(
    `Timeout waiting for confirmations. Still pending: ${[...pending].join(", ")}`,
  );
}

section("Multichain run complete");
labeledLine(
  "Sepolia fee task",
  feeTaskId,
);
labeledLine("Base Sepolia work task", workTaskId);
