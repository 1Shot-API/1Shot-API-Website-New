"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { ActionSectionHeading } from "../playgroundUi";
import { HOST_CHAINS } from "../../constants/walletCatalog";
import {
  DEMO_ADD_ASSET_ICON_URL,
  FOCUS_USDT_BASE,
} from "../WalletActions";

export interface IAddAssetPanelProps {
  ready: boolean;
  busy: boolean;
  onAddAsset: (params: {
    chainId: string;
    assetAddress: string;
    iconUrl?: string;
  }) => void;
}

export function AddAssetPanel({
  ready,
  busy,
  onAddAsset,
}: IAddAssetPanelProps) {
  const [chainId, setChainId] = useState(FOCUS_USDT_BASE.chainId);
  const [assetAddress, setAssetAddress] = useState(FOCUS_USDT_BASE.assetAddress);
  const [iconUrl, setIconUrl] = useState(DEMO_ADD_ASSET_ICON_URL);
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
          <Select
            value={chainId}
            onValueChange={(value) => {
              if (value) setChainId(value);
            }}
          >
            <SelectTrigger id="add-asset-chain" className="w-full">
              <SelectValue placeholder="Select chain" />
            </SelectTrigger>
            <SelectContent>
              {HOST_CHAINS.map((chain) => (
                <SelectItem key={chain.value} value={chain.value}>
                  {chain.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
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
