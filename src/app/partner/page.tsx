import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PartnersSection } from "@/components/sections/PartnersSection";

export const metadata: Metadata = {
  title: "Partner Kami | Matra",
  description:
    "Bisnis, institusi pendidikan, dan komunitas yang membangun bersama Matra.",
};

export default function PartnerPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />
      <main className="pt-10">
        <PartnersSection />
      </main>
      <Footer />
    </div>
  );
}
