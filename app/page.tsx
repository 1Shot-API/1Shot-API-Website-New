import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { ProblemSolution } from "./components/ProblemSolution";
import { FeatureGrid } from "./components/FeatureGrid";
import { SdkPreview } from "./components/SdkPreview";
import { FinalCta } from "./components/FinalCta";
import { Footer } from "./components/Footer";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main className="pt-20">
        <Hero />
        <Marquee />
        <ProblemSolution />
        <FeatureGrid />
        <SdkPreview />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
