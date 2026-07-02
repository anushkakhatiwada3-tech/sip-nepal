import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ProblemOpportunity from "@/components/ProblemOpportunity";
import ContourDivider from "@/components/ContourDivider";
import JourneyTrail from "@/components/JourneyTrail";
import Products from "@/components/Products";
import TechInnovation from "@/components/TechInnovation";
import VisionTimeline from "@/components/VisionTimeline";
import CTAFooter from "@/components/CTAFooter";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <ProblemOpportunity />
      <ContourDivider label="Mustang Region" altitude="2,700–3,800m" />
      <JourneyTrail />
      <Products />
      <TechInnovation />
      <VisionTimeline />
      <CTAFooter />
    </main>
  );
}
