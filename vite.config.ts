import { defineConfig } from "vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import vinext from "vinext";

export default defineConfig({
  // Playground OID4 demos: hosted branding (wallet.1shotapi.com) fetches
  // localhost issuer/verifier routes during `vinext dev`. Disable Vite's CORS
  // gate so App Router handlers under /playground/issuer|verifier can set
  // Access-Control-* (including Allow-Private-Network) themselves.
  server: {
    cors: false,
    // Local dev via ngrok (vinext dev): Vite blocks unknown Host headers by default.
    allowedHosts: [".ngrok-free.dev", ".ngrok-free.app", ".ngrok.io", ".ngrok.app"],
  },
  plugins: [
    tailwindcss(),
    vinext(),
    cloudflare({
      viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] },
    }),
  ],
});
