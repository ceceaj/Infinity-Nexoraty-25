"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Camera,
  Megaphone,
  ArrowRight,
  ImagePlus,
  Sparkles,
  Upload,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

type GalleryFilter =
  | "ALL"
  | "MOKAKU 2025"
  | "MAKAB WANAYASA"
  | "LAB CODING & TUGAS"
  | "MEME & ABSURD";

interface EmptyGallerySlot {
  slotCode: string;
  category: Exclude<GalleryFilter, "ALL">;
  suggestedTitle: string;
  hint: string;
  aspect: "square" | "tall" | "wide";
}

const CATEGORIES: GalleryFilter[] = [
  "ALL",
  "MOKAKU 2025",
  "MAKAB WANAYASA",
  "LAB CODING & TUGAS",
  "MEME & ABSURD",
];

const EMPTY_SLOTS: EmptyGallerySlot[] = [
  {
    slotCode: "SLOT KOSONG #01",
    category: "MOKAKU 2025",
    suggestedTitle: "Dokumentasi MOKAKU UPI Purwakarta 2025",
    hint: "Foto bareng angkatan dengan slayer & almamater PSTI 2025.",
    aspect: "tall",
  },
  {
    slotCode: "SLOT KOSONG #02",
    category: "MAKAB WANAYASA",
    suggestedTitle: "Malam Keakraban (MAKAB) Nexoraty XXV",
    hint: "Momen api unggun, outbound, atau foto kebersamaan MAKAB.",
    aspect: "square",
  },
  {
    slotCode: "SLOT KOSONG #03",
    category: "LAB CODING & TUGAS",
    suggestedTitle: "Praktikum Lab & Begadang Tugas Coding",
    hint: "Foto suasana kelas, praktikum lab, atau diskusi kelompok.",
    aspect: "wide",
  },
  {
    slotCode: "SLOT KOSONG #04",
    category: "MEME & ABSURD",
    suggestedTitle: "Meme Kocak & Momen Absurd Kelas A/B/C",
    hint: "Aib lucu (yang sopan ya!) atau meme relate anak PSTI 2025.",
    aspect: "square",
  },
  {
    slotCode: "SLOT KOSONG #05",
    category: "MOKAKU 2025",
    suggestedTitle: "Foto Bareng Kelas 3A, 3B, & 3C",
    hint: "Potret kekompakan tiap kelas di lingkungan kampus UPI Purwakarta.",
    aspect: "wide",
  },
  {
    slotCode: "SLOT KOSONG #06",
    category: "MAKAB WANAYASA",
    suggestedTitle: "Momen Event, Turnamen & Hangout Angkatan",
    hint: "Dies Natalis, mabar, bukber, atau nongkrong bareng anak XXV.",
    aspect: "tall",
  },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryFilter>("ALL");

  const visibleSlots =
    activeCategory === "ALL"
      ? EMPTY_SLOTS
      : EMPTY_SLOTS.filter((s) => s.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Terminal Breadcrumb */}
      <div className="bg-white dark:bg-[#0D2238] border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[3px_3px_0px_#092d45] dark:shadow-[3px_3px_0px_#0284C7] px-4 py-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
        <div className="flex items-center gap-2 font-bold text-[#092d45] dark:text-white">
          <span className="w-2.5 h-2.5 bg-[#F59E0B] inline-block animate-pulse" />
          <span>
            [MEDIA_STREAM // GALLERY] &gt; STATUS: PREVIEW_MODE &gt;
            OPEN_FOR_SUBMISSIONS
          </span>
        </div>
        <span className="px-2 py-0.5 bg-[#F59E0B] text-[#092d45] font-bold">
          [ 0 FOTO ASLI // SLOT TERBUKA ]
        </span>
      </div>

      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-block px-2.5 py-0.5 bg-[#092d45] dark:bg-[#38BDF8] text-white dark:text-[#06121E] font-mono text-[11px] font-bold">
            // MEMORY_LOG: PSTI UPI PURWAKARTA
          </span>
          <h1 className="font-[family-name:var(--font-silkscreen)] text-3xl sm:text-4xl font-bold text-[#092d45] dark:text-white">
            GALLERY // RANDOM MOMENTS
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Ruang arsip polaroid kebersamaan angkatan Infinity Nexora (NEXORATY
            XXV). Saat ini masih berupa slot preview kosong — yuk isi bareng
            pakai foto asli kita!
          </p>
        </div>

        <div className="brutal-card px-5 py-3.5 flex items-center gap-4 shrink-0">
          <div className="w-11 h-11 bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] flex items-center justify-center">
            <ImagePlus className="w-6 h-6 text-[#0284C7] dark:text-[#38BDF8]" />
          </div>
          <div>
            <div className="font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400">
              // ARCHIVE_STATUS
            </div>
            <div className="font-[family-name:var(--font-silkscreen)] text-xl font-bold text-[#F59E0B]">
              PREVIEW
            </div>
          </div>
        </div>
      </div>

      {/* PROMINENT RETRO NOTICE BANNER (TOP) */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-[#092d45] dark:bg-[#0D2238] text-white border-2 border-[#092d45] dark:border-[#F59E0B] shadow-[6px_6px_0px_#F59E0B] p-6 sm:p-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-[#F59E0B] text-[#092d45] border-2 border-white flex items-center justify-center shrink-0">
            <Megaphone className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold text-[#F59E0B]">
              <span className="w-2 h-2 bg-[#F59E0B] animate-pulse" />
              <span>NOTICE // SLOT GALERI TERBUKA</span>
            </div>
            <h2 className="font-[family-name:var(--font-silkscreen)] text-lg sm:text-2xl font-bold text-white leading-snug">
              GALERI MASIH KOSONG — YUK ISI BARENG!
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed max-w-2xl">
              Halaman ini masih berupa preview dan belum berisi dokumentasi
              asli. Punya foto kebersamaan, momen kocak, atau meme angkatan?
              Kirim ke Admin biar langsung dipajang di sini!
            </p>
          </div>
        </div>

        <a
          href={SITE_CONFIG.admin.gallerySubmitUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-3.5 bg-[#F59E0B] hover:bg-white text-[#092d45] font-mono text-xs sm:text-sm font-bold border-2 border-white shadow-[4px_4px_0px_#4379b8] inline-flex items-center gap-2 shrink-0 transition-colors"
        >
          <Camera className="w-4 h-4" />
          <span>Kirim Foto via WhatsApp →</span>
        </a>
      </motion.section>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-2 font-mono text-xs font-bold border-2 border-[#092d45] dark:border-[#38BDF8] cursor-pointer transition-colors ${
                active
                  ? "bg-[#092d45] dark:bg-[#38BDF8] text-white dark:text-[#06121E] shadow-[2px_2px_0px_#4379b8]"
                  : "bg-white dark:bg-[#0D2238] text-[#092d45] dark:text-slate-200 hover:bg-[#F8FAFC] dark:hover:bg-[#06121E]"
              }`}
            >
              [{cat === "ALL" ? "SEMUA SLOT PREVIEW" : cat}]
            </button>
          );
        })}
      </div>

      {/* WIREFRAME EMPTY PREVIEW MASONRY GRID */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {visibleSlots.map((slot, idx) => (
          <motion.a
            key={slot.slotCode}
            href={SITE_CONFIG.admin.gallerySubmitUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="break-inside-avoid brutal-wireframe p-4 flex flex-col gap-3 group block"
          >
            {/* Top Wireframe Tag */}
            <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold">
              <span className="px-2 py-0.5 bg-[#F8FAFC] dark:bg-[#06121E] border border-dashed border-[#092d45] dark:border-[#38BDF8] text-[#092d45] dark:text-[#38BDF8]">
                [ {slot.slotCode} ]
              </span>
              <span className="px-2 py-0.5 bg-[#F59E0B]/20 border border-[#F59E0B] text-[#092d45] dark:text-[#F59E0B]">
                [ PREVIEW ]
              </span>
            </div>

            {/* Clean Wireframe Placeholder Box */}
            <div
              className={`pixel-grid-bg border-2 border-dashed border-[#092d45]/50 dark:border-[#38BDF8]/50 flex flex-col items-center justify-center p-6 text-center gap-3 transition-colors group-hover:border-[#F59E0B] ${
                slot.aspect === "tall"
                  ? "min-h-[220px]"
                  : slot.aspect === "wide"
                  ? "min-h-[155px]"
                  : "min-h-[185px]"
              }`}
            >
              <div className="w-12 h-12 bg-white dark:bg-[#0D2238] border-2 border-dashed border-[#092d45] dark:border-[#38BDF8] flex items-center justify-center group-hover:bg-[#F59E0B] group-hover:text-[#092d45] transition-colors">
                <Upload className="w-5 h-5 text-[#4379b8] dark:text-[#38BDF8] group-hover:text-[#092d45]" />
              </div>
              <div className="space-y-1">
                <div className="font-mono text-xs font-bold text-[#092d45] dark:text-white">
                  BELUM ADA FOTO ASLI
                </div>
                <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  Klik slot ini untuk kirim foto via WhatsApp
                </div>
              </div>
            </div>

            {/* Suggested Content Info */}
            <div className="space-y-1">
              <div className="font-mono text-[10px] font-bold text-[#0284C7] dark:text-[#38BDF8]">
                KATEGORI: {slot.category}
              </div>
              <h3 className="font-mono font-bold text-sm text-[#092d45] dark:text-white">
                {slot.suggestedTitle}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {slot.hint}
              </p>
            </div>

            <div className="pt-2 border-t border-dashed border-[#092d45]/25 dark:border-[#38BDF8]/30 flex items-center justify-between font-mono text-[11px] font-bold text-[#4379b8] dark:text-[#38BDF8] group-hover:text-[#F59E0B]">
              <span>ISI SLOT INI SEKARANG</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </motion.a>
        ))}
      </div>

      {/* Bottom Reminder CTA */}
      <div className="brutal-card p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-[#F59E0B] shrink-0" />
          <p className="text-xs sm:text-sm font-medium text-[#092d45] dark:text-slate-200">
            Foto yang dikirim akan langsung dikurasi &amp; dipajang oleh Tim
            Kominfo di halaman Galeri resmi Nexoraty XXV.
          </p>
        </div>
        <a
          href={SITE_CONFIG.admin.gallerySubmitUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 bg-[#092d45] dark:bg-[#38BDF8] hover:bg-[#4379b8] text-white dark:text-[#06121E] font-mono text-xs font-bold brutal-btn shrink-0"
        >
          Kirim Foto via WhatsApp →
        </a>
      </div>
    </div>
  );
}
