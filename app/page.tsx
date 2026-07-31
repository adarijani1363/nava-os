import { AnimatedBackground } from "@/components/landing/AnimatedBackground";
import { Hero } from "@/components/landing/Hero";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { TechnologySection } from "@/components/landing/TechnologySection";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <>
      <AnimatedBackground />
      <main>
        <Hero />
        <FeaturesSection />
        <TechnologySection />
      </main>
      <Footer />
    </>
  );
}
