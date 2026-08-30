import { Button } from "../ui/button";
import { ActionSectionHeading } from "../playgroundUi";

export interface IAddAssetPanelProps {
  ready: boolean;
  busy: boolean;
  onAddUsdcArc: () => void;
  onAddUsdtBase: () => void;
  onAddUsdgRobinhood: () => void;
  onAddMusdEthereum: () => void;
  onAddUsdcEthereum: () => void;
  onAddUsdtEthereum: () => void;
}

export function AddAssetPanel({
  ready,
  busy,
  onAddUsdcArc,
  onAddUsdtBase,
  onAddUsdgRobinhood,
  onAddMusdEthereum,
  onAddUsdcEthereum,
  onAddUsdtEthereum,
}: IAddAssetPanelProps) {
  return (
    <div className="flex flex-col gap-4">
      <ActionSectionHeading
        title="Add asset"
        description="Propose a tracked asset via addAsset (user must confirm in the wallet)."
      />
      <div className="grid max-[360px]:grid-cols-1 grid-cols-2 gap-2">
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={!ready || busy}
          onClick={onAddUsdcArc}
        >
          Arc Testnet USDC
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={!ready || busy}
          onClick={onAddUsdtBase}
        >
          Base USDT
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={!ready || busy}
          onClick={onAddUsdcEthereum}
        >
          Ethereum USDC
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={!ready || busy}
          onClick={onAddUsdtEthereum}
        >
          Ethereum USDT
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={!ready || busy}
          onClick={onAddUsdgRobinhood}
        >
          Robinhood USDG
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={!ready || busy}
          onClick={onAddMusdEthereum}
        >
          Ethereum mUSD
        </Button>
      </div>
    </div>
  );
}
