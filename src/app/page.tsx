"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Zap,
  Users,
  Network,
  Camera,
  Trophy,
  Infinity as InfinityIcon,
  Sparkles,
  Feather,
  Shield,
  MapPin,
  Radio,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useUI } from "@/context/AnimationContext";

const COLOR_SWATCHES = [
  {
    name: "DEEP NAVY",
    hex: "#092d45",
    bgClass: "bg-[#092d45] text-white",
    desc: "Kedalaman ilmu logika komputasi, integritas tinggi, dan keteguhan fondasi etika rekayasa teknologi.",
  },
  {
    name: "NEXORA ROYAL BLUE",
    hex: "#4379b8",
    bgClass: "bg-[#4379b8] text-white",
    desc: "Kepercayaan diri kolektif, wawasan global, ketenangan dalam pemecahan masalah algoritma rumit.",
  },
  {
    name: "ELECTRIC SKY BLUE",
    hex: "#0284C7",
    bgClass: "bg-[#0284C7] text-white",
    desc: "Kecepatan transmisi ide, adaptabilitas kecerdasan buatan, cloud computing, dan fleksibilitas modern.",
  },
  {
    name: "AMBER GOLD",
    hex: "#F59E0B",
    bgClass: "bg-[#F59E0B] text-[#092d45]",
    desc: "Kilau prestasi gemilang, kepemimpinan berintegritas, serta kehangatan persaudaraan sejati.",
  },
];

