const links = [
  { label: "Features", href: "#features" },
  { label: "Documentation", href: "#docs" },
  { label: "Pricing", href: "#pricing" },
  { label: "Changelog", href: "#changelog" },
];

export function Nav() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-sm shadow-cyan-900/5 transition-all">
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
        <a
          href="/"
          className="text-2xl font-black text-[#239aaa] tracking-tighter"
        >
          1Shot API
        </a>
        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => (
            <a
              key={link.label}
              className="text-slate-600 font-semibold tracking-tight font-headline hover:text-[#239aaa] transition-colors"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center space-x-4">
          <button
            type="button"
            className="text-slate-600 font-semibold tracking-tight font-headline px-4 py-2 hover:text-[#239aaa] active:scale-95 transition-all"
          >
            Log In
          </button>
          <button
            type="button"
            className="bg-[#239aaa] text-white font-semibold tracking-tight font-headline px-6 py-2 rounded-lg hover:bg-[#1d7f8d] transition-all active:scale-95"
          >
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
}
