import Hero from "../components/Hero";
import StatsSection from "../components/StatsSection";
import FeatureGrid from "../components/FeatureGrid";
import TechMarquee from "../components/TechMarquee";
import ProductsPreview from "../components/ProductsPreview";
import CTASection from "../components/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsSection />
      <FeatureGrid />
      <TechMarquee />
      <ProductsPreview />
      <CTASection />
    </>
  );
}