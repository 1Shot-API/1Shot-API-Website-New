"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { HostMode } from "../components/AppSidebar";
import type { TestActionSection } from "../components/WalletActions";
import {
  type DesignConfiguratorTab,
  type PlaygroundAnchorState,
  parsePlaygroundSearchParams,
  playgroundScrollTargetId,
  scrollPlaygroundPanelIntoView,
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
    (next: PlaygroundAnchorState, options?: { scroll?: boolean }) => {
      setAnchorState(next);
      applyAnchorToUrl(pathname, next);
      if (options?.scroll) {
        scrollPlaygroundPanelIntoView(playgroundScrollTargetId(next));
      }
    },
    [pathname],
  );

  useEffect(() => {
    scrollPlaygroundPanelIntoView(
      playgroundScrollTargetId(parsePlaygroundSearchParams(searchParams)),
    );
    // Deep-link scroll on first paint only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      const parsed = parsePlaygroundSearchParams(params);
      setAnchorState(parsed);
      scrollPlaygroundPanelIntoView(playgroundScrollTargetId(parsed));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const setHostMode = useCallback(
    (mode: HostMode) => {
      setAnchor(
        {
          mode,
          testSection: anchor.testSection,
          designTab: anchor.designTab,
        },
        { scroll: mode === "issue" || mode === "verify" },
      );
    },
    [anchor.designTab, anchor.testSection, setAnchor],
  );

  const setTestSection = useCallback(
    (testSection: TestActionSection) => {
      setAnchor(
        {
          mode: "test",
          testSection,
          designTab: anchor.designTab,
        },
        { scroll: true },
      );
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
