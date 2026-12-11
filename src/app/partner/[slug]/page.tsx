import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PartnerLogo } from "@/components/sections/PartnerLogo";
import { partnersData } from "@/data/landing";

type PartnerParams = Promise<{ slug: string }>;

export function generateStaticParams() {
  return partnersData.partners.map((partner) => ({ slug: partner.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: PartnerParams;
}): Promise<Metadata> {
  const { slug } = await params;
  const partner = partnersData.partners.find((item) => item.slug === slug);

  if (!partner) {
    return { title: "Partner tidak ditemukan | Matra" };
  }

  const title = partner.name || partner.role;

  return {
    title: `${title} | Partner Matra`,
    description:
      partner.about ||
      `${title} membangun bersama Matra. Profil dan lingkup kerja sama mitra.`,
  };
}

export default async function PartnerDetailPage({
  params,
}: {
  params: PartnerParams;
}) {
  const { slug } = await params;
  const partner = partnersData.partners.find((item) => item.slug === slug);

  if (!partner) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />
      <main>
        <section className="border-b border-[#EAEAEA] bg-white">
          <div className="mx-auto w-full max-w-[1760px] border-x border-transparent px-4 py-16 sm:px-6 sm:py-20 lg:w-[94%] lg:border-[#EAEAEA] lg:px-10 lg:py-24 xl:px-14 2xl:px-16">
            <Link
              href="/partner"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#737373] transition-colors hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              Semua partner
            </Link>

            {partner.logo && (
              <div className="mt-10">
                <PartnerLogo
                  emblemSrc={partner.logo.emblemSrc}
                  wordmarkSrc={partner.logo.wordmarkSrc}
                  name={partner.name || partner.role}
                  size="detail"
                />
              </div>
            )}

            <p
              className={`${partner.logo ? "mt-5" : "mt-10"} font-mono text-xs text-[#737373]`}
            >
              {partner.role}
            </p>
            <h1 className="mt-2.5 max-w-3xl text-3xl font-semibold tracking-[-0.03em] leading-[1.15] text-[#0A0A0A] sm:text-4xl 2xl:text-[42px]">
              {partner.name || partner.role}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525252]">
              {partner.about ||
                "Penjelasan singkat tentang mitra ini akan dilengkapi."}
            </p>

            {(partner.location || partner.website) && (
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#737373]">
                {partner.location && (
                  <span className="font-mono">{partner.location}</span>
                )}
                {partner.website && (
                  <a
                    href={partner.website.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[#0A0A0A] underline decoration-[#D4D4D4] underline-offset-4 transition-colors hover:decoration-[#0A0A0A]"
                  >
                    {partner.website.label}
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                )}
              </div>
            )}
          </div>
        </section>

        <section className="border-b border-[#EAEAEA] bg-white">
          <div className="mx-auto w-full max-w-[1760px] border-x border-transparent px-4 py-14 sm:px-6 sm:py-16 lg:w-[94%] lg:border-[#EAEAEA] lg:px-10 lg:py-20 xl:px-14 2xl:px-16">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#737373]">
              Yang kami bangun untuk mereka
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525252]">
              {partner.built ||
                "Ruang lingkup pekerjaan bersama mitra ini akan dilengkapi."}
            </p>
            {partner.deliverables && partner.deliverables.length > 0 && (
              <ul className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
                {partner.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAFA] px-4 py-3 text-sm leading-relaxed text-[#525252]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0A0A0A]"
                      strokeWidth={1.75}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
