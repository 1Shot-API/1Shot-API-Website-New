"use client";

import { isAddress } from "viem";

import { Input } from "../ui/input";
import { Label } from "../ui/label";

import { ExpiryFields } from "./ExpiryFields";

export interface IOwnershipTransferDelegationFieldsProps {
  disabled?: boolean;
  contractAddress: string;
  newOwner: string;
  lifetimeSeconds: number;
  onContractAddressChange: (value: string) => void;
  onNewOwnerChange: (value: string) => void;
  onLifetimeSecondsChange: (value: number) => void;
}

export function OwnershipTransferDelegationFields({
  disabled = false,
  contractAddress,
  newOwner,
  lifetimeSeconds,
  onContractAddressChange,
  onNewOwnerChange,
  onLifetimeSecondsChange,
}: IOwnershipTransferDelegationFieldsProps) {
  const contractError =
    contractAddress.trim() && !isAddress(contractAddress.trim())
      ? "Enter a valid contract address."
      : null;
  const newOwnerTrimmed = newOwner.trim();
  const newOwnerError =
    newOwnerTrimmed && !isAddress(newOwnerTrimmed)
      ? "Enter a valid address or leave blank."
      : null;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="ownership-contract">Contract address</Label>
        <Input
          id="ownership-contract"
          className="font-mono text-[0.85rem]"
          spellCheck={false}
          autoComplete="off"
          placeholder="0x…"
          value={contractAddress}
          disabled={disabled}
          aria-invalid={Boolean(contractError)}
          onChange={(event) => onContractAddressChange(event.target.value)}
        />
        {contractError ? (
          <p className="text-destructive m-0 text-xs" role="alert">
            {contractError}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="ownership-new-owner">New owner (optional)</Label>
        <Input
          id="ownership-new-owner"
          className="font-mono text-[0.85rem]"
          spellCheck={false}
          autoComplete="off"
          placeholder="Leave blank to keep caller"
          value={newOwner}
          disabled={disabled}
          aria-invalid={Boolean(newOwnerError)}
          onChange={(event) => onNewOwnerChange(event.target.value)}
        />
        {newOwnerError ? (
          <p className="text-destructive m-0 text-xs" role="alert">
            {newOwnerError}
          </p>
        ) : (
          <p className="text-muted-foreground m-0 text-xs">
            Intended recipient of ownership transfer; omit to allow any new owner
            at redemption time.
          </p>
        )}
      </div>

      <ExpiryFields
        disabled={disabled}
        lifetimeSeconds={lifetimeSeconds}
        onLifetimeSecondsChange={onLifetimeSecondsChange}
        idPrefix="ownership-transfer"
      />
    </div>
  );
}
