const logos = [
  "QUANTUM_SYS",
  "LITHIUM_DAO",
  "ORBIT_PROTO",
  "VORTEX_FI",
  "NODE_FLOW",
  "VECTOR_X",
];

export function Marquee() {
  const loop = [...logos, ...logos];
  return (
    <section className="py-20 overflow-hidden border-y border-slate-100 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-8 mb-10 text-center">
        <h2 className="text-xs font-label uppercase tracking-[0.4em] text-slate-400 font-bold">
          Trusted by Infrastructure Leaders
        </h2>
      </div>
      <div className="flex whitespace-nowrap animate-marquee">
        <div className="flex items-center space-x-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {loop.map((logo, idx) => (
            <span
              // Intentional duplication: index used because the list loops.
              key={`${logo}-${idx}`}
              className="text-2xl font-extrabold tracking-tighter text-slate-900"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
