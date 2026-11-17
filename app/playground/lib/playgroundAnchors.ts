import type { HostMode } from "../components/AppSidebar";
import type { TestActionSection } from "../components/WalletActions";

export type DesignConfiguratorTab = "basic" | "style" | "text";

export type PlaygroundAnchorState = {
  mode: HostMode;
  testSection: TestActionSection;
  designTab: DesignConfiguratorTab;
};

const ISSUE_FLAG = "issue-test-cred";
const VERIFY_FLAG = "verify-test-cred";
const ANALYTICS_FLAG = "wallet-analytics";
const DESIGN_KEY = "wallet-design";
const TEST_KEY = "wallet-test";

const TEST_SECTIONS = new Set<TestActionSection>([
  "focus",
  "addAsset",
  "onrampBridge",
  "onramp",
  "signing",
  "transfers",
  "delegations",
  "swaps",
  "yield",
  "x402",
]);

const DESIGN_TABS = new Set<DesignConfiguratorTab>(["basic", "style", "text"]);

export const DEFAULT_PLAYGROUND_ANCHOR: PlaygroundAnchorState = {
  mode: "test",
  testSection: "signing",
  designTab: "basic",
};

function isTestSection(value: string): value is TestActionSection {
  return TEST_SECTIONS.has(value as TestActionSection);
}

function isDesignTab(value: string): value is DesignConfiguratorTab {
  return DESIGN_TABS.has(value as DesignConfiguratorTab);
}

/**
 * If multiple top-level anchor keys appear, fixed precedence:
 * issue-test-cred > verify-test-cred > wallet-analytics > wallet-design > wallet-test
 */
export function parsePlaygroundSearchParams(
  params: URLSearchParams,
): PlaygroundAnchorState {
  if (params.has(ISSUE_FLAG)) {
    return { mode: "issue", testSection: "signing", designTab: "basic" };
  }
  if (params.has(VERIFY_FLAG)) {
    return { mode: "verify", testSection: "signing", designTab: "basic" };
  }
  if (params.has(ANALYTICS_FLAG)) {
    return { mode: "analytics", testSection: "signing", designTab: "basic" };
  }
  if (params.has(DESIGN_KEY)) {
    const raw = params.get(DESIGN_KEY)?.trim() ?? "";
    const designTab =
      raw.length > 0 && isDesignTab(raw) ? raw : DEFAULT_PLAYGROUND_ANCHOR.designTab;
    return { mode: "design", testSection: "signing", designTab };
  }
  if (params.has(TEST_KEY)) {
    const raw = params.get(TEST_KEY)?.trim() ?? "";
    const testSection =
      raw.length > 0 && isTestSection(raw)
        ? raw
        : DEFAULT_PLAYGROUND_ANCHOR.testSection;
    return { mode: "test", testSection, designTab: "basic" };
  }
  return { ...DEFAULT_PLAYGROUND_ANCHOR };
}

/** Returns `""` or a query string including leading `?`. */
export function serializePlaygroundAnchor(state: PlaygroundAnchorState): string {
  const { mode, testSection, designTab } = state;

  if (mode === "issue") {
    return `?${ISSUE_FLAG}`;
  }
  if (mode === "verify") {
    return `?${VERIFY_FLAG}`;
  }
  if (mode === "analytics") {
    return `?${ANALYTICS_FLAG}`;
  }
  if (mode === "design") {
    if (designTab === DEFAULT_PLAYGROUND_ANCHOR.designTab) {
      return `?${DESIGN_KEY}`;
    }
    return `?${DESIGN_KEY}=${encodeURIComponent(designTab)}`;
  }
  if (
    mode === "test" &&
    testSection === DEFAULT_PLAYGROUND_ANCHOR.testSection
  ) {
    return "";
  }
  if (mode === "test") {
    return `?${TEST_KEY}=${encodeURIComponent(testSection)}`;
  }
  return "";
}

export function hrefForHostMode(mode: HostMode): string {
  return `/playground${serializePlaygroundAnchor({
    ...DEFAULT_PLAYGROUND_ANCHOR,
    mode,
  })}`;
}

export function hrefForTestSection(section: TestActionSection): string {
  return `/playground${serializePlaygroundAnchor({
    ...DEFAULT_PLAYGROUND_ANCHOR,
    mode: "test",
    testSection: section,
  })}`;
}

export function playgroundScrollTargetId(
  state: Pick<PlaygroundAnchorState, "mode" | "testSection">,
): string | null {
  if (state.mode === "issue") return "playground-issue";
  if (state.mode === "verify") return "playground-verify";
  if (state.mode === "test") return `playground-${state.testSection}`;
  return null;
}

export function scrollPlaygroundPanelIntoView(targetId: string | null): void {
  if (!targetId || typeof document === "undefined") return;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  });
}
