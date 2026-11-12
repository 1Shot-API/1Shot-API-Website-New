import type { SignMode } from "../../constants/signDemo";
import { testActionSectionDescription } from "../../constants/testActionSections";
import {
  ActionSectionHeading,
  ResponsePanel,
  SectionLabel,
} from "../playgroundUi";
import { Button } from "../ui/button";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import { Textarea } from "../ui/textarea";

export interface ISigningPanelProps {
  ready: boolean;
  busy: boolean;
  message: string;
  signMode: SignMode;
  typedDataJson: string;
  status: string;
  statusIsError: boolean;
  signature: string | null;
  onMessageChange: (message: string) => void;
  onSignModeChange: (mode: SignMode) => void;
  onTypedDataJsonChange: (json: string) => void;
  onSign: () => void;
}

export function SigningPanel({
  ready,
  busy,
  message,
  signMode,
  typedDataJson,
  status,
  statusIsError,
  signature,
  onMessageChange,
  onSignModeChange,
  onTypedDataJsonChange,
  onSign,
}: ISigningPanelProps) {
  return (
    <div className="flex flex-col gap-4">
      <ActionSectionHeading
        description={testActionSectionDescription("signing")}
      />

      <div className="flex w-full flex-col gap-1.5">
        <Tabs
          value={signMode}
          onValueChange={(value) => {
            if (
              value === "message" ||
              value === "typedData" ||
              value === "siwe"
            ) {
              onSignModeChange(value);
            }
          }}
        >
          <TabsList className="w-full">
            <TabsTrigger value="message" className="flex-1">
              Message
            </TabsTrigger>
            <TabsTrigger value="typedData" className="flex-1">
              <span className="sm:hidden">EIP-712</span>
              <span className="hidden sm:inline">Typed Data (EIP-712)</span>
            </TabsTrigger>
            <TabsTrigger value="siwe" className="flex-1">
              SIWE
            </TabsTrigger>
          </TabsList>
        </Tabs>
        {signMode === "typedData" ? (
          <>
            <SectionLabel htmlFor="typed-data-input">
              Typed Data JSON
            </SectionLabel>
            <Textarea
              id="typed-data-input"
              rows={5}
              className="field-sizing-fixed w-full min-w-0 resize-y overflow-auto font-mono text-xs"
              spellCheck={false}
              value={typedDataJson}
              disabled={!ready}
              onChange={(event) => onTypedDataJsonChange(event.target.value)}
            />
          </>
        ) : (
          <>
            <SectionLabel htmlFor="message-input">
              {signMode === "siwe" ? "SIWE message" : "Message to sign"}
            </SectionLabel>
            <Textarea
              id="message-input"
              rows={5}
              className="w-full min-w-0"
              value={message}
              disabled={!ready}
              onChange={(event) => onMessageChange(event.target.value)}
            />
          </>
        )}
      </div>

      <div className="flex w-full justify-center">
        <Button
          type="button"
          className="min-w-32 border-[#239aaa] bg-[#239aaa] px-8 text-white hover:bg-[#1d7f8d]"
          disabled={!ready || busy}
          onClick={onSign}
        >
          Sign
        </Button>
      </div>

      <ResponsePanel
        status={status}
        statusIsError={statusIsError}
        outputText={signature}
      />
    </div>
  );
}
