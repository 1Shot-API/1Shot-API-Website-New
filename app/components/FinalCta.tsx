"use client";

import Link from "next/link";

import { trackHomeCta } from "../lib/home-analytics";
import {
  HOME_CTA_SUBCOPY,
  HOME_ROUTES,
} from "../lib/markdown/home-page-content";

import { FinalCtaShell } from "./FinalCtaShell";
import { AccentHeading } from "./home/HomePrimitives";

export function FinalCta() {
  return (
    <FinalCtaShell
      heading={
        <AccentHeading
          before="Put a stablecoin wallet"
          accent="inside your product"
          after="."
          lineBreakBeforeAccent
          className="mb-4"
        />
      }
      subcopy={HOME_CTA_SUBCOPY}
      actions={
        <>
          <a
            href={HOME_ROUTES.contact}
            className="btn-primary w-full sm:w-auto"
            onClick={() => trackHomeCta("talk_to_us_click", "final_cta")}
          >
            Talk to Us
          </a>
          <Link
            href={HOME_ROUTES.playground}
            className="btn-secondary w-full sm:w-auto"
            onClick={() => trackHomeCta("see_wallet_click", "final_cta")}
          >
            See the Wallet
          </Link>
        </>
      }
    />
  );
}
