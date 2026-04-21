import { Icon } from "./Icon";

type Token = {
  symbol: string;
  logo: string;
  balance: string;
};

const tokens: Token[] = [
  { symbol: "ETH", logo: "/images/logos/networks/ethereum-eth-logo.png", balance: "0.000346 ETH" },
  { symbol: "USDT", logo: "/images/logos/tetherUSD.svg", balance: "20.65 USDT" },
  { symbol: "USDG", logo: "/images/logos/GlobalDollarUSDG.svg", balance: "47.30 USDG" },
  { symbol: "USDC", logo: "/images/logos/CircleUSDC.svg", balance: "67.42 USDC" },
];

type Speed = {
  name: string;
  icon: string;
  duration: string;
  gwei: string;
  cost: string;
  usd: string;
};

const speeds: Speed[] = [
  { name: "Slow", icon: "electric_scooter", duration: "1 min", gwei: "0.90 Gwei", cost: "0.000031 ETH", usd: "0.07 USDT" },
  { name: "Average", icon: "directions_car", duration: "30 sec", gwei: "1.49 Gwei", cost: "0.000051 ETH", usd: "0.12 USDT" },
  { name: "Fast", icon: "rocket_launch", duration: "15 sec", gwei: "2.69 Gwei", cost: "0.000093 ETH", usd: "0.21 USDT" },
];

