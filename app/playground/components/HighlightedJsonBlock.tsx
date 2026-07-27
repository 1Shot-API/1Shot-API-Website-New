import { useMemo } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-json";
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
  const html = useMemo(() => {
    const grammar = Prism.languages.json ?? Prism.languages.javascript;
    return Prism.highlight(code, grammar, "json");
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
