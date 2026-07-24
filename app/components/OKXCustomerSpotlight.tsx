import Link from "next/link";
import { Icon } from "./Icon";

export function OKXCustomerSpotlight() {
  return (
    <section className="py-14 md:py-20 px-5 sm:px-8 bg-slate-50/50 border-b border-slate-100">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 md:mb-10 text-left">
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 tracking-tight leading-tight">
            Enterprise-Grade Performance for Everyone
          </h2>
        </div>

        <article className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-stretch rounded-[2rem] overflow-hidden border border-slate-100 bg-white shadow-xl shadow-slate-200/60">
          {/* Image panel — flexes to fit the image, dark gradient fills any
              letterbox space so the full asset is always visible. */}
          <div className="relative bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 flex items-center justify-center p-4 md:p-6">
            <img
              src="/images/blog/GasStation.jpeg"
              alt="OKX Wallet Gas Station powered by 1Shot API"
              width={859}
              height={678}
              loading="lazy"
              decoding="async"
              className="relative z-10 max-w-full max-h-full w-auto h-auto object-contain rounded-xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-slate-950/20 via-transparent to-transparent"
            />
          </div>

          {/* Content panel */}
          <div className="relative p-8 md:p-10 flex flex-col">
            {/* Link to full blog write-up */}
            <Link
              href="/blog/okx-wallet-gas-station"
              aria-label="Read the OKX Wallet Gas Station article"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#239aaa] text-white flex items-center justify-center hover:bg-[#1d7f8d] hover:scale-105 transition-all shadow-md shadow-cyan-900/10"
            >
              <Icon name="arrow_outward" className="text-[20px]" />
            </Link>

            {/* Title & body */}
            <div className="pr-14">
              <h3 className="font-headline text-xl md:text-2xl lg:text-3xl font-semibold text-slate-900 mb-4 leading-tight">
                From EIP to 3M Users — How OKX Wallet Launched the Gas Station
              </h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-4">
                OKX Wallet partnered with 1Shot API on their new EIP-7702 wallet
                standard to enable multi-chain gas abstraction, letting users
                pay for transactions in the most popular stablecoins.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Powered by our{" "}
                <Link
                  href="/solutions/gas-relayer"
                  className="text-[#239aaa] font-semibold hover:underline"
                >
                  permissionless gas abstraction relayer
                </Link>
                .{" "}
                <Link
                  href="/blog/okx-wallet-gas-station"
                  className="text-[#239aaa] font-semibold hover:underline"
                >
                  Read the full case study →
                </Link>
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
