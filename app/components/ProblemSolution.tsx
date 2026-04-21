import { Icon } from "./Icon";

const points = [
  {
    icon: "hub",
    title: "Unified Development Experience",
    body: "Choose between pay-per-tx public relayers or create a team account and build your own custom relayer solution.",
  },
  {
    icon: "shield",
    title: "Institutional Security",
    body: "1Shot API server wallets are powered by Google KMS.",
  },
];

export function ProblemSolution() {
  return (
    <section className="py-32 px-8 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-24 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-8 leading-tight font-headline">
            Web3 Infrastructure is{" "}
            <span className="text-slate-400">Complicated</span>
            <br />
            We provide the <span className="text-[#239aaa]">1Shot Fix.</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-10 font-body">
            Fragmentation, high latency, and poor abstraction layers prevent
            developers from getting their onchain products to market. 1Shot API
            consolidates everything you needinto a single, high-performance execution
            layer.
          </p>
          <div className="space-y-8">
            {points.map((p) => (
              <div key={p.title} className="flex items-start space-x-5">
                <div className="w-12 h-12 rounded-xl bg-cyan-50 flex items-center justify-center shrink-0 border border-cyan-100">
                  <Icon name={p.icon} className="text-[#239aaa]" />
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold mb-1 text-lg">
                    {p.title}
                  </h4>
                  <p className="text-slate-500">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-slate-50 rounded-[2.5rem] p-2 border border-slate-100 shadow-sm">
          <div className="rounded-[2.25rem] bg-white p-10 border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col justify-center">
            <div className="text-center space-y-4">
              <div className="text-[#239aaa] font-label text-5xl font-black tracking-tighter">
                99.99%
              </div>
              <div className="text-slate-900 font-extrabold text-xl">
                API Uptime
              </div>
              <div className="text-slate-500 text-sm">
                Zero-failure rate during peak congestion events.
              </div>
            </div>
            <div className="mt-10 pt-10 border-t border-slate-100 flex justify-around">
              <Stat label="Latency" value="12ms" />
              <Stat label="Ops/Sec" value="1.2M" />
              <Stat label="Egress" value="FREE" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <div className="text-slate-900 font-extrabold text-lg">{value}</div>
      <div className="text-[10px] text-slate-400 font-label font-bold uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
}
