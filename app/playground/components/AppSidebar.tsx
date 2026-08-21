import {
  BarChart3Icon,
  FlaskConicalIcon,
  PenLineIcon,
  ShieldCheckIcon,
  ShieldPlusIcon,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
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
import { cn } from "../lib/utils";

export type HostMode = "test" | "design" | "analytics" | "issue" | "verify";

export interface IAppSidebarProps {
  mode: HostMode;
  onModeChange: (mode: HostMode) => void;
}

type NavItem = {
  mode: HostMode;
  label: string;
  description: string;
  icon: typeof FlaskConicalIcon;
};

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
    icon: PenLineIcon,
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
                isActive={mode === item.mode}
                tooltip={item.description}
                onClick={() => handleSelect(item.mode)}
                className={NAV_BUTTON_CLASS}
              >
                <item.icon />
                <span>{item.label}</span>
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
      <SidebarRail />
    </Sidebar>
  );
}
