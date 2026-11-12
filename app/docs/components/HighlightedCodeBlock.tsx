"use client";

import { useEffect, useState } from "react";

import {
  escapeHtml,
  highlightWithPrism,
  type PrismLanguage,
} from "../../lib/prism-highlight";
import "prismjs/themes/prism-tomorrow.css";

export type DocCodeLanguage = "bash" | "typescript" | "javascript";

type Props = {
  code: string;
  language?: DocCodeLanguage;
};

export function HighlightedCodeBlock({ code, language = "typescript" }: Props) {
  const [html, setHtml] = useState(() => escapeHtml(code));

  useEffect(() => {
    let cancelled = false;

    void highlightWithPrism(code, language as PrismLanguage).then(
      (highlighted) => {
        if (!cancelled) {
          setHtml(highlighted);
        }
      },
    );

    return () => {
      cancelled = true;
    };
  }, [code, language]);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-900 p-4">
      <pre className="overflow-x-auto text-xs sm:text-sm leading-relaxed [&_code]:!bg-transparent">
        <code
          className={`language-${language}`}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </pre>
    </div>
  );
}
