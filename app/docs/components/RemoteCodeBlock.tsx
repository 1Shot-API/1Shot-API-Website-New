"use client";

import "prismjs/themes/prism-tomorrow.css";
import { useEffect, useState } from "react";

import { Icon } from "../../components/Icon";
import {
  escapeHtml,
  highlightWithPrism,
  type PrismLanguage,
} from "../../lib/prism-highlight";

type RemoteCodeFile = {
  id: string;
  label: string;
  sourceUrl: string;
  language?: "typescript" | "ini";
};

export function RemoteCodeBlock({ files }: { files: RemoteCodeFile[] }) {
  const [codeById, setCodeById] = useState<Record<string, string>>({});
  const [activeId, setActiveId] = useState<string>(files[0]?.id ?? "");
  const [copied, setCopied] = useState(false);
  const [highlightedCode, setHighlightedCode] = useState("Loading example...");

  useEffect(() => {
    setActiveId(files[0]?.id ?? "");
  }, [files]);

  useEffect(() => {
    let cancelled = false;
    Promise.all(
      files.map(async (file) => {
        try {
          const text = await fetch(file.sourceUrl).then((res) => res.text());
          return { id: file.id, text };
        } catch {
          return { id: file.id, text: "Failed to load example." };
        }
      }),
    ).then((results) => {
      if (cancelled) return;
      const next: Record<string, string> = {};
      for (const result of results) {
        next[result.id] = result.text;
      }
      setCodeById(next);
    });
    return () => {
      cancelled = true;
    };
  }, [files]);

  const activeCode = codeById[activeId] ?? "Loading example...";
  const activeFile = files.find((f) => f.id === activeId);
  const activeFileLabel = activeFile?.label ?? "Code example";
  const activeLanguage = activeFile?.language ?? "typescript";

  useEffect(() => {
    if (
      activeCode === "Loading example..." ||
      activeCode === "Failed to load example."
    ) {
      setHighlightedCode(activeCode);
      return;
    }

    let cancelled = false;
    setHighlightedCode(escapeHtml(activeCode));

    void highlightWithPrism(
      activeCode,
      activeLanguage as PrismLanguage,
    ).then((html) => {
      if (!cancelled) {
        setHighlightedCode(html);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [activeCode, activeLanguage]);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // no-op
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-900 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {files.map((file) => {
            const selected = file.id === activeId;
            return (
              <button
                key={file.id}
                type="button"
                onClick={() => setActiveId(file.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  selected
                    ? "bg-[#239aaa] text-white"
                    : "bg-white/10 text-slate-100 hover:bg-white/20"
                }`}
                aria-label={`View ${file.label}`}
              >
                {file.label}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={onCopy}
          className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold transition-colors ${
            copied
              ? "bg-[#239aaa] text-white"
              : "bg-white/10 text-slate-100 hover:bg-white/20"
          }`}
          aria-label={copied ? "Copied" : `Copy ${activeFileLabel}`}
        >
          <Icon
            name={copied ? "check" : "content_copy"}
            className="text-[13px]"
          />
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto text-xs sm:text-sm leading-relaxed text-slate-100">
        <code
          className={`language-${activeLanguage}`}
          dangerouslySetInnerHTML={{ __html: highlightedCode }}
        />
      </pre>
    </div>
  );
}
