"use client";

import { useState } from "react";

import { Icon } from "../../components/Icon";

export function CopyCommandRow({
  label,
  command,
}: {
  label: string;
  command: string;
}) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // no-op: clipboard can fail in restricted contexts
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-900 text-slate-100 p-4">
      <div className="flex items-start justify-between gap-3 mb-2">
        <p className="text-[11px] uppercase tracking-wider text-slate-400">
          {label}
        </p>
        <button
          type="button"
          onClick={onCopy}
          aria-label={copied ? "Copied" : `Copy ${label} command`}
          className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold transition-colors ${
            copied
              ? "bg-[#239aaa] text-white"
              : "bg-white/10 text-slate-100 hover:bg-white/20"
          }`}
        >
          <Icon
            name={copied ? "check" : "content_copy"}
            className="text-[13px]"
          />
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <code className="text-sm break-all">{command}</code>
    </div>
  );
}
