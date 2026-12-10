/**
 * Sponsor a Solana devnet transaction through the 1Shot public relayer.
 *
 * The relayer is the fee payer. The user pays that fee with an SPL transfer
 * inside the same transaction and needs no SOL.
 *
 * Endpoint: https://relayer.1shotapi.dev/relayers
 * Chain id: solana:devnet
 *
 * Packages: @solana/kit, @solana-program/compute-budget, @solana-program/token
 */
import {
  address,
  appendTransactionMessageInstructions,
  compileTransaction,
  createSolanaRpc,
  createTransactionMessage,
  getBase64EncodedWireTransaction,
  partiallySignTransaction,
  pipe,
  setTransactionMessageFeePayer,
  setTransactionMessageLifetimeUsingBlockhash,
  type KeyPairSigner,
} from "@solana/kit";
import {
  getSetComputeUnitLimitInstruction,
  getSetComputeUnitPriceInstruction,
} from "@solana-program/compute-budget";
import {
  findAssociatedTokenPda,
  getTransferCheckedInstruction,
} from "@solana-program/token";

const RELAYER = "https://relayer.1shotapi.dev/relayers";
const CHAIN = "solana:devnet";
const rpc = createSolanaRpc("https://api.devnet.solana.com");

async function relayer<T>(method: string, params: unknown): Promise<T> {
  const res = await fetch(RELAYER, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  const json = await res.json();
  if (json.error) {
    throw new Error(`${method}: [${json.error.code}] ${json.error.message}`);
  }
  return json.result as T;
}

export async function relaySponsored(user: KeyPairSigner) {
  const caps = await relayer<Record<string, any>>(
    "relayer_getCapabilities",
    [CHAIN],
  );
  const { feePayer, tokens } = caps[CHAIN];
  const token = tokens[0];
  const [source] = await findAssociatedTokenPda({
    owner: user.address,
    mint: address(token.mint),
    tokenProgram: address(token.tokenProgram),
  });
  const { value: lifetime } = await rpc.getLatestBlockhash().send();

  const build = async (amount: bigint) => {
    const message = pipe(
      createTransactionMessage({ version: 0 }),
      (m) => setTransactionMessageFeePayer(address(feePayer), m),
      (m) => setTransactionMessageLifetimeUsingBlockhash(lifetime, m),
      (m) =>
        appendTransactionMessageInstructions(
          [
            getSetComputeUnitLimitInstruction({ units: 20_000 }),
            getSetComputeUnitPriceInstruction({ microLamports: 1000n }),
            // Add the application's instructions here.
            getTransferCheckedInstruction({
              source,
              mint: address(token.mint),
              destination: address(token.feeReceiverTokenAccount),
              authority: user,
              amount,
              decimals: token.decimals,
            }),
          ],
          m,
        ),
    );
    // The user signs. The fee payer's slot stays empty for the relayer to fill.
    const signed = await partiallySignTransaction(
      [user.keyPair],
      compileTransaction(message),
    );
    return getBase64EncodedWireTransaction(signed);
  };

  const estimate = await relayer<any>("relayer_estimateSolanaTransaction", {
    chainId: CHAIN,
    transaction: await build(1n),
  });
  if (!estimate.success) throw new Error(estimate.error);

  const taskId = await relayer<string>("relayer_sendSolanaTransaction", {
    chainId: CHAIN,
    transaction: await build(BigInt(estimate.requiredPaymentAmount)),
    context: estimate.context,
    memo: "order-1234",
  });

  for (;;) {
    const status = await relayer<any>("relayer_getStatus", {
      id: taskId,
      logs: false,
    });
    if (status.status >= 200) return status;
    await new Promise((r) => setTimeout(r, 2000));
  }
}
