import Link from "next/link";
import { useMemo } from "react";
import {
  BRIDGE_SESSION_SOURCE,
  BRIDGE_SOURCE_CHAINS,
  BRIDGE_SPEED_UNSET,
  BRIDGE_USER_PICKS_DEST,
  bridgeDestinationsForSource,
  isBridgeAmountValid,
  type BridgeSpeedOption,
} from "../../constants/bridgeDemo";
import { findPlaygroundChain } from "../../constants/walletCatalog";
import { EnableArcMainnet } from "../../features";
import {
  PlaygroundChainSelect,
  type IPlaygroundChainSelectOption,
} from "../PlaygroundChainSelect";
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

export interface IOnrampBridgePanelProps {
  ready: boolean;
  busy: boolean;
  sessionChainId: string;
  bridgeSourceChainId: string;
  bridgeDestinationChainId: string;
  bridgeAmount: string;
  bridgeSpeed: BridgeSpeedOption | "";
  onBridgeSourceChange: (value: string) => void;
  onBridgeDestinationChange: (value: string) => void;
  onBridgeAmountChange: (value: string) => void;
  onBridgeSpeedChange: (value: BridgeSpeedOption | "") => void;
  onOnramp: () => void;
  onBridge: () => void;
}

export function OnrampBridgePanel({
  ready,
  busy,
  sessionChainId,
  bridgeSourceChainId,
  bridgeDestinationChainId,
  bridgeAmount,
  bridgeSpeed,
  onBridgeSourceChange,
  onBridgeDestinationChange,
  onBridgeAmountChange,
  onBridgeSpeedChange,
  onOnramp,
  onBridge,
}: IOnrampBridgePanelProps) {
  const destinations = useMemo(
    () => bridgeDestinationsForSource(bridgeSourceChainId, sessionChainId),
    [bridgeSourceChainId, sessionChainId],
  );

  const sourceOptions = useMemo((): readonly IPlaygroundChainSelectOption[] => {
    return BRIDGE_SOURCE_CHAINS.map((chain) => {
      const isSessionChain =
        chain.value.toLowerCase() === sessionChainId.toLowerCase();
      return {
        value: isSessionChain ? BRIDGE_SESSION_SOURCE : chain.value,
        label: chain.label,
        logo: chain.logo,
        networkType: chain.networkType,
        weight: findPlaygroundChain(chain.value)?.weight,
        ...(isSessionChain ? { badge: "Session" } : {}),
      };
    });
  }, [sessionChainId]);

  const destinationOptions = useMemo(
    (): readonly IPlaygroundChainSelectOption[] => [
      {
        value: BRIDGE_USER_PICKS_DEST,
        label: "User picks in wallet",
        icon: "wallet",
      },
      ...destinations.map((chain) => ({
        value: chain.value,
        label: chain.label,
        logo: chain.logo,
        networkType: chain.networkType,
        weight: findPlaygroundChain(chain.value)?.weight,
      })),
    ],
    [destinations],
  );

  const amountValid = isBridgeAmountValid(bridgeAmount);
  const bridgeDisabled = !ready || busy || !amountValid;

  function handleSourceChange(value: string): void {
    onBridgeSourceChange(value);
    const nextDestinations = bridgeDestinationsForSource(value, sessionChainId);
    if (
      bridgeDestinationChainId &&
      !nextDestinations.some(
        (chain) => chain.value === bridgeDestinationChainId,
      )
    ) {
      onBridgeDestinationChange("");
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <ActionSectionHeading
        title={EnableArcMainnet ? "Onramp / Bridge" : "Bridge"}
        description={
          EnableArcMainnet
            ? "Open Circle fiat onramp via onramp, or gasless CCTP USDC bridge via bridge."
            : "Open gasless CCTP USDC bridge via bridge."
        }
      />

      <p className="text-muted-foreground text-xs">
        Pre-fill source, destination, amount, and speed, then open the in-wallet
        CCTP bridge. When amount, destination, and speed are all set, the wallet
        skips setup and shows the confirmation quote. See{" "}
        <Link
          href="/docs/embedded-wallet/usdc-bridging"
          className="text-primary underline underline-offset-2"
        >
          Embedded Wallet: USDC Bridging
        </Link>
        .
      </p>

      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label htmlFor="bridge-source-select">Source chain</Label>
            <PlaygroundChainSelect
              id="bridge-source-select"
              ariaLabel="Bridge source chain"
              value={bridgeSourceChainId}
              disabled={!ready || busy}
              options={sourceOptions}
              groupByNetworkType
              triggerClassName="w-full"
              onValueChange={handleSourceChange}
            />
          </div>
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label htmlFor="bridge-destination-select">Destination chain</Label>
            <PlaygroundChainSelect
              id="bridge-destination-select"
              ariaLabel="Bridge destination chain"
              value={bridgeDestinationChainId || BRIDGE_USER_PICKS_DEST}
              disabled={!ready || busy}
              options={destinationOptions}
              groupByNetworkType
              triggerClassName="w-full"
              onValueChange={(value) => {
                onBridgeDestinationChange(
                  value === BRIDGE_USER_PICKS_DEST ? "" : value,
                );
              }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="bridge-amount-input">Amount (USDC)</Label>
            <Input
              id="bridge-amount-input"
              spellCheck={false}
              autoComplete="off"
              inputMode="decimal"
              placeholder="1.0"
              value={bridgeAmount}
              disabled={!ready || busy}
              onChange={(event) => onBridgeAmountChange(event.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="bridge-speed-select">Speed</Label>
            <Select
              value={bridgeSpeed || BRIDGE_SPEED_UNSET}
              disabled={!ready || busy}
              onValueChange={(value) => {
                onBridgeSpeedChange(
                  value === BRIDGE_SPEED_UNSET
                    ? ""
                    : (value as BridgeSpeedOption),
                );
              }}
            >
              <SelectTrigger id="bridge-speed-select" className="w-full">
                <SelectValue placeholder="User picks in wallet" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={BRIDGE_SPEED_UNSET}>
                  User picks in wallet
                </SelectItem>
                <SelectItem value="fast">Fast</SelectItem>
                <SelectItem value="slow">Standard</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid max-[360px]:grid-cols-1 grid-cols-2 gap-2">
        {EnableArcMainnet ? (
          <Button
            type="button"
            variant="outline"
            className="w-full"
            disabled={!ready || busy}
            onClick={onOnramp}
          >
            Onramp
          </Button>
        ) : null}
        <Button
          type="button"
          variant="outline"
          className={EnableArcMainnet ? "w-full" : "col-span-2 w-full"}
          disabled={bridgeDisabled}
          onClick={onBridge}
        >
          Bridge
        </Button>
      </div>
    </div>
  );
}
