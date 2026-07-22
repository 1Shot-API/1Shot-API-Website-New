"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { OPEN_SOLUTIONS_MENU_EVENT, openSolutionsMenu } from "../lib/solutions-menu";

type SolutionItem = {
  label: string;
  description: string;
  href: string;
  icon: string;
  external?: boolean;
};

const solutions: SolutionItem[] = [
  {
    label: "1Shot Wallet",
    description: "Non-custodial embedded wallet for fintech and Web3 apps.",
    href: "/solutions/1shot-wallet",
    icon: "fingerprint",
  },
  {
    label: "Gas Abstraction Relayer",
    description: "Permissionless gas relayer for any wallet.",
    href: "/solutions/gas-relayer",
    icon: "local_gas_station",
  },
  {
    label: "Self-service Web3 Platform",
    description: "Build a custom solution with our SDK and API.",
    href: "/solutions/devplatform",
    icon: "dashboard",
  },
  {
    label: "1ShotPay",
    description: "Turn-key merchant stablecoin wallet for accepting online or in-person payments.",
    href: "https://1shotpay.com",
    icon: "payments",
    external: true,
  },
];

type NavLink = {
  label: string;
  href?: string;
  external?: boolean;
  children?: SolutionItem[];
};

const links: NavLink[] = [
  { label: "Solutions", children: solutions },
  { label: "1Shot Prompts", href: "/1shotprompts" },
  { label: "Documentation", href: "/docs" },
];

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const solutionsRef = useRef<HTMLDivElement>(null);

  // Lock body scroll while the mobile menu is open; close on resize to desktop.
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  // Escape closes whichever menu is open.
  useEffect(() => {
    if (!mobileOpen && !solutionsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setSolutionsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen, solutionsOpen]);

  // Click-outside closes the desktop Solutions dropdown.
  useEffect(() => {
    if (!solutionsOpen) return;
    const onClick = (e: MouseEvent) => {
      if (
        solutionsRef.current &&
        !solutionsRef.current.contains(e.target as Node)
      ) {
        setSolutionsOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [solutionsOpen]);

  useEffect(() => {
    const onOpenSolutionsMenu = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
        setMobileSolutionsOpen(false);
        setSolutionsOpen(true);
      } else {
        setSolutionsOpen(false);
        setMobileOpen(true);
        setMobileSolutionsOpen(true);
      }
    };
    window.addEventListener(OPEN_SOLUTIONS_MENU_EVENT, onOpenSolutionsMenu);
    return () =>
      window.removeEventListener(OPEN_SOLUTIONS_MENU_EVENT, onOpenSolutionsMenu);
  }, []);

  const closeAll = () => {
    setMobileOpen(false);
    setSolutionsOpen(false);
    setMobileSolutionsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-sm shadow-cyan-900/5 transition-all">
      <div className="flex justify-between items-center px-6 md:px-8 py-4 max-w-7xl mx-auto">
        <Link
          href="/"
          className="text-2xl font-black text-[#239aaa] tracking-tighter shrink-0"
          onClick={closeAll}
          aria-label="1Shot API — home"
        >
          1Shot API
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) =>
            link.children ? (
              <div
                key={link.label}
                ref={solutionsRef}
                className="relative"
              >
                <button
                  type="button"
                  onClick={() => setSolutionsOpen((v) => !v)}
                  aria-expanded={solutionsOpen}
                  aria-haspopup="menu"
                  className="text-slate-600 font-semibold tracking-tight font-headline hover:text-[#239aaa] transition-colors inline-flex items-center gap-1"
                >
                  {link.label}
                  <span
                    className={`material-symbols-outlined text-[18px] transition-transform ${
                      solutionsOpen ? "rotate-180" : ""
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                {solutionsOpen && (
                  <div
                    role="menu"
                    className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[28rem] bg-white rounded-2xl border border-slate-100 shadow-xl shadow-cyan-900/5 p-2 animate-[slide-down_0.18s_ease-out]"
                  >
                    {link.children.map((item) => {
                      const innerContent = (
                        <>
                          <span className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-cyan-50 text-[#239aaa] group-hover:bg-[#239aaa] group-hover:text-white transition-colors">
                            <span className="material-symbols-outlined text-[20px]">
                              {item.icon}
                            </span>
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center gap-1.5 text-slate-900 font-semibold font-headline">
                              {item.label}
                              {item.external && (
                                <span className="material-symbols-outlined text-[14px] text-slate-400">
                                  open_in_new
                                </span>
                              )}
                            </span>
                            <span className="block text-sm text-slate-500 leading-snug mt-0.5">
                              {item.description}
                            </span>
                          </span>
                        </>
                      );
                      const className =
                        "flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group";
                      return item.external ? (
                        <a
                          key={item.label}
                          role="menuitem"
                          href={item.href}
                          onClick={closeAll}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={className}
                        >
                          {innerContent}
                        </a>
                      ) : (
                        <Link
                          key={item.label}
                          role="menuitem"
                          href={item.href}
                          onClick={closeAll}
                          className={className}
                        >
                          {innerContent}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : link.external ? (
              <a
                key={link.label}
                className="text-slate-600 font-semibold tracking-tight font-headline hover:text-[#239aaa] transition-colors"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                className="text-slate-600 font-semibold tracking-tight font-headline hover:text-[#239aaa] transition-colors"
                href={link.href ?? "#"}
              >
                {link.label}
              </Link>
            ),
          )}
        </div>

        <div className="hidden md:flex items-center space-x-4">
          <a
            href="https://app.1shotapi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 font-semibold tracking-tight font-headline px-4 py-2 hover:text-[#239aaa] active:scale-95 transition-all"
          >
            Log In
          </a>
          <button
            type="button"
            onClick={openSolutionsMenu}
            className="bg-[#239aaa] text-white font-semibold tracking-tight font-headline px-6 py-2 rounded-lg hover:bg-[#1d7f8d] transition-all active:scale-95 inline-block"
          >
            Get Started
          </button>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:text-[#239aaa] hover:bg-slate-100 transition-colors active:scale-95"
        >
          <span className="material-symbols-outlined text-[28px]">
            {mobileOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {mobileOpen && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
            className="md:hidden fixed inset-x-0 top-[68px] bottom-0 bg-slate-900/30 backdrop-blur-sm"
          />
          <div
            id="mobile-nav"
            className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-lg shadow-cyan-900/5 animate-[slide-down_0.2s_ease-out] max-h-[calc(100vh-68px)] overflow-y-auto"
          >
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col">
              {links.map((link) =>
                link.children ? (
                  <div
                    key={link.label}
                    className="border-b border-slate-100"
                  >
                    <button
                      type="button"
                      onClick={() => setMobileSolutionsOpen((v) => !v)}
                      aria-expanded={mobileSolutionsOpen}
                      className="w-full flex items-center justify-between text-slate-700 font-semibold tracking-tight font-headline py-3 hover:text-[#239aaa] transition-colors"
                    >
                      <span>{link.label}</span>
                      <span
                        className={`material-symbols-outlined text-[22px] transition-transform ${
                          mobileSolutionsOpen ? "rotate-180" : ""
                        }`}
                      >
                        expand_more
                      </span>
                    </button>
                    {mobileSolutionsOpen && (
                      <div className="pb-2 pl-2">
                        {link.children.map((item) => {
                          const content = (
                            <>
                              <span className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-cyan-50 text-[#239aaa]">
                                <span className="material-symbols-outlined text-[18px]">
                                  {item.icon}
                                </span>
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="flex items-center gap-1.5 text-slate-900 font-semibold font-headline text-sm">
                                  {item.label}
                                  {item.external && (
                                    <span className="material-symbols-outlined text-[12px] text-slate-400">
                                      open_in_new
                                    </span>
                                  )}
                                </span>
                                <span className="block text-xs text-slate-500 leading-snug mt-0.5">
                                  {item.description}
                                </span>
                              </span>
                            </>
                          );
                          const className =
                            "flex items-start gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors";
                          return item.external ? (
                            <a
                              key={item.label}
                              href={item.href}
                              onClick={closeAll}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={className}
                            >
                              {content}
                            </a>
                          ) : (
                            <Link
                              key={item.label}
                              href={item.href}
                              onClick={closeAll}
                              className={className}
                            >
                              {content}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : link.external ? (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={closeAll}
                    className="text-slate-700 font-semibold tracking-tight font-headline py-3 border-b border-slate-100 hover:text-[#239aaa] transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href ?? "#"}
                    onClick={closeAll}
                    className="text-slate-700 font-semibold tracking-tight font-headline py-3 border-b border-slate-100 hover:text-[#239aaa] transition-colors"
                  >
                    {link.label}
                  </Link>
                ),
              )}
              <div className="flex flex-col gap-3 mt-5 mb-2">
                <a
                  href="https://app.1shotapi.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeAll}
                  className="text-center text-slate-700 font-semibold tracking-tight font-headline py-3 rounded-lg border border-slate-200 hover:border-[#239aaa] hover:text-[#239aaa] transition-colors"
                >
                  Log In
                </a>
                <button
                  type="button"
                  onClick={openSolutionsMenu}
                  className="text-center bg-[#239aaa] text-white font-semibold tracking-tight font-headline py-3 rounded-lg hover:bg-[#1d7f8d] transition-colors"
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </nav>
  );
}
