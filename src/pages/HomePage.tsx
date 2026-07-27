import { Hero } from "@/components/Hero";
import { WhyUsSection } from "@/components/WhyUsSection";
import { FeaturedDeals } from "@/components/FeaturedDeals";
import { HowItWorks } from "@/components/HowItWorks";
import { CategoriesSection } from "@/components/CategoriesSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyUsSection />
      <FeaturedDeals />
      <HowItWorks />
      <CategoriesSection />
    </>
  );
}
