import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { base58, base64 } from "@scure/base";
import {
  address,
  appendTransactionMessageInstructions,
  compileTransaction,
  createNoopSigner,
  createTransactionMessage,
  getTransactionDecoder,
  getTransactionEncoder,
  pipe,
  setTransactionMessageFeePayer,
  setTransactionMessageLifetimeUsingBlockhash,
  type Blockhash,
} from "@solana/kit";
import { getTransferSolInstruction } from "@solana-program/system";

import {
  SOLANA_DEVNET_CHAIN,
  SOLANA_MAINNET_CHAIN,
  signedTransactionBase64,
  supportedSolanaNamespace,
  walletMessageFromBase58,
  walletSolanaChain,
  walletTransactionMessage,
} from "./solana";

const ACCOUNT = "AqP3MyNwDP4L1GJKYhzmaAUdrjzpqJUZjahM7kHpgavm";

describe("WalletConnect Solana", () => {
  it("maps WalletConnect chain ids onto the wallet clusters", () => {
    assert.equal(walletSolanaChain(SOLANA_MAINNET_CHAIN), "solana:mainnet");
    assert.equal(walletSolanaChain(SOLANA_DEVNET_CHAIN), "solana:devnet");
    assert.equal(walletSolanaChain("solana:4uhcVJyU9pJkvQyS88uRDiswHXSCkY3z"), null);
  });

  it("advertises the same account on mainnet and devnet", () => {
    const namespace = supportedSolanaNamespace(ACCOUNT);
    assert.deepEqual(namespace.accounts, [
      `solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp:${ACCOUNT}`,
      `solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1:${ACCOUNT}`,
    ]);
    assert.equal(
      walletSolanaChain("solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1"),
      "solana:devnet",
    );
    assert.equal(namespace.events.length, 0);
    assert.ok(namespace.methods.includes("solana_signTransaction"));
  });

  it("turns a base58 message into the base64 payload the wallet signs", () => {
    const bytes = new TextEncoder().encode("hello solana");
    const walletMessage = walletMessageFromBase58(base58.encode(bytes));
    assert.deepEqual(base64.decode(walletMessage), bytes);
  });

  it("signs the transaction message and returns a serialized transaction", () => {
    const signer = address(ACCOUNT);
    const message = pipe(
      createTransactionMessage({ version: 0 }),
      (value) => setTransactionMessageFeePayer(signer, value),
      (value) =>
        setTransactionMessageLifetimeUsingBlockhash(
          {
            blockhash: base58.encode(new Uint8Array(32).fill(7)) as Blockhash,
            lastValidBlockHeight: 1n,
          },
          value,
        ),
      (value) =>
        appendTransactionMessageInstructions(
          [
            getTransferSolInstruction({
              source: createNoopSigner(signer),
              destination: signer,
              amount: 1n,
            }),
          ],
          value,
        ),
    );
    const serialized = base64.encode(
      new Uint8Array(getTransactionEncoder().encode(compileTransaction(message))),
    );
    const messageBytes = base64.decode(walletTransactionMessage(serialized));
    const decoded = getTransactionDecoder().decode(base64.decode(serialized));
    assert.deepEqual(messageBytes, new Uint8Array(decoded.messageBytes));

    const signature = base58.encode(new Uint8Array(64).fill(9));
    const signed = signedTransactionBase64({
      transaction: serialized,
      signer: ACCOUNT,
      signature,
    });
    const signedTx = getTransactionDecoder().decode(base64.decode(signed));
    assert.deepEqual(
      new Uint8Array(signedTx.signatures[signer] ?? []),
      base58.decode(signature),
    );
  });
});
