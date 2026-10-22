import { absoluteUrl } from "../site";

export const ETH_ESTIMATE_GAS_STATE_OVERRIDES_SLUG =
  "eth-estimategas-state-overrides";

/** Full editorial headline — used for the H1 and JSON-LD `headline`. */
export const SEO_HEADLINE =
  "eth_estimateGas State Overrides: Accurate Gas Quotes Before the User Signs";

/** Shorter, keyword-front-loaded variant that survives SERP truncation. */
export const SEO_TITLE_TAG = "eth_estimateGas State Overrides for Gas Quotes";

export const SEO_DESCRIPTION =
  "How EVM state overrides let eth_estimateGas simulate a transaction before the user signs, and how the 1Shot relayer quotes ERC-7710 fees with one signature.";

export const SEO_CATEGORY = "Gas estimation";

export const OG_IMAGE = "/images/preview/1Shot Relayer Link Preview.png";
export const OG_IMAGE_WIDTH = 1280;
export const OG_IMAGE_HEIGHT = 720;
export const OG_IMAGE_ALT =
  "Estimate gas with eth_estimateGas state overrides before the user signs a delegation";

export const SEO_KEYWORDS = [
  "eth_estimateGas",
  "eth_estimateGas state override",
  "eth_call state override",
  "state override set",
  "stateOverride",
  "viem stateOverride",
  "eth_estimateGas execution reverted",
  "estimate gas before signing",
  "dummy signature gas estimation",
  "stub signature",
  "EIP-7702 gas estimation",
  "ERC-7710 gas estimate",
  "ERC-1271",
  "gasless transaction fee quote",
  "relayer fee estimate",
  "embedded wallet gas sponsorship",
] as const;

/** 65 zero bytes. Valid ECDSA length, so a simulated signature check still pays for ecrecover. */
export const ZERO_SIGNATURE_65 = `0x${"0".repeat(130)}`;

export const ETH_ESTIMATE_GAS_REQUEST = `{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "eth_estimateGas",
  "params": [
    {
      "from": "0x1111111111111111111111111111111111111111",
      "to": "0x2222222222222222222222222222222222222222",
      "value": "0xde0b6b3a7640000",
      "data": "0x"
    },
    "latest",
    {
      "0x1111111111111111111111111111111111111111": {
        "balance": "0x56bc75e2d63100000"
      },
      "0x2222222222222222222222222222222222222222": {
        "code": "0x00"
      }
    }
  ]
}`;

export const VIEM_ESTIMATE_GAS = `import { createPublicClient, http, parseEther } from "viem";
import { base } from "viem/chains";

const client = createPublicClient({
  chain: base,
  transport: http(),
});

const gas = await client.estimateGas({
  account: "0x1111111111111111111111111111111111111111",
  to: "0x2222222222222222222222222222222222222222",
  value: parseEther("1"),
  stateOverride: [
    {
      address: "0x1111111111111111111111111111111111111111",
      balance: parseEther("100"),
    },
    {
      address: "0x2222222222222222222222222222222222222222",
      code: "0x00",
    },
  ],
});`;

export const RELAYER_ESTIMATE_REQUEST = `{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "relayer_estimate7710Transaction",
  "params": {
    "chainId": "8453",
    "transactions": [
      {
        "permissionContext": [
          {
            "delegate": "0x…relayer target…",
            "delegator": "0x…user…",
            "authority": "0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
            "caveats": ["…the caveats the user will sign…"],
            "salt": "0x…",
            "signature": "${ZERO_SIGNATURE_65}"
          }
        ],
        "executions": [
          {
            "target": "0x…USDC…",
            "value": "0",
            "data": "0xa9059cbb…feeCollector…seed fee…"
          },
          {
            "target": "0x…",
            "value": "0",
            "data": "0x…the user's call…"
          }
        ]
      }
    ]
  }
}`;

export const RELAYER_ESTIMATE_RESULT = `{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "success": true,
    "paymentTokenAddress": "0x…USDC…",
    "paymentChain": 8453,
    "gasUsed": { "8453": "302170" },
    "requiredPaymentAmount": "15000",
    "context": "…signed price quote…"
  }
}`;

