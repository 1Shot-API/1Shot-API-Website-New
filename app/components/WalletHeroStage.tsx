import type { ReactNode } from "react";

import { ProductScene } from "./home/ProductShots";

type WalletHeroStageProps = {
  children: ReactNode;
};

export function WalletHeroStage({ children }: WalletHeroStageProps) {
  return <ProductScene wallet={children} />;
}
