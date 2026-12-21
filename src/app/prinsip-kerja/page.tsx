import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { EngineeringPrinciplesPanel } from "@/components/sections/EngineeringPrinciplesPanel";
import { principlesData } from "@/data/landing";

export const metadata: Metadata = {
  title: "Prinsip Kerja | Matra",
  description:
    "Tiga prinsip engineering Matra: arsitektur yang siap bertumbuh, antarmuka yang cepat dipelajari tim, dan akses langsung ke engineer.",
};

export default function PrinsipKerjaPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />
      <main className="pt-10">
        <section className="border-b border-[#EAEAEA] bg-white">
          <div className="mx-auto w-full max-w-[1760px] border-x border-transparent px-4 py-20 sm:px-6 sm:py-24 lg:w-[94%] lg:border-[#EAEAEA] lg:px-10 lg:py-28 xl:px-14 2xl:px-16">
            <Reveal className="max-w-2xl xl:max-w-3xl">
              <p className="font-mono text-xs text-[#737373]">Prinsip Kerja</p>
              <h1 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] leading-[1.15] text-[#0A0A0A] sm:text-4xl 2xl:text-[42px]">
                Cara kami membangun dan merawat sistem.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#525252]">
                Tiga prinsip yang kami pegang di setiap proyek aplikasi web
                custom, sistem operasional, dan website bisnis.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10">
              <EngineeringPrinciplesPanel items={principlesData.items} />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
