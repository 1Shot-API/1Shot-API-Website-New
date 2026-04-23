"use client";

import { useState } from "react";
import { Icon } from "../../components/Icon";

const COMMAND = "npx skills add 1Shot-API/skills/webauthn-prf-wallet";

type Variant = "light" | "dark";

export function InstallCommand({
  variant = "light",
}: {
  variant?: Variant;
}) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(COMMAND);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore — some browsers block clipboard without user gesture context
    }
  };

  const isDark = variant === "dark";

  return (
    <div className="inline-flex flex-col gap-2 min-w-0 max-w-full">
      <div
        className={`text-[10px] font-label font-bold uppercase tracking-[0.3em] ${
          isDark ? "text-slate-400" : "text-slate-500"
        }`}
      >
        Install the skill
      </div>
      <div
        className={`inline-flex items-center gap-3 rounded-lg pl-4 pr-2 py-2 border font-mono text-sm min-w-0 max-w-full ${
          isDark
            ? "bg-slate-950/60 border-white/10 text-slate-100"
            : "bg-slate-900 border-slate-900 text-slate-100"
        }`}
      >
        <span
          aria-hidden
          className={`select-none ${
            isDark ? "text-cyan-300/70" : "text-cyan-300/80"
          }`}
        >
          $
        </span>
        <code className="truncate" aria-label="Install command">
          {COMMAND}
        </code>
        <button
          type="button"
          onClick={onCopy}
          aria-label={copied ? "Copied" : "Copy install command"}
          className={`shrink-0 inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
            copied
              ? "bg-[#239aaa] text-white"
              : isDark
                ? "bg-white/10 text-slate-100 hover:bg-white/15"
                : "bg-white/10 text-white hover:bg-white/20"
          }`}
        >
          <Icon
            name={copied ? "check" : "content_copy"}
            className="text-[14px]"
          />
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
    </div>
  );
}
