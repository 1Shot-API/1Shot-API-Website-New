"use client";

import { useState } from "react";

import { Icon } from "../../components/Icon";

const DEFAULT_MAX_LENGTH = 480;

function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}…`;
}

export function CopyableTruncatedText({
  label,
  text,
  maxLength = DEFAULT_MAX_LENGTH,
}: {
  label?: string;
  text: string;
  maxLength?: number;
}) {
  const [copied, setCopied] = useState(false);
  const displayText = truncateText(text, maxLength);
  const isTruncated = text.length > maxLength;

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // no-op: clipboard can fail in restricted contexts
    }
  };

  return (
    <div className="min-w-0 max-w-full">
      <div className="mb-2 flex items-start justify-between gap-3">
        {label ? (
          <p className="font-semibold text-slate-900">{label}</p>
        ) : (
          <span />
        )}
        <button
          type="button"
          onClick={onCopy}
          aria-label={copied ? "Copied" : "Copy full message"}
          className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          <Icon
            name={copied ? "check" : "content_copy"}
            className="text-[13px]"
          />
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <p className="break-all whitespace-pre-wrap text-sm text-slate-700">
        {displayText}
      </p>
      {isTruncated ? (
        <p className="mt-1 text-xs text-slate-500">
          Truncated — use Copy for the full message.
        </p>
      ) : null}
    </div>
  );
}
