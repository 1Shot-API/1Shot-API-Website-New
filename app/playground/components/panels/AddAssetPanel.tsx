"use client";

import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ActionSectionHeading } from "../playgroundUi";
import { PlaygroundChainSelect } from "../PlaygroundChainSelect";
import { usdcAddressForChain } from "../../constants/walletCatalog";
import { DEMO_ADD_ASSET_ICON_URL } from "../WalletActions";

export interface IAddAssetPanelProps {
  ready: boolean;
  busy: boolean;
  chainId: string;
  onChainChange: (chainId: string) => void;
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
  onChainChange,
  onAddAsset,
}: IAddAssetPanelProps) {
  const [assetAddress, setAssetAddress] = useState<string>(
    usdcAddressForChain(chainId),
  );
  const [iconUrl, setIconUrl] = useState(DEMO_ADD_ASSET_ICON_URL);

  useEffect(() => {
    setAssetAddress(usdcAddressForChain(chainId));
  }, [chainId]);

  const addressValid = /^0x[0-9a-fA-F]{40}$/.test(assetAddress.trim());
  const iconTrimmed = iconUrl.trim();
  const iconValid =
    iconTrimmed.length === 0 || /^https:\/\/.+/i.test(iconTrimmed);

  return (
    <div className="flex flex-col gap-4">
      <ActionSectionHeading
        title="Add asset"
        description="Propose a tracked asset via addAsset (user must confirm in the wallet). Optional HTTPS iconUrl is shown after approval."
      />
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="add-asset-chain">Chain</Label>
          <PlaygroundChainSelect
            id="add-asset-chain"
            ariaLabel="Add asset chain"
            value={chainId}
            disabled={!ready || busy}
            groupedCatalog
            triggerClassName="w-full"
            onValueChange={onChainChange}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="add-asset-address">Token address</Label>
          <Input
            id="add-asset-address"
            value={assetAddress}
            onChange={(event) => setAssetAddress(event.target.value)}
            placeholder="0x…"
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
              chainId,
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
