import type { Metadata } from "next";
import { Nav } from "../../components/Nav";
import { Footer } from "../../components/Footer";

export const metadata: Metadata = {
  title: "WebAuthn PRF Wallet | 1Shot API",
  description:
    "A browser-native self-custodial wallet built on WebAuthn PRF — keys derived from hardware authenticators, no seed phrases, no browser extensions.",
};

export default function WebAuthnPrfWalletPage() {
  return (
    <>
      <Nav />
      <main className="pt-20">
        <section className="relative py-24 md:py-32 px-8 overflow-hidden bg-slate-50">
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none opacity-[0.15]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, #94a3b8 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
          <div
            aria-hidden
            className="absolute top-0 right-1/4 w-[32rem] h-[32rem] bg-cyan-100/40 blur-[120px] rounded-full -mt-48 pointer-events-none"
          />
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 text-[#239aaa] font-bold text-xs uppercase tracking-widest mb-6 border border-cyan-100">
              <span className="material-symbols-outlined text-sm">
                fingerprint
              </span>
              Coming Soon
            </div>
            <h1 className="font-headline text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
              <span className="bg-gradient-to-br from-[#239aaa] to-[#1d7f8d] bg-clip-text text-transparent">
                WebAuthn PRF Wallet
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
              A browser-native self-custodial wallet built on WebAuthn PRF —
              cryptographic keys derived directly from a user's hardware
              authenticator. No seed phrases, no browser extensions, no
              recovery emails.
            </p>
          </div>
        </section>

        <section className="px-8 pb-24 -mt-8 relative z-10">
          <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 p-8 md:p-12">
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-slate-900 mb-8">
              Why WebAuthn PRF?
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: "key_vertical",
                  title: "Hardware-bound keys",
                  body: "Private keys are derived on-device via the WebAuthn PRF extension. Keys never leave the authenticator — Face ID, Touch ID, YubiKey, Passkeys all supported.",
                },
                {
                  icon: "block",
                  title: "No seed phrase, no extension",
                  body: "Users onboard with a single biometric tap. Nothing to write down, nothing to install, nothing to phish.",
                },
                {
                  icon: "devices",
                  title: "Cross-device with Passkeys",
                  body: "Sync across Apple, Google, and Microsoft ecosystems via platform passkeys — all while keeping the signing key itself device-resident.",
                },
                {
                  icon: "shield",
                  title: "Phishing-resistant by construction",
                  body: "Origin-bound credentials mean the wallet literally cannot sign for a spoofed site. Eliminates an entire class of wallet drainer attacks.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-100 bg-slate-50/50 p-6"
                >
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-50 text-[#239aaa] mb-4">
                    <span className="material-symbols-outlined text-xl">
                      {item.icon}
                    </span>
                  </div>
                  <h3 className="font-headline text-lg font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-10 border-t border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h3 className="font-headline text-xl font-bold text-slate-900 mb-1">
                  Want to be a design partner?
                </h3>
                <p className="text-slate-600 text-sm">
                  We're integrating with a small set of launch partners. Get
                  in touch to pilot.
                </p>
              </div>
              <div className="flex gap-3">
                <a
                  href="mailto:info@1shotapi.com?subject=WebAuthn%20PRF%20Wallet%20early%20access"
                  className="bg-[#239aaa] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#1d7f8d] transition-colors"
                >
                  Request Access
                </a>
                <a
                  href="/"
                  className="bg-white text-slate-700 border border-slate-200 font-semibold px-6 py-3 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Back to home
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
