import { Icon } from "./Icon";

const checkItems = [
  "Import smart contract functions your app needs",
  "Unified error handling",
  "Multi-chain support",
];

type Line = {
  n: string;
  parts: { text: string; color?: string }[];
};

const lines: Line[] = [
  {
    n: "01",
    parts: [
      { text: "import ", color: "text-cyan-400" },
      { text: "{ OneShot } ", color: "text-white" },
      { text: "from ", color: "text-cyan-400" },
      { text: "'@1shot/sdk'", color: "text-emerald-400" },
      { text: ";" },
    ],
  },
  {
    n: "02",
    parts: [{ text: "// Initialize client", color: "text-slate-500" }],
  },
  {
    n: "03",
    parts: [
      { text: "const ", color: "text-cyan-400" },
      { text: "client = ", color: "text-white" },
      { text: "new ", color: "text-cyan-400" },
      { text: "OneShot", color: "text-amber-300" },
      { text: "({ " },
      { text: "apiKey: process.env.API_KEY", color: "text-emerald-400" },
      { text: " });" },
    ],
  },
  { n: "04", parts: [{ text: "\u00a0" }] },
  {
    n: "05",
    parts: [
      {
        text: "// Deploy enterprise server wallet in one shot",
        color: "text-slate-500",
      },
    ],
  },
  {
    n: "06",
    parts: [
      { text: "const ", color: "text-cyan-400" },
      { text: "wallet = ", color: "text-white" },
      { text: "await ", color: "text-cyan-400" },
      { text: "client.", color: "text-white" },
      { text: "deployWallet", color: "text-amber-300" },
      { text: "({" },
    ],
  },
  {
    n: "07",
    parts: [
      { text: "\u00a0\u00a0chain: ", color: "text-white" },
      { text: "'ethereum'", color: "text-emerald-400" },
      { text: "," },
    ],
  },
  {
    n: "08",
    parts: [
      { text: "\u00a0\u00a0type: ", color: "text-white" },
      { text: "'smart_agent'", color: "text-emerald-400" },
      { text: "," },
    ],
  },
  {
    n: "09",
    parts: [
      { text: "\u00a0\u00a0policy: { spendLimit: ", color: "text-white" },
      { text: "1000", color: "text-amber-300" },
      { text: " }", color: "text-white" },
    ],
  },
  { n: "10", parts: [{ text: "});", color: "text-white" }] },
];

export function SdkPreview() {
  return (
    <section className="py-32 px-8 max-w-7xl mx-auto bg-slate-50 rounded-[3rem] my-16 border border-slate-100 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-100/30 blur-[100px] rounded-full -mr-48 -mt-48" />
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-8 font-headline">
            Developer Experience <br /> redefined.
          </h2>
          <p className="text-slate-600 mb-10 text-lg leading-relaxed">
            We spent 10,000 hours optimizing our Web3 tools so you can build
            your core product in 10 minutes. No boilerplate, no nonsense.
          </p>
          <ul className="space-y-6">
            {checkItems.map((text) => (
              <li key={text} className="flex items-center space-x-4">
                <Icon name="check_circle" className="text-[#239aaa]" />
                <span className="text-slate-700 font-semibold">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between px-6 py-4 bg-slate-800/50 border-b border-slate-800">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-400/80" />
              <div className="w-3 h-3 rounded-full bg-amber-400/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
            </div>
            <span className="text-[10px] font-label text-slate-500 uppercase tracking-widest font-bold">
              SDK Preview: Deploy_Server_Wallet.js
            </span>
          </div>
          <div className="p-8 font-mono text-sm leading-relaxed overflow-x-auto text-slate-300">
            {lines.map((line) => (
              <div key={line.n} className="flex">
                <span className="text-slate-600 mr-4">{line.n}</span>
                <span>
                  {line.parts.map((part, i) => (
                    <span key={i} className={part.color}>
                      {part.text}
                    </span>
                  ))}
                </span>
              </div>
            ))}
            <div className="mt-8 flex items-center space-x-2 text-[#239aaa] font-label text-xs">
              <Icon name="terminal" className="text-[14px]" />
              <span>Deployment successful: 0x221...ff4e</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
