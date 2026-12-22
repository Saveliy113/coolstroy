import { About } from "@/components/sections/About";
import { Hero } from "@/components/sections/Hero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { StatsBar } from "@/components/sections/StatsBar";
import { TapeMeasure } from "@/components/ui/TapeMeasure";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <About />
      <TapeMeasure />
      <ServicesGrid />
    </>
  );
}
