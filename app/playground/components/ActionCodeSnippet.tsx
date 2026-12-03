"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { useState } from "react";

import { HighlightedCodeBlock } from "../../docs/components/HighlightedCodeBlock";
import { actionSnippetCode } from "../constants/actionSnippets";
import type { SignMode } from "../constants/signDemo";
import { cn } from "../lib/utils";

import { Button } from "./ui/button";
import type { TestActionSection } from "./WalletActions";

export interface IActionCodeSnippetProps {
  activeSection: TestActionSection;
  signMode: SignMode;
  yieldMode?: "deposit" | "withdraw";
  yieldChainId?: string;
  className?: string;
}

export function ActionCodeSnippet({
  activeSection,
  signMode,
  yieldMode = "deposit",
  yieldChainId,
  className,
}: IActionCodeSnippetProps) {
  const code = actionSnippetCode(
    activeSection,
    signMode,
    yieldMode,
    yieldChainId,
  );
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
          Host code
        </p>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="text-muted-foreground h-7 gap-1.5 px-2 text-xs"
          onClick={() => void handleCopy()}
          aria-label={copied ? "Copied" : "Copy code"}
        >
          {copied ? (
            <CheckIcon className="size-3.5" />
          ) : (
            <CopyIcon className="size-3.5" />
          )}
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
      <div className="overflow-x-auto rounded-xl [&>div]:rounded-xl">
        <HighlightedCodeBlock code={code} language="typescript" />
      </div>
    </div>
  );
}
