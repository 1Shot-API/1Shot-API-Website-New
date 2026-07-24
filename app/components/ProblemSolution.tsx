import Link from "next/link";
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
          <h2 className="text-4xl md:text-5xl font-semibold text-slate-900 mb-8 leading-tight font-headline">
            Web3 Infrastructure is{" "}
            <span className="text-slate-400">Complicated</span>
            <br />
            We provide the <span className="text-[#239aaa]">1Shot Fix.</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-10 font-body">
            Fragmentation, high latency, and poor abstraction layers prevent
            developers from getting their onchain products to market. 1Shot API
            consolidates everything you need into a single, high-performance
            execution layer — from our{" "}
            <Link
              href="/solutions/gas-relayer"
              className="text-[#239aaa] font-semibold hover:underline"
            >
              permissionless gas abstraction relayer
            </Link>{" "}
            and{" "}
            <Link
              href="/solutions/devplatform"
              className="text-[#239aaa] font-semibold hover:underline"
            >
              self-service developer platform
            </Link>{" "}
            to{" "}
            <Link
              href="/solutions/1shot-wallet"
              className="text-[#239aaa] font-semibold hover:underline"
            >
              embedded passkey wallets
            </Link>
            .
          </p>
          <div className="space-y-8">
            {points.map((p) => (
              <div key={p.title} className="flex items-start space-x-5">
                <div className="w-12 h-12 rounded-xl bg-cyan-50 flex items-center justify-center shrink-0 border border-cyan-100">
                  <Icon name={p.icon} className="text-[#239aaa]" />
                </div>
                <div>
                  <h3 className="text-slate-900 font-semibold mb-1 text-lg">
                    {p.title}
                  </h3>
                  <p className="text-slate-500">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <FragmentationDiagram />
      </div>
    </section>
  );
}

type Logo = {
  name: string;
  src: string;
  rotate: string;
  translate: string;
};

const fragmentedLogos: Logo[] = [
  {
    name: "ethers.js",
    src: "/images/logos/problemstatement/ethers-seeklogo.svg",
    rotate: "-rotate-6",
    translate: "translate-y-1",
  },
  {
    name: "Alchemy",
    src: "/images/logos/problemstatement/alchemy.avif",
    rotate: "rotate-3",
    translate: "-translate-y-2",
  },
  {
    name: "Infura",
    src: "/images/logos/problemstatement/infura.jpeg",
    rotate: "-rotate-3",
    translate: "translate-y-2",
  },
  {
    name: "Ankr",
    src: "/images/logos/problemstatement/Ankr-logo.svg",
    rotate: "rotate-6",
    translate: "-translate-y-1",
  },
  {
    name: "Redis",
    src: "/images/logos/problemstatement/redis.svg",
    rotate: "-rotate-2",
    translate: "translate-y-3",
  },
  {
    name: "Etherscan",
    src: "/images/logos/problemstatement/etherscan.svg",
    rotate: "rotate-4",
    translate: "-translate-y-2",
  },
  {
    name: "Google Cloud KMS",
    src: "/images/logos/problemstatement/google-cloud-svgrepo-com.svg",
    rotate: "-rotate-5",
    translate: "translate-y-1",
  },
  {
    name: "Flashbots",
    src: "/images/logos/problemstatement/flashbots_icon.svg",
    rotate: "rotate-2",
    translate: "-translate-y-1",
  },
];

const unifiedFeatures = [
  { icon: "hub", label: "Unified Public or Private Relayer" },
  { icon: "shield_lock", label: "Google KMS Signing" },
  { icon: "language", label: "Multi-chain Read/Writes" },
  { icon: "bolt", label: "MEV Protection" },
];

function FragmentationDiagram() {
  return (
    <div className="relative bg-gradient-to-b from-slate-50 to-white rounded-[2.5rem] p-6 border border-slate-100 shadow-xl shadow-slate-200/50">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[10px] font-label font-bold uppercase tracking-widest text-slate-400">
          Today · Fragmented
        </span>
        <span className="text-[10px] font-label font-bold uppercase tracking-widest text-rose-400">
          Pain
        </span>
      </div>

      <div className="relative rounded-2xl bg-slate-50/70 border border-slate-100 p-5 overflow-hidden">
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full text-slate-300"
          preserveAspectRatio="none"
          viewBox="0 0 400 200"
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 4"
            opacity="0.6"
          >
            <path
              className="problem-dash-flow"
              d="M 40 40 C 120 20, 180 180, 260 60"
            />
            <path
              className="problem-dash-flow"
              style={{ animationDuration: "1.9s" }}
              d="M 60 160 C 160 100, 220 40, 360 140"
            />
            <path
              className="problem-dash-flow"
              style={{ animationDuration: "1.2s" }}
              d="M 20 100 C 140 60, 200 160, 380 90"
            />
            <path
              className="problem-dash-flow"
              style={{
                animationDuration: "2.3s",
                animationDirection: "reverse",
              }}
              d="M 100 30 C 160 120, 280 80, 340 180"
            />
            <path
              className="problem-dash-flow"
              style={{
                animationDuration: "1.6s",
                animationDirection: "reverse",
              }}
              d="M 40 180 C 150 140, 240 20, 360 40"
            />
          </g>
        </svg>

        <div className="relative grid grid-cols-4 gap-2">
          {fragmentedLogos.map((logo) => (
            <div
              key={logo.name}
              className={`problem-logo-float ${logo.rotate} ${logo.translate} bg-white border border-slate-200 rounded-lg px-2 py-2 flex items-center justify-center h-14 shadow-sm`}
              title={logo.name}
            >
              <img
                src={logo.src}
                alt={logo.name}
                width={120}
                height={32}
                loading="lazy"
                decoding="async"
                className="max-h-8 max-w-full object-contain grayscale opacity-70"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="relative flex items-center justify-center my-5">
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="problem-pill-pulse relative bg-white border border-[#239aaa]/30 rounded-full px-4 py-1.5 flex items-center gap-2 shadow-sm">
          <span className="problem-arrow-bob inline-flex">
            <Icon
              name="arrow_downward"
              className="text-[#239aaa] text-[16px] leading-none"
            />
          </span>
          <span className="text-[10px] font-label font-bold uppercase tracking-widest text-[#239aaa]">
            1Shot Fix
          </span>
        </div>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <span className="text-[10px] font-label font-bold uppercase tracking-widest text-slate-400">
          With 1Shot · Unified
        </span>
        <span className="text-[10px] font-label font-bold uppercase tracking-widest text-[#239aaa]">
          One API
        </span>
      </div>

      <div className="problem-reveal relative rounded-2xl bg-white border border-[#239aaa] shadow-lg shadow-cyan-100/60 p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center shadow-sm shrink-0">
            <img
              src="/images/1shot-api-icon.svg"
              alt="1Shot API"
              width={40}
              height={40}
              decoding="async"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-extrabold text-slate-900 leading-tight">
              1Shot API
            </div>
            <div className="text-[11px] text-slate-500 leading-tight">
              Single execution layer · Institutional grade
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {unifiedFeatures.map((f) => (
            <div
              key={f.label}
              className="problem-chip flex items-center gap-2 bg-cyan-50/60 border border-cyan-100 rounded-lg px-3 py-2 cursor-default"
            >
              <span className="problem-chip-icon inline-flex">
                <Icon
                  name={f.icon}
                  className="text-[#239aaa] text-[18px] leading-none"
                />
              </span>
              <span className="text-xs font-bold text-slate-800 leading-tight">
                {f.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
