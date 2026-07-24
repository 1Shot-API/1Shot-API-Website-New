import type { ReactNode } from "react";

type WalletHeroStageProps = {
  children: ReactNode;
};

const GRAIN_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="1.7" intercept="-0.28"/></feComponentTransfer></filter><rect width="120" height="120" filter="url(#g)"/></svg>`,
);

/**
 * Full-bleed cloudy gradient panel with photographic grain, used to seat the
 * live wallet preview on the homepage hero. Must be rendered inside a
 * position:relative cell within an overflow-clipped section.
 */
export function WalletHeroStage({ children }: WalletHeroStageProps) {
  return (
    <>
      <div
        aria-hidden
        className="hero-texture-bleed pointer-events-none overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(155deg, #7d86e6 0%, #6ea8dd 28%, #3aa7c0 58%, #239aaa 80%, #58c4d6 100%)",
          }}
        />

        <div
          className="absolute -inset-24"
          style={{
            filter: "blur(44px)",
            background: `
              radial-gradient(32% 36% at 16% 6%, rgba(124, 96, 226, 0.95) 0%, rgba(124, 96, 226, 0) 100%),
              radial-gradient(30% 28% at 44% 16%, rgba(186, 152, 245, 0.8) 0%, rgba(186, 152, 245, 0) 100%),
              radial-gradient(34% 36% at 86% 4%, rgba(52, 190, 220, 0.95) 0%, rgba(52, 190, 220, 0) 100%),
              radial-gradient(26% 30% at 4% 44%, rgba(226, 232, 252, 0.55) 0%, rgba(226, 232, 252, 0) 100%),
              radial-gradient(38% 36% at 32% 50%, rgba(92, 148, 222, 0.9) 0%, rgba(92, 148, 222, 0) 100%),
              radial-gradient(36% 38% at 74% 38%, rgba(24, 166, 190, 0.95) 0%, rgba(24, 166, 190, 0) 100%),
              radial-gradient(32% 32% at 14% 80%, rgba(140, 112, 232, 0.9) 0%, rgba(140, 112, 232, 0) 100%),
              radial-gradient(30% 28% at 50% 90%, rgba(178, 226, 240, 0.6) 0%, rgba(178, 226, 240, 0) 100%),
              radial-gradient(36% 34% at 94% 70%, rgba(20, 116, 134, 0.8) 0%, rgba(20, 116, 134, 0) 100%),
              radial-gradient(28% 26% at 66% 98%, rgba(56, 186, 206, 0.9) 0%, rgba(56, 186, 206, 0) 100%)
            `,
          }}
        />

        <div
          className="absolute inset-0 opacity-[0.28]"
          style={{
            backgroundImage: `url("data:image/svg+xml,${GRAIN_SVG}")`,
            backgroundSize: "120px 120px",
          }}
        />

        <div
          className="absolute inset-0 opacity-[0.5] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,${GRAIN_SVG}")`,
            backgroundSize: "120px 120px",
          }}
        />
      </div>

      <div className="relative z-10 flex w-full items-center justify-center py-12 lg:py-16">
        <div className="origin-center scale-[0.78] sm:scale-90 lg:scale-100 [filter:drop-shadow(0_32px_56px_rgba(15,23,42,0.32))]">
          {children}
        </div>
      </div>
    </>
  );
}
