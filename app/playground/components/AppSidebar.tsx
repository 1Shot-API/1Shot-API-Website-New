import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  BarChart3Icon,
  FlaskConicalIcon,
  ShieldCheckIcon,
  ShieldPlusIcon,
} from "lucide-react";
import { ICON_MAP } from "../../lib/icon-map";
import { Button } from "./ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "./ui/sidebar";
import { hrefForHostMode } from "../lib/playgroundAnchors";
import { cn } from "../lib/utils";

const TELEGRAM_CHANNEL_URL = "https://t.me/oneshotapi";

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.464.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

export type HostMode = "test" | "design" | "analytics" | "issue" | "verify";

export interface IAppSidebarProps {
  mode: HostMode;
  onModeChange: (mode: HostMode) => void;
}

type NavItem = {
  mode: HostMode;
  label: string;
  description: string;
  icon: LucideIcon;
};

const DesignNavIcon = ICON_MAP.draw;

const MAIN_OPERATION_ITEMS: NavItem[] = [
  {
    mode: "test",
    label: "Test",
    description: "Sign, switch chain, USDC balance and send",
    icon: FlaskConicalIcon,
  },
  {
    mode: "design",
    label: "Design",
    description: "Live configure playground",
    icon: DesignNavIcon,
  },
  {
    mode: "analytics",
    label: "Analytics",
    description: "Live proxy.analytics event stream",
    icon: BarChart3Icon,
  },
];

const CREDENTIAL_ITEMS: NavItem[] = [
  {
    mode: "issue",
    label: "Issue Test Credential",
    description: "OID4VCI demo credential offer",
    icon: ShieldPlusIcon,
  },
  {
    mode: "verify",
    label: "Verify Test Credential",
    description: "OID4VP presentation + custody check",
    icon: ShieldCheckIcon,
  },
];

const MODE_HINTS: Record<HostMode, string> = {
  test: "Wallet stays hidden. Use actions below to exercise EIP-1193.",
  design: "Configurator on the left; wallet flyout stays open on the right.",
  analytics:
    "Events accumulate across tabs. Switch to Test or Credentials to generate traffic.",
  issue:
    "Send a KYC offer to the wallet, then switch to Verify Test Credential to present it.",
  verify:
    "Request a presentation of the issued KYC credential and inspect custody.",
};

const NAV_BUTTON_CLASS = cn(
  "h-10 gap-3 rounded-md border-l-4 border-transparent bg-transparent px-3 py-2.5",
  "text-sm font-medium text-slate-600",
  "hover:bg-[#e0f2f4] hover:text-slate-900",
  "data-active:border-[#239aaa] data-active:bg-transparent data-active:text-[#1d7f8d] data-active:font-semibold",
  "data-active:hover:bg-[#e0f2f4] data-active:hover:text-[#1d7f8d]",
  "[&_svg]:size-[18px] [&_svg]:text-slate-500",
  "hover:[&_svg]:text-[#239aaa]",
  "data-active:[&_svg]:text-[#239aaa]",
);

function NavGroup({
  label,
  items,
  mode,
  onModeChange,
}: {
  label: string;
  items: NavItem[];
  mode: HostMode;
  onModeChange: (mode: HostMode) => void;
}) {
  const { isMobile, setOpenMobile } = useSidebar();

  const handleSelect = (nextMode: HostMode) => {
    onModeChange(nextMode);
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  return (
    <SidebarGroup className="px-1 py-0">
      <SidebarGroupLabel className="h-auto px-3 pt-4 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
        {label}
      </SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu className="gap-1.5 px-1">
          {items.map((item) => (
            <SidebarMenuItem key={item.mode}>
              <SidebarMenuButton
                asChild
                isActive={mode === item.mode}
                tooltip={item.description}
                className={NAV_BUTTON_CLASS}
              >
                <Link
                  href={hrefForHostMode(item.mode)}
                  onClick={(event) => {
                    event.preventDefault();
                    handleSelect(item.mode);
                  }}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export function AppSidebar({ mode, onModeChange }: IAppSidebarProps) {
  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarHeader className="gap-0 border-b border-sidebar-border px-3 py-3">
        <p className="px-1 text-xs font-semibold uppercase tracking-wide text-sidebar-foreground/70">
          Host
        </p>
      </SidebarHeader>
      <SidebarContent className="gap-0">
        <NavGroup
          label="Main operations"
          items={MAIN_OPERATION_ITEMS}
          mode={mode}
          onModeChange={onModeChange}
        />
        <NavGroup
          label="Credentials"
          items={CREDENTIAL_ITEMS}
          mode={mode}
          onModeChange={onModeChange}
        />
        <SidebarGroup className="group-data-[collapsible=icon]:hidden px-1">
          <SidebarGroupLabel className="h-auto px-3 pt-4 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            Hint
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <p className="px-3 text-xs leading-relaxed text-muted-foreground">
              {MODE_HINTS[mode]}
            </p>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-3">
        <Button
          asChild
          size="lg"
          className="h-10 w-full gap-2 font-semibold group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:p-0"
        >
          <a
            href={TELEGRAM_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <TelegramIcon className="size-4" />
            <span className="group-data-[collapsible=icon]:hidden">
              Talk to the Team
            </span>
          </a>
        </Button>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