export const BLOG_FAQ = [
  {
    question: "Why does eth_estimateGas fail with \"execution reverted\"?",
    answer:
      "eth_estimateGas only returns a number when the simulated call succeeds. If anything in the call reverts, such as a failed signature check, an insufficient token balance, or a require in the target contract, the node returns the revert instead. Decode the revert data to find the failing check. If the failure is a missing signature or an unfunded account, a state override can change that account for the estimate.",
  },
  {
    question: "Can I estimate gas for an account that has no ETH?",
    answer:
      "Yes. Add a balance override for the sender in the third parameter of eth_estimateGas. The node estimates as if the sender held that balance. The override does not fund the account on chain, so the real transaction still needs the funds or a relayer.",
  },
  {
    question: "What is a state override in Ethereum RPC?",
    answer:
      "A state override is an optional parameter on eth_call and eth_estimateGas. For that one call, the node can temporarily change an account's balance, nonce, bytecode, or storage. The change is discarded when the call ends and is not part of any transaction.",
  },
  {
    question: "Does eth_estimateGas support state overrides?",
    answer:
      "Geth and many compatible clients accept a state override set as the third parameter of eth_estimateGas, the same way eth_call does. Support on hosted providers varies. Send a harmless override and treat an 'unsupported parameter' error as a lack of support.",
  },
  {
    question: "What is the difference between state and stateDiff?",
    answer:
      "state replaces the account's storage for the call. Slots you omit read as zero. stateDiff overlays only the slots you list and leaves the rest of the account's storage as it is on chain. Use stateDiff when you want to change a balance or allowance without wiping the contract.",
  },
  {
    question: "How do I pass state overrides in viem?",
    answer:
      "Pass stateOverride to estimateGas or call as an array of { address, balance, nonce, code, state, stateDiff } entries. viem converts the array to the address-keyed map that the JSON-RPC method expects.",
  },
  {
    question: "How do I estimate gas for a transaction the user has not signed?",
    answer:
      "The call has to succeed for eth_estimateGas to return a number. ERC-4337 bundlers do this with a dummy (stub) signature. For an ERC-7710 delegation, send the same payload to relayer_estimate7710Transaction with a 65-byte zero signature. The relayer overrides the delegator's code for that estimate so the signature check can pass and the real call still runs.",
  },
  {
    question: "Why use a 65-byte zero signature instead of 0x?",
    answer:
      "A 65-byte zero is a valid ECDSA length, so the simulated signature check still pays for the ecrecover precompile. An empty signature or a 32-byte zero skips that work, and the quote comes in low.",
  },
  {
    question: "Can state overrides change on-chain state?",
    answer:
      "No. A state override exists only inside the RPC call. It is not a transaction field, so it cannot be included in a signed transaction or mined into a block.",
  },
] as const;

