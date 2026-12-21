import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AboutSection } from "@/components/sections/AboutSection";
import { ClosingCta } from "@/components/sections/ClosingCta";

export const metadata: Metadata = {
  title: "Tentang Matra | Visi Kami",
  description:
    "Visi, pendekatan, dan cara kerja Matra dalam membangun aplikasi web custom, sistem operasional (ERP, CRM, portal, LMS), dan website bisnis di Indonesia.",
};

export default function TentangPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />
      <main className="pt-10">
        <AboutSection />
        <ClosingCta />
      </main>
      <Footer />
    </div>
  );
}
