import type { LucideIcon } from "lucide-react";
import type { ComponentType, ReactNode } from "react";

type AsideIcon = LucideIcon | ComponentType<{ className?: string }>;

export interface IPlaygroundAsideSectionHeaderProps {
  icon: AsideIcon;
  title: string;
  children?: ReactNode;
}

export function PlaygroundAsideSectionHeader({
  icon: Icon,
  title,
  children,
}: IPlaygroundAsideSectionHeaderProps) {
  return (
    <div className="border-border shrink-0 border-b px-4 py-4 lg:px-5">
      <div className="flex items-center gap-2.5">
        <Icon className="text-primary size-6 shrink-0" />
        <h2 className="font-heading text-xl font-semibold sm:text-2xl">
          {title}
        </h2>
      </div>
      {children ? (
        <p className="text-muted-foreground mt-1.5 text-sm">{children}</p>
      ) : null}
    </div>
  );
}
