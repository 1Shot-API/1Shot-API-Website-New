import { permanentRedirect } from "next/navigation";

export default function WebAuthnPrfWalletRedirect() {
  permanentRedirect("/solutions/1shot-wallet");
}
