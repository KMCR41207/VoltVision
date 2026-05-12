import Navbar from "@/components/Navbar";
  import HeroSection from "@/components/HeroSection";
  import ProblemSection from "@/components/ProblemSection";
  import SolutionSection from "@/components/SolutionSection";
  import HowItWorksSection from "@/components/HowItWorksSection";
  import DemoSection from "@/components/DemoSection";
  import BenefitsSection from "@/components/BenefitsSection";
  import TargetUsersSection from "@/components/TargetUsersSection";
  import RoadmapSection from "@/components/RoadmapSection";
  import TestimonialsSection from "@/components/TestimonialsSection";
  import LeadCaptureSection from "@/components/LeadCaptureSection";
  import Footer from "@/components/Footer";

  export default function HomePage() {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <ProblemSection />
          <SolutionSection />
          <HowItWorksSection />
          <DemoSection />
          <BenefitsSection />
          <TargetUsersSection />
          <RoadmapSection />
          <TestimonialsSection />
          <LeadCaptureSection />
        </main>
        <Footer />
      </div>
    );
  }