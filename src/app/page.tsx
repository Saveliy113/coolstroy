import { About } from "@/components/sections/About";
import { Hero } from "@/components/sections/Hero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { StatsBar } from "@/components/sections/StatsBar";
import { WhySection } from "@/components/sections/WhySection";
import { TapeMeasure } from "@/components/ui/TapeMeasure";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <About />
      <TapeMeasure />
      <ServicesGrid />
      <WhySection />
    </>
  );
}
