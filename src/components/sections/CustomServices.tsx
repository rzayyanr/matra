"use client";

import React from "react";
import {
  ArrowUpRight,
  Blocks,
  Check,
  LayoutGrid,
  Terminal,
} from "lucide-react";
import { customServicesData } from "@/data/landing";
import { useDemoModal } from "@/components/modal/DemoModalProvider";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { ServiceVisual } from "./ServiceVisuals";

const PRINCIPLE_ICONS = [Blocks, LayoutGrid, Terminal] as const;

export function CustomServices() {
  const { openDemoModal } = useDemoModal();

  return (
    <section
      id="layanan"
      className="border-b border-[#EAEAEA] bg-white scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-[1760px] border-x border-transparent px-4 py-20 sm:px-6 sm:py-24 lg:w-[94%] lg:border-[#EAEAEA] lg:px-10 lg:py-28 xl:px-14 2xl:px-16">
        <Reveal className="max-w-2xl xl:max-w-3xl">
          <p className="font-mono text-xs text-[#737373]">
            {customServicesData.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] leading-[1.15] text-[#0A0A0A] sm:text-4xl 2xl:text-[42px]">
            {customServicesData.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#525252]">
            {customServicesData.description}
          </p>
        </Reveal>

        {/* Hairline-divided 3-column grid with animated monochrome visual stages */}
        <StaggerContainer className="mt-12 grid grid-cols-1 divide-y divide-[#EAEAEA] overflow-hidden rounded-xl border border-[#EAEAEA] bg-white lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {customServicesData.services.map((service, index) => (
            <StaggerItem
              key={service.id}
              className="flex flex-col justify-between p-6 transition-colors duration-200 hover:bg-[#FAFAFA]/40 sm:p-8"
            >
              <div>
                <ServiceVisual serviceId={service.id} />

                <span className="font-mono text-xs text-[#737373]">
                  0{index + 1}
                </span>
                <h3 className="mt-2.5 text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525252]">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#EAEAEA] pt-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#525252]"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0A0A0A]"
                        strokeWidth={1.75}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <button
                  type="button"
                  onClick={() => openDemoModal(service.defaultNeed)}
                  className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#0A0A0A] underline decoration-[#D4D4D4] underline-offset-4 transition-colors hover:decoration-[#0A0A0A]"
                >
                  Diskusikan kebutuhan ini
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </button>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Engineering Principles strip with crisp monochrome icons */}
        <Reveal
          delay={0.1}
          className="mt-10 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-6 sm:p-8"
        >
          <p className="font-mono text-xs text-[#737373]">
            {customServicesData.principlesTitle}
          </p>
          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {customServicesData.principles.map((principle, index) => {
              const Icon = PRINCIPLE_ICONS[index] ?? Blocks;
              return (
                <div
                  key={principle.title}
                  className="-m-3.5 rounded-lg border border-transparent p-3.5 transition-colors duration-200 hover:border-[#EAEAEA] hover:bg-white"
                >
                  <div className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#EAEAEA] bg-white text-[#0A0A0A]">
                    <Icon className="h-4 w-4" strokeWidth={1.5} />
                  </div>
                  <h4 className="mt-3 text-sm font-semibold text-[#0A0A0A]">
                    {principle.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#525252]">
                    {principle.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
