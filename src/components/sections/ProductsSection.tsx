"use client";

import React from "react";
import { ArrowUpRight, Boxes, Check, GraduationCap, Users } from "lucide-react";
import { productsData, type ProductId } from "@/data/landing";
import { useDemoModal } from "@/components/modal/DemoModalProvider";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

const PRODUCT_ICONS: Record<ProductId, typeof Boxes> = {
  lms: GraduationCap,
  erp: Boxes,
  crm: Users,
};

export function ProductsSection() {
  const { openDemoModal } = useDemoModal();

  return (
    <section
      id="produk"
      className="border-b border-[#EAEAEA] bg-white scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-[1760px] border-x border-transparent px-4 py-20 sm:px-6 sm:py-24 lg:w-[94%] lg:border-[#EAEAEA] lg:px-10 lg:py-28 xl:px-14 2xl:px-16">
        <Reveal className="max-w-2xl xl:max-w-3xl">
          <p className="font-mono text-xs text-[#737373]">
            {productsData.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] leading-[1.15] text-[#0A0A0A] sm:text-4xl 2xl:text-[42px]">
            {productsData.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#525252]">
            {productsData.description}
          </p>
        </Reveal>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
          {productsData.products.map((product) => {
            const Icon = PRODUCT_ICONS[product.id];
            return (
              <StaggerItem
                key={product.id}
                id={`produk-${product.id}`}
                className="flex scroll-mt-24 flex-col rounded-xl border border-[#EAEAEA] bg-white p-6 transition-colors duration-200 hover:border-[#D4D4D4] sm:p-7"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#EAEAEA] bg-[#FAFAFA]">
                    <Icon
                      className="h-5 w-5 text-[#0A0A0A]"
                      strokeWidth={1.5}
                    />
                  </span>
                  <span className="rounded-md border border-[#EAEAEA] bg-[#FAFAFA] px-2 py-1 font-mono text-[11px] text-[#525252]">
                    {product.status}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                  {product.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#737373]">
                  {product.audience}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#525252]">
                  {product.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#EAEAEA] pt-5">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#525252]"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0A0A0A]"
                        strokeWidth={1.75}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <button
                    type="button"
                    onClick={() => openDemoModal(product.need)}
                    className="group inline-flex items-center gap-1.5 rounded-md border border-[#EAEAEA] bg-white px-4 py-2.5 text-sm font-medium text-[#0A0A0A] transition-colors hover:border-[#D4D4D4] hover:bg-[#FAFAFA]"
                  >
                    {product.cta}
                    <ArrowUpRight
                      className="h-4 w-4 text-[#737373] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                    />
                  </button>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
