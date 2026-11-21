import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { WalletConnectHost } from "../WalletConnectHost";

export const metadata: Metadata = {
  title: { absolute: "1Shot Wallet" },
  description: "Connect 1Shot Wallet to an app with WalletConnect.",
  alternates: { canonical: "/walletconnect" },
};

type RouteParams = {
  params: Promise<{ slug?: string[] }>;
};

export default async function WalletConnectPage({ params }: RouteParams) {
  const { slug } = await params;
  if (slug !== undefined && (slug.length !== 1 || slug[0] !== "wc")) {
    notFound();
  }
  return <WalletConnectHost />;
}
