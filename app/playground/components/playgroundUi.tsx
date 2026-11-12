import type { ReactNode } from "react";

import { Label } from "./ui/label";

export function SectionLabel({
  htmlFor,
  children,
}: {
  htmlFor?: string;
  children: ReactNode;
}) {
  return (
    <Label
      htmlFor={htmlFor}
      className="text-muted-foreground text-xs font-semibold tracking-wide uppercase"
    >
      {children}
    </Label>
  );
}

export function ResponsePanel({
  status,
  statusIsError,
  outputText,
  txHash,
  txExplorerUrl,
}: {
  status: string;
  statusIsError: boolean;
  outputText: string | null;
  txHash?: string | null;
  txExplorerUrl?: string | null;
}) {
  return (
    <div className="bg-muted overflow-hidden rounded-lg p-3">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <span
          className={`text-xs ${statusIsError ? "text-destructive" : "text-muted-foreground"}`}
          aria-live="polite"
        >
          Status: {status || "Idle"}
        </span>
        <span className="text-primary font-mono text-xs">JSON Response</span>
      </div>
      <pre className="text-muted-foreground mt-2 max-h-64 overflow-auto font-mono text-xs break-all whitespace-pre-wrap">
        {outputText ?? (
          <span className="text-muted-foreground italic">
            {"// Waiting for interaction..."}
          </span>
        )}
      </pre>
      {txHash && txExplorerUrl ? (
        <div className="border-border mt-2 border-t pt-2">
          <a
            href={txExplorerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary text-xs underline underline-offset-2"
          >
            View on explorer
          </a>
        </div>
      ) : null}
    </div>
  );
}

export function ActionSectionHeading({
  title,
  description,
}: {
  title?: string;
  description?: string;
}) {
  if (!title && !description) {
    return null;
  }
  return (
    <div className="flex flex-col gap-1">
      {title ? (
        <h3 className="font-heading text-base font-semibold">{title}</h3>
      ) : null}
      {description ? (
        <p className="text-muted-foreground text-sm">{description}</p>
      ) : null}
    </div>
  );
}
