type TerminalLine = {
  text: string;
  tone?: "comment" | "keyword" | "string" | "dim";
};

const OWS_PROXY_LINES: TerminalLine[] = [
  {
    text: 'import { OWSProxy } from "@1shotapi/ows-provider";',
    tone: "keyword",
  },
  { text: "" },
  {
    text: "// No dev accounts or API key, just use the wallet iframe",
    tone: "comment",
  },
  {
    text: 'const WALLET_URL = "https://wallet.1shotapi.com/";',
    tone: "string",
  },
  { text: "" },
  { text: "const container = document.getElementById(", tone: "dim" },
  { text: '  "wallet-container"', tone: "string" },
  { text: ")!;", tone: "dim" },
  { text: "const proxy = await OWSProxy.create(", tone: "keyword" },
  { text: "  container,", tone: "dim" },
  { text: "  WALLET_URL,", tone: "dim" },
  { text: ");", tone: "dim" },
  { text: "" },
  { text: "// Optional theming", tone: "comment" },
  { text: 'await proxy.rpc("setStyle", {', tone: "keyword" },
  { text: '  copy: { productName: "Acme Wallet" },', tone: "dim" },
  { text: '  theme: { primary: "#239aaa" },', tone: "dim" },
  { text: "});", tone: "dim" },
  { text: "" },
  { text: "proxy.showWallet();", tone: "keyword" },
  { text: "" },
  {
    text: "const accounts = await proxy.ethereum.request({",
    tone: "keyword",
  },
  { text: '  method: "eth_requestAccounts",', tone: "string" },
  { text: "});", tone: "dim" },
];

function toneClass(tone?: TerminalLine["tone"]) {
  switch (tone) {
    case "comment":
      return "text-slate-500";
    case "keyword":
      return "text-cyan-100";
    case "string":
      return "text-emerald-300/90";
    case "dim":
      return "text-slate-300";
    default:
      return "text-slate-200";
  }
}

function OwsProxyCode({
  className = "",
}: {
  className?: string;
}) {
  return (
    <code className={className}>
      {OWS_PROXY_LINES.map((line, index) => (
        <div key={index} className={`whitespace-pre ${toneClass(line.tone)}`}>
          {line.text || "\u00a0"}
        </div>
      ))}
    </code>
  );
}

export function OwsProxyTerminal({
  variant = "terminal",
}: {
  variant?: "terminal" | "plain";
}) {
  if (variant === "plain") {
    return (
      <pre className="h-full min-h-full w-full overflow-x-auto p-4 font-mono text-[11px] leading-relaxed text-slate-300 sm:p-6 sm:text-[12px]">
        <OwsProxyCode />
      </pre>
    );
  }

  return (
    <div className="relative w-full">
      <div
        aria-hidden
        className="absolute -inset-3 rounded-[2rem] bg-cyan-400/10 blur-2xl"
      />
      <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 shadow-2xl shadow-cyan-950/20">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400/80" />
            <span className="h-3 w-3 rounded-full bg-amber-300/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
          </div>
          <div className="truncate font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
            embed-wallet.ts
          </div>
        </div>
        <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed sm:p-5 sm:text-[12px]">
          <OwsProxyCode />
        </pre>
      </div>
    </div>
  );
}
