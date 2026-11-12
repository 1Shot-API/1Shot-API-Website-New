import { CheckIcon } from "lucide-react";
import { useCallback, useRef, useState } from "react";

import { cn } from "../lib/utils";
import {
  CATALOG_CHAIN_OPTIONS,
  DEFAULTS_PRESET,
  OCEAN_PRESET,
  buildConfigurePayload,
  formatConfigureExportJson,
  parseConfigureImportJson,
  type IStyleFormState,
} from "../styleForm";

import { ColorPickerField } from "./ColorPickerField";
import { StyleConfiguratorApplyContext, TextField } from "./configuratorFields";
import { HighlightedJsonBlock } from "./HighlightedJsonBlock";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Textarea } from "./ui/textarea";
import { WalletConfiguratorTextTab } from "./WalletConfiguratorTextTab";


const DISCRETE_APPLY_DEBOUNCE_MS = 600;

export interface IWalletConfiguratorProps {
  /** When false, apply/presets are disabled (wallet not connected yet). */
  ready: boolean;
  form: IStyleFormState;
  onFormChange: (next: IStyleFormState) => void;
  activeTab: string;
  onActiveTabChange: (tab: string) => void;
  onApply: (options: Record<string, unknown>) => Promise<void>;
}

/**
 * Host-side style playground for `proxy.rpc("configure", …)`.
 * Tabs: Basic (identity), Style (theme colors), Text (modal copy).
 */
