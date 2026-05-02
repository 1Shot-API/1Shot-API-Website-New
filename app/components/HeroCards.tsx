import { Icon } from "./Icon";

type Token = {
  symbol: string;
  logo: string;
  balance: string;
};

const tokens: Token[] = [
  { symbol: "ETH", logo: "/images/logos/networks/ethereum-eth-logo.png", balance: "0.000346 ETH" },
  { symbol: "USDT", logo: "/images/logos/tokens/tetherUSD.svg", balance: "20.65 USDT" },
  { symbol: "USDG", logo: "/images/logos/tokens/GlobalDollarUSDG.svg", balance: "47.30 USDG" },
  { symbol: "USDC", logo: "/images/logos/tokens/CircleUSDC.svg", balance: "67.42 USDC" },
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

export function NetworkFeeCard() {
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
                    width={36}
                    height={36}
                    loading="lazy"
                    decoding="async"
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
                  <div className="hidden sm:block text-xs text-slate-500 leading-tight mt-0.5">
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

export function PermissionsCard() {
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
            <span className="font-bold text-slate-900">Alice&apos;s Wallet</span>
            <Icon name="content_copy" className="text-slate-400 text-[14px]" />
          </div>
        </div>
      </div>

      <div className="my-5 border-t border-slate-100" />

      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between text-sm gap-6">
          <span className="text-slate-500 shrink-0">Justification</span>
          <span className="font-medium text-slate-700 text-right">
            ClawdBot stablecoin budget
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
                  width={20}
                  height={20}
                  loading="lazy"
                  decoding="async"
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
                  width={20}
                  height={20}
                  loading="lazy"
                  decoding="async"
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

export function SendMoneyCard() {
  return (
    <div className="relative w-full max-w-[440px] bg-white rounded-[2rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] border border-slate-200 p-7">
      <div className="flex items-center justify-between pb-5 mb-5 border-b border-slate-100">
        <h3 className="text-xl font-extrabold text-slate-900 font-headline">
          Send Money
        </h3>
        <button
          type="button"
          aria-label="Close"
          className="w-8 h-8 flex items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 transition-colors"
        >
          <Icon name="close" className="text-xl" />
        </button>
      </div>

      <div className="rounded-2xl bg-slate-50 p-4 mb-3">
        <div className="text-sm text-slate-500 mb-2">Sending $25.00 to</div>
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#239aaa] to-[#1d7f8d] flex items-center justify-center text-white font-extrabold text-lg shrink-0 shadow-sm">
            C
          </div>
          <span className="font-extrabold text-lg text-slate-900">
            Charlie
          </span>
        </div>
      </div>

      <button
        type="button"
        className="w-full rounded-full border border-slate-300 py-2 text-slate-900 font-semibold hover:bg-slate-50 transition-colors mb-5"
      >
        Change User
      </button>

      <div className="mb-4">
        <div className="text-sm text-slate-700 mb-1.5 font-medium">To</div>
        <div className="w-full rounded-full bg-slate-50 border border-slate-200 px-4 py-2.5 text-slate-900 text-sm">
          Charlie
        </div>
      </div>

      <div className="mb-4">
        <div className="text-sm text-slate-700 mb-1.5 font-medium">
          Amount (USD)
        </div>
        <div className="w-full rounded-full bg-white border border-slate-200 px-4 py-2.5 text-slate-900 text-sm">
          25
        </div>
      </div>

      <div className="mb-6">
        <div className="text-sm text-slate-700 mb-1.5 font-medium">Memo</div>
        <div className="w-full rounded-full bg-white border-2 border-slate-400 px-4 py-2.5 text-slate-900 text-sm flex items-center">
          <span>Jinsho</span>
          <span
            aria-hidden
            className="ml-0.5 inline-block w-0.5 h-4 bg-[#239aaa] animate-pulse"
          />
        </div>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          className="rounded-full bg-[#239aaa] px-10 py-2.5 text-white font-semibold hover:bg-[#1d7f8d] transition-colors"
        >
          Send Funds
        </button>
      </div>
    </div>
  );
}

export function CardShuffle() {
  return (
    <div className="shuffle-group relative grid place-items-center w-full [perspective:1200px]">
      <div className="shuffle-card-back col-start-1 row-start-1 w-full flex justify-center">
        <NetworkFeeCard />
      </div>
      <div className="shuffle-card-front col-start-1 row-start-1 w-full flex justify-center">
        <PermissionsCard />
      </div>
    </div>
  );
}
