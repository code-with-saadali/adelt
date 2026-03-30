import React from "react";
import Hero from "./_components/Hero";
import Plan from "./_components/Plan";
import ClientsSection from "./_components/ClientsSection";
import CasesSection from "./cases/page";
import Testimonials from "./_components/Testimonials";
import AwardsSection from "./_components/AwardsSection";
import PricingSection from "./_components/PricingSection";
import CeoSection from "./_components/CeoSection";
import CtaSection from "./_components/CtaSection";
import Footer from "./_components/Footer";

export default function page() {
  return (
    <>
      <Hero />
      <div className="overflow-hidden">
        <Plan />
        <ClientsSection />
        <CasesSection />
        <Testimonials />
        <AwardsSection />
        <PricingSection />
        <CeoSection />
        <CtaSection />
        <Footer />
      </div>
    </>
  );
}
