const logos = ["OKX Wallet", "Namefi", "1ShotPay", "x402.eco"];

export function Marquee() {
  return (
    <section className="py-20 overflow-hidden border-y border-slate-100 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-8 mb-10 text-center">
        <h2 className="text-xs font-label uppercase tracking-[0.4em] text-slate-400 font-bold">
          Trusted by Product Leaders
        </h2>
      </div>
      {/* Each group spans ≥100% of the viewport via `min-w-full` so the loop
          stays gap-free on ultra-wide screens. The track is duplicated and
          translated -50% for a seamless wrap. */}
      <div className="flex whitespace-nowrap animate-marquee opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 min-w-full items-center justify-around gap-24 px-12"
          >
            {logos.map((logo) => (
              <li
                key={logo}
                className="text-2xl font-extrabold tracking-tighter text-slate-900"
              >
                {logo}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
