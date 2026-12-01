"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Gamepad2,
  ArrowRight,
  Code2,
  Sparkles,
  PlusSquare,
  ExternalLink,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

type MasterpieceFilter = "ALL" | "WEB & APPS" | "GAMES" | "COMPETITION";

interface EmptyMasterpieceSlot {
  slotCode: string;
  category: Exclude<MasterpieceFilter, "ALL">;
  badgeLabel: string;
  isAward?: boolean;
  suggestedTitle: string;
  hint: string;
  exampleStack: string[];
}

const TABS: { id: MasterpieceFilter; label: string }[] = [
  { id: "ALL", label: "SEMUA SLOT" },
  { id: "WEB & APPS", label: "WEB & APPS" },
  { id: "GAMES", label: "GAMES" },
  { id: "COMPETITION", label: "JUARA LOMBA" },
];

const EMPTY_SLOTS: EmptyMasterpieceSlot[] = [
  {
    slotCode: "SLOT KOSONG #01",
    category: "COMPETITION",
    badgeLabel: "★ SLOT JUARA LOMBA",
    isAward: true,
    suggestedTitle: "Poster & Prestasi Juara Lomba",
    hint: "Menang GEMASTIK, PKM, Hackathon, Desain UI/UX, atau lomba nasional/kampus lainnya? Pajang di sini!",
    exampleStack: ["Lomba IT", "Sertifikat", "Tim XXV"],
  },
  {
    slotCode: "SLOT KOSONG #02",
    category: "WEB & APPS",
    badgeLabel: "WEB PROJECT",
    suggestedTitle: "Karya Website & Aplikasi Mobile",
    hint: "Project tugas besar, web portfolio keren, sistem informasi, atau aplikasi mobile buatan mahasiswa PSTI 2025.",
    exampleStack: ["Next.js", "React", "Flutter"],
  },
  {
    slotCode: "SLOT KOSONG #03",
    category: "GAMES",
    badgeLabel: "ARCADE GAME",
    suggestedTitle: "Karya Game 2D / 3D / Web Game",
    hint: "Punya game buatan sendiri di Unity, Godot, Phaser, atau Roblox? Kirim link demo & screenshot-nya!",
    exampleStack: ["Unity", "Godot", "HTML5"],
  },
  {
    slotCode: "SLOT KOSONG #04",
    category: "COMPETITION",
    badgeLabel: "★ SLOT UI/UX & DESAIN",
    isAward: true,
    suggestedTitle: "Case Study UI/UX & Desain Kreatif",
    hint: "Prototype Figma, desain aplikasi inovatif, atau karya poster visual kebanggaan angkatan.",
    exampleStack: ["Figma", "UI/UX", "Design"],
  },
  {
    slotCode: "SLOT KOSONG #05",
    category: "WEB & APPS",
    badgeLabel: "AI / IOT PROJECT",
    suggestedTitle: "Eksperimen AI, Data & IoT",
    hint: "Project machine learning, computer vision, Arduino/ESP32, atau automasi cerdas.",
    exampleStack: ["Python", "IoT", "AI"],
  },
  {
    slotCode: "SLOT KOSONG #06",
    category: "GAMES",
    badgeLabel: "OPEN SOURCE",
    suggestedTitle: "Tool, Library & Repo Open Source",
    hint: "Bot Discord/WhatsApp, CLI tool, atau library keren di GitHub yang layak diapresiasi angkatan.",
    exampleStack: ["GitHub", "TypeScript", "Open Source"],
  },
];