const DESTINATIONS = [
  {
    sec: "[SEC_01]",
    label: "BPH & DIVISI",
    title: "STRUCTURE",
    desc: "Susunan kepengurusan angkatan: Presidium, Sekretaris, Bendahara, Divisi Kominfo (Core Dev), Humas, dan R&D.",
    cta: "LIHAT STRUKTUR",
    href: "/structure",
    icon: Network,
    iconBg: "bg-[#092d45] text-[#F59E0B]",
  },
  {
    sec: "[SEC_02]",
    label: "113 SOULS IN ROSTER",
    title: "MEMBERS",
    desc: "Database lengkap 113 mahasiswa PSTI 2025 dengan filter Kelas A, B, C, real-time search, motto, dan Instagram.",
    cta: "JELAJAHI ANGGOTA",
    href: "/members",
    icon: Users,
    iconBg: "bg-[#4379b8] text-white",
  },
  {
    sec: "[SEC_03]",
    label: "OPEN SUBMISSION",
    title: "GALLERY",
    desc: "Ruang arsip polaroid kebersamaan MOKAKU UPI, MAKAB Wanayasa, praktikum lab, dan meme angkatan XXV.",
    cta: "BUKA GALERI FOTO",
    href: "/gallery",
    icon: Camera,
    iconBg: "bg-[#0284C7] text-white",
  },
  {
    sec: "[SEC_04]",
    label: "HALL OF FAME",
    title: "MASTERPIECE",
    desc: "Etalase produk perangkat lunak, karya UI/UX, game arcade, dan prestasi kejuaraan lomba sivitas Nexoraty XXV.",
    cta: "LIHAT KARYA",
    href: "/masterpiece",
    icon: Trophy,
    iconBg: "bg-[#F59E0B] text-[#092d45]",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function HomePage() {
  const { setSoraOpen } = useUI();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-16">
      {/* ================= HERO SECTION ================= */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7 space-y-6"
        >
          {/* System Online Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-[#0D2238] border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[3px_3px_0px_#092d45] dark:shadow-[3px_3px_0px_#0284C7] font-mono text-xs font-bold text-[#092d45] dark:text-white">
            <span className="w-2.5 h-2.5 bg-[#F59E0B] inline-block animate-pulse" />
            <span>[ SYSTEM v25.0 // ONLINE ]</span>
            <span className="px-1.5 py-0.5 bg-[#0284C7] text-white text-[10px]">
              STABLE
            </span>
          </div>

          {/* Stacked Arcade Headline */}
          <div className="space-y-2.5">
            <motion.div
              whileHover={{ rotate: 0, scale: 1.02 }}
              className="inline-block bg-[#4379b8] border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[5px_5px_0px_#092d45] dark:shadow-[5px_5px_0px_#0284C7] px-4 py-2 sm:px-6 sm:py-3 -rotate-1 transition-transform"
            >
              <h1 className="font-[family-name:var(--font-silkscreen)] text-2xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-none">
                INFINITY NEXORA
              </h1>
            </motion.div>
            <div>
              <motion.div
                whileHover={{ rotate: 0, scale: 1.02 }}
                className="inline-block bg-[#092d45] dark:bg-[#0D2238] border-2 border-[#092d45] dark:border-[#F59E0B] shadow-[5px_5px_0px_#4379b8] dark:shadow-[5px_5px_0px_#F59E0B] px-4 py-2 sm:px-6 sm:py-3 rotate-[0.5deg] transition-transform"
              >
                <p className="font-[family-name:var(--font-silkscreen)] text-lg sm:text-2xl md:text-3xl font-bold text-[#F59E0B] tracking-wide leading-none">
                  DE_CODING THE FUTURE
                </p>
              </motion.div>
            </div>
          </div>

          {/* Intro Copy */}
          <div className="space-y-2 max-w-2xl">
            <p className="text-base sm:text-lg font-bold text-[#092d45] dark:text-white">
              Angkatan 2025 PSTI UPI Purwakarta — 113 Minds, 3 Classes, 1 Vision.
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Wadah kolaborasi sinergis, inovasi rekayasa perangkat lunak, dan
              ikatan kekeluargaan tak terbatas mahasiswa Pendidikan Sistem dan
              Teknologi Informasi Universitas Pendidikan Indonesia Kampus Daerah
              Purwakarta.
            </p>
          </div>

          {/* Stat Strip */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-xl">
            <motion.div whileHover={{ y: -3 }} className="brutal-card p-3 sm:p-4">
              <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400 font-bold">
                // NODES
              </div>
              <div className="font-[family-name:var(--font-silkscreen)] text-2xl sm:text-3xl font-bold text-[#0284C7] dark:text-[#38BDF8] mt-1">
                113
              </div>
              <div className="font-mono text-[10px] font-bold text-[#092d45] dark:text-slate-200 mt-0.5">
                MAHASISWA AKTIF
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -3 }} className="brutal-card p-3 sm:p-4">
              <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400 font-bold">
                // CLUSTERS
              </div>
              <div className="font-[family-name:var(--font-silkscreen)] text-2xl sm:text-3xl font-bold text-[#092d45] dark:text-white mt-1">
                03
              </div>
              <div className="font-mono text-[10px] font-bold text-[#092d45] dark:text-slate-200 mt-0.5">
                PSTI A · B · C
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -3 }} className="brutal-card p-3 sm:p-4">
              <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400 font-bold">
                // BATCH
              </div>
              <div className="font-[family-name:var(--font-silkscreen)] text-2xl sm:text-3xl font-bold text-[#F59E0B] mt-1">
                XXV
              </div>
              <div className="font-mono text-[10px] font-bold text-[#092d45] dark:text-slate-200 mt-0.5">
                GENERASI KE-25
              </div>
            </motion.div>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/members"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#4379b8] hover:bg-[#092d45] dark:bg-[#0284C7] dark:hover:bg-[#38BDF8] text-white dark:hover:text-[#06121E] font-mono text-xs sm:text-sm font-bold brutal-btn"
            >
              <span>MEET 113 MEMBERS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/masterpiece"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white dark:bg-[#0D2238] hover:bg-[#F59E0B] dark:hover:bg-[#F59E0B] text-[#092d45] dark:text-white dark:hover:text-[#06121E] font-mono text-xs sm:text-sm font-bold brutal-btn"
            >
              <Zap className="w-4 h-4 text-[#F59E0B] fill-current" />
              <span>EXPLORE MASTERPIECE</span>
            </Link>
          </div>
        </motion.div>

        {/* Right Column: NEXORA_TERMINAL.EXE with Official Logo.png */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="brutal-card overflow-hidden">
            {/* Terminal Titlebar */}
            <div className="bg-[#092d45] dark:bg-[#040C14] text-white px-3.5 py-2.5 flex items-center justify-between font-mono text-xs border-b-2 border-[#092d45] dark:border-[#38BDF8]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#F59E0B] inline-block" />
                <span className="w-2.5 h-2.5 bg-[#38BDF8] inline-block" />
                <span className="w-2.5 h-2.5 bg-[#4379b8] inline-block" />
                <span className="ml-1 font-bold">[ NEXORA_TERMINAL.EXE ]</span>
              </div>
              <span className="text-[10px] text-slate-300">RAM: 64MB OK</span>
            </div>

            {/* Official Logo Canvas */}
            <div className="relative pixel-grid-bg p-7 sm:p-9 flex items-center justify-center min-h-[300px]">
              {/* Floating Badge Top Right */}
              <div className="animate-float absolute top-4 right-4 px-2.5 py-1 bg-[#F59E0B] text-[#092d45] border-2 border-[#092d45] shadow-[2px_2px_0px_#092d45] font-mono text-[10px] font-bold rotate-2">
                ★ EST. 2025
              </div>

              {/* Official Logo Crest */}
              <motion.div
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ type: "spring", stiffness: 260, damping: 16 }}
                className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-white border-4 border-[#092d45] dark:border-[#38BDF8] shadow-[6px_6px_0px_#092d45] dark:shadow-[6px_6px_0px_#0284C7] p-2 flex items-center justify-center"
              >
                <img
                  src={SITE_CONFIG.logoUrl}
                  alt="Logo Resmi Infinity Nexora (Nexoraty XXV)"
                  className="w-full h-full object-contain"
                />
              </motion.div>

              {/* Floating Badge Bottom Left */}
              <div className="animate-float absolute bottom-4 left-4 px-2.5 py-1 bg-[#092d45] dark:bg-[#040C14] text-white border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[2px_2px_0px_#4379b8] font-mono text-[10px] font-bold -rotate-1">
                ⚡ 113 WARRIORS
              </div>

              {/* Floating Badge Bottom Right */}
              <div className="absolute bottom-4 right-4 px-2.5 py-1 bg-[#4379b8] text-white border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[2px_2px_0px_#092d45] font-mono text-[10px] font-bold inline-flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                UPI PWK
              </div>
            </div>

            {/* Terminal Footer */}
            <div className="bg-white dark:bg-[#0D2238] border-t-2 border-[#092d45] dark:border-[#38BDF8] px-3.5 py-2 flex items-center justify-between font-mono text-[10px] text-slate-600 dark:text-slate-300">
              <span>FREQ: 25.00 MHz</span>
              <span className="font-bold text-[#092d45] dark:text-[#38BDF8]">
                STATUS: SYNCED [ALL_COHORTS]
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ================= COHORT IDENTITY & PHILOSOPHY ================= */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45 }}
        className="space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b-2 border-[#092d45] dark:border-[#38BDF8] pb-4">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold mb-1.5">
              <span className="px-2 py-0.5 bg-[#092d45] dark:bg-[#38BDF8] text-white dark:text-[#06121E]">
                /* ARCHIVE DATABASE */
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                // LEVEL 01 - 03
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-silkscreen)] text-2xl sm:text-3xl font-bold text-[#092d45] dark:text-white">
              COHORT IDENTITY &amp; PHILOSOPHY
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md font-mono">
            Daftar nilai, sandi semantik, serta dekonstruksi filosofis identitas
            Infinity Nexora 2025.
          </p>
        </div>

        {/* Level 01 & Level 02 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Level 01: Who Are We */}
          <div className="lg:col-span-5 brutal-card p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <span className="inline-block px-2 py-0.5 bg-[#F8FAFC] dark:bg-[#06121E] border border-[#092d45] dark:border-[#38BDF8] font-mono text-[10px] font-bold text-[#092d45] dark:text-[#38BDF8]">
                LEVEL 01 // OVERVIEW
              </span>
              <h3 className="font-[family-name:var(--font-silkscreen)] text-xl font-bold text-[#092d45] dark:text-white">
                WHO ARE WE?
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong className="text-[#092d45] dark:text-white">
                  Infinity Nexora (NEXORATY XXV)
                </strong>{" "}
                merupakan nama kehormatan bagi Mahasiswa Angkatan 2025 Program
                Studi Pendidikan Sistem dan Teknologi Informasi (PSTI) UPI
                Kampus Purwakarta. Kami adalah inkubator calon Software
                Engineer, Data Architect, Educator IT, dan Tech Innovator.
              </p>
            </div>

            <div className="space-y-3">
              <div className="bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] p-3 font-mono text-xs space-y-1.5">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500 dark:text-slate-400 font-bold">
                    KAMPUS:
                  </span>
                  <span className="text-[#0284C7] dark:text-[#38BDF8] font-bold text-right">
                    UPI DAERAH PURWAKARTA
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500 dark:text-slate-400 font-bold">
                    NAUNGAN:
                  </span>
                  <span className="text-[#092d45] dark:text-white font-bold text-right">
                    HIMASISTEK UPI
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500 dark:text-slate-400 font-bold">
                    INTEGRASI:
                  </span>
                  <span className="text-[#F59E0B] font-bold text-right">
                    113 MAHASISWA (3 KELAS)
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 font-mono text-[10px] font-bold">
                <span className="px-2 py-1 bg-white dark:bg-[#06121E] border border-[#092d45] dark:border-[#38BDF8] text-[#092d45] dark:text-slate-200">
                  [PSTI_A]
                </span>
                <span className="px-2 py-1 bg-white dark:bg-[#06121E] border border-[#092d45] dark:border-[#38BDF8] text-[#092d45] dark:text-slate-200">
                  [PSTI_B]
                </span>
                <span className="px-2 py-1 bg-white dark:bg-[#06121E] border border-[#092d45] dark:border-[#38BDF8] text-[#092d45] dark:text-slate-200">
                  [PSTI_C]
                </span>
                <span className="px-2 py-1 bg-[#092d45] dark:bg-[#38BDF8] text-white dark:text-[#06121E]">
                  #NEXORA25
                </span>
              </div>
            </div>
          </div>

          {/* Level 02: Makna Infinity & Nexora */}
          <div className="lg:col-span-7 brutal-card p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 bg-[#4379b8] text-white font-mono text-[10px] font-bold">
                  LEVEL 02 // SEMANTICS
                </span>
                <span className="font-mono text-[10px] text-slate-400 font-bold">
                  CORE_ETYMOLOGY
                </span>
              </div>

              <h3 className="font-[family-name:var(--font-silkscreen)] text-xl font-bold text-[#092d45] dark:text-white">
                MAKNA INFINITY &amp; NEXORA
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[3px_3px_0px_#092d45] dark:shadow-[3px_3px_0px_#0284C7] p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 bg-[#092d45] dark:bg-[#0D2238] text-[#F59E0B] border border-[#38BDF8]/40 flex items-center justify-center">
                      <InfinityIcon className="w-4 h-4" />
                    </span>
                    <span className="font-mono font-bold text-sm text-[#092d45] dark:text-white">
                      INFINITY
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Melambangkan kapasitas kecerdasan intelektual, inovasi
                    rekayasa sistem, dan ikatan solidaritas kekeluargaan tanpa
                    batas yang melampaui ruang dan waktu.
                  </p>
                </div>

                <div className="bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[3px_3px_0px_#092d45] dark:shadow-[3px_3px_0px_#0284C7] p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 bg-[#0284C7] text-white flex items-center justify-center">
                      <Sparkles className="w-4 h-4" />
                    </span>
                    <span className="font-mono font-bold text-sm text-[#092d45] dark:text-white">
                      NEXORA
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Peleburan dari <em>Nexus</em> (pusat persimpangan koneksi
                    komputasi) dan <em>Aurora</em> (pancaran cahaya fajar
                    digital) — sinergi inspirasi untuk masa depan teknologi.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span className="font-bold text-[#092d45] dark:text-white">
                TAGLINE: &ldquo;{SITE_CONFIG.tagline.toUpperCase()}&rdquo;
              </span>
              <span className="px-2 py-0.5 bg-[#092d45] dark:bg-[#38BDF8] text-white dark:text-[#06121E] text-[10px] font-bold">
                VERIFIED
              </span>
            </div>
          </div>
        </div>

        {/* Level 03: Color Palette & Dual Mascots */}
        <div className="brutal-card p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-block px-2.5 py-0.5 bg-[#F59E0B] text-[#092d45] font-mono text-[10px] font-bold mb-1.5">
                LEVEL 03 // DECONSTRUCTION
              </span>
              <h3 className="font-[family-name:var(--font-silkscreen)] text-lg sm:text-xl font-bold text-[#092d45] dark:text-white">
                FILOSOFI LOGO, WARNA &amp; DUALITAS MASKOT
              </h3>
            </div>
            <span className="font-mono text-[10px] text-slate-400 font-bold">
              // CHROMATIC &amp; TOTEM SPECIFICATION
            </span>
          </div>

          {/* 4 Color Swatches */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COLOR_SWATCHES.map((swatch) => (
              <motion.div
                key={swatch.hex}
                whileHover={{ y: -3 }}
                className="border-2 border-[#092d45] dark:border-[#38BDF8] bg-white dark:bg-[#06121E] shadow-[3px_3px_0px_#092d45] dark:shadow-[3px_3px_0px_#0284C7] overflow-hidden flex flex-col"
              >
                <div
                  className={`${swatch.bgClass} px-3 py-2 font-mono text-xs font-bold flex items-center justify-between border-b-2 border-[#092d45] dark:border-[#38BDF8]`}
                >
                  <span>HEX</span>
                  <span>{swatch.hex}</span>
                </div>
                <div className="p-3.5 space-y-1.5">
                  <div className="font-mono font-bold text-xs text-[#092d45] dark:text-white">
                    {swatch.name}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {swatch.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* 2 Mascots */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] p-4 flex items-start gap-3.5">
              <div className="w-10 h-10 bg-[#092d45] dark:bg-[#0D2238] text-[#F59E0B] border-2 border-[#092d45] dark:border-[#38BDF8] flex items-center justify-center shrink-0">
                <Feather className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono font-bold text-sm text-[#092d45] dark:text-white">
                    THE EAGLE (ELANG)
                  </span>
                  <span className="px-1.5 py-0.5 bg-[#0284C7]/15 border border-[#0284C7] dark:border-[#38BDF8] text-[#0284C7] dark:text-[#38BDF8] font-mono text-[10px] font-bold">
                    VISION
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Melambangkan ketajaman visi mahasiswa PSTI 2025 dalam melihat
                  peluang masa depan, keberanian melesat tinggi menembus batas
                  keilmuan, serta wibawa intelektual.
                </p>
              </div>
            </div>

            <div className="bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] p-4 flex items-start gap-3.5">
              <div className="w-10 h-10 bg-[#4379b8] text-white border-2 border-[#092d45] dark:border-[#38BDF8] flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono font-bold text-sm text-[#092d45] dark:text-white">
                    THE WOLF (SERIGALA)
                  </span>
                  <span className="px-1.5 py-0.5 bg-[#F59E0B]/20 border border-[#F59E0B] text-[#092d45] dark:text-[#F59E0B] font-mono text-[10px] font-bold">
                    PACK SOLIDARITY
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Kekuatan komunal yang tak terpatahkan (
                  <em>strength of the pack</em>), kesetiaan mutlak antar sesama
                  kawan, strategi tim terkoordinasi, dan ketangguhan mental
                  pantang menyerah.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ================= FAST TRAVEL PORTAL ================= */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="inline-block px-2.5 py-0.5 bg-[#4379b8] text-white font-mono text-[10px] font-bold mb-1.5">
              [ FAST TRAVEL // PORTAL ]
            </span>
            <h2 className="font-[family-name:var(--font-silkscreen)] text-2xl sm:text-3xl font-bold text-[#092d45] dark:text-white">
              SELECT YOUR DESTINATION
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 font-bold">
            // CHOOSE ROUTE TO EXECUTE
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DESTINATIONS.map((dest, idx) => {
            const Icon = dest.icon;
            return (
              <motion.div
                key={dest.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
              >
                <Link
                  href={dest.href}
                  className="brutal-card brutal-card-hover p-5 h-full flex flex-col justify-between gap-5 group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-10 h-10 ${dest.iconBg} border-2 border-[#092d45] dark:border-[#38BDF8] flex items-center justify-center`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-[10px] font-bold text-slate-400">
                        {dest.sec}
                      </span>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] font-bold text-[#0284C7] dark:text-[#38BDF8]">
                        {dest.label}
                      </div>
                      <h3 className="font-[family-name:var(--font-silkscreen)] text-lg font-bold text-[#092d45] dark:text-white mt-0.5">
                        {dest.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {dest.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t-2 border-dashed border-[#092d45]/20 dark:border-[#38BDF8]/30 flex items-center justify-between font-mono text-xs font-bold text-[#092d45] dark:text-white group-hover:text-[#0284C7] dark:group-hover:text-[#38BDF8]">
                    <span>{dest.cta}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* ================= COHORT MOTTO BANNER ================= */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="bg-[#092d45] dark:bg-[#0D2238] text-white border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[6px_6px_0px_#4379b8] dark:shadow-[6px_6px_0px_#0284C7] p-5 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
      >
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 bg-[#F59E0B] text-[#092d45] border-2 border-white flex items-center justify-center shrink-0">
            <Radio className="w-5 h-5" />
          </div>
          <div>
            <div className="font-mono text-[10px] font-bold text-[#F59E0B] tracking-wider">
              COHORT MOTTO // SOLEMN PLEDGE
            </div>
            <p className="text-base sm:text-xl font-bold mt-1 leading-snug">
              &ldquo;{SITE_CONFIG.motto}&rdquo;
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <span className="px-3 py-2 bg-[#4379b8] border-2 border-white font-mono text-xs font-bold">
            UPI PURWAKARTA 2025
          </span>
          <button
            type="button"
            onClick={() => setSoraOpen(true)}
            className="px-3.5 py-2 bg-[#F59E0B] hover:bg-white text-[#092d45] border-2 border-white font-mono text-xs font-bold cursor-pointer transition-colors"
          >
            ► TANYA SORA AI
          </button>
        </div>
      </motion.section>
    </div>
  );
}
