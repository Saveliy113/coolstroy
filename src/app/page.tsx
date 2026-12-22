import { About } from "@/components/sections/About";
import { Hero } from "@/components/sections/Hero";
import { StatsBar } from "@/components/sections/StatsBar";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <About />
    </>
  );
}
