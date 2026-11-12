import Link from "next/link";

import { LEGAL_ROUTES } from "../lib/legal";

const linkClassName =
  "text-[#239aaa] hover:underline decoration-cyan-500/30 transition-all";

export function PlansPurchaseLegalNotice() {
  return (
    <p className="text-sm text-slate-500 leading-relaxed">
      Plans and purchases are subject to the{" "}
      <Link
        href={LEGAL_ROUTES.developerTerms.path}
        className={linkClassName}
      >
        Developer Terms
      </Link>{" "}
      and{" "}
      <Link href={LEGAL_ROUTES.privacyPolicy.path} className={linkClassName}>
        Privacy Policy
      </Link>
      .
    </p>
  );
}
