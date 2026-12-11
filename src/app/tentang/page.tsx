import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AboutSection } from "@/components/sections/AboutSection";

export const metadata: Metadata = {
  title: "Tentang Matra | Visi Kami",
  description:
    "Siapa Matra dan visi yang menjadi dasar setiap sistem ERP, CRM, dan software custom yang kami bangun.",
};

export default function TentangPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />
      <main className="pt-10">
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}
