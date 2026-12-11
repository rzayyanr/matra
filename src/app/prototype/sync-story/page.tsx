/**
 * PROTOTIPE (cabang prototype/sync-story, jangan di-merge ke main):
 * varian cerita "spreadsheet terpecah → satu sistem". A-C digerakkan scroll,
 * D berupa loop otomatis di hero. Workspace Preview di bawahnya menyimulasikan
 * Opsi A penempatan. Ganti varian dengan ?variant=A|B|C|D atau tombol panah.
 */

import { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WorkspacePreview } from "@/components/preview/WorkspacePreview";
import { SyncStoryPrototype } from "@/components/prototype/sync-story/SyncStoryPrototype";

export const metadata: Metadata = {
  title: "Prototipe: Sync Story | Matra",
  robots: { index: false, follow: false },
};

export default function SyncStoryPrototypePage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />
      <main>
        <Suspense fallback={null}>
          <SyncStoryPrototype />
        </Suspense>

        <section className="border-b border-[#EAEAEA] bg-white">
          <div className="mx-auto w-full max-w-[1760px] px-4 py-16 sm:px-6 lg:w-[94%] lg:px-10 lg:py-24">
            <WorkspacePreview />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
