"use client";

import { useState } from "react";

import { jsonSafeStringify, type IX402PurchaseResult } from "../lib/x402Playground";

import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

export function X402ResponseModal({
  open,
  onOpenChange,
  result,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  result: IX402PurchaseResult | null;
}) {
  const [copied, setCopied] = useState(false);

  if (!result) {
    return null;
  }

  const canCopy = result.displayMode !== "image";
  const copyText = result.displayText;

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setCopied(false);
    }
    onOpenChange(nextOpen);
  };

  const handleCopy = async () => {
    if (!canCopy) {
      return;
    }
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-2xl overflow-hidden border-slate-200 bg-white text-slate-900">
        <DialogHeader>
          <DialogTitle className="text-slate-900">Resource response</DialogTitle>
          <DialogDescription className="text-slate-600">
            HTTP {result.status} · {result.contentType}
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-[50vh] overflow-auto rounded-lg border border-slate-200 bg-slate-50 p-3">
          {result.displayMode === "image" && result.imageDataUrl ? (
            <img
              src={result.imageDataUrl}
              alt="Paid resource"
              className="mx-auto max-h-[45vh] max-w-full object-contain"
            />
          ) : (
            <pre className="text-xs break-all whitespace-pre-wrap text-slate-800">
              {result.displayText}
            </pre>
          )}
        </div>

        {result.settlementHeader ? (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-900">
              Payment settled
            </p>
            <pre className="mt-2 max-h-32 overflow-auto text-xs break-all whitespace-pre-wrap text-emerald-950">
              {jsonSafeStringify(result.settlementHeader, 2)}
            </pre>
          </div>
        ) : null}

        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
            Close
          </Button>
          {canCopy ? (
            <Button
              type="button"
              className="border-[#239aaa] bg-[#239aaa] text-white hover:bg-[#1d7f8d]"
              onClick={() => void handleCopy()}
            >
              {copied ? "Copied" : "Copy"}
            </Button>
          ) : null}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
