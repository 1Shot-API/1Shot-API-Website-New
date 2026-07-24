import Link from "next/link";
import { Icon } from "./Icon";

export function ProblemSolution() {
  return (
    <section className="py-24 md:py-32 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 tracking-tight leading-tight mb-8">
              Web3 Infrastructure Doesn&rsquo;t Need to Be{" "}
              <span className="text-[#6c77fb]">Complicated</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed font-body">
              1Shot API consolidated everything you need into a single,
              high-performance execution layer.
            </p>
          </div>
          <FragmentationDiagram />
        </div>

        <div className="problem-reveal mt-16 md:mt-20 grid gap-4 md:gap-5 sm:grid-cols-3">
          {quickLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className="group flex min-h-[180px] flex-col overflow-hidden rounded-2xl border border-[#239aaa] bg-[#eef8f9] px-6 py-7 sm:px-8 sm:py-8 transition-transform hover:-translate-y-1"
            >
              <h3 className="flex items-center gap-2 font-headline text-xl font-semibold text-slate-900 mb-2">
                {link.title}
                <Icon
                  name="arrow_forward"
                  className="text-[20px] leading-none text-[#239aaa] -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                />
              </h3>
              <p className="text-slate-600 text-sm md:text-[15px] leading-relaxed max-w-md">
                {link.body}
              </p>
            </Link>
          ))}
        </div>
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

type QuickLink = {
  id: "wallet" | "gas" | "platform";
  href: string;
  title: string;
  body: string;
};

const quickLinks: QuickLink[] = [
  {
    id: "wallet",
    href: "/solutions/1shot-wallet",
    title: "Embedded Wallets",
    body: "Non-custodial passkey accounts inside your product.",
  },
  {
    id: "gas",
    href: "/solutions/gas-relayer",
    title: "Gas Abstraction",
    body: "Sponsored transactions on any supported EVM chain.",
  },
  {
    id: "platform",
    href: "/solutions/devplatform",
    title: "Dev Platform",
    body: "Server wallets and contract endpoints on demand.",
  },
];

function FragmentationDiagram() {
  return (
    <div className="relative bg-gradient-to-b from-slate-50 to-white rounded-[2.5rem] p-6 border border-[#6657E8] shadow-xl shadow-slate-200/50">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[10px] font-label font-bold uppercase tracking-widest text-slate-400">
          Today · Fragmented
        </span>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-slate-100 p-5 bg-gradient-to-br from-[#6c77fb]/20 via-[#6c77fb]/8 to-[#ecebff]/30">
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

    </div>
  );
}