export function WalletConfigurator({
  ready,
  form,
  onFormChange,
  activeTab,
  onActiveTabChange,
  onApply,
}: IWalletConfiguratorProps) {
  const [status, setStatus] = useState<string>("");
  const [isError, setIsError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [exportCopied, setExportCopied] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [importText, setImportText] = useState("");
  const [importError, setImportError] = useState<string | null>(null);
  const applyGenerationRef = useRef(0);
  const discreteApplyTimerRef = useRef<number | undefined>(undefined);
  const formRef = useRef(form);
  const configuratorRootRef = useRef<HTMLElement>(null);
  formRef.current = form;

  const patch = <K extends keyof IStyleFormState>(
    key: K,
    value: IStyleFormState[K],
  ) => {
    onFormChange({ ...form, [key]: value });
  };

  const applyNow = useCallback(async (payloadForm: IStyleFormState) => {
    const root = configuratorRootRef.current;
    const active = document.activeElement;
    const shouldRestoreFocus =
      active instanceof HTMLElement &&
      root?.contains(active) &&
      (active instanceof HTMLInputElement ||
        active instanceof HTMLTextAreaElement);

    const restoreTarget = shouldRestoreFocus ? active : null;
    const selectionStart =
      restoreTarget instanceof HTMLInputElement ||
      restoreTarget instanceof HTMLTextAreaElement
        ? restoreTarget.selectionStart
        : null;
    const selectionEnd =
      restoreTarget instanceof HTMLInputElement ||
      restoreTarget instanceof HTMLTextAreaElement
        ? restoreTarget.selectionEnd
        : null;

    const generation = ++applyGenerationRef.current;
    setBusy(true);
    setIsError(false);
    setStatus("Applying…");
    try {
      await onApply(buildConfigurePayload(payloadForm));
      if (generation !== applyGenerationRef.current) {
        return;
      }
      setStatus("Applied.");
    } catch (error) {
      if (generation !== applyGenerationRef.current) {
        return;
      }
      setIsError(true);
      setStatus(error instanceof Error ? error.message : "configure failed");
    } finally {
      if (generation === applyGenerationRef.current) {
        setBusy(false);
      }
      if (
        restoreTarget &&
        document.contains(restoreTarget) &&
        document.activeElement !== restoreTarget
      ) {
        restoreTarget.focus({ preventScroll: true });
        if (
          selectionStart != null &&
          selectionEnd != null &&
          (restoreTarget instanceof HTMLInputElement ||
            restoreTarget instanceof HTMLTextAreaElement)
        ) {
          restoreTarget.setSelectionRange(selectionStart, selectionEnd);
        }
      }
    }
  }, [onApply]);

  const applyOnBlur = useCallback(() => {
    if (!ready) {
      return;
    }
    if (discreteApplyTimerRef.current !== undefined) {
      window.clearTimeout(discreteApplyTimerRef.current);
      discreteApplyTimerRef.current = undefined;
    }
    void applyNow(formRef.current);
  }, [ready, applyNow]);

  const patchDiscrete = <K extends keyof IStyleFormState>(
    key: K,
    value: IStyleFormState[K],
  ) => {
    const next = { ...form, [key]: value };
    onFormChange(next);
    if (!ready) {
      return;
    }
    if (discreteApplyTimerRef.current !== undefined) {
      window.clearTimeout(discreteApplyTimerRef.current);
    }
    discreteApplyTimerRef.current = window.setTimeout(() => {
      void applyNow(next);
    }, DISCRETE_APPLY_DEBOUNCE_MS);
  };

  const patchColorImmediate = <K extends keyof IStyleFormState>(
    key: K,
    value: IStyleFormState[K],
  ) => {
    const next = { ...form, [key]: value };
    onFormChange(next);
    if (!ready) {
      return;
    }
    if (discreteApplyTimerRef.current !== undefined) {
      window.clearTimeout(discreteApplyTimerRef.current);
      discreteApplyTimerRef.current = undefined;
    }
    void applyNow(next);
  };

  const applyPreset = (preset: IStyleFormState) => {
    if (discreteApplyTimerRef.current !== undefined) {
      window.clearTimeout(discreteApplyTimerRef.current);
      discreteApplyTimerRef.current = undefined;
    }
    onFormChange(preset);
    void applyNow(preset);
  };

  const exportJson = formatConfigureExportJson(form);

  const copyExportJson = async () => {
    try {
      await navigator.clipboard.writeText(exportJson);
      setExportCopied(true);
      window.setTimeout(() => {
        setExportCopied(false);
      }, 1500);
    } catch {
      // clipboard can fail in restricted contexts
    }
  };

  const pasteImportFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setImportText(text);
      setImportError(null);
    } catch {
      // clipboard can fail in restricted contexts
    }
  };

  const applyImport = () => {
    try {
      const imported = parseConfigureImportJson(importText);
      if (discreteApplyTimerRef.current !== undefined) {
        window.clearTimeout(discreteApplyTimerRef.current);
        discreteApplyTimerRef.current = undefined;
      }
      onFormChange(imported);
      setImportOpen(false);
      setImportText("");
      setImportError(null);
      void applyNow(imported);
    } catch (error) {
      setImportError(
        error instanceof Error ? error.message : "Import failed",
      );
    }
  };

  return (
    <StyleConfiguratorApplyContext.Provider value={{ onTextBlur: applyOnBlur }}>
    <section ref={configuratorRootRef} className="flex flex-col gap-4" aria-label="Style configuration">
      <Tabs value={activeTab} onValueChange={onActiveTabChange}>
        <TabsList variant="line" className="w-full justify-start">
          <TabsTrigger value="basic">Basic</TabsTrigger>
          <TabsTrigger value="style">Style</TabsTrigger>
          <TabsTrigger value="text">Text</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="mt-4 flex flex-col gap-3">
          <TextField
            id="style-logo-url"
            label="Logo URL"
            value={form.logoUrl}
            mono
            onChange={(value) => patch("logoUrl", value)}
          />
          <TextField
            id="style-product-name"
            label="Wallet name"
            value={form.productName}
            onChange={(value) => patch("productName", value)}
          />
          <TextField
            id="style-tagline"
            label="Subtext"
            value={form.tagline}
            onChange={(value) => patch("tagline", value)}
          />
          <TextField
            id="style-destination-url"
            label="Status webhook URL"
            value={form.destinationUrl}
            mono
            onChange={(value) => patch("destinationUrl", value)}
          />
          <p className="-mt-2 text-muted-foreground text-xs">
            URL to receive transaction status update webhooks from the{" "}
            <a
              href="/docs/embedded-wallet/webhooks"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2"
            >
              1Shot Relayer
            </a>
            . Leave empty to clear.
          </p>
          <fieldset className="grid gap-3 rounded-lg border p-3">
            <legend className="px-1 text-sm font-medium">Features</legend>
            <div className="flex items-center justify-between gap-3">
              <div className="grid gap-0.5">
                <Label htmlFor="style-hide-close" className="cursor-pointer">
                  Hide Close Box
                </Label>
                <p className="text-muted-foreground text-xs">
                  Hides the chrome Close (X). Use for Inline hosts where hide
                  is a no-op.
                </p>
              </div>
              <Switch
                id="style-hide-close"
                checked={form.hideCloseBox}
                onCheckedChange={(checked) =>
                  patchDiscrete("hideCloseBox", checked)
                }
              />
            </div>
            <div className="flex items-center justify-between gap-3">
              <div className="grid gap-0.5">
                <Label
                  htmlFor="style-disable-credentials"
                  className="cursor-pointer"
                >
                  Disable Credentials
                </Label>
                <p className="text-muted-foreground text-xs">
                  Hides the Credentials tab. Host credential flows still work.
                </p>
              </div>
              <Switch
                id="style-disable-credentials"
                checked={form.disableCredentials}
                onCheckedChange={(checked) =>
                  patchDiscrete("disableCredentials", checked)
                }
              />
            </div>
            <div className="flex items-center justify-between gap-3">
              <div className="grid gap-0.5">
                <Label
                  htmlFor="style-disable-delegations"
                  className="cursor-pointer"
                >
                  Disable Delegations
                </Label>
                <p className="text-muted-foreground text-xs">
                  Hides the Delegations tab. Host delegation flows still work.
                </p>
              </div>
              <Switch
                id="style-disable-delegations"
                checked={form.disableDelegations}
                onCheckedChange={(checked) =>
                  patchDiscrete("disableDelegations", checked)
                }
              />
            </div>
            <div className="grid gap-2">
              <p className="text-sm font-medium">Allowed chains</p>
              <p className="text-muted-foreground text-xs">
                Leave all unchecked to allow every catalog network. Checking any
                restricts the wallet Network dropdown via{" "}
                <code className="text-[0.7rem]">
                  configure.features.allowedChains
                </code>
                .
              </p>
              <div className="grid max-h-48 gap-1.5 overflow-y-auto rounded-md border p-2">
                {CATALOG_CHAIN_OPTIONS.map((chain) => {
                  const checked = form.allowedChainIds.includes(chain.chainId);
                  return (
                    <label
                      key={chain.chainId}
                      className="flex cursor-pointer items-center gap-2 text-sm"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {
                          const nextIds = checked
                            ? form.allowedChainIds.filter(
                                (id) => id !== chain.chainId,
                              )
                            : [...form.allowedChainIds, chain.chainId];
                          patchDiscrete("allowedChainIds", nextIds);
                        }}
                      />
                      <span>{chain.label}</span>
                      <span className="text-muted-foreground font-mono text-[0.7rem]">
                        {chain.chainId}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </fieldset>
        </TabsContent>

        <TabsContent value="style" className="mt-4 flex flex-col gap-3">
          <ColorPickerField
            id="style-primary"
            label="Primary"
            value={form.primary}
            onChange={(value) => patch("primary", value)}
            onPickerSelect={(value) => patchColorImmediate("primary", value)}
            onCommit={applyOnBlur}
          />
          <ColorPickerField
            id="style-primary-fg"
            label="Primary FG"
            value={form.primaryForeground}
            onChange={(value) => patch("primaryForeground", value)}
            onPickerSelect={(value) =>
              patchColorImmediate("primaryForeground", value)
            }
            onCommit={applyOnBlur}
          />
          <ColorPickerField
            id="style-background"
            label="Background"
            value={form.background}
            onChange={(value) => patch("background", value)}
            onPickerSelect={(value) => patchColorImmediate("background", value)}
            onCommit={applyOnBlur}
          />
          <ColorPickerField
            id="style-foreground"
            label="Foreground"
            value={form.foreground}
            onChange={(value) => patch("foreground", value)}
            onPickerSelect={(value) => patchColorImmediate("foreground", value)}
            onCommit={applyOnBlur}
          />
          <ColorPickerField
            id="style-muted"
            label="Muted"
            value={form.muted}
            onChange={(value) => patch("muted", value)}
            onPickerSelect={(value) => patchColorImmediate("muted", value)}
            onCommit={applyOnBlur}
          />
          <ColorPickerField
            id="style-muted-fg"
            label="Muted FG"
            value={form.mutedForeground}
            onChange={(value) => patch("mutedForeground", value)}
            onPickerSelect={(value) =>
              patchColorImmediate("mutedForeground", value)
            }
            onCommit={applyOnBlur}
          />
          <ColorPickerField
            id="style-border"
            label="Border"
            value={form.border}
            onChange={(value) => patch("border", value)}
            onPickerSelect={(value) => patchColorImmediate("border", value)}
            onCommit={applyOnBlur}
          />
          <ColorPickerField
            id="style-accent"
            label="Accent"
            value={form.accent}
            onChange={(value) => patch("accent", value)}
            onPickerSelect={(value) => patchColorImmediate("accent", value)}
            onCommit={applyOnBlur}
          />
          <ColorPickerField
            id="style-accent-fg"
            label="Accent FG"
            value={form.accentForeground}
            onChange={(value) => patch("accentForeground", value)}
            onPickerSelect={(value) =>
              patchColorImmediate("accentForeground", value)
            }
            onCommit={applyOnBlur}
          />
          <TextField
            id="style-radius"
            label="Radius"
            value={form.radius}
            mono
            onChange={(value) => patch("radius", value)}
          />
          <TextField
            id="style-font"
            label="Font family"
            value={form.fontSans}
            mono
            onChange={(value) => patch("fontSans", value)}
          />
          <div className="flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5">
            <Label htmlFor="style-dark" className="cursor-pointer">
              Dark mode
            </Label>
            <Switch
              id="style-dark"
              checked={form.dark}
              onCheckedChange={(checked) => patchDiscrete("dark", checked)}
            />
          </div>
        </TabsContent>

        <WalletConfiguratorTextTab form={form} patch={patch} />
      </Tabs>

      <div className="flex flex-col gap-2 border-t pt-4">
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={!ready || busy}
            onClick={() => {
              applyPreset(OCEAN_PRESET);
            }}
          >
            Preset: ocean
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={!ready || busy}
            onClick={() => {
              applyPreset(DEFAULTS_PRESET);
            }}
          >
            Preset: defaults
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={!ready || busy}
            onClick={() => {
              setImportOpen(true);
            }}
          >
            Import
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setExportOpen(true);
            }}
          >
            Export
          </Button>
        </div>
      </div>

      <Dialog
        open={importOpen}
        onOpenChange={(open) => {
          setImportOpen(open);
          if (!open) {
            setImportError(null);
            setImportText("");
          }
        }}
      >
        <DialogContent className="max-w-2xl border-slate-200 bg-white text-slate-900">
          <DialogHeader>
            <DialogTitle className="text-slate-900">
              Import configure options
            </DialogTitle>
            <DialogDescription className="text-slate-600">
              Paste JSON exported from this playground or from your Host
              app&apos;s{" "}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-[0.8rem] text-slate-800">
                configure
              </code>{" "}
              call. Keys omitted from the JSON fall back to wallet defaults.
            </DialogDescription>
          </DialogHeader>
          <Textarea
            value={importText}
            rows={8}
            spellCheck={false}
            placeholder='{ "dark": false, "theme": { ... }, "copy": { ... } }'
            className="max-h-[min(24rem,60vh)] overflow-y-auto font-mono text-[0.75rem]"
            onChange={(event) => {
              setImportText(event.target.value);
              if (importError) {
                setImportError(null);
              }
            }}
          />
          {importError ? (
            <p className="text-sm text-destructive" role="alert">
              {importError}
            </p>
          ) : null}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setImportOpen(false);
              }}
            >
              Close
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                void pasteImportFromClipboard();
              }}
            >
              Paste from clipboard
            </Button>
            <Button
              type="button"
              disabled={!importText.trim() || busy}
              onClick={applyImport}
            >
              Apply import
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={exportOpen}
        onOpenChange={(open) => {
          setExportOpen(open);
          if (!open) {
            setExportCopied(false);
          }
        }}
      >
        <DialogContent className="max-w-2xl border-slate-200 bg-white text-slate-900">
          <DialogHeader>
            <DialogTitle className="text-slate-900">
              Export configure options
            </DialogTitle>
            <DialogDescription className="text-slate-600">
              Paste into your Host app&apos;s{" "}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-[0.8rem] text-slate-800">
                configure
              </code>{" "}
              options.
            </DialogDescription>
          </DialogHeader>
          <HighlightedJsonBlock code={exportJson} />
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setExportOpen(false);
              }}
            >
              Close
            </Button>
            <Button
              type="button"
              variant="outline"
              className={cn(
                "relative min-w-[6.75rem] border-slate-300 bg-white hover:bg-slate-50",
                exportCopied &&
                  "border-emerald-500 bg-emerald-50 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-700",
              )}
              aria-label={exportCopied ? "Copied" : "Copy JSON"}
              onClick={() => {
                void copyExportJson();
              }}
            >
              <span
                className={cn(
                  "inline-flex items-center transition-all duration-200",
                  exportCopied
                    ? "scale-90 opacity-0"
                    : "scale-100 opacity-100",
                )}
                aria-hidden={exportCopied}
              >
                Copy JSON
              </span>
              <CheckIcon
                className={cn(
                  "absolute inset-0 m-auto size-4 transition-all duration-200",
                  exportCopied
                    ? "scale-100 text-emerald-600 opacity-100"
                    : "scale-75 opacity-0",
                )}
                aria-hidden={!exportCopied}
              />
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <p
        className={`min-h-5 text-sm ${isError ? "text-destructive" : "text-muted-foreground"}`}
        aria-live="polite"
      >
        {status}
      </p>
    </section>
    </StyleConfiguratorApplyContext.Provider>
  );
}
