"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  buildDemoWhatsAppMessage,
  buildWhatsAppUrl,
  type DemoRequestPayload,
  type NeedOption,
} from "@/config/site";
import { MatraLogo } from "@/components/brand/MatraLogo";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";

const NEED_OPTIONS: NeedOption[] = [
  "Matra LMS",
  "Matra ERP",
  "Matra CRM",
  "Aplikasi Web & Sistem Custom",
  "Sistem Operasional (ERP/CRM)",
  "Website & Landing Page",
  "Integrasi & Migrasi Data",
];

interface DemoModalProps {
  defaultNeed: NeedOption | null;
  onClose: () => void;
}

export function DemoModal({ defaultNeed, onClose }: DemoModalProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [needs, setNeeds] = useState<NeedOption[]>(
    defaultNeed ? [defaultNeed] : ["Aplikasi Web & Sistem Custom"]
  );
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedPayload, setSubmittedPayload] =
    useState<DemoRequestPayload | null>(null);

  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    firstInputRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const toggleNeed = (option: NeedOption) => {
    setNeeds((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
    if (errors.needs) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.needs;
        return next;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) {
      nextErrors.name = "Nama lengkap wajib diisi.";
    }
    if (!company.trim()) {
      nextErrors.company = "Nama bisnis atau perusahaan wajib diisi.";
    }
    if (!contact.trim()) {
      nextErrors.contact = "Masukkan nomor WhatsApp atau email aktif.";
    }
    if (needs.length === 0) {
      nextErrors.needs = "Pilih minimal satu kebutuhan sistem.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmittedPayload({
      name: name.trim(),
      company: company.trim(),
      contact: contact.trim(),
      needs,
      notes: notes.trim(),
    });
  };

  const handleReset = () => {
    setSubmittedPayload(null);
    setName("");
    setCompany("");
    setContact("");
    setNeeds(defaultNeed ? [defaultNeed] : ["Aplikasi Web & Sistem Custom"]);
    setNotes("");
    setErrors({});
  };

  const whatsappUrl = submittedPayload
    ? buildWhatsAppUrl(buildDemoWhatsAppMessage(submittedPayload))
    : "";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/40 p-4 backdrop-blur-[2px]"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-modal-title"
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 6 }}
        transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
        className="w-full max-w-lg rounded-xl border border-[#EAEAEA] bg-white p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#EAEAEA] pb-5">
          <div>
            <MatraLogo size={20} className="mb-3" />
            <h2
              id="demo-modal-title"
              className="text-xl font-semibold tracking-[-0.025em] text-[#0A0A0A]"
            >
              {submittedPayload
                ? "Ringkasan jadwal demo siap dikirim"
                : "Jadwalkan Demo & Konsultasi"}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[#525252]">
              {submittedPayload
                ? "Lanjutkan ke WhatsApp untuk mengirim detail kebutuhan Anda langsung ke tim engineer Matra."
                : "Ceritakan singkat alur operasional Anda. Sesi berlangsung 30 menit bersama tim inti Matra."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#EAEAEA] text-[#525252] transition-colors hover:border-[#D4D4D4] hover:text-[#0A0A0A]"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {submittedPayload ? (
            <motion.div
              key="submitted"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="mt-6 space-y-5"
            >
              <div className="rounded-lg border border-[#EAEAEA] bg-[#FAFAFA] p-4 text-sm">
                <div className="mb-3 flex items-center gap-2 font-medium text-[#0A0A0A]">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0A0A0A] text-white">
                    <Check className="h-3 w-3" strokeWidth={2} />
                  </span>
                  Detail Permintaan Demo
                </div>
                <dl className="space-y-2 text-[#525252]">
                  <div className="flex justify-between gap-4 border-t border-[#EAEAEA] pt-2">
                    <dt className="text-[#737373]">Nama</dt>
                    <dd className="text-right font-medium text-[#0A0A0A]">
                      {submittedPayload.name}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-[#EAEAEA] pt-2">
                    <dt className="text-[#737373]">Bisnis</dt>
                    <dd className="text-right font-medium text-[#0A0A0A]">
                      {submittedPayload.company}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-[#EAEAEA] pt-2">
                    <dt className="text-[#737373]">Kontak</dt>
                    <dd className="text-right font-mono text-xs text-[#0A0A0A]">
                      {submittedPayload.contact}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-[#EAEAEA] pt-2">
                    <dt className="text-[#737373]">Kebutuhan</dt>
                    <dd className="text-right font-medium text-[#0A0A0A]">
                      {submittedPayload.needs.join(", ")}
                    </dd>
                  </div>
                  {submittedPayload.notes && (
                    <div className="border-t border-[#EAEAEA] pt-2">
                      <dt className="text-[#737373]">Catatan</dt>
                      <dd className="mt-1 text-[#0A0A0A]">
                        {submittedPayload.notes}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#0A0A0A] px-4 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#262626] active:scale-[0.98]"
                >
                  Lanjutkan ke WhatsApp
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center rounded-md border border-[#EAEAEA] bg-white px-4 py-2.5 text-sm font-medium text-[#0A0A0A] transition-colors hover:border-[#D4D4D4] hover:bg-[#FAFAFA]"
                >
                  Ubah Data
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              onSubmit={handleSubmit}
              noValidate
              className="mt-5 space-y-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="demo-name"
                    className="mb-1.5 block text-xs font-medium text-[#0A0A0A]"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    ref={firstInputRef}
                    id="demo-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="cth. Andi Pratama"
                    className="w-full rounded-md border border-[#EAEAEA] bg-white px-3 py-2 text-sm text-[#0A0A0A] placeholder:text-[#A3A3A3] focus:border-[#0A0A0A] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-[#9F2F2D]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="demo-company"
                    className="mb-1.5 block text-xs font-medium text-[#0A0A0A]"
                  >
                    Nama Bisnis / Perusahaan
                  </label>
                  <input
                    id="demo-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="cth. PT Sinar Niaga"
                    className="w-full rounded-md border border-[#EAEAEA] bg-white px-3 py-2 text-sm text-[#0A0A0A] placeholder:text-[#A3A3A3] focus:border-[#0A0A0A] focus:outline-none"
                  />
                  {errors.company && (
                    <p className="mt-1 text-xs text-[#9F2F2D]">
                      {errors.company}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="demo-contact"
                  className="mb-1.5 block text-xs font-medium text-[#0A0A0A]"
                >
                  No. WhatsApp atau Email
                </label>
                <input
                  id="demo-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="cth. 0812-3456-7890 / nama@perusahaan.co.id"
                  className="w-full rounded-md border border-[#EAEAEA] bg-white px-3 py-2 text-sm text-[#0A0A0A] placeholder:text-[#A3A3A3] focus:border-[#0A0A0A] focus:outline-none"
                />
                {errors.contact && (
                  <p className="mt-1 text-xs text-[#9F2F2D]">
                    {errors.contact}
                  </p>
                )}
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-medium text-[#0A0A0A]">
                  Kebutuhan Utama
                </span>
                <div className="flex flex-wrap gap-2">
                  {NEED_OPTIONS.map((option) => {
                    const selected = needs.includes(option);
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => toggleNeed(option)}
                        aria-pressed={selected}
                        className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                          selected
                            ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                            : "border-[#EAEAEA] bg-[#FAFAFA] text-[#525252] hover:border-[#D4D4D4] hover:text-[#0A0A0A]"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
                {errors.needs && (
                  <p className="mt-1 text-xs text-[#9F2F2D]">{errors.needs}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="demo-notes"
                  className="mb-1.5 block text-xs font-medium text-[#0A0A0A]"
                >
                  Catatan Singkat{" "}
                  <span className="font-normal text-[#737373]">(opsional)</span>
                </label>
                <textarea
                  id="demo-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="cth. Ingin membangun aplikasi internal atau sistem operasional untuk menggantikan proses manual di spreadsheet."
                  className="w-full resize-none rounded-md border border-[#EAEAEA] bg-white px-3 py-2 text-sm text-[#0A0A0A] placeholder:text-[#A3A3A3] focus:border-[#0A0A0A] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 border-t border-[#EAEAEA] pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-md border border-[#EAEAEA] bg-white px-4 py-2 text-sm font-medium text-[#525252] transition-colors hover:border-[#D4D4D4] hover:text-[#0A0A0A]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-[#0A0A0A] px-4 py-2 text-sm font-medium text-white transition-all hover:bg-[#262626] active:scale-[0.98]"
                >
                  Siapkan Jadwal Demo
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
