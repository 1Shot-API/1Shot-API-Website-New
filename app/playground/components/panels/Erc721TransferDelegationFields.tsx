"use client";

import { isAddress } from "viem";

import { unixToDatetimeLocalValue } from "../../constants/delegationDemo";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

import { ExpiryFields } from "./ExpiryFields";

export interface IErc721TransferDelegationFieldsProps {
  disabled?: boolean;
  tokenAddress: string;
  tokenId: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
  onTokenAddressChange: (value: string) => void;
  onTokenIdChange: (value: string) => void;
  onStartDateSecondsChange: (value: number) => void;
  onLifetimeSecondsChange: (value: number) => void;
}

export function Erc721TransferDelegationFields({
  disabled = false,
  tokenAddress,
  tokenId,
  startDateSeconds,
  lifetimeSeconds,
  onTokenAddressChange,
  onTokenIdChange,
  onStartDateSecondsChange,
  onLifetimeSecondsChange,
}: IErc721TransferDelegationFieldsProps) {
  const tokenError =
    tokenAddress.trim() && !isAddress(tokenAddress.trim())
      ? "Enter a valid NFT contract address."
      : null;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="erc721-token-address">NFT contract</Label>
        <Input
          id="erc721-token-address"
          className="font-mono text-[0.85rem]"
          spellCheck={false}
          autoComplete="off"
          placeholder="0x…"
          value={tokenAddress}
          disabled={disabled}
          aria-invalid={Boolean(tokenError)}
          onChange={(event) => onTokenAddressChange(event.target.value)}
        />
        {tokenError ? (
          <p className="text-destructive m-0 text-xs" role="alert">
            {tokenError}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="erc721-token-id">Token ID</Label>
        <Input
          id="erc721-token-id"
          spellCheck={false}
          autoComplete="off"
          placeholder="1 or 0x…"
          value={tokenId}
          disabled={disabled}
          onChange={(event) => onTokenIdChange(event.target.value)}
        />
        <p className="text-muted-foreground m-0 text-xs">
          Decimal or hex token ID for the specific NFT.
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="erc721-start">Start time</Label>
        <Input
          id="erc721-start"
          type="datetime-local"
          value={unixToDatetimeLocalValue(startDateSeconds)}
          disabled={disabled}
          onChange={(event) => {
            const parsed = Date.parse(event.target.value);
            if (Number.isFinite(parsed)) {
              onStartDateSecondsChange(Math.floor(parsed / 1000));
            }
          }}
        />
      </div>

      <ExpiryFields
        disabled={disabled}
        lifetimeSeconds={lifetimeSeconds}
        onLifetimeSecondsChange={onLifetimeSecondsChange}
        idPrefix="erc721-transfer"
      />
    </div>
  );
}
