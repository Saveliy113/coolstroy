import { About } from "@/components/sections/About";
import { BlogSection } from "@/components/sections/BlogSection";
import { CasesGrid } from "@/components/sections/CasesGrid";
import { ContactSection } from "@/components/sections/ContactSection";
import { Hero } from "@/components/sections/Hero";
import { PricesSection } from "@/components/sections/PricesSection";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { StatsBar } from "@/components/sections/StatsBar";
import { WhySection } from "@/components/sections/WhySection";
import { Marquee } from "@/components/ui/Marquee";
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
      <CasesGrid />
      <Marquee />
      <PricesSection />
      <BlogSection />
      <ContactSection />
    </>
  );
}
