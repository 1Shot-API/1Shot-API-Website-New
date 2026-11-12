import type { CSSProperties } from "react";

import {
  FALLBACK_ICON,
  ICON_MAP,
  type IconName,
} from "../lib/icon-map";

type IconProps = {
  name: IconName | (string & {});
  className?: string;
  style?: CSSProperties;
};

export function Icon({ name, className, style }: IconProps) {
  const LucideIcon = ICON_MAP[name as IconName] ?? FALLBACK_ICON;

  if (
    process.env.NODE_ENV !== "production" &&
    !(name in ICON_MAP)
  ) {
    console.warn(`[Icon] Unknown icon name: "${name}"`);
  }

  return (
    <LucideIcon
      aria-hidden
      className={[
        "inline-block shrink-0 size-[1em]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={style}
      strokeWidth={2}
    />
  );
}
