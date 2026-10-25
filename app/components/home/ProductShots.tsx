import type { CSSProperties, ReactNode } from "react";
import { WalletTryNote } from "../../solutions/1shot-wallet/WalletTryNote";
import { Style2Field } from "./HomePrimitives";

export type ProductShotId =
  | "wallet-ready-state"
  | "desktop-product-view"
  | "onramp-coming-soon";

type ProductShotConfig = {
  src: string | null;
  alt: string;
  description: string;
  aspectRatio: string;
  fit: "contain" | "cover";
};

export const PRODUCT_SHOTS: Record<ProductShotId, ProductShotConfig> = {
  "wallet-ready-state": {
    src: null,
    alt: "1Shot Wallet ready state",
    description:
      "Portrait wallet ready state: balance, funding and primary actions",
    aspectRatio: "3 / 5",
    fit: "contain",
  },
  "desktop-product-view": {
    src: null,
    alt: "1Shot desktop product view",
    description:
      "Desktop product view: transaction activity, relayer status and analytics",
    aspectRatio: "16 / 10",
    fit: "cover",
  },
  "onramp-coming-soon": {
    src: null,
    alt: "1Shot on-ramp flow",
    description:
      "Portrait on-ramp flow: funding method, USDC amount and confirmation",
    aspectRatio: "3 / 5",
    fit: "contain",
  },
};

export function ProductShotSlot({
  shotId,
  src = PRODUCT_SHOTS[shotId].src,
  alt = PRODUCT_SHOTS[shotId].alt,
  objectPosition = "center",
  className = "",
}: {
  shotId: ProductShotId;
  src?: string | null;
  alt?: string;
  objectPosition?: CSSProperties["objectPosition"];
  className?: string;
}) {
  const shot = PRODUCT_SHOTS[shotId];
  const isDevelopment = process.env.NODE_ENV !== "production";

  return (
    <div
      className={`product-shot-slot ${className}`}
      style={{ aspectRatio: shot.aspectRatio }}
      data-product-shot={shotId}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 h-full w-full opacity-100 transition-opacity duration-300 motion-reduce:transition-none"
          style={{ objectFit: shot.fit, objectPosition }}
        />
      ) : isDevelopment ? (
        <div className="flex h-full flex-col items-center justify-center px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
            PRODUCT SHOT PLACEHOLDER
          </span>
          <span className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--color-text-body)]">
            {shot.description}
          </span>
        </div>
      ) : (
        <Style2Field variant="art-panel" className="absolute inset-0" />
      )}
    </div>
  );
}

export function ProductScene({ wallet }: { wallet: ReactNode }) {
  return (
    <div className="product-scene-shell">
      <Style2Field
        variant="hero"
        className="product-scene__field hero-texture-bleed pointer-events-none"
      />
      <div className="product-scene__composition">
        <WalletTryNote />
        <div className="product-scene__wallet">{wallet}</div>
      </div>
    </div>
  );
}
