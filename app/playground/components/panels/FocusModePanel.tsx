import { testActionSectionDescription } from "../../constants/testActionSections";
import { FOCUS_USDC_ARC } from "../../constants/walletCatalog";
import { ActionSectionHeading } from "../playgroundUi";
import { Button } from "../ui/button";

export interface IFocusModePanelProps {
  ready: boolean;
  busy: boolean;
  onFocusUsdcArc: () => void;
  onFocusUsdtBase: () => void;
  onFocusUsdcEthereum: () => void;
  onFocusUsdtEthereum: () => void;
  onFocusUsdgRobinhood: () => void;
  onFocusMusdEthereum: () => void;
  onUnfocusWallet: () => void;
}

export function FocusModePanel({
  ready,
  busy,
  onFocusUsdcArc,
  onFocusUsdtBase,
  onFocusUsdcEthereum,
  onFocusUsdtEthereum,
  onFocusUsdgRobinhood,
  onFocusMusdEthereum,
  onUnfocusWallet,
}: IFocusModePanelProps) {
  return (
    <div className="flex flex-col gap-4">
      <ActionSectionHeading
        description={testActionSectionDescription("focus")}
      />
      <div className="grid max-[360px]:grid-cols-1 grid-cols-2 gap-2">
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={!ready || busy}
          onClick={onFocusUsdcArc}
        >
          {FOCUS_USDC_ARC.label}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={!ready || busy}
          onClick={onFocusUsdtBase}
        >
          Base USDT
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={!ready || busy}
          onClick={onFocusUsdcEthereum}
        >
          Ethereum USDC
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={!ready || busy}
          onClick={onFocusUsdtEthereum}
        >
          Ethereum USDT
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={!ready || busy}
          onClick={onFocusUsdgRobinhood}
        >
          Robinhood USDG
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={!ready || busy}
          onClick={onFocusMusdEthereum}
        >
          Ethereum mUSD
        </Button>
        <Button
          type="button"
          variant="outline"
          className="col-span-2 w-full"
          disabled={!ready || busy}
          onClick={onUnfocusWallet}
        >
          Unfocus
        </Button>
      </div>
    </div>
  );
}
