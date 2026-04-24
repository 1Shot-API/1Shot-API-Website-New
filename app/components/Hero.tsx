import { CardShuffle } from "./HeroCards";

export function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center px-8 max-w-7xl mx-auto hero-gradient">
      <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
        <div className="z-10">
          <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.05] text-slate-900 mb-8 font-headline">
            Smart Tools for <br />
            <span className="text-gradient">Smart Money</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-lg mb-12 leading-relaxed font-body">
            The ultimate high-performance Web3 API for autonomous agents and
            intelligent wallets. Build institutional-grade Web3 products in a
            single shot.
          </p>
          <div className="flex flex-wrap gap-5">
            <a
              href="https://app.1shotapi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#239aaa] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-cyan-200 hover:bg-[#1d7f8d] hover:-translate-y-0.5 transition-all inline-block"
            >
              Get Started
            </a>
            <a
              href="https://docs.1shotapi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all inline-block"
            >
              View Docs
            </a>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <CardShuffle />
        </div>
      </div>
    </section>
  );
}
