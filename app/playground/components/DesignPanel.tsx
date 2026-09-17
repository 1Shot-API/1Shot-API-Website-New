"use client";

import Link from "next/link";
import { useState, type RefCallback } from "react";
import { ICON_MAP } from "../../lib/icon-map";
import type { IStyleFormState } from "../styleForm";
import { cn } from "../lib/utils";
import { WalletConfigurator } from "./WalletConfigurator";
import { Button } from "./ui/button";

export interface IDesignPanelProps {
  ready: boolean;
  form: IStyleFormState;
  onFormChange: (next: IStyleFormState) => void;
  configuratorTab: string;
  onConfiguratorTabChange: (tab: string) => void;
  onApplyStyle: (options: Record<string, unknown>) => Promise<void>;
  /** Create() container for inline OWSProxy (never reparent the iframe). */
  previewMountRef: RefCallback<HTMLDivElement>;
}

type MobilePane = "configure" | "preview";

const DesignNavIcon = ICON_MAP.draw;

function ConfigureSection({
  ready,
  form,
  onFormChange,
  configuratorTab,
  onConfiguratorTabChange,
  onApplyStyle,
}: Omit<IDesignPanelProps, "previewMountRef">) {
  return (
    <>
      <div className="border-border border-b px-4 py-4 lg:px-5">
        <div className="flex items-center gap-2.5">
          <DesignNavIcon className="text-primary size-6 shrink-0" />
          <h2 className="font-heading text-xl font-semibold sm:text-2xl">
            Design
          </h2>
        </div>
        <p className="text-muted-foreground mt-1.5 text-sm">
          Tune copy and theme for the Branding Layer. Changes apply
          automatically to the preview. See{" "}
          <Link
            href="/docs/embedded-wallet/customization"
            className="text-primary underline underline-offset-2"
          >
            Embedded Wallet: Customization
          </Link>{" "}
          for the full `theme`, `copy`, and `features` reference.
        </p>
      </div>
      <div className="px-4 py-4 lg:px-5">
        <WalletConfigurator
          ready={ready}
          form={form}
          onFormChange={onFormChange}
          activeTab={configuratorTab}
          onActiveTabChange={onConfiguratorTabChange}
          onApply={onApplyStyle}
        />
      </div>
    </>
  );
}

function PreviewSection({
  ready,
  previewMountRef,
}: {
  ready: boolean;
  previewMountRef: RefCallback<HTMLDivElement>;
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="mb-4 flex shrink-0 items-start justify-between gap-3">
        <div>
          <h2 className="font-heading text-lg font-semibold">Preview</h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Live inline wallet. Your settings persist when you switch modes
            and are re-applied when the wallet reconnects.
          </p>
        </div>
        <span className="bg-accent text-accent-foreground inline-flex shrink-0 items-center rounded-full border border-cyan-100 px-2.5 py-1 text-xs font-semibold">
          Design mode
        </span>
      </div>

      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border-2 border-dashed border-slate-300/80 bg-white shadow-sm">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-9 shrink-0 items-center gap-1.5 border-b border-slate-100 bg-slate-50/90 px-3">
          <span className="size-2.5 rounded-full bg-red-300" />
          <span className="size-2.5 rounded-full bg-amber-300" />
          <span className="size-2.5 rounded-full bg-emerald-300" />
          <span className="text-muted-foreground ml-2 text-xs">
            Host canvas · inline presentation
          </span>
        </div>

        <div className="grid min-h-0 flex-1 place-items-center overflow-auto px-3 pt-12 pb-6 lg:px-6">
          <div
            className="relative aspect-[360/600] max-h-full w-auto max-w-[min(360px,100%)] shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md [height:min(600px,100%)]"
            aria-label="Wallet inline mount"
          >
            <div ref={previewMountRef} className="absolute inset-0 size-full" />
            {!ready ? (
              <p className="text-muted-foreground absolute inset-0 z-20 flex items-center justify-center bg-white/80 px-6 text-center text-sm">
                Connecting to wallet…
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Design mode: configurator (left) + live inline wallet preview (right).
 * Host destroys/recreates the proxy into this mount with presentationMode=inline.
 */
export function DesignPanel({
  ready,
  form,
  onFormChange,
  configuratorTab,
  onConfiguratorTabChange,
  onApplyStyle,
  previewMountRef,
}: IDesignPanelProps) {
  const [mobilePane, setMobilePane] = useState<MobilePane>("configure");

  const configureProps = {
    ready,
    form,
    onFormChange,
    configuratorTab,
    onConfiguratorTabChange,
    onApplyStyle,
  };

  return (
    <div className="flex min-h-[calc(100dvh-12rem)] flex-col lg:h-[calc(100svh-8.5rem)]">
      <div className="border-border bg-background sticky top-[calc(var(--site-header-height)+3.5rem)] z-30 flex shrink-0 gap-2 border-b px-4 py-3 max-lg:shadow-sm lg:hidden">
        <Button
          type="button"
          variant={mobilePane === "configure" ? "default" : "outline"}
          className="flex-1"
          onClick={() => setMobilePane("configure")}
        >
          Configure
        </Button>
        <Button
          type="button"
          variant={mobilePane === "preview" ? "default" : "outline"}
          className="flex-1"
          onClick={() => setMobilePane("preview")}
        >
          Preview
        </Button>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[minmax(22rem,26rem)_1fr]">
        <aside
          className={cn(
            "border-border bg-background min-w-0 overflow-y-auto border-r lg:min-w-[22rem]",
            mobilePane !== "configure" && "hidden lg:block",
          )}
        >
          <ConfigureSection {...configureProps} />
        </aside>

        <section
          className={cn(
            "relative flex min-h-[28rem] flex-1 flex-col bg-[#f8fafc] p-4 lg:min-h-0 lg:p-6",
            mobilePane !== "preview" && "hidden lg:flex",
          )}
          aria-label="Wallet preview"
        >
          <PreviewSection ready={ready} previewMountRef={previewMountRef} />
        </section>
      </div>
    </div>
  );
}
