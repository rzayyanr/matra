import Link from "next/link";
import { ArrowRight, Boxes, FileSpreadsheet, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { aboutData, heroData, type AboutOutcomeId } from "@/data/landing";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

const CONTAINER =
  "mx-auto w-full max-w-[1760px] border-x border-transparent px-4 py-20 sm:px-6 sm:py-24 lg:w-[94%] lg:border-[#EAEAEA] lg:px-10 lg:py-28 xl:px-14 2xl:px-16";

const EYEBROW = "font-mono text-xs text-[#737373]";

const SECTION_TITLE =
  "mt-2.5 text-3xl font-semibold tracking-[-0.03em] leading-[1.15] text-[#0A0A0A] text-balance sm:text-4xl 2xl:text-[42px]";

const TEXT_LINK =
  "group inline-flex items-center gap-1.5 text-sm font-medium text-[#0A0A0A] underline decoration-[#D4D4D4] underline-offset-4 transition-colors hover:decoration-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]";

/** Ikon sama dengan tab modul di WorkspacePreview, supaya modulnya mudah dikenali. */
const OUTCOME_ICONS: Record<AboutOutcomeId, LucideIcon> = {
  stok: Boxes,
  penjualan: Users,
  "arus-kas": FileSpreadsheet,
};

function LinkArrow() {
  return (
    <ArrowRight
      aria-hidden="true"
      className="h-4 w-4 text-[#737373] transition-transform duration-200 group-hover:translate-x-0.5"
      strokeWidth={1.5}
    />
  );
}

function VisionSection() {
  const { vision } = aboutData;

  return (
    <section
      id="tentang"
      className="border-b border-[#EAEAEA] bg-white scroll-mt-16"
    >
      <div className={CONTAINER}>
        <Reveal className="max-w-5xl">
          <p className={EYEBROW}>{vision.eyebrow}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.035em] leading-[1.08] text-[#0A0A0A] text-balance sm:text-5xl lg:text-[56px] 2xl:text-[64px]">
            {vision.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#525252] sm:text-lg">
            {vision.description}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="mt-14 grid grid-cols-1 gap-6 border-t border-[#EAEAEA] pt-6 sm:grid-cols-3 sm:gap-8 lg:mt-20">
            {vision.facts.map((fact) => (
              <div key={fact.label}>
                <dt className={EYEBROW}>{fact.label}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#0A0A0A]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function ApproachSection() {
  const { approach } = aboutData;

  return (
    <section
      id="pendekatan"
      className="border-b border-[#EAEAEA] bg-white scroll-mt-16"
    >
      <div className={CONTAINER}>
        <Reveal className="max-w-2xl xl:max-w-3xl">
          <p className={EYEBROW}>{approach.eyebrow}</p>
          <h2 className={SECTION_TITLE}>{approach.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-[#525252]">
            {approach.description}
          </p>
        </Reveal>

        <StaggerContainer className="mt-12 grid grid-cols-1 divide-y divide-[#EAEAEA] border-y border-[#EAEAEA] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          {approach.pillars.map((pillar) => (
            <StaggerItem
              key={pillar.title}
              className="flex flex-col py-8 lg:px-10 lg:py-10 lg:first:pl-0 lg:last:pr-0"
            >
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#525252]">
                {pillar.detail}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {pillar.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-[#EAEAEA] bg-[#FAFAFA] px-3 py-1.5 text-xs text-[#525252]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <Link href={pillar.link.href} className={`${TEXT_LINK} mt-8 self-start`}>
                {pillar.link.label}
                <LinkArrow />
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Reveal className="mt-16">
          <h3 className="text-base font-semibold tracking-[-0.015em] text-[#0A0A0A]">
            {approach.stepsTitle}
          </h3>
          <ol className="mt-6 grid grid-cols-1 border-l border-t border-[#EAEAEA] sm:grid-cols-2 lg:grid-cols-4">
            {approach.steps.map((step, index) => (
              <li
                key={step.title}
                className="border-b border-r border-[#EAEAEA] p-6"
              >
                <span className="font-mono text-xs text-[#737373] tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4 className="mt-3 text-sm font-semibold text-[#0A0A0A]">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#525252]">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

function OutcomeSection() {
  const { outcome } = aboutData;

  return (
    <section
      id="hasil"
      className="border-b border-[#EAEAEA] bg-white scroll-mt-16"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className={EYEBROW}>{outcome.eyebrow}</p>
            <h2 className={SECTION_TITLE}>{outcome.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-[#525252]">
              {outcome.description}
            </p>
            <ul className="mt-8 space-y-3">
              {outcome.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={TEXT_LINK}>
                    {link.label}
                    <LinkArrow />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="workspace-frame-shadow overflow-hidden rounded-xl border border-[#EAEAEA] bg-white">
              <div className="flex items-center gap-3 border-b border-[#EAEAEA] bg-[#FAFAFA] px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E5E5E5]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E5E5E5]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E5E5E5]" />
                </div>
                <span className="font-mono text-[11px] text-[#737373]">
                  {heroData.workspaceMeta.urlLabel}
                </span>
              </div>
              <ul className="divide-y divide-[#EAEAEA]">
                {outcome.items.map((item) => {
                  const Icon = OUTCOME_ICONS[item.id];
                  return (
                    <li key={item.id} className="flex gap-4 p-6 sm:p-7">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#EAEAEA] bg-[#FAFAFA] text-[#0A0A0A]">
                        <Icon className="h-4 w-4" strokeWidth={1.5} />
                      </span>
                      <div>
                        <h3 className="text-base font-semibold tracking-[-0.015em] text-[#0A0A0A]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#525252]">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <>
      <VisionSection />
      <ApproachSection />
      <OutcomeSection />
    </>
  );
}