export default function MasterpiecePage() {
  const [category, setCategory] = useState<MasterpieceFilter>("ALL");

  const visibleSlots =
    category === "ALL"
      ? EMPTY_SLOTS
      : EMPTY_SLOTS.filter((s) => s.category === category);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Terminal Breadcrumb */}
      <div className="bg-white dark:bg-[#0D2238] border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[3px_3px_0px_#092d45] dark:shadow-[3px_3px_0px_#0284C7] px-4 py-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
        <div className="flex items-center gap-2 font-bold text-[#092d45] dark:text-white">
          <span className="w-2.5 h-2.5 bg-[#F59E0B] inline-block animate-pulse" />
          <span>
            [SYSTEM_EXEC // HALL_OF_FAME] &gt; STATUS: PREVIEW_SLOTS &gt;
            OPEN_FOR_SUBMISSION
          </span>
        </div>
        <span className="px-2 py-0.5 bg-[#F59E0B] text-[#092d45] font-bold">
          [ 0 KARYA TERDATA // SLOT TERBUKA ]
        </span>
      </div>

      {/* Header + Honest Status Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-7 space-y-2">
          <span className="inline-block px-2.5 py-0.5 bg-[#F8FAFC] dark:bg-[#0D2238] border-2 border-[#092d45] dark:border-[#38BDF8] font-mono text-[11px] font-bold text-[#4379b8] dark:text-[#38BDF8]">
            ■ PSTI UPI PURWAKARTA // ANGKATAN 2025
          </span>
          <h1 className="font-[family-name:var(--font-silkscreen)] text-3xl sm:text-4xl font-bold text-[#092d45] dark:text-white">
            MASTERPIECE // HALL OF FAME
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Etalase resmi karya software, game, desain UI/UX, dan prestasi
            kompetisi mahasiswa PSTI Angkatan 2025. Saat ini masih berupa slot
            preview kosong yang siap diisi karyamu!
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-3 gap-3">
          <div className="brutal-card p-3 sm:p-4 text-center">
            <div className="font-[family-name:var(--font-silkscreen)] text-2xl sm:text-3xl font-bold text-[#092d45] dark:text-white">
              00
            </div>
            <div className="font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400 mt-1">
              KARYA REAL
            </div>
          </div>
          <div className="brutal-card p-3 sm:p-4 text-center">
            <div className="font-[family-name:var(--font-silkscreen)] text-2xl sm:text-3xl font-bold text-[#F59E0B]">
              OPEN
            </div>
            <div className="font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400 mt-1">
              SLOT PRESTASI
            </div>
          </div>
          <div className="brutal-card p-3 sm:p-4 text-center">
            <div className="font-[family-name:var(--font-silkscreen)] text-2xl sm:text-3xl font-bold text-[#0284C7] dark:text-[#38BDF8]">
              XXV
            </div>
            <div className="font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400 mt-1">
              HALL OF FAME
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
            <Gamepad2 className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold text-[#F59E0B]">
              <span className="w-2 h-2 bg-[#F59E0B] animate-pulse" />
              <span>COMMUNITY CALL // INSERT COIN</span>
            </div>
            <h2 className="font-[family-name:var(--font-silkscreen)] text-lg sm:text-2xl font-bold text-white leading-snug">
              HALL OF FAME — SLOT KARYA &amp; PRESTASI TERBUKA!
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed max-w-2xl">
              Halaman ini masih kosong/preview. Punya karya web, game, desain,
              atau prestasi juara lomba yang mau dipampang di web angkatan?
              Langsung kirim ke Admin!
            </p>
          </div>
        </div>

        <a
          href={SITE_CONFIG.admin.masterpieceSubmitUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-3.5 bg-[#F59E0B] hover:bg-white text-[#092d45] font-mono text-xs sm:text-sm font-bold border-2 border-white shadow-[4px_4px_0px_#0284C7] inline-flex items-center gap-2 shrink-0 transition-colors"
        >
          <Trophy className="w-4 h-4" />
          <span>Submit Karya / Prestasi via WA →</span>
        </a>
      </motion.section>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {TABS.map((t) => {
          const active = category === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setCategory(t.id)}
              className={`px-3.5 py-2 font-mono text-xs font-bold border-2 border-[#092d45] dark:border-[#38BDF8] cursor-pointer transition-colors ${
                active
                  ? "bg-[#092d45] dark:bg-[#38BDF8] text-white dark:text-[#06121E] shadow-[2px_2px_0px_#4379b8]"
                  : "bg-white dark:bg-[#0D2238] text-[#092d45] dark:text-slate-200 hover:bg-[#F8FAFC] dark:hover:bg-[#06121E]"
              }`}
            >
              [{t.label}]
            </button>
          );
        })}
      </div>

      {/* WIREFRAME EMPTY SHOWCASE SLOTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleSlots.map((slot, idx) => (
          <motion.a
            key={slot.slotCode}
            href={SITE_CONFIG.admin.masterpieceSubmitUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="brutal-wireframe overflow-hidden flex flex-col justify-between group"
          >
            <div>
              {/* Wireframe Preview Header */}
              <div className="pixel-grid-bg h-44 p-4 border-b-2 border-dashed border-[#092d45]/50 dark:border-[#38BDF8]/50 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold">
                  <span
                    className={`px-2 py-0.5 border border-[#092d45] ${
                      slot.isAward
                        ? "bg-[#F59E0B] text-[#092d45]"
                        : "bg-[#092d45] dark:bg-[#38BDF8] text-white dark:text-[#06121E]"
                    }`}
                  >
                    {slot.badgeLabel}
                  </span>
                  <span className="px-2 py-0.5 bg-white dark:bg-[#0D2238] border border-dashed border-[#092d45] dark:border-[#38BDF8] text-[#092d45] dark:text-[#38BDF8]">
                    [ PREVIEW ]
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center gap-2 text-center">
                  <div className="w-11 h-11 bg-white dark:bg-[#0D2238] border-2 border-dashed border-[#092d45] dark:border-[#38BDF8] flex items-center justify-center group-hover:bg-[#F59E0B] transition-colors">
                    <PlusSquare className="w-5 h-5 text-[#4379b8] dark:text-[#38BDF8] group-hover:text-[#092d45]" />
                  </div>
                  <span className="font-mono text-[11px] font-bold text-[#092d45] dark:text-slate-200">
                    [ {slot.slotCode} ]
                  </span>
                </div>

                <div className="text-center font-mono text-[9px] text-slate-500 dark:text-slate-400">
                  BELUM TERISI — KLIK UNTUK SUBMIT KARYA ASLI
                </div>
              </div>

              {/* Card Details */}
              <div className="p-5 space-y-3">
                <h3 className="font-[family-name:var(--font-silkscreen)] text-base sm:text-lg font-bold text-[#092d45] dark:text-white leading-snug">
                  {slot.suggestedTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {slot.hint}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {slot.exampleStack.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-[#F8FAFC] dark:bg-[#06121E] border border-dashed border-[#092d45] dark:border-[#38BDF8] font-mono text-[10px] font-bold text-slate-600 dark:text-slate-300"
                    >
                      [{tag}]
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-5 pb-5 pt-2">
              <div className="w-full py-2.5 px-3 bg-[#F8FAFC] dark:bg-[#06121E] group-hover:bg-[#F59E0B] text-[#092d45] dark:text-[#38BDF8] group-hover:text-[#092d45] border-2 border-[#092d45] dark:border-[#38BDF8] font-mono text-xs font-bold flex items-center justify-center gap-2 transition-colors">
                <span>KLAIM SLOT INI VIA WA</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </motion.a>
        ))}
      </div>

      {/* Bottom Open Ecosystem & GitHub */}
      <section className="brutal-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 bg-[#F59E0B] text-[#092d45] border-2 border-[#092d45] flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="font-mono text-xs font-bold text-[#4379b8] dark:text-[#38BDF8]">
              OPEN ECOSYSTEM // COHORT SHOWCASE
            </div>
            <p className="text-sm font-semibold text-[#092d45] dark:text-white mt-0.5">
              Punya karya atau prestasi yang siap dipajang? Kirim link demo,
              screenshot, atau poster juara ke Admin via WhatsApp!
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <a
            href={SITE_CONFIG.admin.masterpieceSubmitUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 bg-[#092d45] dark:bg-[#38BDF8] hover:bg-[#4379b8] text-white dark:text-[#06121E] font-mono text-xs font-bold brutal-btn inline-flex items-center gap-1.5"
          >
            <Code2 className="w-4 h-4 text-[#F59E0B] dark:text-[#06121E]" />
            <span>Submit Karya / Prestasi via WA →</span>
          </a>
          <a
            href={SITE_CONFIG.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 bg-white dark:bg-[#06121E] hover:bg-[#F8FAFC] text-[#092d45] dark:text-white font-mono text-xs font-bold brutal-btn inline-flex items-center gap-1.5"
          >
            <span>GITHUB ORG</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
