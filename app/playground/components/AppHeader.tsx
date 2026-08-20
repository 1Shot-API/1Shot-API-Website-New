import { SidebarTrigger } from "./ui/sidebar";

export function AppHeader() {
  return (
    <header className="glass-panel border-border sticky top-[var(--site-header-height)] z-40 border-b bg-white/80 backdrop-blur-xl max-md:bg-white max-md:backdrop-blur-none">
      <div className="flex h-14 items-center gap-3 px-4">
        <SidebarTrigger className="-ml-1" />
      </div>
    </header>
  );
}
