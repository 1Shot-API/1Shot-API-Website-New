import { useMemo } from "react";
import {
  BRIDGE_SESSION_SOURCE,
  BRIDGE_SOURCE_CHAINS,
  BRIDGE_USER_PICKS_DEST,
  bridgeDestinationsForSource,
  isBridgeAmountValid,
} from "../../constants/bridgeDemo";
import { hostChainMeta } from "../../constants/walletCatalog";
import { EnableArcMainnet } from "../../features";
import {
  PlaygroundChainSelect,
  type IPlaygroundChainSelectOption,
} from "../PlaygroundChainSelect";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ActionSectionHeading } from "../playgroundUi";

export interface IOnrampBridgePanelProps {
  ready: boolean;
  busy: boolean;
  sessionChainId: string;
  bridgeSourceChainId: string;
  bridgeDestinationChainId: string;
  bridgeAmount: string;
  onBridgeSourceChange: (value: string) => void;
  onBridgeDestinationChange: (value: string) => void;
  onBridgeAmountChange: (value: string) => void;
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
  onBridgeSourceChange,
  onBridgeDestinationChange,
  onBridgeAmountChange,
  onOnramp,
  onBridge,
}: IOnrampBridgePanelProps) {
  const destinations = useMemo(
    () => bridgeDestinationsForSource(bridgeSourceChainId, sessionChainId),
    [bridgeSourceChainId, sessionChainId],
  );

  const sessionMeta = hostChainMeta(sessionChainId);

  const sourceOptions = useMemo((): readonly IPlaygroundChainSelectOption[] => {
    const sessionOption: IPlaygroundChainSelectOption = {
      value: BRIDGE_SESSION_SOURCE,
      label: sessionMeta ? `Session (${sessionMeta.label})` : "Session chain",
      logo: sessionMeta?.logo,
    };
    return [
      sessionOption,
      ...BRIDGE_SOURCE_CHAINS.map((chain) => ({
        value: chain.value,
        label: chain.label,
        logo: chain.logo,
      })),
    ];
  }, [sessionMeta]);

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
              triggerClassName="w-full"
              onValueChange={(value) => {
                onBridgeDestinationChange(
                  value === BRIDGE_USER_PICKS_DEST ? "" : value,
                );
              }}
            />
          </div>
        </div>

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
