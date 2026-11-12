"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

import { trackHomeCta } from "../lib/home-analytics";

type HomeAnalyticsLinkProps = ComponentProps<typeof Link> & {
  eventLabel: string;
};

export function HomeAnalyticsLink({
  eventLabel,
  onClick,
  ...props
}: HomeAnalyticsLinkProps) {
  return (
    <Link
      {...props}
      onClick={(event) => {
        trackHomeCta("homepage_link_click", eventLabel);
        onClick?.(event);
      }}
    />
  );
}
