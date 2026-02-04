import React from "react";
import HeroSection from "../components/HeroSection";
import TestimonialSection from "../components/TestimonialSection";
import ProblemSection from "../components/ProblemSection";
import BenefitsSection from "../components/BenefitsSection";
import PersonalStorySection from "../components/PersonalStorySection";
import HowItWorksSection from "../components/HowItWorksSection";
import ResultsSlider from "../components/ResultsSlider";
import FinalCTASection from "../components/FinalCTASection";

const HomePage = () => {
  return (
    <main>
      <HeroSection />
      <TestimonialSection />
      <ProblemSection />
      <BenefitsSection />
      <PersonalStorySection />
      <HowItWorksSection />
      <ResultsSlider />
      <FinalCTASection />
    </main>
  );
};

export default HomePage;
