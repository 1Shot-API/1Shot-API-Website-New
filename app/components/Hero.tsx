import { Icon } from "./Icon";

export function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center px-8 max-w-7xl mx-auto hero-gradient">
      <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
        <div className="z-10">
          <div className="inline-flex items-center space-x-2 bg-cyan-50 px-4 py-1.5 rounded-full mb-8 border border-cyan-100">
            <span className="flex h-2 w-2 rounded-full bg-[#239aaa]" />
            <span className="text-xs font-label uppercase tracking-widest text-[#239aaa] font-bold">
              Network Status: Live
            </span>
          </div>
          <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.05] text-slate-900 mb-8 font-headline">
            Smart Tools for <br />
            <span className="text-gradient">Smart Money</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-lg mb-12 leading-relaxed font-body">
            The ultimate high-performance API for autonomous agents and
            intelligent wallets. Build institutional-grade Web3 products in a
            single shot.
          </p>
          <div className="flex flex-wrap gap-5">
            <button
              type="button"
              className="bg-[#239aaa] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-cyan-200 hover:bg-[#1d7f8d] hover:-translate-y-0.5 transition-all"
            >
              Get Started
            </button>
            <button
              type="button"
              className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all"
            >
              View Docs
            </button>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="relative w-full aspect-square max-w-[540px] bg-white rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-slate-100 p-4">
            <div className="w-full h-full rounded-[2rem] bg-slate-50 overflow-hidden relative border border-slate-100/50">
              <img
                alt="Smart Wallet Visualization"
                className="w-full h-full object-cover opacity-90"
                src="/images/hero-wallet.jpg"
              />
              <div className="absolute top-6 left-6 right-6 flex flex-col gap-4">
                <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-white/40 shadow-sm flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-cyan-50 flex items-center justify-center">
                      <Icon
                        name="account_balance_wallet"
                        className="text-[#239aaa]"
                      />
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 font-label font-bold uppercase tracking-wider">
                        Active Agent
                      </div>
                      <div className="text-sm font-bold text-slate-900">
                        0x889...2f14
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-slate-400 font-label font-bold uppercase tracking-wider">
                      Balance
                    </div>
                    <div className="text-sm font-bold text-[#239aaa]">
                      $42,910.00
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-white/40 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-slate-900">
                      Strategy Execution
                    </span>
                    <span className="text-[10px] bg-cyan-100 text-[#239aaa] px-2 py-0.5 rounded font-bold">
                      98% Success
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#239aaa] w-3/4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
