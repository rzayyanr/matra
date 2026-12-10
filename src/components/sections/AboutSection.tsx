import { principlesData } from "@/data/landing";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { EngineeringPrinciplesPanel } from "./EngineeringPrinciplesPanel";

export function AboutSection() {
  return (
    <section
      id="tentang"
      className="border-b border-[#EAEAEA] bg-white scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-[1760px] border-x border-transparent px-4 py-20 sm:px-6 sm:py-24 lg:w-[94%] lg:border-[#EAEAEA] lg:px-10 lg:py-28 xl:px-14 2xl:px-16">
        <Reveal className="max-w-2xl xl:max-w-3xl">
          <p className="font-mono text-xs text-[#737373]">Tentang Kami</p>
          <h1 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] leading-[1.15] text-[#0A0A0A] sm:text-4xl 2xl:text-[42px]">
            Visi Kami
          </h1>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <EngineeringPrinciplesPanel items={principlesData.items} />
        </Reveal>
      </div>
    </section>
  );
}
