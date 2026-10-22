import { createContext, useCallback, useContext, useRef, useState } from "react";
import { CheckIcon } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Textarea } from "./ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { ColorPickerField } from "./ColorPickerField";
import { HighlightedJsonBlock } from "./HighlightedJsonBlock";
import {
  CATALOG_CHAIN_OPTIONS,
  DEFAULTS_PRESET,
  OCEAN_PRESET,
  buildConfigurePayload,
  formatConfigureExportJson,
  parseConfigureImportJson,
  type IStyleFormState,
} from "../styleForm";
import { cn } from "../lib/utils";

const DISCRETE_APPLY_DEBOUNCE_MS = 600;

const StyleConfiguratorApplyContext = createContext<{
  onTextBlur: () => void;
} | null>(null);

function TextField({
  id,
  label,
  value,
  onChange,
  mono = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  mono?: boolean;
}) {
  const applyCtx = useContext(StyleConfiguratorApplyContext);

  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        value={value}
        spellCheck={mono ? false : undefined}
        className={mono ? "font-mono text-[0.85rem]" : undefined}
        onChange={(event) => onChange(event.target.value)}
        onBlur={() => applyCtx?.onTextBlur()}
      />
    </div>
  );
}

function BodyField({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const applyCtx = useContext(StyleConfiguratorApplyContext);

  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Textarea
        id={id}
        value={value}
        rows={3}
        onChange={(event) => onChange(event.target.value)}
        onBlur={() => applyCtx?.onTextBlur()}
      />
    </div>
  );
}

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

        <TabsContent value="text" className="mt-4">
          <Accordion type="multiple">
            <AccordionItem value="connect">
              <AccordionTrigger>Connect</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-3">
                <TextField
                  id="connect-title"
                  label="Title"
                  value={form.connectTitle}
                  onChange={(value) => patch("connectTitle", value)}
                />
                <BodyField
                  id="connect-body"
                  label="Body"
                  value={form.connectBody}
                  onChange={(value) => patch("connectBody", value)}
                />
                <TextField
                  id="connect-continue"
                  label="Continue"
                  value={form.connectContinue}
                  onChange={(value) => patch("connectContinue", value)}
                />
                <TextField
                  id="connect-reject"
                  label="Reject"
                  value={form.connectReject}
                  onChange={(value) => patch("connectReject", value)}
                />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="setup">
              <AccordionTrigger>Wallet setup</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-3">
                <TextField
                  id="setup-title"
                  label="Title"
                  value={form.setupTitle}
                  onChange={(value) => patch("setupTitle", value)}
                />
                <BodyField
                  id="setup-body"
                  label="Body"
                  value={form.setupBody}
                  onChange={(value) => patch("setupBody", value)}
                />
                <TextField
                  id="setup-create"
                  label="Create"
                  value={form.setupCreate}
                  onChange={(value) => patch("setupCreate", value)}
                />
                <TextField
                  id="setup-login"
                  label="Login"
                  value={form.setupLogin}
                  onChange={(value) => patch("setupLogin", value)}
                />
                <TextField
                  id="setup-cancel"
                  label="Cancel"
                  value={form.setupCancel}
                  onChange={(value) => patch("setupCancel", value)}
                />
                <TextField
                  id="setup-passkey-timeout"
                  label="Passkey timeout error"
                  value={form.setupPasskeyTimeoutError}
                  onChange={(value) => patch("setupPasskeyTimeoutError", value)}
                />
                <TextField
                  id="setup-passkey-failed"
                  label="Passkey failed error"
                  value={form.setupPasskeyFailedError}
                  onChange={(value) => patch("setupPasskeyFailedError", value)}
                />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="account">
              <AccordionTrigger>Account shell</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-3">
                <TextField
                  id="select-network-title"
                  label="Select network title"
                  value={form.selectNetworkTitle}
                  onChange={(value) => patch("selectNetworkTitle", value)}
                />
                <TextField
                  id="select-network-cancel"
                  label="Select network cancel"
                  value={form.selectNetworkCancelLabel}
                  onChange={(value) => patch("selectNetworkCancelLabel", value)}
                />
                <TextField
                  id="copy-address-label"
                  label="Copy address"
                  value={form.copyAddressLabel}
                  onChange={(value) => patch("copyAddressLabel", value)}
                />
                <TextField
                  id="address-copied-label"
                  label="Address copied"
                  value={form.addressCopiedLabel}
                  onChange={(value) => patch("addressCopiedLabel", value)}
                />
                <TextField
                  id="address-copy-failed-label"
                  label="Address copy failed"
                  value={form.addressCopyFailedLabel}
                  onChange={(value) => patch("addressCopyFailedLabel", value)}
                />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="passkey">
              <AccordionTrigger>Passkey name</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-3">
                <TextField
                  id="passkey-title"
                  label="Title"
                  value={form.passkeyTitle}
                  onChange={(value) => patch("passkeyTitle", value)}
                />
                <BodyField
                  id="passkey-body"
                  label="Body"
                  value={form.passkeyBody}
                  onChange={(value) => patch("passkeyBody", value)}
                />
                <TextField
                  id="passkey-continue"
                  label="Continue"
                  value={form.passkeyContinue}
                  onChange={(value) => patch("passkeyContinue", value)}
                />
                <TextField
                  id="passkey-cancel"
                  label="Cancel"
                  value={form.passkeyCancel}
                  onChange={(value) => patch("passkeyCancel", value)}
                />
                <TextField
                  id="passkey-terms-prefix"
                  label="Terms acceptance prefix"
                  value={form.passkeyTermsPrefix}
                  onChange={(value) => patch("passkeyTermsPrefix", value)}
                />
                <TextField
                  id="passkey-terms-of-service"
                  label="Terms of Service label"
                  value={form.passkeyTermsOfServiceLabel}
                  onChange={(value) => patch("passkeyTermsOfServiceLabel", value)}
                />
                <TextField
                  id="passkey-terms-joiner"
                  label="Terms acceptance joiner"
                  value={form.passkeyTermsJoiner}
                  onChange={(value) => patch("passkeyTermsJoiner", value)}
                />
                <TextField
                  id="passkey-privacy-label"
                  label="Privacy Policy label"
                  value={form.passkeyPrivacyLabel}
                  onChange={(value) => patch("passkeyPrivacyLabel", value)}
                />
                <TextField
                  id="passkey-terms-error"
                  label="Terms acceptance error"
                  value={form.passkeyTermsError}
                  onChange={(value) => patch("passkeyTermsError", value)}
                />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="sign">
              <AccordionTrigger>Personal sign</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-3">
                <TextField
                  id="sign-title"
                  label="Title"
                  value={form.signTitle}
                  onChange={(value) => patch("signTitle", value)}
                />
                <BodyField
                  id="sign-body"
                  label="Body"
                  value={form.signBody}
                  onChange={(value) => patch("signBody", value)}
                />
                <TextField
                  id="sign-network"
                  label="Network label"
                  value={form.signNetworkLabel}
                  onChange={(value) => patch("signNetworkLabel", value)}
                />
                <TextField
                  id="sign-account"
                  label="Account label"
                  value={form.signAccountLabel}
                  onChange={(value) => patch("signAccountLabel", value)}
                />
                <TextField
                  id="sign-message"
                  label="Message label"
                  value={form.signMessageLabel}
                  onChange={(value) => patch("signMessageLabel", value)}
                />
                <TextField
                  id="sign-label"
                  label="Sign"
                  value={form.signLabel}
                  onChange={(value) => patch("signLabel", value)}
                />
                <TextField
                  id="sign-reject"
                  label="Reject"
                  value={form.signReject}
                  onChange={(value) => patch("signReject", value)}
                />
                <TextField
                  id="sign-hint"
                  label="Signing hint"
                  value={form.signSigningHint}
                  onChange={(value) => patch("signSigningHint", value)}
                />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="typed">
              <AccordionTrigger>Typed data</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-3">
                <TextField
                  id="typed-title"
                  label="Title"
                  value={form.typedTitle}
                  onChange={(value) => patch("typedTitle", value)}
                />
                <BodyField
                  id="typed-body"
                  label="Body"
                  value={form.typedBody}
                  onChange={(value) => patch("typedBody", value)}
                />
                <TextField
                  id="typed-sign"
                  label="Sign"
                  value={form.typedSignLabel}
                  onChange={(value) => patch("typedSignLabel", value)}
                />
                <TextField
                  id="typed-reject"
                  label="Reject"
                  value={form.typedReject}
                  onChange={(value) => patch("typedReject", value)}
                />
                <TextField
                  id="typed-signing-hint"
                  label="Signing hint"
                  value={form.typedSigningHint}
                  onChange={(value) => patch("typedSigningHint", value)}
                />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="siwe">
              <AccordionTrigger>Sign-in (SIWE)</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-3">
                <TextField
                  id="siwe-title"
                  label="Title"
                  value={form.siweTitle}
                  onChange={(value) => patch("siweTitle", value)}
                />
                <BodyField
                  id="siwe-body"
                  label="Body ({domain})"
                  value={form.siweBody}
                  onChange={(value) => patch("siweBody", value)}
                />
                <TextField
                  id="siwe-network"
                  label="Network label"
                  value={form.siweNetworkLabel}
                  onChange={(value) => patch("siweNetworkLabel", value)}
                />
                <TextField
                  id="siwe-signing-in-with"
                  label="Signing in with label"
                  value={form.siweSigningInWithLabel}
                  onChange={(value) => patch("siweSigningInWithLabel", value)}
                />
                <TextField
                  id="siwe-message"
                  label="Message label"
                  value={form.siweMessageLabel}
                  onChange={(value) => patch("siweMessageLabel", value)}
                />
                <TextField
                  id="siwe-uri"
                  label="URI label"
                  value={form.siweUriLabel}
                  onChange={(value) => patch("siweUriLabel", value)}
                />
                <TextField
                  id="siwe-version"
                  label="Version label"
                  value={form.siweVersionLabel}
                  onChange={(value) => patch("siweVersionLabel", value)}
                />
                <TextField
                  id="siwe-nonce"
                  label="Nonce label"
                  value={form.siweNonceLabel}
                  onChange={(value) => patch("siweNonceLabel", value)}
                />
                <TextField
                  id="siwe-issued-at"
                  label="Issued at label"
                  value={form.siweIssuedAtLabel}
                  onChange={(value) => patch("siweIssuedAtLabel", value)}
                />
                <TextField
                  id="siwe-expiration"
                  label="Expiration time label"
                  value={form.siweExpirationTimeLabel}
                  onChange={(value) => patch("siweExpirationTimeLabel", value)}
                />
                <TextField
                  id="siwe-not-before"
                  label="Not before label"
                  value={form.siweNotBeforeLabel}
                  onChange={(value) => patch("siweNotBeforeLabel", value)}
                />
                <TextField
                  id="siwe-resources"
                  label="Resources label"
                  value={form.siweResourcesLabel}
                  onChange={(value) => patch("siweResourcesLabel", value)}
                />
                <TextField
                  id="siwe-reject"
                  label="Reject"
                  value={form.siweRejectLabel}
                  onChange={(value) => patch("siweRejectLabel", value)}
                />
                <TextField
                  id="siwe-sign"
                  label="Sign in"
                  value={form.siweSignLabel}
                  onChange={(value) => patch("siweSignLabel", value)}
                />
                <TextField
                  id="siwe-signing-hint"
                  label="Signing hint"
                  value={form.siweSigningHint}
                  onChange={(value) => patch("siweSigningHint", value)}
                />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="solana-sign">
              <AccordionTrigger>Solana sign message</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-3">
                <TextField
                  id="solana-sign-title"
                  label="Title"
                  value={form.solanaSignTitle}
                  onChange={(value) => patch("solanaSignTitle", value)}
                />
                <BodyField
                  id="solana-sign-body"
                  label="Body"
                  value={form.solanaSignBody}
                  onChange={(value) => patch("solanaSignBody", value)}
                />
                <TextField
                  id="solana-sign-network"
                  label="Network label"
                  value={form.solanaSignNetworkLabel}
                  onChange={(value) => patch("solanaSignNetworkLabel", value)}
                />
                <TextField
                  id="solana-sign-account"
                  label="Account label"
                  value={form.solanaSignAccountLabel}
                  onChange={(value) => patch("solanaSignAccountLabel", value)}
                />
                <TextField
                  id="solana-sign-message"
                  label="Message label"
                  value={form.solanaSignMessageLabel}
                  onChange={(value) => patch("solanaSignMessageLabel", value)}
                />
                <TextField
                  id="solana-sign-label"
                  label="Sign"
                  value={form.solanaSignLabel}
                  onChange={(value) => patch("solanaSignLabel", value)}
                />
                <TextField
                  id="solana-sign-reject"
                  label="Reject"
                  value={form.solanaSignReject}
                  onChange={(value) => patch("solanaSignReject", value)}
                />
                <TextField
                  id="solana-sign-hint"
                  label="Signing hint"
                  value={form.solanaSignSigningHint}
                  onChange={(value) => patch("solanaSignSigningHint", value)}
                />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="solana-tx">
              <AccordionTrigger>Solana transaction</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-3">
                <TextField
                  id="solana-tx-title-sign"
                  label="Sign title"
                  value={form.solanaTxTitleSign}
                  onChange={(value) => patch("solanaTxTitleSign", value)}
                />
                <TextField
                  id="solana-tx-title-send"
                  label="Sign & send title"
                  value={form.solanaTxTitleSignAndSend}
                  onChange={(value) => patch("solanaTxTitleSignAndSend", value)}
                />
                <BodyField
                  id="solana-tx-body-sign"
                  label="Sign body"
                  value={form.solanaTxBodySign}
                  onChange={(value) => patch("solanaTxBodySign", value)}
                />
                <BodyField
                  id="solana-tx-body-send"
                  label="Sign & send body"
                  value={form.solanaTxBodySignAndSend}
                  onChange={(value) => patch("solanaTxBodySignAndSend", value)}
                />
                <TextField
                  id="solana-tx-network"
                  label="Network label"
                  value={form.solanaTxNetworkLabel}
                  onChange={(value) => patch("solanaTxNetworkLabel", value)}
                />
                <TextField
                  id="solana-tx-account"
                  label="Account label"
                  value={form.solanaTxAccountLabel}
                  onChange={(value) => patch("solanaTxAccountLabel", value)}
                />
                <TextField
                  id="solana-tx-fee-payer"
                  label="Fee payer label"
                  value={form.solanaTxFeePayerLabel}
                  onChange={(value) => patch("solanaTxFeePayerLabel", value)}
                />
                <TextField
                  id="solana-tx-instructions"
                  label="Instructions label"
                  value={form.solanaTxInstructionsLabel}
                  onChange={(value) => patch("solanaTxInstructionsLabel", value)}
                />
                <BodyField
                  id="solana-tx-sim-warning"
                  label="Simulation warning"
                  value={form.solanaTxSimulationWarning}
                  onChange={(value) => patch("solanaTxSimulationWarning", value)}
                />
                <BodyField
                  id="solana-tx-nonce-warning"
                  label="Durable nonce warning"
                  value={form.solanaTxDurableNonceWarning}
                  onChange={(value) =>
                    patch("solanaTxDurableNonceWarning", value)
                  }
                />
                <TextField
                  id="solana-tx-reject"
                  label="Reject"
                  value={form.solanaTxRejectLabel}
                  onChange={(value) => patch("solanaTxRejectLabel", value)}
                />
                <TextField
                  id="solana-tx-sign"
                  label="Sign"
                  value={form.solanaTxSignLabel}
                  onChange={(value) => patch("solanaTxSignLabel", value)}
                />
                <TextField
                  id="solana-tx-send"
                  label="Sign & send"
                  value={form.solanaTxSignAndSendLabel}
                  onChange={(value) => patch("solanaTxSignAndSendLabel", value)}
                />
                <TextField
                  id="solana-tx-hint"
                  label="Signing hint"
                  value={form.solanaTxSigningHint}
                  onChange={(value) => patch("solanaTxSigningHint", value)}
                />
                <TextField
                  id="solana-tx-submitting"
                  label="Submitting hint"
                  value={form.solanaTxSubmittingHint}
                  onChange={(value) => patch("solanaTxSubmittingHint", value)}
                />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="siws">
              <AccordionTrigger>Sign-in (SIWS)</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-3">
                <TextField
                  id="siws-title"
                  label="Title"
                  value={form.siwsTitle}
                  onChange={(value) => patch("siwsTitle", value)}
                />
                <BodyField
                  id="siws-body"
                  label="Body"
                  value={form.siwsBody}
                  onChange={(value) => patch("siwsBody", value)}
                />
                <TextField
                  id="siws-network"
                  label="Network label"
                  value={form.siwsNetworkLabel}
                  onChange={(value) => patch("siwsNetworkLabel", value)}
                />
                <TextField
                  id="siws-signing-in-with"
                  label="Signing in with"
                  value={form.siwsSigningInWithLabel}
                  onChange={(value) => patch("siwsSigningInWithLabel", value)}
                />
                <TextField
                  id="siws-message"
                  label="Message label"
                  value={form.siwsMessageLabel}
                  onChange={(value) => patch("siwsMessageLabel", value)}
                />
                <TextField
                  id="siws-uri"
                  label="URI label"
                  value={form.siwsUriLabel}
                  onChange={(value) => patch("siwsUriLabel", value)}
                />
                <TextField
                  id="siws-version"
                  label="Version label"
                  value={form.siwsVersionLabel}
                  onChange={(value) => patch("siwsVersionLabel", value)}
                />
                <TextField
                  id="siws-nonce"
                  label="Nonce label"
                  value={form.siwsNonceLabel}
                  onChange={(value) => patch("siwsNonceLabel", value)}
                />
                <TextField
                  id="siws-issued-at"
                  label="Issued at label"
                  value={form.siwsIssuedAtLabel}
                  onChange={(value) => patch("siwsIssuedAtLabel", value)}
                />
                <TextField
                  id="siws-expiration"
                  label="Expiration time label"
                  value={form.siwsExpirationTimeLabel}
                  onChange={(value) => patch("siwsExpirationTimeLabel", value)}
                />
                <TextField
                  id="siws-not-before"
                  label="Not before label"
                  value={form.siwsNotBeforeLabel}
                  onChange={(value) => patch("siwsNotBeforeLabel", value)}
                />
                <TextField
                  id="siws-resources"
                  label="Resources label"
                  value={form.siwsResourcesLabel}
                  onChange={(value) => patch("siwsResourcesLabel", value)}
                />
                <TextField
                  id="siws-reject"
                  label="Reject"
                  value={form.siwsRejectLabel}
                  onChange={(value) => patch("siwsRejectLabel", value)}
                />
                <TextField
                  id="siws-sign"
                  label="Sign in"
                  value={form.siwsSignLabel}
                  onChange={(value) => patch("siwsSignLabel", value)}
                />
                <TextField
                  id="siws-signing-hint"
                  label="Signing hint"
                  value={form.siwsSigningHint}
                  onChange={(value) => patch("siwsSigningHint", value)}
                />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="send-tx">
              <AccordionTrigger>Send transaction</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-3">
                <TextField
                  id="tx-title"
                  label="Title"
                  value={form.txTitle}
                  onChange={(value) => patch("txTitle", value)}
                />
                <TextField
                  id="tx-sign"
                  label="Sign"
                  value={form.txSignLabel}
                  onChange={(value) => patch("txSignLabel", value)}
                />
                <TextField
                  id="tx-reject"
                  label="Reject"
                  value={form.txReject}
                  onChange={(value) => patch("txReject", value)}
                />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="cred-offer">
              <AccordionTrigger>Credential offer</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-3">
                <TextField
                  id="cred-offer-title"
                  label="Title"
                  value={form.credOfferTitle}
                  onChange={(value) => patch("credOfferTitle", value)}
                />
                <BodyField
                  id="cred-offer-body"
                  label="Body"
                  value={form.credOfferBody}
                  onChange={(value) => patch("credOfferBody", value)}
                />
                <TextField
                  id="cred-offer-accept"
                  label="Accept"
                  value={form.credOfferAccept}
                  onChange={(value) => patch("credOfferAccept", value)}
                />
                <TextField
                  id="cred-offer-reject"
                  label="Reject"
                  value={form.credOfferReject}
                  onChange={(value) => patch("credOfferReject", value)}
                />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="cred-present">
              <AccordionTrigger>Credential presentation</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-3">
                <TextField
                  id="cred-present-title"
                  label="Title"
                  value={form.credPresentTitle}
                  onChange={(value) => patch("credPresentTitle", value)}
                />
                <BodyField
                  id="cred-present-body"
                  label="Body"
                  value={form.credPresentBody}
                  onChange={(value) => patch("credPresentBody", value)}
                />
                <TextField
                  id="cred-present-share"
                  label="Share"
                  value={form.credPresentShare}
                  onChange={(value) => patch("credPresentShare", value)}
                />
                <TextField
                  id="cred-present-reject"
                  label="Reject"
                  value={form.credPresentReject}
                  onChange={(value) => patch("credPresentReject", value)}
                />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="credentials">
              <AccordionTrigger>Credentials tab</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-3">
                <TextField
                  id="cred-tab-label"
                  label="Tab label"
                  value={form.credTabLabel}
                  onChange={(value) => patch("credTabLabel", value)}
                />
                <TextField
                  id="cred-empty-count"
                  label="Empty count"
                  value={form.credEmptyCount}
                  onChange={(value) => patch("credEmptyCount", value)}
                />
                <TextField
                  id="cred-count-label"
                  label="Count ({count})"
                  value={form.credCountLabel}
                  onChange={(value) => patch("credCountLabel", value)}
                />
                <BodyField
                  id="cred-empty-body"
                  label="Empty body"
                  value={form.credEmptyBody}
                  onChange={(value) => patch("credEmptyBody", value)}
                />
                <TextField
                  id="cred-refresh"
                  label="Refresh"
                  value={form.credRefresh}
                  onChange={(value) => patch("credRefresh", value)}
                />
                <TextField
                  id="cred-view"
                  label="View"
                  value={form.credView}
                  onChange={(value) => patch("credView", value)}
                />
                <BodyField
                  id="cred-detail-description"
                  label="Detail description"
                  value={form.credDetailDescription}
                  onChange={(value) => patch("credDetailDescription", value)}
                />
                <TextField
                  id="cred-claims-heading"
                  label="Claims heading"
                  value={form.credClaimsHeading}
                  onChange={(value) => patch("credClaimsHeading", value)}
                />
                <TextField
                  id="cred-close"
                  label="Close"
                  value={form.credClose}
                  onChange={(value) => patch("credClose", value)}
                />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="delegations">
              <AccordionTrigger>Delegations tab</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-3">
                <TextField
                  id="del-tab-label"
                  label="Tab label"
                  value={form.delTabLabel}
                  onChange={(value) => patch("delTabLabel", value)}
                />
                <TextField
                  id="del-empty-count"
                  label="Empty count"
                  value={form.delEmptyCount}
                  onChange={(value) => patch("delEmptyCount", value)}
                />
                <TextField
                  id="del-count-label"
                  label="Count ({count})"
                  value={form.delCountLabel}
                  onChange={(value) => patch("delCountLabel", value)}
                />
                <BodyField
                  id="del-empty-body"
                  label="Empty body"
                  value={form.delEmptyBody}
                  onChange={(value) => patch("delEmptyBody", value)}
                />
                <TextField
                  id="del-refresh"
                  label="Refresh"
                  value={form.delRefresh}
                  onChange={(value) => patch("delRefresh", value)}
                />
                <TextField
                  id="del-cancel"
                  label="Cancel"
                  value={form.delCancel}
                  onChange={(value) => patch("delCancel", value)}
                />
                <TextField
                  id="del-no-memo"
                  label="No memo"
                  value={form.delNoMemo}
                  onChange={(value) => patch("delNoMemo", value)}
                />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="balances">
              <AccordionTrigger>Balances / Receive</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-3">
                <TextField
                  id="bal-tab-label"
                  label="Tab label"
                  value={form.balTabLabel}
                  onChange={(value) => patch("balTabLabel", value)}
                />
                <TextField
                  id="bal-refresh"
                  label="Refresh"
                  value={form.balRefresh}
                  onChange={(value) => patch("balRefresh", value)}
                />
                <TextField
                  id="receive-label"
                  label="Receive button"
                  value={form.receiveLabel}
                  onChange={(value) => patch("receiveLabel", value)}
                />
                <TextField
                  id="receive-title"
                  label="Receive title"
                  value={form.receiveTitle}
                  onChange={(value) => patch("receiveTitle", value)}
                />
                <BodyField
                  id="receive-body"
                  label="Receive body ({chainLabel})"
                  value={form.receiveBody}
                  onChange={(value) => patch("receiveBody", value)}
                />
                <TextField
                  id="receive-address-label"
                  label="Address label"
                  value={form.receiveAddressLabel}
                  onChange={(value) => patch("receiveAddressLabel", value)}
                />
                <TextField
                  id="receive-qr-alt"
                  label="QR alt ({chainLabel})"
                  value={form.receiveQrAlt}
                  onChange={(value) => patch("receiveQrAlt", value)}
                />
                <TextField
                  id="receive-copy"
                  label="Copy"
                  value={form.receiveCopyLabel}
                  onChange={(value) => patch("receiveCopyLabel", value)}
                />
                <TextField
                  id="receive-copied"
                  label="Copied"
                  value={form.receiveCopiedLabel}
                  onChange={(value) => patch("receiveCopiedLabel", value)}
                />
                <TextField
                  id="receive-copy-failed"
                  label="Copy failed"
                  value={form.receiveCopyFailedLabel}
                  onChange={(value) => patch("receiveCopyFailedLabel", value)}
                />
                <TextField
                  id="receive-close"
                  label="Close"
                  value={form.receiveCloseLabel}
                  onChange={(value) => patch("receiveCloseLabel", value)}
                />
                <TextField
                  id="send-label"
                  label="Send button"
                  value={form.sendLabel}
                  onChange={(value) => patch("sendLabel", value)}
                />
                <TextField
                  id="bridge-label"
                  label="Bridge button"
                  value={form.bridgeLabel}
                  onChange={(value) => patch("bridgeLabel", value)}
                />
                <TextField
                  id="cctp-bridge-title"
                  label="Bridge modal title"
                  value={form.cctpBridgeTitle}
                  onChange={(value) => patch("cctpBridgeTitle", value)}
                />
                  <BodyField
                    id="cctp-bridge-body"
                    label="Bridge modal body"
                    value={form.cctpBridgeBody}
                    onChange={(value) => patch("cctpBridgeBody", value)}
                  />
                  <TextField
                    id="cctp-bridge-confirm-title"
                    label="Bridge confirm title"
                    value={form.cctpBridgeConfirmTitle}
                    onChange={(value) => patch("cctpBridgeConfirmTitle", value)}
                  />
                  <BodyField
                    id="cctp-bridge-confirm-body"
                    label="Bridge confirm body"
                    value={form.cctpBridgeConfirmBody}
                    onChange={(value) => patch("cctpBridgeConfirmBody", value)}
                  />
                  <TextField
                    id="cctp-bridge-get-quote"
                    label="Bridge get quote"
                    value={form.cctpBridgeGetQuote}
                    onChange={(value) => patch("cctpBridgeGetQuote", value)}
                  />
                  <TextField
                    id="cctp-bridge-confirm"
                    label="Bridge confirm"
                    value={form.cctpBridgeConfirm}
                    onChange={(value) => patch("cctpBridgeConfirm", value)}
                  />
                  <TextField
                    id="cctp-bridge-cancel"
                    label="Bridge cancel"
                    value={form.cctpBridgeCancel}
                    onChange={(value) => patch("cctpBridgeCancel", value)}
                  />
                  <TextField
                    id="cctp-bridge-back"
                    label="Bridge back"
                    value={form.cctpBridgeBack}
                    onChange={(value) => patch("cctpBridgeBack", value)}
                  />
                  <TextField
                    id="cctp-bridge-sent-title"
                    label="Bridge success title"
                    value={form.cctpBridgeSentTitle}
                    onChange={(value) => patch("cctpBridgeSentTitle", value)}
                  />
                <TextField
                  id="confirm-transfer-title"
                  label="Confirm transfer title"
                  value={form.confirmTransferTitle}
                  onChange={(value) => patch("confirmTransferTitle", value)}
                />
                <BodyField
                  id="confirm-transfer-body"
                  label="Confirm transfer body"
                  value={form.confirmTransferBody}
                  onChange={(value) => patch("confirmTransferBody", value)}
                />
                <TextField
                  id="confirm-transfer-confirm"
                  label="Confirm transfer confirm"
                  value={form.confirmTransferConfirm}
                  onChange={(value) => patch("confirmTransferConfirm", value)}
                />
                <TextField
                  id="confirm-transfer-reject"
                  label="Confirm transfer reject"
                  value={form.confirmTransferReject}
                  onChange={(value) => patch("confirmTransferReject", value)}
                />
                <TextField
                  id="onramp-title"
                  label="Onramp title"
                  value={form.onrampTitle}
                  onChange={(value) => patch("onrampTitle", value)}
                />
                <BodyField
                  id="onramp-body"
                  label="Onramp body ({token}, {network})"
                  value={form.onrampBody}
                  onChange={(value) => patch("onrampBody", value)}
                />
                <TextField
                  id="onramp-destination-label"
                  label="Onramp destination label"
                  value={form.onrampDestinationLabel}
                  onChange={(value) => patch("onrampDestinationLabel", value)}
                />
                <TextField
                  id="onramp-close"
                  label="Onramp close"
                  value={form.onrampCloseLabel}
                  onChange={(value) => patch("onrampCloseLabel", value)}
                />
                <TextField
                  id="onramp-open"
                  label="Onramp open"
                  value={form.onrampOpenLabel}
                  onChange={(value) => patch("onrampOpenLabel", value)}
                />
                <TextField
                  id="onramp-reopen"
                  label="Onramp reopen"
                  value={form.onrampReopenLabel}
                  onChange={(value) => patch("onrampReopenLabel", value)}
                />
                <BodyField
                  id="onramp-popup-ready"
                  label="Onramp popup ready hint"
                  value={form.onrampPopupReadyBody}
                  onChange={(value) => patch("onrampPopupReadyBody", value)}
                />
                <BodyField
                  id="onramp-popup-opened"
                  label="Onramp popup opened hint"
                  value={form.onrampPopupOpenedBody}
                  onChange={(value) => patch("onrampPopupOpenedBody", value)}
                />
                <TextField
                  id="transfer-tokens-title"
                  label="Transfer modal title"
                  value={form.transferTokensTitle}
                  onChange={(value) => patch("transferTokensTitle", value)}
                />
                <TextField
                  id="transfer-tokens-send"
                  label="Transfer send"
                  value={form.transferTokensSend}
                  onChange={(value) => patch("transferTokensSend", value)}
                />
                <TextField
                  id="transfer-tokens-cancel"
                  label="Transfer cancel"
                  value={form.transferTokensCancel}
                  onChange={(value) => patch("transferTokensCancel", value)}
                />
                <TextField
                  id="send-native-title"
                  label="Native send title"
                  value={form.sendNativeTokenTitle}
                  onChange={(value) => patch("sendNativeTokenTitle", value)}
                />
                <TextField
                  id="send-native-send"
                  label="Native send"
                  value={form.sendNativeTokenSend}
                  onChange={(value) => patch("sendNativeTokenSend", value)}
                />
                <TextField
                  id="send-native-cancel"
                  label="Native cancel"
                  value={form.sendNativeTokenCancel}
                  onChange={(value) => patch("sendNativeTokenCancel", value)}
                />
                <TextField
                  id="send-native-max"
                  label="Native Max"
                  value={form.sendNativeTokenMax}
                  onChange={(value) => patch("sendNativeTokenMax", value)}
                />
                <TextField
                  id="send-native-fee"
                  label="Native fee label"
                  value={form.sendNativeTokenFee}
                  onChange={(value) => patch("sendNativeTokenFee", value)}
                />
                <TextField
                  id="grant-permission-title"
                  label="Grant permission title"
                  value={form.grantPermissionTitle}
                  onChange={(value) => patch("grantPermissionTitle", value)}
                />
                <TextField
                  id="grant-permission-kind"
                  label="Grant permission kind (eyebrow)"
                  value={form.grantPermissionKindLabel}
                  onChange={(value) => patch("grantPermissionKindLabel", value)}
                />
                <TextField
                  id="grant-permission-amount-label"
                  label="Grant amount row label"
                  value={form.grantPermissionAmountLabel}
                  onChange={(value) => patch("grantPermissionAmountLabel", value)}
                />
                <TextField
                  id="grant-permission-grant"
                  label="Grant permission confirm"
                  value={form.grantPermissionGrant}
                  onChange={(value) => patch("grantPermissionGrant", value)}
                />
                <TextField
                  id="grant-permission-reject"
                  label="Grant permission reject"
                  value={form.grantPermissionReject}
                  onChange={(value) => patch("grantPermissionReject", value)}
                />
                <TextField
                  id="cancel-delegation-title"
                  label="Cancel permission title"
                  value={form.cancelDelegationTitle}
                  onChange={(value) => patch("cancelDelegationTitle", value)}
                />
                <TextField
                  id="cancel-delegation-confirm"
                  label="Cancel permission confirm"
                  value={form.cancelDelegationConfirm}
                  onChange={(value) => patch("cancelDelegationConfirm", value)}
                />
                <TextField
                  id="cancel-delegation-reject"
                  label="Cancel permission keep"
                  value={form.cancelDelegationReject}
                  onChange={(value) => patch("cancelDelegationReject", value)}
                />
                <TextField
                  id="cancel-delegation-skip-onchain-label"
                  label="Cancel permission skip onchain label"
                  value={form.cancelDelegationSkipOnchainLabel}
                  onChange={(value) =>
                    patch("cancelDelegationSkipOnchainLabel", value)
                  }
                />
                <TextField
                  id="cancel-delegation-skip-onchain-ack"
                  label="Cancel permission skip onchain acknowledgement"
                  value={form.cancelDelegationSkipOnchainAcknowledgement}
                  onChange={(value) =>
                    patch("cancelDelegationSkipOnchainAcknowledgement", value)
                  }
                />
                <TextField
                  id="cancel-delegation-insufficient-balance"
                  label="Cancel permission insufficient balance"
                  value={form.cancelDelegationInsufficientBalanceError}
                  onChange={(value) =>
                    patch("cancelDelegationInsufficientBalanceError", value)
                  }
                />
                <TextField
                  id="activate-offline-permissions-title"
                  label="Activate offline permissions title"
                  value={form.activateOfflinePermissionsTitle}
                  onChange={(value) =>
                    patch("activateOfflinePermissionsTitle", value)
                  }
                />
                <TextField
                  id="activate-offline-permissions-body"
                  label="Activate offline permissions body"
                  value={form.activateOfflinePermissionsBody}
                  onChange={(value) =>
                    patch("activateOfflinePermissionsBody", value)
                  }
                />
                <TextField
                  id="activate-offline-permissions-chains-label"
                  label="Activate offline permissions chains label"
                  value={form.activateOfflinePermissionsChainsLabel}
                  onChange={(value) =>
                    patch("activateOfflinePermissionsChainsLabel", value)
                  }
                />
                <TextField
                  id="activate-offline-permissions-pay-from-label"
                  label="Activate offline permissions pay from label"
                  value={form.activateOfflinePermissionsPayFromLabel}
                  onChange={(value) =>
                    patch("activateOfflinePermissionsPayFromLabel", value)
                  }
                />
                <TextField
                  id="activate-offline-permissions-fee-label"
                  label="Activate offline permissions fee label"
                  value={form.activateOfflinePermissionsFeeLabel}
                  onChange={(value) =>
                    patch("activateOfflinePermissionsFeeLabel", value)
                  }
                />
                <TextField
                  id="activate-offline-permissions-insufficient-balance-error"
                  label="Activate offline permissions insufficient balance error"
                  value={form.activateOfflinePermissionsInsufficientBalanceError}
                  onChange={(value) =>
                    patch(
                      "activateOfflinePermissionsInsufficientBalanceError",
                      value,
                    )
                  }
                />
                <TextField
                  id="activate-offline-permissions-no-usdc-error"
                  label="Activate offline permissions no USDC error"
                  value={form.activateOfflinePermissionsNoUsdcError}
                  onChange={(value) =>
                    patch("activateOfflinePermissionsNoUsdcError", value)
                  }
                />
                <TextField
                  id="activate-offline-permissions-confirm"
                  label="Activate offline permissions confirm"
                  value={form.activateOfflinePermissionsConfirm}
                  onChange={(value) =>
                    patch("activateOfflinePermissionsConfirm", value)
                  }
                />
                <TextField
                  id="activate-offline-permissions-reject"
                  label="Activate offline permissions reject"
                  value={form.activateOfflinePermissionsReject}
                  onChange={(value) =>
                    patch("activateOfflinePermissionsReject", value)
                  }
                />
                <TextField
                  id="transfer-tokens-sent-title"
                  label="Transfer sent title"
                  value={form.transferTokensSentTitle}
                  onChange={(value) => patch("transferTokensSentTitle", value)}
                />
                <TextField
                  id="transfer-tokens-view-explorer"
                  label="Transfer view on explorer"
                  value={form.transferTokensViewExplorer}
                  onChange={(value) =>
                    patch("transferTokensViewExplorer", value)
                  }
                />
                <TextField
                  id="transfer-tokens-done"
                  label="Transfer done"
                  value={form.transferTokensDone}
                  onChange={(value) => patch("transferTokensDone", value)}
                />
                <TextField
                  id="passkey-prompt-unlock-title"
                  label="Passkey unlock title"
                  value={form.passkeyPromptUnlockTitle}
                  onChange={(value) => patch("passkeyPromptUnlockTitle", value)}
                />
                <TextField
                  id="passkey-prompt-create-title"
                  label="Passkey create title"
                  value={form.passkeyPromptCreateTitle}
                  onChange={(value) => patch("passkeyPromptCreateTitle", value)}
                />
                <TextField
                  id="passkey-prompt-sign-title"
                  label="Passkey sign title"
                  value={form.passkeyPromptSignTitle}
                  onChange={(value) => patch("passkeyPromptSignTitle", value)}
                />
                <TextField
                  id="passkey-prompt-encrypt-title"
                  label="Passkey encrypt title"
                  value={form.passkeyPromptEncryptTitle}
                  onChange={(value) =>
                    patch("passkeyPromptEncryptTitle", value)
                  }
                />
                <TextField
                  id="passkey-prompt-decrypt-title"
                  label="Passkey decrypt title"
                  value={form.passkeyPromptDecryptTitle}
                  onChange={(value) =>
                    patch("passkeyPromptDecryptTitle", value)
                  }
                />
                <TextField
                  id="passkey-prompt-relayer-title"
                  label="Passkey relayer auth title"
                  value={form.passkeyPromptRelayerTitle}
                  onChange={(value) =>
                    patch("passkeyPromptRelayerTitle", value)
                  }
                />
                <TextField
                  id="passkey-prompt-backup-title"
                  label="Passkey backup title"
                  value={form.passkeyPromptBackupTitle}
                  onChange={(value) => patch("passkeyPromptBackupTitle", value)}
                />
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </TabsContent>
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
