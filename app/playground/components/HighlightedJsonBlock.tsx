"use client";

import { useEffect, useState } from "react";
import { escapeHtml, highlightWithPrism } from "../../lib/prism-highlight";
import "prismjs/themes/prism-tomorrow.css";

import { cn } from "../lib/utils";

export interface IHighlightedJsonBlockProps {
  code: string;
  className?: string;
}

export function HighlightedJsonBlock({
  code,
  className,
}: IHighlightedJsonBlockProps) {
  const [html, setHtml] = useState(() => escapeHtml(code));

  useEffect(() => {
    let cancelled = false;

    void highlightWithPrism(code, "json").then((highlighted) => {
      if (!cancelled) {
        setHtml(highlighted);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [code]);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-slate-800 bg-slate-950",
        className,
      )}
    >
      <pre className="max-h-[min(24rem,60vh)] overflow-y-auto p-4 text-[0.75rem] leading-relaxed [&_code]:!bg-transparent">
        <code
          className="language-json whitespace-pre-wrap break-all"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </pre>
    </div>
  );
}
