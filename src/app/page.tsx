import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { HeroStorySection } from "@/components/sections/HeroStorySection";
import { WorkspacePreviewSection } from "@/components/sections/WorkspacePreviewSection";
import { ModuleMarquee } from "@/components/sections/ModuleMarquee";
import { PlatformBento } from "@/components/sections/PlatformBento";
import { DataSignalsSection } from "@/components/sections/DataSignalsSection";
import { CustomServices } from "@/components/sections/CustomServices";
import { FaqSection } from "@/components/sections/FaqSection";
import { ClosingCta } from "@/components/sections/ClosingCta";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />
      <main>
        <HeroSection />
        <HeroStorySection />
        <WorkspacePreviewSection />
        <ModuleMarquee />
        <PlatformBento />
        <DataSignalsSection />
        <CustomServices />
        <FaqSection />
        <ClosingCta />
      </main>
      <Footer />
    </div>
  );
}
