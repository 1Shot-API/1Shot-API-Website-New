const config = {
  reactStrictMode: true,
  // Hosted branding iframe fetches /playground/issuer|verifier OID4 routes
  // during local credential demos (Chrome Local Network Access).
  allowedDevOrigins: ["wallet.1shotapi.dev", "wallet.1shotapi.com"],
};

export default config;
