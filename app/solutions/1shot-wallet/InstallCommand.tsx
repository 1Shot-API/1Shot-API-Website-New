"use client";

import { useState } from "react";

import { Icon } from "../../components/Icon";

const DEFAULT_COMMAND = "npx skills add 1Shot-API/skills/1shot-wallet";
const DEFAULT_LABEL = "Install the skill to guide your coding agent";

type Variant = "light" | "dark";

export function InstallCommand({
  variant = "light",
  command = DEFAULT_COMMAND,
  label = DEFAULT_LABEL,
  centered = false,
}: {
  variant?: Variant;
  command?: string;
  label?: string;
  centered?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore — some browsers block clipboard without user gesture context
    }
  };

  const isDark = variant === "dark";

  return (
    <div
      className={`flex w-full min-w-0 max-w-full flex-col gap-2 sm:w-auto ${
        centered ? "items-center sm:inline-flex" : "sm:inline-flex"
      }`}
    >
      <div
        className={`max-w-full text-[10px] font-label font-bold uppercase tracking-wide sm:tracking-widest md:tracking-[0.3em] leading-snug [overflow-wrap:anywhere] ${
          centered ? "text-center" : ""
        } ${isDark ? "text-slate-400" : "text-slate-500"}`}
      >
        {label}
      </div>
      <div
        className={`flex items-center gap-2 sm:gap-3 rounded-lg pl-3 sm:pl-4 pr-2 py-2 border font-mono min-w-0 w-full sm:w-auto max-w-full ${
          isDark
            ? "bg-slate-950/60 border-white/10 text-slate-100"
            : "bg-slate-900 border-slate-900 text-slate-100"
        }`}
      >
        <span
          aria-hidden
          className={`hidden sm:inline select-none ${
            isDark ? "text-cyan-300/70" : "text-cyan-300/80"
          }`}
        >
          $
        </span>
        <code
          className="flex-1 min-w-0 truncate text-[11px] sm:text-sm"
          aria-label="Install command"
          title={command}
        >
          {command}
        </code>
        <button
          type="button"
          onClick={onCopy}
          aria-label={copied ? "Copied" : "Copy install command"}
          className={`shrink-0 inline-flex items-center gap-1.5 rounded-md px-2 sm:px-2.5 py-1.5 text-xs font-semibold transition-colors ${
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
          <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
    </div>
  );
}
