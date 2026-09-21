function walletAllowedDevOrigins(): string[] {
  const origins = new Set(["wallet.1shotapi.com"]);
  const raw = process.env.NEXT_PUBLIC_WALLET_IFRAME_URL?.trim();
  if (raw) {
    try {
      const hostname = new URL(
        raw.includes("://") ? raw : `https://${raw}`,
      ).hostname;
      origins.add(hostname);
    } catch {
      // ignore invalid override
    }
  }
  return [...origins];
}

const config = {
  reactStrictMode: true,
  // Branding iframe fetches /playground/issuer|verifier OID4 routes during local demos.
  allowedDevOrigins: walletAllowedDevOrigins(),
};

export default config;
