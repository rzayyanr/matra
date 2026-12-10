import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ModuleMarquee } from "@/components/sections/ModuleMarquee";
import { AboutSection } from "@/components/sections/AboutSection";
import { PlatformBento } from "@/components/sections/PlatformBento";
import { DataSignalsSection } from "@/components/sections/DataSignalsSection";
import { CustomServices } from "@/components/sections/CustomServices";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ClosingCta } from "@/components/sections/ClosingCta";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />
      <main>
        <HeroSection />
        <ModuleMarquee />
        <AboutSection />
        <PlatformBento />
        <DataSignalsSection />
        <CustomServices />
        <PartnersSection />
        <FaqSection />
        <ClosingCta />
      </main>
      <Footer />
    </div>
  );
}
