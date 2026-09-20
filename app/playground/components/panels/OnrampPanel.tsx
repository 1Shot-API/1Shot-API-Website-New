import Link from "next/link";
import { hostChainMeta } from "../../constants/walletCatalog";
import { Button } from "../ui/button";
import { testActionSectionDescription } from "../../constants/testActionSections";
import { ActionSectionHeading } from "../playgroundUi";

export interface IOnrampPanelProps {
  ready: boolean;
  busy: boolean;
  account: string | null;
  sessionChainId: string;
  onConnect: () => void;
  onOnramp: () => void;
}

function isEvmChainId(chainId: string): boolean {
  return chainId.startsWith("0x");
}

export function OnrampPanel({
  ready,
  busy,
  account,
  sessionChainId,
  onConnect,
  onOnramp,
}: IOnrampPanelProps) {
  const isConnected = Boolean(account);
  const evmChain = isEvmChainId(sessionChainId);
  const chainLabel =
    hostChainMeta(sessionChainId)?.label ?? sessionChainId;
  const connectDisabled = !ready || busy;
  const onrampDisabled = !ready || busy || !evmChain;
  const actionButtonWidthClass = "col-span-2 w-full";

  return (
    <div className="flex flex-col gap-4">
      <ActionSectionHeading
        description={testActionSectionDescription("onramp")}
      />

      <p className="text-muted-foreground text-xs">
        Uses the chain selected in the connection bar above (
        <span className="text-foreground font-medium">{chainLabel}</span>
        ). Calls{" "}
        <code className="text-xs">proxy.rpc(&quot;onramp&quot;, {"{ chainId }"})</code>{" "}
        with the decimal EIP-155 id for that network. See{" "}
        <Link
          href="/docs/embedded-wallet/usdc-onramp"
          className="text-primary underline underline-offset-2"
        >
          Embedded Wallet: Built-in USDC Onramp
        </Link>{" "}
        for supported networks, parameters, and integration details.
      </p>

      {!evmChain ? (
        <p className="text-muted-foreground text-sm">
          Onramp requires an EVM network. Choose an EVM chain in{" "}
          <span className="font-medium">Select chain</span> above (not Bitcoin).
        </p>
      ) : null}

      <div className="grid max-[360px]:grid-cols-1 grid-cols-2 gap-2">
        <Button
          type="button"
          variant={isConnected ? "outline" : "default"}
          className={
            isConnected
              ? actionButtonWidthClass
              : `${actionButtonWidthClass} border-[#239aaa] bg-[#239aaa] text-white hover:bg-[#1d7f8d]`
          }
          disabled={isConnected ? onrampDisabled : connectDisabled}
          onClick={isConnected ? onOnramp : onConnect}
        >
          {isConnected ? "Open onramp" : "Connect"}
        </Button>
      </div>
    </div>
  );
}
