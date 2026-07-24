"use client";

import { openSolutionsMenu } from "../lib/solutions-menu";

export function FinalCta() {
  return (
    <section className="py-14 md:py-20 text-center px-5 sm:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-cyan-50/30 -z-10" />
      <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 tracking-tight leading-tight mb-8">
        Ready to&nbsp;<span className="text-gradient">1Shot Web3?</span>
      </h2>
      <p className="text-slate-500 max-w-xl mx-auto mb-10 text-lg">
        Join thousands of developers building the future of autonomous finance.
      </p>
      <div className="flex flex-col md:flex-row justify-center gap-5">
        <button
          type="button"
          onClick={openSolutionsMenu}
          className="bg-[#239aaa] text-white px-12 py-5 rounded-xl font-bold text-xl shadow-lg shadow-slate-900/10 hover:bg-[#1d7f8d] hover:-translate-y-0.5 transition-all inline-block"
        >
          Get Started
        </button>
        <a
          href="mailto:info@1shotapi.com"
          className="bg-white text-slate-900 border border-slate-200 px-12 py-5 rounded-xl font-bold text-xl hover:bg-slate-50 transition-all inline-block"
        >
          Talk to Sales
        </a>
      </div>
    </section>
  );
}
