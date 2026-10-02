"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  OPEN_SOLUTIONS_MENU_EVENT,
  openSolutionsMenu,
} from "../lib/solutions-menu";
import { Icon } from "./Icon";
import type { IconName } from "../lib/icon-map";

type SolutionItem = {
  label: string;
  description: string;
  href: string;
  icon: IconName;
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
];

type NavLink = {
  label: string;
  href?: string;
  external?: boolean;
  children?: SolutionItem[];
};

const links: NavLink[] = [
  { label: "Solutions", children: solutions },
  { label: "Pricing", href: "/pricing" },
  { label: "Playground", href: "/playground" },
  { label: "Insights", href: "/blog" },
  { label: "Documentation", href: "/docs" },
];

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const solutionsRef = useRef<HTMLDivElement>(null);

  // Close the mobile menu when resizing to desktop.
  useEffect(() => {
    if (!mobileOpen) return;
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => {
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
      window.removeEventListener(
        OPEN_SOLUTIONS_MENU_EVENT,
        onOpenSolutionsMenu,
      );
  }, []);

  const closeAll = () => {
    setMobileOpen(false);
    setSolutionsOpen(false);
    setMobileSolutionsOpen(false);
  };

  return (
    <nav className="site-nav fixed inset-x-0 top-0 z-50 border-b border-[var(--color-border)]">
      <div className="home-container flex h-[var(--site-header-bar-height)] items-center justify-between px-5 md:px-5">
        <Link
          href="/"
          className="block shrink-0"
          onClick={closeAll}
          aria-label="1Shot API — home"
        >
          <img
            src="/images/header-logo.png"
            alt="1Shot API"
            width={135}
            height={36}
            className="h-9 w-auto"
          />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) =>
            link.children ? (
              <div key={link.label} ref={solutionsRef} className="relative">
                <button
                  type="button"
                  onClick={() => setSolutionsOpen((v) => !v)}
                  aria-expanded={solutionsOpen}
                  aria-haspopup="menu"
                  className="site-nav-link gap-1"
                >
                  {link.label}
                  <Icon
                    name="expand_more"
                    className={`text-[18px] transition-transform ${
                      solutionsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {solutionsOpen && (
                  <div
                    role="menu"
                    className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[28rem] rounded-2xl border border-[var(--color-border)] bg-white p-2 shadow-[var(--panel-shadow)] animate-[slide-down_0.18s_ease-out]"
                  >
                    {link.children.map((item) => {
                      const innerContent = (
                        <>
                          <span className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--color-surface-brand)] text-[var(--color-action)] group-hover:bg-[var(--color-action)] group-hover:text-white transition-colors">
                            <Icon name={item.icon} className="text-[20px]" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center gap-1.5 text-slate-900 font-semibold font-headline">
                              {item.label}
                              {item.external && (
                                <Icon
                                  name="open_in_new"
                                  className="text-[14px] text-slate-400"
                                />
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
                className="site-nav-link"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                className="site-nav-link"
                href={link.href ?? "#"}
              >
                {link.label}
              </Link>
            ),
          )}
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-[var(--color-surface-brand)] hover:text-[var(--color-action)] active:scale-95"
        >
          <Icon
            name={mobileOpen ? "close" : "menu"}
            className="text-[28px]"
          />
        </button>
      </div>

      {mobileOpen && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-x-0 bottom-0 top-[var(--site-header-height)] bg-slate-900/30 backdrop-blur-sm md:hidden"
          />
          <div
            id="mobile-nav"
            className="absolute left-0 right-0 top-full max-h-[calc(100dvh-var(--site-header-height))] overflow-y-auto border-t border-[var(--color-border)] bg-[var(--color-page)] shadow-[var(--panel-shadow)] animate-[slide-down_0.2s_ease-out] md:hidden"
          >
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col">
              {links.map((link) =>
                link.children ? (
                  <div key={link.label} className="border-b border-slate-100">
                    <button
                      type="button"
                      onClick={() => setMobileSolutionsOpen((v) => !v)}
                      aria-expanded={mobileSolutionsOpen}
                      className="site-nav-link w-full justify-between border-b border-slate-100 py-3"
                    >
                      <span>{link.label}</span>
                      <Icon
                        name="expand_more"
                        className={`text-[22px] transition-transform ${
                          mobileSolutionsOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileSolutionsOpen && (
                      <div className="pb-2 pl-2">
                        {link.children.map((item) => {
                          const content = (
                            <>
                              <span className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--color-surface-brand)] text-[var(--color-action)]">
                                <Icon name={item.icon} className="text-[18px]" />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="flex items-center gap-1.5 text-slate-900 font-semibold font-headline text-sm">
                                  {item.label}
                                  {item.external && (
                                    <Icon
                                      name="open_in_new"
                                      className="text-[12px] text-slate-400"
                                    />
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
                    className="site-nav-link border-b border-slate-100 py-3"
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
                    className="site-nav-link border-b border-slate-100 py-3"
                  >
                    {link.label}
                  </Link>
                ),
              )}
            </div>
          </div>
        </>
      )}
    </nav>
  );
}