export function buildEthEstimateGasStateOverridesMarkdown(): string {
  const page = absoluteUrl(`/blog/${ETH_ESTIMATE_GAS_STATE_OVERRIDES_SLUG}`);
  const wallet = absoluteUrl("/solutions/1shot-wallet");
  const gasRelayer = absoluteUrl("/solutions/gas-relayer");
  const gasQuickstart = absoluteUrl(
    "/docs/quickstarts/gas-sponsorship-eip7710",
  );
  const gasAbstraction = absoluteUrl(
    "/blog/gas-abstraction-stablecoin-products",
  );
  const relayerSkill = absoluteUrl(
    "/.well-known/agent-skills/public-relayer/SKILL.md",
  );
  const gethEstimateGas =
    "https://geth.ethereum.org/docs/interacting-with-geth/rpc/ns-eth#eth_estimategas";
  const gethStateOverride =
    "https://geth.ethereum.org/docs/interacting-with-geth/rpc/objects#state-override-set";
  const eip4337 = "https://eips.ethereum.org/EIPS/eip-4337";
  const eip7702 = "https://eips.ethereum.org/EIPS/eip-7702";
  const erc7710 = "https://eips.ethereum.org/EIPS/eip-7710";
  const erc1271 = "https://eips.ethereum.org/EIPS/eip-1271";

  const faqBlock = BLOG_FAQ.map(
    (item) => `### ${item.question}\n\n${item.answer}`,
  ).join("\n\n");

  return `---
title: ${SEO_TITLE_TAG}
description: ${SEO_DESCRIPTION}
---

# ${SEO_HEADLINE}

Canonical page: ${page}

A fee quote has to run the real transaction before the user is willing to sign it. On an EVM node, [\`eth_estimateGas\`](${gethEstimateGas}) can do that with a state override: a temporary change to an account that exists only for the call. The [1Shot relayer](${gasRelayer}) uses that to quote an [ERC-7710](${erc7710}) delegation before the passkey prompt, so the user signs once.

## In short

- A state override lets a node temporarily change an account's code, balance, nonce, or storage for one \`eth_call\` or \`eth_estimateGas\`.
- A signature check that reverts hides the gas of the transfer or swap underneath it. Overriding the delegator's code lets the simulation get past that check.
- On \`relayer_estimate7710Transaction\`, set the delegation signature to 65 zero bytes. The response is the fee to show. Put that fee in the delegation, have the user sign it once, and send.

## What does eth_estimateGas actually measure?

\`eth_estimateGas\` runs the call against a block and searches for the smallest gas limit that lets it succeed. The result is a gas number.

A revert is an error, not a number. This is the familiar \`execution reverted\` response, sometimes with revert data you can decode into the failing check. The node stops at the first failure. If that failure is a signature check, the estimate never reaches the token transfer, the swap, or whatever else the user meant to do. You learn that the signature was missing. You do not learn what the transaction would have cost.

The same thing happens when the sender cannot cover the \`value\` it is sending, and the node reports insufficient funds instead of a gas figure.

That is why "estimate it after the user signs" became the default. The signature is what makes the call succeed, and without a successful call there is nothing to measure.

## What are EVM state overrides?

Geth, and clients that follow it, accept a third parameter on \`eth_call\` and \`eth_estimateGas\`: a [state override set](${gethStateOverride}). It is a map from address to the fields you want changed for that call.

| Field | What it changes for this call |
| --- | --- |
| \`balance\` | The account's native balance |
| \`nonce\` | The account's nonce |
| \`code\` | The account's bytecode, including an account that has no code on chain |
| \`state\` | Replaces the account's storage. Slots you leave out read as zero |
| \`stateDiff\` | Overlays specific storage slots and leaves the rest untouched |

Some clients also accept \`movePrecompileToAddress\`, which relocates a precompile for the call. You rarely need it for fee quotes.

The override is applied on top of the block you asked for, then thrown away. It is not a transaction field. A builder never sees it, and it cannot be mined.

This JSON-RPC request estimates sending 1 ETH to a contract. Two overrides make it work: the sender gets a 100 ETH balance it does not have on chain, and the target gets a one-byte contract (\`0x00\`, the \`STOP\` opcode) even if nothing is deployed there:

\`\`\`json
${ETH_ESTIMATE_GAS_REQUEST}
\`\`\`

Against Base's public RPC this returns \`0x5208\`, which is 21,000 gas. Drop the balance override and the same request fails with an out-of-funds error, because the sender cannot cover the 1 ETH \`value\`.

[viem](https://viem.sh/docs/actions/public/estimateGas) takes the same data as a \`stateOverride\` array and converts it to the address map the node expects:

\`\`\`ts
${VIEM_ESTIMATE_GAS}
\`\`\`

Foundry's \`vm.etch\` and \`vm.store\` are the same idea inside a test. \`etch\` is a \`code\` override. \`store\` is a \`stateDiff\`.

Two fields cover almost every quote:

- \`code\` makes \`EXTCODESIZE\` non-zero for the call, so contracts that branch on "does this account have code?" take the contract path. That is the field this article uses.
- \`stateDiff\` is how people fake a token balance or allowance in a what-if simulation. 1Shot fee quotes leave balances alone, so an account that cannot pay still fails the quote.

## Which RPC providers support state overrides?

Support is common on \`eth_call\`. On \`eth_estimateGas\` it depends on the client version and on how the hosted provider exposes it. A node can implement the call override and still reject a third argument on the estimate method.

Check yours before you build on it. Send the request above, or any \`eth_estimateGas\` with a small \`code\` override on an address you control. A numeric gas result means the override was applied. An error about an unexpected parameter or too many arguments means this provider will not run the technique. Fall back to a signed estimate, or to a different endpoint, when that happens.

## How do you estimate gas before a user signs?

[ERC-4337](${eip4337}) bundlers already do this. \`eth_estimateUserOperationGas\` cannot run account validation if the signature field is empty, because validation reverts. The usual request is a dummy signature, which SDKs often call a stub signature: the right length, meaningless contents, enough for the simulation to get past the check and measure the real call.

A delegated execution has the same shape one layer down. [\`DelegationManager.redeemDelegations\`](${erc7710}) validates the delegation before it runs any of the calls inside it. The check depends on the delegator's code:

- No code: the manager recovers an EOA signature over the delegation hash. A missing or zero signature reverts here.
- Any code: the manager calls [\`isValidSignature\`](${erc1271}) on the account (ERC-1271) and expects the magic value \`0x1626ba7e\`.

The opening is the \`code\` field. For the length of one estimate, tell the node the delegator is a contract. Point that code at a stand-in which accepts the placeholder the way a real account accepts a valid ERC-1271 signature, then performs the same single call the manager would have performed. The signature check passes. The gas you get back is the gas of the redemption, the enforcers, and the user's calldata.

The stand-in exists only inside that RPC call. It is not the account's on-chain code, and it is not an [EIP-7702](${eip7702}) delegation. A real 7702 account stores a short designator that points at an implementation. The override plants bytecode directly at the address, which is enough, because the manager only asks whether code length is zero.

## Why did 1Shot need this?

A 1Shot transaction pays the relayer with a stablecoin transfer inside the same delegated call as the user's work. The amount is part of the calldata the user signs. The delegation is scoped to that exact call, so a later change to the fee means a later signature.

Two signatures:

1. Read a fee from the fee table, before any simulation of this call.
2. Ask the user to sign a delegation for that guess.
3. Simulate the signed bundle. The measured fee is different, so the signed calldata no longer matches.
4. Ask the user to sign again.

One signature:

1. Estimate with a zero signature.
2. Show \`requiredPaymentAmount\`.
3. The user signs once, for that amount.
4. Send with the real signature and \`context\`.

On a passkey wallet the second prompt is expensive. It looks like the product changed its mind. Quoting the real gas first, then asking for one signature, is the flow the [1Shot Wallet](${wallet}) uses for sends, bridges, and account activation.

For the wider product frame (who pays, and how a stablecoin fee replaces a native gas token), see [gas abstraction for stablecoin products](${gasAbstraction}).

## How does the 1Shot relayer quote an unsigned delegation?

Use the same method as a signed quote, [\`relayer_estimate7710Transaction\`](${gasQuickstart}) (or \`relayer_estimate7710TransactionMultichain\`). Build the bundle you are about to ask the user to sign: the caveats, the salt, the delegate, the user's call, and a fee transfer to the relayer's fee collector. You do not know the fee yet, so put a seed amount in that transfer, at least the relayer's minimum fee. Replace \`signature\` with 65 zero bytes:

\`\`\`text
${ZERO_SIGNATURE_65}
\`\`\`

That length is a valid ECDSA signature, so the simulated check still runs \`ecrecover\` and the quote includes that gas. The relayer also accepts an empty signature and a 32-byte zero. Both skip the precompile, and both come in low. Use the 65-byte value.

\`\`\`json
${RELAYER_ESTIMATE_REQUEST}
\`\`\`

For that estimate only, the relayer asks the node to place stand-in code at each delegator whose signature is the placeholder. The stand-in accepts it, then runs the single call. Caveat enforcers run. The fee transfer runs. The user's calldata runs. Token balances are the balances on chain. If the account cannot fund the call, the estimate fails, which is what you want on screen.

Every delegation in the request has to use the same mode. A chain that mixes a zero signature with a real one is rejected, and so is a batch that mixes the two.

A successful result has the fields you need to show a fee and later lock it:

\`\`\`json
${RELAYER_ESTIMATE_RESULT}
\`\`\`

- \`gasUsed\` is gas units per chain id.
- \`requiredPaymentAmount\` is the fee in the payment token's smallest units. This is the number to show.
- \`context\` is a signed price quote. Pass it back as \`params.context\` on \`relayer_send7710Transaction\` to lock the quote.

Before the prompt, set the fee transfer to \`requiredPaymentAmount\`. Changing one amount inside ERC-20 \`transfer\` calldata moves gas by a handful of units, not enough to change the fee. Then the user signs that delegation once.

Send uses that payload with two changes from the estimate: the real delegation signature, and that \`context\`. \`relayer_send7710Transaction\` rejects a zero signature. Omit \`delegationSecret\` on the estimate. The [public relayer skill](${relayerSkill}) has the full request and webhook notes.

## Does this work before the account is upgraded to EIP-7702?

Yes. The code override applies to an account that has no code on chain, so the quote does not wait for the upgrade transaction.

A first upgrade still has a cost the simulation will not see, because an authorization with a placeholder signature cannot be executed. On the estimate, send \`authorizationList\` with the real \`address\`, \`chainId\`, and \`nonce\`, and set \`r\` and \`s\` to 32 zero bytes and \`yParity\` to \`0\`. The relayer leaves that tuple out of the simulation and, when the account has no delegation code yet, adds a fixed 40,100 gas. That is a deliberately conservative allowance:

- EIP-7702 charges 25,000 gas per authorization up front, and refunds 12,500 of it when the account already exists.
- Running code through a fresh delegation adds a cold account access to load the implementation, 2,600 gas.
- The remainder is headroom, so the first-time quote errs high rather than low.

If the account already has delegation code, that add-on is zero. Send still requires a real authorization signature. A placeholder authorization is only accepted on an estimate, and only when the delegations are placeholders too.

## How accurate is an unsigned estimate?

On one measured bundle, a fee transfer plus two token transfers on Base Sepolia, the 65-byte placeholder quote landed about 1.8% under the same bundle with a real signature. A 32-byte zero on an earlier stand-in was about 5% low, because it skipped \`ecrecover\`.

The gap is the stand-in versus the real account code, and an invalid recovery versus a valid one. It is not a skipped transfer. Treat the unsigned figure as the number to show before the prompt. When you need the value you will lock, estimate again with the real signature and send that \`context\`. Quote lifetime is short (on the order of 30 seconds), so a stale \`context\` is rejected at send.

## Is it safe to accept a zero signature?

The override lives inside the estimate call. Nothing about it is broadcast.

\`relayer_send7710Transaction\` rejects zero delegation signatures and zero authorization signatures. A request that mixes zero and real signatures is rejected on the estimate as well. Enforcers still run during the quote, so the simulated call can only do what the delegation you are about to sign would allow. Faking a token balance would make the quote lie about whether the user can pay. These quotes use live balances.

## When will this technique not work?

- The RPC provider does not accept a state override on \`eth_estimateGas\`. The probe in the provider section tells you that before you ship the flow.
- The account cannot fund the executions. The estimate reverts. Show that as "cannot quote this transfer," and do not fall back to a guessed fee that will demand a second signature.
- The account implementation's gas profile is far from the stand-in. The Base Sepolia measurement above is one bundle. If your accounts differ, compare a signed estimate to an unsigned one on your own calldata and decide whether the display quote needs padding.

## Frequently asked questions

${faqBlock}

## Go deeper

- [Geth state override set](${gethStateOverride}) and [Geth \`eth_estimateGas\`](${gethEstimateGas})
- [EIP-7702](${eip7702}), [ERC-7710](${erc7710}), [ERC-1271](${erc1271}), [ERC-4337](${eip4337})
- [Gas abstraction quickstart (EIP-7710)](${gasQuickstart})
- [Public relayer skill](${relayerSkill})
- [Gas abstraction for stablecoin products](${gasAbstraction})
- [1Shot Wallet](${wallet}) and the [1Shot Gas Relayer](${gasRelayer})
`;
}