function NetworkFeeCard() {
  const selectedToken = "USDT";
  const selectedSpeed = "Average";

  return (
    <div className="relative w-full max-w-[440px] bg-white rounded-[2rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] border border-[#239aaa] p-7">
      <div className="flex items-center justify-between mb-7">
        <h3 className="text-lg font-extrabold text-slate-900 font-headline">
          Network fee
        </h3>
        <button
          type="button"
          aria-label="Close"
          className="w-8 h-8 flex items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 transition-colors"
        >
          <Icon name="close" className="text-xl" />
        </button>
      </div>

      <div className="mb-6">
        <div className="text-xs text-slate-400 mb-3 font-body">Pay with</div>
        <div className="flex flex-col gap-2">
          {tokens.map((t) => {
            const isSelected = t.symbol === selectedToken;
            return (
              <div
                key={t.symbol}
                className={`flex items-center gap-3 p-3 rounded-xl border transition-colors ${
                  isSelected
                    ? "border-slate-900 bg-white"
                    : "border-slate-100 bg-white hover:border-slate-200"
                }`}
              >
                <div className="w-9 h-9 rounded-full overflow-hidden flex items-center justify-center bg-slate-50 shrink-0">
                  <img
                    alt={`${t.symbol} logo`}
                    src={t.logo}
                    className="w-9 h-9 object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-slate-900 leading-tight">
                    {t.symbol}
                  </div>
                  <div className="text-xs text-slate-500 leading-tight mt-0.5">
                    Balance: {t.balance}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <div className="text-xs text-slate-400 mb-3 font-body">
          Network speed
        </div>
        <div className="flex flex-col gap-2">
          {speeds.map((s) => {
            const isSelected = s.name === selectedSpeed;
            return (
              <div
                key={s.name}
                className={`flex items-center gap-3 p-3 rounded-xl border transition-colors ${
                  isSelected
                    ? "border-slate-900 bg-white"
                    : "border-slate-100 bg-white hover:border-slate-200"
                }`}
              >
                <div className="w-9 h-9 flex items-center justify-center shrink-0">
                  <Icon name={s.icon} className="text-slate-900 text-[26px]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-slate-900 leading-tight">
                    {s.name}
                  </div>
                  <div className="text-xs text-slate-500 leading-tight mt-0.5">
                    {s.gwei}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-slate-900 leading-tight">
                    {s.duration}
                  </div>
                  <div className="text-xs text-slate-500 leading-tight mt-0.5">
                    {s.cost}≈ {s.usd}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

type PermissionField = {
  label: string;
  value: string;
};

const permissionSummary: PermissionField[] = [
  { label: "Amount", value: "25.00 USDC" },
  { label: "Transfer window", value: "Daily" },
];

const permissionDetails: PermissionField[] = [
  { label: "Start date", value: "04/20/2026 14:00" },
  { label: "Expiration date", value: "06/07/2026 15:00" },
];

function PermissionsCard() {
  return (
    <div className="relative w-full max-w-[440px] bg-white rounded-[2rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] border border-[#239aaa] p-7">
      <div className="flex items-center justify-between mb-6">
        <div className="min-w-0">
          <div className="text-[10px] font-label font-bold uppercase tracking-widest text-[#239aaa] mb-1">
            EIP-7715 Permission
          </div>
          <h3 className="text-base font-extrabold text-slate-900 font-headline truncate">
            relayer.1shotapi.com
          </h3>
        </div>
        <button
          type="button"
          className="text-sm font-bold text-rose-500 hover:text-rose-600 transition-colors"
        >
          Revoke
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {permissionSummary.map((f) => (
          <div
            key={f.label}
            className="flex items-center justify-between text-sm"
          >
            <span className="text-slate-500">{f.label}</span>
            <span className="font-bold text-slate-900">{f.value}</span>
          </div>
        ))}

        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">Account</span>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-sm">
              <Icon
                name="play_arrow"
                className="text-white text-[16px] leading-none"
              />
            </div>
            <span className="font-bold text-slate-900">Alice's Wallet</span>
            <Icon name="content_copy" className="text-slate-400 text-[14px]" />
          </div>
        </div>
      </div>

      <div className="my-5 border-t border-slate-100" />

      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between text-sm gap-6">
          <span className="text-slate-500 shrink-0">Justification</span>
          <span className="font-medium text-slate-700 text-right">
            ChatGPT stablecoin budget
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">Networks</span>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <div className="w-5 h-5 rounded-full bg-slate-50 flex items-center justify-center overflow-hidden">
                <img
                  alt="Ethereum logo"
                  src="/images/logos/networks/ethereum-eth-logo.png"
                  className="w-5 h-5 object-contain"
                />
              </div>
              <span className="font-bold text-slate-900">Ethereum</span>
            </div>
            <span className="text-slate-300">·</span>
            <div className="flex items-center gap-1.5">
              <div className="w-5 h-5 rounded-full bg-slate-50 flex items-center justify-center overflow-hidden">
                <img
                  alt="BSC logo"
                  src="/images/logos/networks/binance-logo.png"
                  className="w-5 h-5 object-contain"
                />
              </div>
              <span className="font-bold text-slate-900">BSC</span>
            </div>
          </div>
        </div>

        {permissionDetails.map((f) => (
          <div
            key={f.label}
            className="flex items-center justify-between text-sm"
          >
            <span className="text-slate-500">{f.label}</span>
            <span className="font-bold text-slate-900 tabular-nums">
              {f.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CardShuffle() {
  return (
    <div className="relative group grid place-items-center w-full [perspective:1200px]">
      <div className="col-start-1 row-start-1 w-full flex justify-center z-10 transition-all duration-500 ease-out translate-x-[1.8rem] translate-y-[2.4rem] rotate-3 group-hover:-translate-x-[15%] group-hover:translate-y-0 group-hover:-rotate-[15deg] group-hover:z-20">
        <NetworkFeeCard />
      </div>
      <div className="col-start-1 row-start-1 w-full flex justify-center z-20 transition-all duration-500 ease-out -translate-x-[15%] -rotate-[15deg] group-hover:translate-x-[1.8rem] group-hover:translate-y-[2.4rem] group-hover:rotate-3 group-hover:z-10">
        <PermissionsCard />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center px-8 max-w-7xl mx-auto hero-gradient">
      <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
        <div className="z-10">
          <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.05] text-slate-900 mb-8 font-headline">
            Smart Tools for <br />
            <span className="text-gradient">Smart Money</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-lg mb-12 leading-relaxed font-body">
            The ultimate high-performance Web3 API for autonomous agents and
            intelligent wallets. Build institutional-grade Web3 products in a
            single shot.
          </p>
          <div className="flex flex-wrap gap-5">
            <button
              type="button"
              className="bg-[#239aaa] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-cyan-200 hover:bg-[#1d7f8d] hover:-translate-y-0.5 transition-all"
            >
              Get Started
            </button>
            <button
              type="button"
              className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all"
            >
              View Docs
            </button>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <CardShuffle />
        </div>
      </div>
    </section>
  );
}
