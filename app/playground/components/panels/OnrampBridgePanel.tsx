import { EnableArcMainnet } from "../../features";
import { Button } from "../ui/button";
import { ActionSectionHeading } from "../playgroundUi";

export interface IOnrampBridgePanelProps {
  ready: boolean;
  busy: boolean;
  onOnramp: () => void;
  onBridge: () => void;
}

export function OnrampBridgePanel({
  ready,
  busy,
  onOnramp,
  onBridge,
}: IOnrampBridgePanelProps) {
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
          disabled={!ready || busy}
          onClick={onBridge}
        >
          Bridge
        </Button>
      </div>
    </div>
  );
}
