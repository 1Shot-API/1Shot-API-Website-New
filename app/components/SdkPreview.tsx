import { Icon } from "./Icon";

const checkItems = [
  "First-class support for ERC-7702 and EIP-7710",
  "Unified transaction history and error visibility",
  "Multi-chain reads and writes",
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
      { text: "{ OneShotClient } ", color: "text-white" },
      { text: "from ", color: "text-cyan-400" },
      { text: "'@1shotapi/client-sdk'", color: "text-emerald-400" },
      { text: ";" },
    ],
  },
  { n: "02", parts: [{ text: "\u00a0" }] },
  {
    n: "03",
    parts: [{ text: "// Initialize Transaction", color: "text-slate-500" }],
  },
  {
    n: "04",
    parts: [
      { text: "const ", color: "text-cyan-400" },
      { text: "client = ", color: "text-white" },
      { text: "new ", color: "text-cyan-400" },
      { text: "OneShotClient", color: "text-amber-300" },
      { text: "({" },
    ],
  },
  {
    n: "05",
    parts: [
      { text: "\u00a0\u00a0apiKey: ", color: "text-white" },
      { text: "process", color: "text-amber-300" },
      { text: ".env.API_KEY_1SHOT", color: "text-white" },
    ],
  },
  {
    n: "06",
    parts: [
      { text: "\u00a0\u00a0apiSecret: ", color: "text-white" },
      { text: "process", color: "text-amber-300" },
      { text: ".env.API_SECRET_1SHOT", color: "text-white" },
    ],
  },
  { n: "07", parts: [{ text: "});", color: "text-white" }] },
  { n: "08", parts: [{ text: "\u00a0" }] },
  {
    n: "09",
    parts: [
      { text: "await ", color: "text-cyan-400" },
      { text: "client.contractMethods.", color: "text-white" },
      { text: "execute", color: "text-amber-300" },
      { text: "({" },
    ],
  },
  {
    n: "10",
    parts: [
      { text: "\u00a0\u00a0contractMethodId: ", color: "text-white" },
      {
        text: "'d53a7e53-2576-4f8c-a825-ae18b59826ca'",
        color: "text-emerald-400",
      },
      { text: "," },
    ],
  },
  {
    n: "11",
    parts: [
      { text: "\u00a0\u00a0params: { owner: ", color: "text-white" },
      { text: '"0x..."', color: "text-emerald-400" },
      { text: " }," },
    ],
  },
  { n: "12", parts: [{ text: "})", color: "text-white" }] },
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
          <div className="mt-10">
            <div className="text-[10px] font-label font-bold uppercase tracking-widest text-slate-500 mb-4">
              Plug the 1Shot MCP into your coding agent
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://cursor.com/en-US/install-mcp?name=1Shot%20API&config=eyJ1cmwiOiJodHRwczovL21jcC4xc2hvdGFwaS5jb20vbWNwIiwidHJhbnNwb3J0Ijoic3RyZWFtYWJsZUh0dHAiLCJhdXRoIjp7IkNMSUVOVF9JRCI6IlA1SmR1dzgwdnBWQUlOZ1c4bG5Od2dhazlBTGdmQklTIiwic2NvcGVzIjpbIm9wZW5pZCIsInByb2ZpbGUiLCJlbWFpbCIsIm9mZmxpbmVfYWNjZXNzIl19LCJoZWFkZXJzIjp7fX0%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex transition-transform hover:-translate-y-0.5"
                aria-label="Add 1Shot API MCP to Cursor"
              >
                <img
                  src="/images/logos/agents/add-to-cursor.svg"
                  alt="Add to Cursor"
                  className="h-8 w-auto"
                />
              </a>
              <a
                href="https://replit.com/integrations?mcp=eyJkaXNwbGF5TmFtZSI6IjFTaG90IEFQSSIsImJhc2VVcmwiOiJodHRwczovL21jcC4xc2hvdGFwaS5jb20vbWNwIn0="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex transition-transform hover:-translate-y-0.5"
                aria-label="Add 1Shot API MCP to Replit"
              >
                <img
                  src="/images/logos/agents/add-to-replit.svg"
                  alt="Add to Replit"
                  className="h-9 w-auto"
                />
              </a>
            </div>
          </div>
        </div>
        <div className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between px-6 py-4 bg-slate-800/50 border-b border-slate-800">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-400/80" />
              <div className="w-3 h-3 rounded-full bg-amber-400/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
            </div>
            <span className="text-[10px] font-label text-slate-500 uppercase tracking-widest font-bold">
              SDK Preview: Execute_Transaction.js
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
              <span>Transaction executed: 0x221...ff4e</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
