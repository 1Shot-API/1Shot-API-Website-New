"use client";

import { useMemo } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-bash";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-typescript";
import "prismjs/themes/prism-tomorrow.css";

export type DocCodeLanguage = "bash" | "typescript" | "javascript";

type Props = {
  code: string;
  language?: DocCodeLanguage;
};

export function HighlightedCodeBlock({ code, language = "typescript" }: Props) {
  const html = useMemo(() => {
    const grammar =
      Prism.languages[language] ??
      Prism.languages.typescript ??
      Prism.languages.javascript;
    return Prism.highlight(code, grammar, language);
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
