"use client";

import { useEffect, useState } from "react";

import { testActionSectionDescription } from "../../constants/testActionSections";
import {
  addAssetChainOptions,
  isSolanaAddAssetChain,
  usdcAddressForChain,
} from "../../constants/walletCatalog";
import { PlaygroundChainSelect } from "../PlaygroundChainSelect";
import { ActionSectionHeading } from "../playgroundUi";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { DEMO_ADD_ASSET_ICON_URL } from "../WalletActions";

const SOLANA_MINT_PATTERN = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
const EVM_ADDRESS_PATTERN = /^0x[0-9a-fA-F]{40}$/;

export interface IAddAssetPanelProps {
  ready: boolean;
  busy: boolean;
  chainId: string;
  onAddAsset: (params: {
    chainId: string;
    assetAddress: string;
    iconUrl?: string;
  }) => void;
}

export function AddAssetPanel({
  ready,
  busy,
  chainId,
  onAddAsset,
}: IAddAssetPanelProps) {
  const [selectedChainId, setSelectedChainId] = useState(chainId);
  const [assetAddress, setAssetAddress] = useState<string>(
    usdcAddressForChain(chainId),
  );
  const [iconUrl, setIconUrl] = useState(DEMO_ADD_ASSET_ICON_URL);
  const solana = isSolanaAddAssetChain(selectedChainId);

  useEffect(() => {
    setSelectedChainId(chainId);
    setAssetAddress(usdcAddressForChain(chainId));
  }, [chainId]);

  const addressValid = (
    solana ? SOLANA_MINT_PATTERN : EVM_ADDRESS_PATTERN
  ).test(assetAddress.trim());
  const iconTrimmed = iconUrl.trim();
  const iconValid =
    iconTrimmed.length === 0 || /^https:\/\/.+/i.test(iconTrimmed);

  return (
    <div className="flex flex-col gap-4">
      <ActionSectionHeading
        description={testActionSectionDescription("addAsset")}
      />
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="add-asset-chain">Chain</Label>
          <PlaygroundChainSelect
            id="add-asset-chain"
            ariaLabel="Add asset chain"
            value={selectedChainId}
            disabled={!ready || busy}
            options={addAssetChainOptions()}
            groupByNetworkType
            triggerClassName="w-full"
            onValueChange={(next) => {
              setSelectedChainId(next);
              setAssetAddress(usdcAddressForChain(next));
            }}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="add-asset-address">
            {solana ? "Mint address" : "Token address"}
          </Label>
          <Input
            id="add-asset-address"
            value={assetAddress}
            onChange={(event) => setAssetAddress(event.target.value)}
            placeholder={solana ? "Base58 mint…" : "0x…"}
            className="font-mono text-xs"
            spellCheck={false}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="add-asset-icon">Icon URL (optional, https)</Label>
          <Input
            id="add-asset-icon"
            value={iconUrl}
            onChange={(event) => setIconUrl(event.target.value)}
            placeholder="https://…"
            className="font-mono text-xs"
            spellCheck={false}
          />
        </div>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={!ready || busy || !addressValid || !iconValid}
          onClick={() =>
            onAddAsset({
              chainId: selectedChainId,
              assetAddress: assetAddress.trim(),
              ...(iconTrimmed ? { iconUrl: iconTrimmed } : {}),
            })
          }
        >
          Add asset
        </Button>
      </div>
    </div>
  );
}
