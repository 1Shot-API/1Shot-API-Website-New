const SLATE = "#64748b";
const AMBER = "#d97706";
const TEAL = "#239aaa";

function Arrow({
  id,
  color,
  d,
}: {
  id: string;
  color: string;
  d: string;
}) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      markerEnd={`url(#${id})`}
    />
  );
}

function Node({
  x,
  y,
  w,
  h,
  label,
  sublabel,
  tone = "neutral",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sublabel?: string;
  tone?: "neutral" | "warning" | "accent";
}) {
  const styles = {
    neutral: {
      fill: "#ffffff",
      stroke: "#cbd5e1",
      label: "#0f172a",
      sub: "#64748b",
    },
    warning: {
      fill: "#fffbeb",
      stroke: "#f59e0b",
      label: "#0f172a",
      sub: "#92400e",
    },
    accent: {
      fill: "#eef8f9",
      stroke: "#239aaa",
      label: "#0f172a",
      sub: "#1d7f8d",
    },
  }[tone];

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="12"
        fill={styles.fill}
        stroke={styles.stroke}
        strokeWidth="1.5"
      />
      <text
        x={x + w / 2}
        y={y + (sublabel ? h / 2 - 4 : h / 2 + 5)}
        textAnchor="middle"
        fill={styles.label}
        fontSize="13"
        fontWeight="600"
      >
        {label}
      </text>
      {sublabel ? (
        <text
          x={x + w / 2}
          y={y + h / 2 + 14}
          textAnchor="middle"
          fill={styles.sub}
          fontSize="10.5"
        >
          {sublabel}
        </text>
      ) : null}
    </g>
  );
}

export function EmbeddedWalletControlComparisonDiagram() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="grid gap-0 border-b border-slate-100 md:grid-cols-2">
        <div className="border-b border-slate-100 bg-amber-50/70 px-4 py-3 md:border-b-0 md:border-r">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-800">
            Provider-dependent access
          </p>
        </div>
        <div className="bg-[#eef8f9] px-4 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1d7f8d]">
            User-controlled access
          </p>
        </div>
      </div>

      <div className="overflow-x-auto px-3 py-4 sm:px-5 sm:py-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <svg
          className="h-auto w-full min-w-[680px]"
          viewBox="0 0 760 430"
          role="img"
          aria-labelledby="wallet-control-title wallet-control-desc"
        >
          <title id="wallet-control-title">
            Two embedded wallet architecture models
          </title>
          <desc id="wallet-control-desc">
            On the left, the user, application, proprietary signing provider,
            and blockchain form a dependent chain. On the right, a user-controlled
            wallet connects independently to applications and blockchain
            infrastructure.
          </desc>

          <defs>
            <marker
              id="ewcc-arrow-slate"
              markerWidth="9"
              markerHeight="9"
              refX="7.5"
              refY="4.5"
              orient="auto"
            >
              <path d="M0 0 L9 4.5 L0 9 z" fill={SLATE} />
            </marker>
            <marker
              id="ewcc-arrow-amber"
              markerWidth="9"
              markerHeight="9"
              refX="7.5"
              refY="4.5"
              orient="auto"
            >
              <path d="M0 0 L9 4.5 L0 9 z" fill={AMBER} />
            </marker>
            <marker
              id="ewcc-arrow-teal"
              markerWidth="9"
              markerHeight="9"
              refX="7.5"
              refY="4.5"
              orient="auto"
            >
              <path d="M0 0 L9 4.5 L0 9 z" fill={TEAL} />
            </marker>
          </defs>

          <rect
            x="16"
            y="16"
            width="348"
            height="360"
            rx="16"
            fill="#fffbeb"
            stroke="#fde68a"
            strokeWidth="1.5"
            strokeDasharray="7 6"
          />
          <rect
            x="396"
            y="16"
            width="348"
            height="360"
            rx="16"
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeWidth="1.5"
            strokeDasharray="7 6"
          />

          <Node x={92} y={40} w={196} h={52} label="User" />
          <Arrow
            id="ewcc-arrow-slate"
            color={SLATE}
            d="M190 92 V118"
          />
          <Node
            x={72}
            y={120}
            w={236}
            h={56}
            label="Your application"
            sublabel="Embedded wallet UI"
          />
          <Arrow
            id="ewcc-arrow-amber"
            color={AMBER}
            d="M190 176 V202"
          />
          <Node
            x={52}
            y={204}
            w={276}
            h={56}
            label="Proprietary signing provider"
            sublabel="Cloud-hosted authorization"
            tone="warning"
          />
          <Arrow
            id="ewcc-arrow-amber"
            color={AMBER}
            d="M190 260 V286"
          />
          <Node
            x={72}
            y={288}
            w={236}
            h={56}
            label="Blockchain"
            sublabel="Access requires the provider"
            tone="warning"
          />

          <Node
            x={452}
            y={148}
            w={236}
            h={64}
            label="User-controlled wallet"
            sublabel="Keys derived on the user's device"
            tone="accent"
          />
          <Node
            x={452}
            y={40}
            w={236}
            h={52}
            label="Compatible applications"
          />
          <Node
            x={452}
            y={268}
            w={236}
            h={56}
            label="Blockchain infrastructure"
            sublabel="Same address and assets"
            tone="accent"
          />

          <Arrow
            id="ewcc-arrow-teal"
            color={TEAL}
            d="M570 148 V92"
          />
          <Arrow
            id="ewcc-arrow-teal"
            color={TEAL}
            d="M570 212 V268"
          />

          <text
            x={190}
            y={392}
            textAnchor="middle"
            fill="#92400e"
            fontSize="11.5"
            fontWeight="600"
          >
            Every signature depends on the provider
          </text>
          <text
            x={570}
            y={392}
            textAnchor="middle"
            fill="#1d7f8d"
            fontSize="11.5"
            fontWeight="600"
          >
            Wallet connects without the original app or vendor
          </text>
        </svg>
      </div>

      <figcaption className="border-t border-slate-100 bg-slate-50 px-4 py-3 text-center text-xs leading-relaxed text-slate-600 sm:px-5">
        Embedded UX does not require provider-dependent access.
      </figcaption>
    </figure>
  );
}
