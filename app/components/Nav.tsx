"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "1Shot Prompts", href: "/1shotprompts" },
  { label: "Documentation", href: "https://docs.1shotapi.com", external: true },
  { label: "Pricing", href: "#pricing" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  // Lock body scroll while the mobile menu is open and close it on resize to desktop.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  // Close on Escape for accessibility.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-sm shadow-cyan-900/5 transition-all">
      <div className="flex justify-between items-center px-6 md:px-8 py-4 max-w-7xl mx-auto">
        <a
          href="/"
          className="text-2xl font-black text-[#239aaa] tracking-tighter shrink-0"
          onClick={() => setOpen(false)}
        >
          1Shot API
        </a>

        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => (
            <a
              key={link.label}
              className="text-slate-600 font-semibold tracking-tight font-headline hover:text-[#239aaa] transition-colors"
              href={link.href}
              {...(link.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {link.label}
            </a>
          ))}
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
          <a
            href="https://app.1shotapi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#239aaa] text-white font-semibold tracking-tight font-headline px-6 py-2 rounded-lg hover:bg-[#1d7f8d] transition-all active:scale-95 inline-block"
          >
            Get Started
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:text-[#239aaa] hover:bg-slate-100 transition-colors active:scale-95"
        >
          <span className="material-symbols-outlined text-[28px]">
            {open ? "close" : "menu"}
          </span>
        </button>
      </div>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="md:hidden fixed inset-x-0 top-[68px] bottom-0 bg-slate-900/30 backdrop-blur-sm"
          />
          <div
            id="mobile-nav"
            className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-lg shadow-cyan-900/5 animate-[slide-down_0.2s_ease-out]"
          >
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-slate-700 font-semibold tracking-tight font-headline py-3 border-b border-slate-100 hover:text-[#239aaa] transition-colors"
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {link.label}
                </a>
              ))}
              <div className="flex flex-col gap-3 mt-5 mb-2">
                <a
                  href="https://app.1shotapi.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="text-center text-slate-700 font-semibold tracking-tight font-headline py-3 rounded-lg border border-slate-200 hover:border-[#239aaa] hover:text-[#239aaa] transition-colors"
                >
                  Log In
                </a>
                <a
                  href="https://app.1shotapi.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="text-center bg-[#239aaa] text-white font-semibold tracking-tight font-headline py-3 rounded-lg hover:bg-[#1d7f8d] transition-colors"
                >
                  Get Started
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </nav>
  );
}
