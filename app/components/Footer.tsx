const footerLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "API Status", href: "#" },
  { label: "Contact Support", href: "#" },
];

const socials = [
  { label: "Twitter", href: "#" },
  { label: "LinkedIn", href: "#" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-slate-50 w-full py-12 border-t border-slate-200/15">
      <div className="flex flex-col md:flex-row justify-between items-center px-8 max-w-7xl mx-auto">
        <div className="mb-6 md:mb-0">
          <span className="text-lg font-bold text-slate-900">1Shot API</span>
          <p className="text-sm text-slate-500 mt-2">
            &copy; {year} 1Shot API. Precision-engineered for scale.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              className="text-sm text-slate-500 hover:text-[#239aaa] hover:underline decoration-cyan-500/30 transition-all"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex space-x-6 mt-6 md:mt-0 text-sm text-slate-500">
          {socials.map((social) => (
            <a
              key={social.label}
              className="hover:text-[#239aaa] transition-colors"
              href={social.href}
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
