import { ChainUtils } from "@1shotapi/ows-types";

import type { SignMode } from "../../constants/signDemo";
import { testActionSectionDescription } from "../../constants/testActionSections";
import {
  ActionSectionHeading,
  ResponsePanel,
  SectionLabel,
} from "../playgroundUi";
import { Button } from "../ui/button";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import { Textarea } from "../ui/textarea";

export interface ISigningPanelProps {
  ready: boolean;
  busy: boolean;
  chainId: string;
  message: string;
  signMode: SignMode;
  typedDataJson: string;
  status: string;
  statusIsError: boolean;
  signature: string | null;
  onMessageChange: (message: string) => void;
  onSignModeChange: (mode: SignMode) => void;
  onTypedDataJsonChange: (json: string) => void;
  onSign: () => void;
  /** Solana only: Wallet Standard `solana:signAndSendTransaction` demo (SOL self-transfer). */
  onSolanaSignAndSend: () => void;
  /** Solana only: Wallet Standard `solana:signTransaction` demo (signed, not submitted). */
  onSolanaSignTransaction: () => void;
}

export function SigningPanel({
  ready,
  busy,
  chainId,
  message,
  signMode,
  typedDataJson,
  status,
  statusIsError,
  signature,
  onMessageChange,
  onSignModeChange,
  onTypedDataJsonChange,
  onSign,
  onSolanaSignAndSend,
  onSolanaSignTransaction,
}: ISigningPanelProps) {
  const isSolana = ChainUtils.isSolanaChainId(chainId);
  // EIP-712 has no Solana equivalent; show the message tab until the chain is EVM again.
  const effectiveMode =
    isSolana && signMode === "typedData" ? "message" : signMode;
  const siws = isSolana && effectiveMode === "siwe";

  return (
    <div className="flex flex-col gap-4">
      <ActionSectionHeading
        description={testActionSectionDescription("signing")}
      />

      <div className="flex w-full flex-col gap-1.5">
        <Tabs
          value={effectiveMode}
          onValueChange={(value) => {
            if (
              value === "message" ||
              value === "typedData" ||
              value === "siwe"
            ) {
              onSignModeChange(value);
            }
          }}
        >
          <TabsList className="w-full">
            <TabsTrigger value="message" className="flex-1">
              Message
            </TabsTrigger>
            <TabsTrigger
              value="typedData"
              className="flex-1"
              disabled={isSolana}
              title={
                isSolana
                  ? "EIP-712 is EVM-only; Solana uses message signing"
                  : undefined
              }
            >
              <span className="sm:hidden">EIP-712</span>
              <span className="hidden sm:inline">Typed Data (EIP-712)</span>
            </TabsTrigger>
            <TabsTrigger
              value="siwe"
              className="flex-1"
              title={isSolana ? "Sign-In With Solana" : undefined}
            >
              {isSolana ? "SIWS" : "SIWE"}
            </TabsTrigger>
          </TabsList>
        </Tabs>
        {effectiveMode === "typedData" ? (
          <>
            <SectionLabel htmlFor="typed-data-input">
              Typed Data JSON
            </SectionLabel>
            <Textarea
              id="typed-data-input"
              rows={5}
              className="field-sizing-fixed w-full min-w-0 resize-y overflow-auto font-mono text-xs"
              spellCheck={false}
              value={typedDataJson}
              disabled={!ready}
              onChange={(event) => onTypedDataJsonChange(event.target.value)}
            />
          </>
        ) : siws ? (
          <p className="text-muted-foreground m-0 text-sm">
            SIWS calls <code className="text-xs">proxy.solana.signIn</code>.
            The wallet builds the sign-in message and shows its consent modal.
          </p>
        ) : (
          <>
            <SectionLabel htmlFor="message-input">
              {signMode === "siwe" ? "SIWE message" : "Message to sign"}
            </SectionLabel>
            <Textarea
              id="message-input"
              rows={5}
              className="w-full min-w-0"
              value={message}
              disabled={!ready}
              onChange={(event) => onMessageChange(event.target.value)}
            />
          </>
        )}
      </div>

      <div className="flex w-full flex-wrap justify-center gap-2">
        <Button
          type="button"
          className="min-w-32 border-[#239aaa] bg-[#239aaa] px-8 text-white hover:bg-[#1d7f8d]"
          disabled={!ready || busy}
          onClick={onSign}
        >
          {siws ? "Sign in" : "Sign"}
        </Button>
        {isSolana ? (
          <>
            <Button
              type="button"
              variant="outline"
              disabled={!ready || busy}
              onClick={onSolanaSignAndSend}
              title="Wallet Standard solana:signAndSendTransaction"
            >
              Sign &amp; send SOL
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={!ready || busy}
              onClick={onSolanaSignTransaction}
              title="Wallet Standard solana:signTransaction"
            >
              Sign transaction
            </Button>
          </>
        ) : null}
      </div>

      <ResponsePanel
        status={status}
        statusIsError={statusIsError}
        outputText={signature}
      />
    </div>
  );
}
