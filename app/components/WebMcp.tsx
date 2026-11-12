"use client";

import { useEffect } from "react";

import { WEBMCP_PROMPT_TOOLS } from "../lib/webmcp-prompts";

function supportsWebMcp(): boolean {
  return (
    typeof window !== "undefined" &&
    window.isSecureContext &&
    typeof navigator !== "undefined" &&
    navigator.modelContext != null &&
    typeof navigator.modelContext.registerTool === "function"
  );
}

export function WebMcp() {
  useEffect(() => {
    if (!supportsWebMcp()) return;

    const controller = new AbortController();
    const { modelContext } = navigator;

    for (const tool of WEBMCP_PROMPT_TOOLS) {
      modelContext!.registerTool(tool, { signal: controller.signal });
    }

    return () => controller.abort();
  }, []);

  return null;
}
