const SLATE_LINE = "#64748b";
const AMBER_LINE = "#d97706";

function StepBadge({ x, y, step }: { x: number; y: number; step: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="10.5" fill="#ffffff" />
      <circle cx={x} cy={y} r="9.5" fill="#239aaa" />
      <text
        x={x}
        y={y + 3.6}
        textAnchor="middle"
        fill="#ffffff"
        fontSize="10.5"
        fontWeight="700"
      >
        {step}
      </text>
    </g>
  );
}

export function TraditionalEmbeddedWalletDiagram() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 px-4 py-3 sm:px-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
          Traditional embedded wallet architecture
        </p>
        <span className="hidden shrink-0 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-amber-700 sm:inline">
          Provider-held keys
        </span>
      </div>

      <div className="overflow-x-auto px-3 py-4 sm:px-5 sm:py-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <svg
          className="h-auto w-full min-w-[620px]"
          viewBox="0 0 780 570"
          role="img"
          aria-labelledby="traditional-wallet-title traditional-wallet-desc"
        >
          <title id="traditional-wallet-title">
            Traditional embedded wallet control and key flow
          </title>
          <desc id="traditional-wallet-desc">
            A user logs into your site frontend. Your backend serves the app and
            embedded wallet UI, then forwards authentication tokens and
            signature requests to a third-party embedded wallet vendor. The
            vendor requests signing from cloud TPM, MPC, or PKI infrastructure,
            which is where the private keys are created and held.
          </desc>

          <defs>
            <marker
              id="tw-arrow-slate"
              markerWidth="9"
              markerHeight="9"
              refX="7.5"
              refY="4.5"
              orient="auto"
            >
              <path d="M0 0 L9 4.5 L0 9 z" fill={SLATE_LINE} />
            </marker>
            <marker
              id="tw-arrow-amber"
              markerWidth="9"
              markerHeight="9"
              refX="7.5"
              refY="4.5"
              orient="auto"
            >
              <path d="M0 0 L9 4.5 L0 9 z" fill={AMBER_LINE} />
            </marker>
            <filter
              id="tw-shadow"
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
            >
              <feDropShadow
                dx="0"
                dy="1"
                stdDeviation="1.5"
                floodColor="#0f172a"
                floodOpacity="0.08"
              />
            </filter>
          </defs>

          {/* Zones */}
          <rect
            x="24"
            y="112"
            width="356"
            height="300"
            rx="18"
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeWidth="1.5"
            strokeDasharray="7 6"
          />
          <text
            x="46"
            y="137"
            fill="#64748b"
            fontSize="10"
            fontWeight="700"
            letterSpacing="1.4"
          >
            YOUR PRODUCT
          </text>

          <rect
            x="432"
            y="272"
            width="324"
            height="278"
            rx="18"
            fill="#fffbeb"
            stroke="#f59e0b"
            strokeWidth="1.5"
            strokeDasharray="7 6"
          />
          <text
            x="454"
            y="293"
            fill="#b45309"
            fontSize="9"
            fontWeight="700"
            letterSpacing="0.8"
          >
            <tspan x="454" dy="0">
              Third-party signing
            </tspan>
            <tspan x="454" dy="11">
              infrastructure
            </tspan>
          </text>

          {/* User */}
          <rect
            x="132"
            y="24"
            width="140"
            height="54"
            rx="14"
            fill="#ffffff"
            stroke="#cbd5e1"
            strokeWidth="1.5"
            filter="url(#tw-shadow)"
          />
          <circle cx="180" cy="44" r="5.5" fill="#94a3b8" />
          <path
            d="M172 60 a8.5 8 0 0 1 16 0"
            fill="#94a3b8"
          />
          <text
            x="196"
            y="57"
            fill="#0f172a"
            fontSize="16"
            fontWeight="600"
          >
            User
          </text>

          {/* 1. User -> frontend */}
          <path
            d="M202 78 V150"
            fill="none"
            stroke={SLATE_LINE}
            strokeWidth="1.5"
            strokeLinecap="round"
            markerEnd="url(#tw-arrow-slate)"
          />
          <StepBadge x={202} y={126} step={1} />
          <text
            x={220}
            y={130}
            fill="#475569"
            fontSize="11.5"
            fontWeight="600"
          >
            Login / authenticate
          </text>

          {/* Frontend */}
          <rect
            x="52"
            y="158"
            width="300"
            height="78"
            rx="14"
            fill="#f1fafb"
            stroke="#239aaa"
            strokeWidth="1.5"
            filter="url(#tw-shadow)"
          />
          <text
            x="202"
            y="191"
            textAnchor="middle"
            fill="#0f172a"
            fontSize="16.5"
            fontWeight="600"
          >
            Your site frontend
          </text>
          <text
            x="202"
            y="212"
            textAnchor="middle"
            fill="#5b7d84"
            fontSize="12"
          >
            App UI + embedded wallet iframe
          </text>

          {/* 2. Backend -> frontend */}
          <path
            d="M110 316 V244"
            fill="none"
            stroke={SLATE_LINE}
            strokeWidth="1.5"
            strokeLinecap="round"
            markerEnd="url(#tw-arrow-slate)"
          />
          <StepBadge x={110} y={280} step={2} />
          <text
            x={128}
            y={284}
            fill="#475569"
            fontSize="11.5"
            fontWeight="600"
          >
            Serves app + wallet
          </text>

          {/* Backend */}
          <rect
            x="52"
            y="316"
            width="300"
            height="78"
            rx="14"
            fill="#ffffff"
            stroke="#cbd5e1"
            strokeWidth="1.5"
            filter="url(#tw-shadow)"
          />
          <text
            x="202"
            y="350"
            textAnchor="middle"
            fill="#0f172a"
            fontSize="16"
            fontWeight="600"
          >
            Your site backend
          </text>
          <text
            x="202"
            y="371"
            textAnchor="middle"
            fill="#64748b"
            fontSize="11.5"
          >
            Holds the user auth session
          </text>

          {/* 3. Backend -> vendor */}
          <path
            d="M352 355 H452"
            fill="none"
            stroke={AMBER_LINE}
            strokeWidth="1.5"
            strokeLinecap="round"
            markerEnd="url(#tw-arrow-amber)"
          />
          <rect
            x="345"
            y="312"
            width="114"
            height="32"
            rx="8"
            fill="#fff7ed"
            stroke="#fcd34d"
            strokeWidth="1"
          />
          <text
            x={402}
            y={326}
            textAnchor="middle"
            fill="#92400e"
            fontSize="10.5"
            fontWeight="600"
          >
            Auth token +
          </text>
          <text
            x={402}
            y={338}
            textAnchor="middle"
            fill="#92400e"
            fontSize="10.5"
            fontWeight="600"
          >
            signature request
          </text>
          <StepBadge x={402} y={355} step={3} />

          {/* Vendor */}
          <rect
            x="460"
            y="316"
            width="268"
            height="78"
            rx="14"
            fill="#ffffff"
            stroke="#fcd34d"
            strokeWidth="1.5"
            filter="url(#tw-shadow)"
          />
          <text
            x="594"
            y="350"
            textAnchor="middle"
            fill="#0f172a"
            fontSize="16"
            fontWeight="600"
          >
            Embedded wallet vendor
          </text>
          <text
            x="594"
            y="371"
            textAnchor="middle"
            fill="#64748b"
            fontSize="11.5"
          >
            Bills per wallet + per signature
          </text>

          {/* 4. Vendor -> cloud keys */}
          <path
            d="M594 394 V432"
            fill="none"
            stroke={AMBER_LINE}
            strokeWidth="1.5"
            strokeLinecap="round"
            markerEnd="url(#tw-arrow-amber)"
          />
          <StepBadge x={594} y={413} step={4} />
          <text
            x={578}
            y={417}
            textAnchor="end"
            fill="#92400e"
            fontSize="11"
            fontWeight="600"
          >
            Request signing
          </text>

          {/* Cloud key infrastructure */}
          <rect
            x="460"
            y="436"
            width="268"
            height="86"
            rx="14"
            fill="#fef3c7"
            stroke="#f59e0b"
            strokeWidth="2"
            filter="url(#tw-shadow)"
          />
          <rect
            x="520"
            y="424"
            width="153"
            height="24"
            rx="12"
            fill="#b45309"
          />
          <rect x="534" y="433" width="11" height="8" rx="1.5" fill="#ffffff" />
          <path
            d="M536.5 433 V430.5 a2.5 2.5 0 0 1 5 0 V433"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.5"
          />
          <text
            x="551"
            y="440"
            fill="#ffffff"
            fontSize="10"
            fontWeight="700"
            letterSpacing="1.2"
          >
            KEYS LIVE HERE
          </text>
          <text
            x="594"
            y="480"
            textAnchor="middle"
            fill="#0f172a"
            fontSize="15"
            fontWeight="600"
          >
            Cloud TPM / MPC / PKI
          </text>
          <text
            x="594"
            y="501"
            textAnchor="middle"
            fill="#92400e"
            fontSize="11.5"
          >
            Keys created, held, and used here
          </text>

          {/* Takeaway */}
          <rect
            x="24"
            y="436"
            width="356"
            height="86"
            rx="14"
            fill="#f8fafc"
            stroke="#e2e8f0"
            strokeWidth="1.5"
          />
          <text
            x="48"
            y="463"
            fill="#64748b"
            fontSize="10"
            fontWeight="700"
            letterSpacing="1.4"
          >
            THE TRUST SPLIT
          </text>
          <text x="48" y="485" fill="#0f172a" fontSize="12.5" fontWeight="600">
            You authenticate the user.
          </text>
          <text x="48" y="505" fill="#b45309" fontSize="12.5" fontWeight="600">
            The vendor authorizes the transaction.
          </text>
        </svg>
      </div>

      <figcaption className="border-t border-slate-100 bg-slate-50 px-4 py-3 text-center text-xs leading-relaxed text-slate-600 sm:px-5">
        Users authenticate in your app via the embedded wallet provider&apos;s
        SSO. Signing requests are relayed to cloud signing infrastructure based
        on the user&apos;s scope.
      </figcaption>
    </figure>
  );
}
