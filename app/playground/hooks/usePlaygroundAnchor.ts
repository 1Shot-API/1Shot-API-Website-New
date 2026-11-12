"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import type { HostMode } from "../components/AppSidebar";
import type { TestActionSection } from "../components/WalletActions";
import {
  type DesignConfiguratorTab,
  type PlaygroundAnchorState,
  parsePlaygroundSearchParams,
  serializePlaygroundAnchor,
} from "../lib/playgroundAnchors";

function applyAnchorToUrl(pathname: string, state: PlaygroundAnchorState): void {
  const query = serializePlaygroundAnchor(state);
  const next = `${pathname}${query}`;
  const current = `${window.location.pathname}${window.location.search}`;
  if (next !== current) {
    window.history.replaceState(null, "", next);
  }
}

export function usePlaygroundAnchor() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [anchor, setAnchorState] = useState<PlaygroundAnchorState>(() =>
    parsePlaygroundSearchParams(searchParams),
  );

  const setAnchor = useCallback(
    (next: PlaygroundAnchorState) => {
      setAnchorState(next);
      applyAnchorToUrl(pathname, next);
    },
    [pathname],
  );

  useEffect(() => {
    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      setAnchorState(parsePlaygroundSearchParams(params));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const setHostMode = useCallback(
    (mode: HostMode) => {
      setAnchor({
        mode,
        testSection: anchor.testSection,
        designTab: anchor.designTab,
      });
    },
    [anchor.designTab, anchor.testSection, setAnchor],
  );

  const setTestSection = useCallback(
    (testSection: TestActionSection) => {
      setAnchor({
        mode: "test",
        testSection,
        designTab: anchor.designTab,
      });
    },
    [anchor.designTab, setAnchor],
  );

  const setDesignTab = useCallback(
    (designTab: DesignConfiguratorTab | string) => {
      const tab: DesignConfiguratorTab =
        designTab === "style" || designTab === "text" ? designTab : "basic";
      setAnchor({
        mode: "design",
        testSection: anchor.testSection,
        designTab: tab,
      });
    },
    [anchor.testSection, setAnchor],
  );

  return {
    mode: anchor.mode,
    testSection: anchor.testSection,
    designTab: anchor.designTab,
    setHostMode,
    setTestSection,
    setDesignTab,
  };
}
