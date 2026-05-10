import Hero from "@/components/landing/Hero";
import Stats from "@/components/landing/Stats";
import Features from "@/components/landing/Features";
import ChatbotDemo from "@/components/landing/ChatbotDemo";
import Roadmap from "@/components/landing/Roadmap";
import Modules from "@/components/landing/Modules";
import Testimonials from "@/components/landing/Testimonials";
import Pricing from "@/components/landing/Pricing";
import FAQ from "@/components/landing/FAQ";
import CTASection from "@/components/landing/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Features />
      <ChatbotDemo />
      <Roadmap />
      <Modules />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTASection />
    </>
  );
}
