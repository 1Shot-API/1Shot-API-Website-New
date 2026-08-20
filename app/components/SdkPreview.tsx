"use client";

import Link from "next/link";
import { useState } from "react";
import {
  HOME_DEV_PATHS,
  HOME_ROUTES,
  HOME_SDK_CHECK_ITEMS,
  HOME_TECH_HEADING,
  HOME_TECH_INTRO,
} from "../lib/markdown/home-page-content";
import { Icon } from "./Icon";

type Line = {
  n: string;
  parts: { text: string; color?: string }[];
};

const sdkLines: Line[] = [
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

const mcpLines: Line[] = [
  { n: "01", parts: [{ text: "{", color: "text-white" }] },
  {
    n: "02",
    parts: [
      { text: "\u00a0\u00a0" },
      { text: '"mcpServers"', color: "text-cyan-400" },
      { text: ": {", color: "text-white" },
    ],
  },
  {
    n: "03",
    parts: [
      { text: "\u00a0\u00a0\u00a0\u00a0" },
      { text: '"1Shot API"', color: "text-cyan-400" },
      { text: ": {", color: "text-white" },
    ],
  },
  {
    n: "04",
    parts: [
      { text: "\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0" },
      { text: '"url"', color: "text-cyan-400" },
      { text: ": ", color: "text-white" },
      { text: '"https://mcp.1shotapi.com/mcp"', color: "text-emerald-400" },
      { text: ",", color: "text-white" },
    ],
  },
  {
    n: "05",
    parts: [
      { text: "\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0" },
      { text: '"transport"', color: "text-cyan-400" },
      { text: ": ", color: "text-white" },
      { text: '"streamableHttp"', color: "text-emerald-400" },
      { text: ",", color: "text-white" },
    ],
  },
  {
    n: "06",
    parts: [
      { text: "\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0" },
      { text: '"auth"', color: "text-cyan-400" },
      { text: ": {", color: "text-white" },
    ],
  },
  {
    n: "07",
    parts: [
      { text: "\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0" },
      { text: '"CLIENT_ID"', color: "text-cyan-400" },
      { text: ": ", color: "text-white" },
      {
        text: '"P5Jduw80vpVAINgW8lnNwgak9ALgfBIS"',
        color: "text-emerald-400",
      },
      { text: ",", color: "text-white" },
    ],
  },
  {
    n: "08",
    parts: [
      { text: "\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0" },
      { text: '"scopes"', color: "text-cyan-400" },
      { text: ": [", color: "text-white" },
      { text: '"openid"', color: "text-emerald-400" },
      { text: ", ", color: "text-white" },
      { text: '"profile"', color: "text-emerald-400" },
      { text: ", ", color: "text-white" },
      { text: '"email"', color: "text-emerald-400" },
      { text: ", ", color: "text-white" },
      { text: '"offline_access"', color: "text-emerald-400" },
      { text: "]", color: "text-white" },
    ],
  },
  {
    n: "09",
    parts: [
      { text: "\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0" },
      { text: "}", color: "text-white" },
    ],
  },
  {
    n: "10",
    parts: [
      { text: "\u00a0\u00a0\u00a0\u00a0" },
      { text: "}", color: "text-white" },
    ],
  },
  {
    n: "11",
    parts: [{ text: "\u00a0\u00a0" }, { text: "}", color: "text-white" }],
  },
  { n: "12", parts: [{ text: "}", color: "text-white" }] },
];

type TabId = "sdk" | "mcp";

const tabs: { id: TabId; label: string; shortLabel: string }[] = [
  { id: "sdk", label: "execute_transaction.js", shortLabel: "SDK" },
  { id: "mcp", label: "mcp_config.json", shortLabel: "MCP" },
];

export function SdkPreview() {
  const [activeTab, setActiveTab] = useState<TabId>("sdk");
  const lines = activeTab === "sdk" ? sdkLines : mcpLines;

  return (
    <section className="py-14 md:py-20 px-5 sm:px-8 bg-slate-50/50 border-b border-slate-100">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mx-auto mb-8 md:mb-10 text-center">
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 tracking-tight leading-tight mb-4">
            {HOME_TECH_HEADING}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {HOME_TECH_INTRO}
          </p>
        </div>

        <div className="mb-10 md:mb-12 grid gap-4 md:gap-5 sm:grid-cols-3">
          {HOME_DEV_PATHS.map((path) => (
            <Link
              key={path.title}
              href={path.href}
              className="group flex min-h-[160px] flex-col overflow-hidden rounded-2xl border border-[#239aaa] bg-white px-6 py-7 sm:px-8 sm:py-8 transition-transform hover:-translate-y-1 shadow-sm shadow-slate-200/40"
            >
              <h3 className="flex items-center gap-2 font-headline text-lg font-semibold text-slate-900 mb-2">
                {path.title}
                <Icon
                  name="arrow_forward"
                  className="text-[18px] leading-none text-[#239aaa] -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                />
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">{path.body}</p>
            </Link>
          ))}
        </div>

        <p className="mb-10 md:mb-12 text-center">
          <Link
            href={HOME_ROUTES.embeddedWalletArticle}
            className="text-sm font-semibold text-[#239aaa] hover:underline"
          >
            Learn what an embedded wallet is →
          </Link>
        </p>

      <div className="bg-slate-50 rounded-[3rem] px-6 sm:px-8 py-12 md:py-16 border border-slate-100 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-100/30 blur-[100px] rounded-full -mr-48 -mt-48" />
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <ul className="space-y-6">
            {HOME_SDK_CHECK_ITEMS.map((text) => (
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
                  width={140}
                  height={32}
                  loading="lazy"
                  decoding="async"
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
                  width={140}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  className="h-9 w-auto"
                />
              </a>
            </div>
          </div>
        </div>
        <div className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-slate-800/50 border-b border-slate-800 gap-3">
            <div className="hidden sm:flex space-x-2 shrink-0">
              <div className="w-3 h-3 rounded-full bg-red-400/80" />
              <div className="w-3 h-3 rounded-full bg-amber-400/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
            </div>
            <div
              role="tablist"
              aria-label="Code preview"
              className="flex items-center gap-1 p-1 rounded-lg bg-slate-900/60 border border-slate-800 min-w-0 max-w-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`shrink-0 px-2.5 sm:px-3 py-1 text-[10px] font-label font-bold uppercase tracking-widest rounded-md transition-all whitespace-nowrap ${
                      isActive
                        ? "bg-[#239aaa] text-white shadow-sm"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <span className="sm:hidden">
                      {tab.shortLabel ?? tab.label}
                    </span>
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="p-8 font-mono text-sm leading-relaxed overflow-x-auto text-slate-300">
            {lines.map((line) => (
              <div key={line.n} className="flex">
                <span className="text-slate-600 mr-4">{line.n}</span>
                <span className="whitespace-pre">
                  {line.parts.map((part, i) => (
                    <span key={i} className={part.color}>
                      {part.text}
                    </span>
                  ))}
                </span>
              </div>
            ))}
            <div className="mt-8 flex items-center space-x-2 text-[#239aaa] font-label text-xs">
              <Icon
                name={activeTab === "sdk" ? "terminal" : "check_circle"}
                className="text-[14px]"
              />
              <span>
                {activeTab === "sdk"
                  ? "Transaction executed: 0x221...ff4e"
                  : "MCP server connected: mcp.1shotapi.com"}
              </span>
            </div>
          </div>
        </div>
      </div>
      </div>
      </div>
    </section>
  );
}
