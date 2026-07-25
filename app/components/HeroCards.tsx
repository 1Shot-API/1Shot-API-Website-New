import { Icon } from "./Icon";

type Token = {
  symbol: string;
  logo: string;
  balance: string;
};

const tokens: Token[] = [
  {
    symbol: "ETH",
    logo: "/images/logos/networks/ethereum-eth-logo.png",
    balance: "0.000346 ETH",
  },
  {
    symbol: "USDC",
    logo: "/images/logos/tokens/CircleUSDC.svg",
    balance: "67.42 USDC",
  },
  {
    symbol: "USDG",
    logo: "/images/logos/tokens/GlobalDollarUSDG.svg",
    balance: "47.30 USDG",
  },
  {
    symbol: "USDT",
    logo: "/images/logos/tokens/tetherUSD.svg",
    balance: "20.65 USDT",
  },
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
  {
    name: "Slow",
    icon: "electric_scooter",
    duration: "1 min",
    gwei: "0.90 Gwei",
    cost: "0.000031 ETH",
    usd: "0.07 USDC",
  },
  {
    name: "Average",
    icon: "directions_car",
    duration: "30 sec",
    gwei: "1.49 Gwei",
    cost: "0.000051 ETH",
    usd: "0.12 USDC",
  },
  {
    name: "Fast",
    icon: "rocket_launch",
    duration: "15 sec",
    gwei: "2.69 Gwei",
    cost: "0.000093 ETH",
    usd: "0.21 USDC",
  },
];

export function NetworkFeeCard() {
  const selectedToken = "USDC";
  const selectedSpeed = "Average";

  return (
    <div className="relative w-full max-w-[440px] bg-white rounded-[2rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] border border-[#239aaa] p-7">
      <div className="flex items-center justify-between mb-7">
        <h3 className="text-lg font-semibold text-slate-900 font-headline">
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

export function PermissionsCard({ compact = false }: { compact?: boolean }) {
  const shell = compact
    ? "relative w-full max-w-[280px] bg-white rounded-2xl shadow-[0_12px_40px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5 border border-[#239aaa] p-3.5 sm:p-4"
    : "relative w-full max-w-[440px] bg-white rounded-[2rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] border border-[#239aaa] p-7";
  const rowText = compact ? "text-[11px]" : "text-sm";
  const headerMb = compact ? "mb-3" : "mb-6";
  const sectionGap = compact ? "gap-2" : "gap-3";
  const dividerMy = compact ? "my-3" : "my-5";
  const titleText = compact ? "text-xs" : "text-base";
  const revokeText = compact ? "text-[11px]" : "text-sm";
  const accountIconSize = compact ? "w-5 h-5" : "w-6 h-6";
  const accountIconGlyph = compact ? "text-[14px]" : "text-[16px]";
  const copyIconSize = compact ? "text-[12px]" : "text-[14px]";
  const networkIconSize = compact ? "w-4 h-4" : "w-5 h-5";
  const networkLabel = compact ? "text-[11px]" : "text-sm";

  return (
    <div className={shell}>
      <div className={`flex items-center justify-between ${headerMb}`}>
        <div className="min-w-0">
          <div className="text-[10px] font-label font-bold uppercase tracking-widest text-[#239aaa] mb-0.5 sm:mb-1">
            EIP-7715 Permission
          </div>
          <h3
            className={`${titleText} font-semibold text-slate-900 font-headline truncate`}
          >
            wallet.1shotapi.com
          </h3>
        </div>
        <button
          type="button"
          className={`${revokeText} font-bold text-rose-500 hover:text-rose-600 transition-colors shrink-0 ml-2`}
        >
          Revoke
        </button>
      </div>

      <div className={`flex flex-col ${sectionGap}`}>
        {permissionSummary.map((f) => (
          <div
            key={f.label}
            className={`flex items-center justify-between ${rowText}`}
          >
            <span className="text-slate-500">{f.label}</span>
            <span className="font-bold text-slate-900">{f.value}</span>
          </div>
        ))}

        <div className={`flex items-center justify-between ${rowText}`}>
          <span className="text-slate-500 shrink-0">Account</span>
          <div className="flex items-center gap-1.5 min-w-0">
            <div
              className={`${accountIconSize} rounded-md bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-sm shrink-0`}
            >
              <Icon
                name="play_arrow"
                className={`text-white ${accountIconGlyph} leading-none`}
              />
            </div>
            <span className="font-bold text-slate-900 truncate">
              Alice&apos;s Wallet
            </span>
            {!compact && (
              <Icon
                name="content_copy"
                className={`text-slate-400 ${copyIconSize}`}
              />
            )}
          </div>
        </div>
      </div>

      {!compact && (
        <>
          <div className={`${dividerMy} border-t border-slate-100`} />

          <div className={`flex flex-col ${sectionGap}`}>
            <div
              className={`flex items-start justify-between ${rowText} gap-6`}
            >
              <span className="text-slate-500 shrink-0">Justification</span>
              <span className="font-medium text-slate-700 text-right leading-snug">
                ClawdBot stablecoin budget
              </span>
            </div>

            <div className={`flex items-center justify-between ${rowText}`}>
              <span className="text-slate-500 shrink-0">Networks</span>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <div
                    className={`${networkIconSize} rounded-full bg-slate-50 flex items-center justify-center overflow-hidden shrink-0`}
                  >
                    <img
                      alt="Ethereum logo"
                      src="/images/logos/networks/ethereum-eth-logo.png"
                      width={20}
                      height={20}
                      loading="lazy"
                      decoding="async"
                      className={`${networkIconSize} object-contain`}
                    />
                  </div>
                  <span className={`font-bold text-slate-900 ${networkLabel}`}>
                    Ethereum
                  </span>
                </div>
                <span className="text-slate-300">·</span>
                <div className="flex items-center gap-1.5">
                  <div
                    className={`${networkIconSize} rounded-full bg-slate-50 flex items-center justify-center overflow-hidden shrink-0`}
                  >
                    <img
                      alt="Arc logo"
                      src="/images/logos/networks/arc-network.jpg"
                      width={20}
                      height={20}
                      loading="lazy"
                      decoding="async"
                      className={`${networkIconSize} object-cover`}
                    />
                  </div>
                  <span className={`font-bold text-slate-900 ${networkLabel}`}>
                    Arc
                  </span>
                </div>
              </div>
            </div>

            {permissionDetails.map((f) => (
              <div
                key={f.label}
                className={`flex items-center justify-between ${rowText}`}
              >
                <span className="text-slate-500">{f.label}</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {f.value}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function SendMoneyCard() {
  return (
    <div className="relative w-full max-w-[440px] bg-white rounded-[2rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] border border-slate-200 p-7">
      <div className="flex items-center justify-between pb-5 mb-5 border-b border-slate-100">
        <h3 className="text-xl font-semibold text-slate-900 font-headline">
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
          <span className="font-extrabold text-lg text-slate-900">Charlie</span>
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
