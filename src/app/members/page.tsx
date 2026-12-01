"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Instagram,
  ArrowUpDown,
  X,
  UserCheck,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { MEMBERS_DATA, type Member } from "@/data/members";
import { MemberAvatar } from "@/components/MemberAvatar";
import { SITE_CONFIG } from "@/config/site";

type ClassFilter = "ALL" | "A" | "B" | "C";
type SortMode = "A-Z" | "Z-A" | "NIM";

const PAGE_SIZE = 24;

function cleanInstagramHandle(raw: string): string {
  if (!raw) return "";
  const first = raw.split(/[\s/,]+/)[0] || "";
  return first.replace(/^@+/, "").trim();
}

export default function MembersPage() {
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState<ClassFilter>("ALL");
  const [sortMode, setSortMode] = useState<SortMode>("A-Z");
  const [page, setPage] = useState(1);
  const [showAll, setShowAll] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  const counts = useMemo(() => {
    const a = MEMBERS_DATA.filter((m) => m.kelas === "A").length;
    const b = MEMBERS_DATA.filter((m) => m.kelas === "B").length;
    const c = MEMBERS_DATA.filter((m) => m.kelas === "C").length;
    return { total: MEMBERS_DATA.length, a, b, c };
  }, []);

  const filteredMembers = useMemo(() => {
    const q = search.toLowerCase().trim();
    const list = MEMBERS_DATA.filter((m) => {
      if (classFilter !== "ALL" && m.kelas !== classFilter) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.nim.toLowerCase().includes(q) ||
        m.motto.toLowerCase().includes(q) ||
        m.instagram.toLowerCase().includes(q) ||
        `kelas ${m.kelas.toLowerCase()}`.includes(q)
      );
    });

    const sorted = [...list].sort((a, b) => {
      if (sortMode === "A-Z") return a.name.localeCompare(b.name, "id");
      if (sortMode === "Z-A") return b.name.localeCompare(a.name, "id");
      return a.nim.localeCompare(b.nim);
    });
    return sorted;
  }, [search, classFilter, sortMode]);

  useEffect(() => {
    setPage(1);
  }, [search, classFilter, sortMode, showAll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedMember(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const totalPages = Math.max(1, Math.ceil(filteredMembers.length / PAGE_SIZE));
  const visibleMembers = showAll
    ? filteredMembers
    : filteredMembers.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const filterTabs: { id: ClassFilter; label: string; count: number }[] = [
    { id: "ALL", label: "All", count: counts.total },
    { id: "A", label: "Kelas A", count: counts.a },
    { id: "B", label: "Kelas B", count: counts.b },
    { id: "C", label: "Kelas C", count: counts.c },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Sub-header strip */}
      <div className="bg-[#092d45] dark:bg-[#0D2238] text-white border-2 border-[#092d45] dark:border-[#38BDF8] px-4 py-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-[#38BDF8] inline-block animate-pulse" />
          <span className="font-bold">
            [DATABASE // COHORT_ROSTER] // STATUS: {counts.total} SOULS SYNCED
          </span>
        </div>
        <span className="text-slate-300 hidden md:inline">
          CAMPUS: UPI PURWAKARTA · {SITE_CONFIG.socials.coordinates}
        </span>
      </div>

      {/* Header + 3 Stat Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-6 space-y-2">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold">
            <span className="px-2 py-0.5 bg-[#092d45] dark:bg-[#38BDF8] text-white dark:text-[#06121E]">
              // REPOSITORY: NODE_INDEX_V25
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              [ACCESS_LEVEL: PUBLIC_REPRESENTATION]
            </span>
          </div>
          <h1 className="font-[family-name:var(--font-silkscreen)] text-3xl sm:text-4xl font-bold text-[#092d45] dark:text-white">
            MEMBERS DIRECTORY
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Daftar lengkap 113 Mahasiswa Angkatan 2025 Pendidikan Sistem dan
            Teknologi Informasi UPI Kampus Purwakarta. Berpadu dalam sinergi
            komputasi tak terbatas.
          </p>
        </div>

        <div className="lg:col-span-6 grid grid-cols-3 gap-3">
          <motion.div whileHover={{ y: -3 }} className="brutal-card p-3 sm:p-4 text-center">
            <div className="font-[family-name:var(--font-silkscreen)] text-2xl sm:text-3xl font-bold text-[#092d45] dark:text-white">
              {counts.total}
            </div>
            <div className="font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400 mt-1">
              MEMBERS REGISTERED
            </div>
          </motion.div>
          <motion.div whileHover={{ y: -3 }} className="brutal-card p-3 sm:p-4 text-center">
            <div className="font-[family-name:var(--font-silkscreen)] text-2xl sm:text-3xl font-bold text-[#0284C7] dark:text-[#38BDF8]">
              03
            </div>
            <div className="font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400 mt-1">
              CLASSES (A, B, C)
            </div>
          </motion.div>
          <motion.div whileHover={{ y: -3 }} className="brutal-card p-3 sm:p-4 text-center">
            <div className="font-[family-name:var(--font-silkscreen)] text-2xl sm:text-3xl font-bold text-[#F59E0B]">
              2025
            </div>
            <div className="font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400 mt-1">
              BATCH 2025 (XXV)
            </div>
          </motion.div>
        </div>
      </div>

      {/* Search, Filter Tabs, Sort Control Bar */}
      <div className="brutal-card p-4 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
          {/* Real-time Search */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#092d45] dark:text-[#38BDF8] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama mahasiswa, NIM, motto, atau Instagram..."
              className="w-full pl-10 pr-9 py-2.5 bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] text-sm text-[#092d45] dark:text-white placeholder:text-slate-400 focus:outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-[#092d45] dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((tab) => {
              const active = classFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setClassFilter(tab.id)}
                  className={`px-3 py-2 font-mono text-xs font-bold border-2 border-[#092d45] dark:border-[#38BDF8] transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    active
                      ? "bg-[#092d45] dark:bg-[#38BDF8] text-white dark:text-[#06121E] shadow-[2px_2px_0px_#4379b8]"
                      : "bg-white dark:bg-[#06121E] text-[#092d45] dark:text-slate-200 hover:bg-[#F8FAFC] dark:hover:bg-[#0D2238]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.5 text-[10px] ${
                      active
                        ? "bg-[#4379b8] dark:bg-[#06121E] text-white dark:text-[#38BDF8]"
                        : "bg-[#F8FAFC] dark:bg-[#0D2238] border border-[#092d45]/30 dark:border-[#38BDF8]/40 text-[#092d45] dark:text-slate-200"
                    }`}
                  >
                    · {tab.count}
                  </span>
                </button>
              );
            })}

            {/* Sort Button */}
            <button
              type="button"
              onClick={() =>
                setSortMode((prev) =>
                  prev === "A-Z" ? "Z-A" : prev === "Z-A" ? "NIM" : "A-Z"
                )
              }
              className="px-3 py-2 bg-[#F8FAFC] dark:bg-[#06121E] hover:bg-[#F59E0B] dark:hover:bg-[#F59E0B] text-[#092d45] dark:text-white dark:hover:text-[#06121E] font-mono text-xs font-bold border-2 border-[#092d45] dark:border-[#38BDF8] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>SORT: {sortMode}</span>
            </button>
          </div>
        </div>

        {/* Query Status Strip */}
        <div className="pt-2 border-t border-dashed border-[#092d45]/25 dark:border-[#38BDF8]/30 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-600 dark:text-slate-300">
          <div>
            <span className="font-bold text-[#092d45] dark:text-white">
              QUERY_LOG:
            </span>{" "}
            MENAMPILKAN{" "}
            <strong className="text-[#0284C7] dark:text-[#38BDF8]">
              {visibleMembers.length}
            </strong>{" "}
            DARI <strong>{filteredMembers.length}</strong> HASIL (FILTER:{" "}
            {classFilter === "ALL" ? "ALL" : `KELAS ${classFilter}`})
          </div>
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="text-[#4379b8] dark:text-[#38BDF8] hover:text-[#092d45] dark:hover:text-[#F59E0B] font-bold underline cursor-pointer"
          >
            {showAll
              ? "[MODE PAGINASI (24/HAL)]"
              : `[TAMPILKAN SEMUA (${filteredMembers.length})]`}
          </button>
        </div>
      </div>

      {/* Members Grid */}
      {visibleMembers.length === 0 ? (
        <div className="brutal-card p-10 text-center space-y-3">
          <div className="font-[family-name:var(--font-silkscreen)] text-xl text-[#092d45] dark:text-white">
            404 // NODE NOT FOUND
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Tidak ada mahasiswa yang cocok dengan pencarian &ldquo;{search}
            &rdquo;. Coba kata kunci lain atau reset filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setClassFilter("ALL");
            }}
            className="px-4 py-2 bg-[#092d45] dark:bg-[#38BDF8] text-white dark:text-[#06121E] font-mono text-xs font-bold brutal-btn cursor-pointer"
          >
            RESET FILTER
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {visibleMembers.map((member) => {
            const igHandle = cleanInstagramHandle(member.instagram);
            return (
              <article
                key={member.id}
                onClick={() => setSelectedMember(member)}
                className="brutal-card brutal-card-hover p-3.5 flex flex-col justify-between gap-3 cursor-pointer group"
              >
                <div className="space-y-3">
                  {/* Top Meta Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 bg-[#092d45] dark:bg-[#06121E] text-white dark:text-[#38BDF8] border border-transparent dark:border-[#38BDF8]/50 font-mono text-[10px] font-bold truncate">
                      [PSTI 2025]
                    </span>
                    <span
                      className={`px-2 py-0.5 border-2 border-[#092d45] font-mono text-[10px] font-bold ${
                        member.kelas === "A"
                          ? "bg-[#4379b8] text-white"
                          : member.kelas === "B"
                          ? "bg-[#0284C7] text-white"
                          : "bg-[#F59E0B] text-[#092d45]"
                      }`}
                    >
                      KELAS {member.kelas}
                    </span>
                  </div>

                  {/* Photo Frame */}
                  <div className="relative aspect-[4/4] w-full bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] overflow-hidden">
                    <MemberAvatar
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-[#092d45]/95 text-white font-mono text-[10px] font-bold border border-white/40">
                      ID: {member.nim}
                    </span>
                  </div>

                  {/* Name & Motto */}
                  <div className="space-y-1.5">
                    <h2 className="font-mono font-bold text-sm text-[#092d45] dark:text-white leading-snug line-clamp-2 group-hover:text-[#0284C7] dark:group-hover:text-[#38BDF8] transition-colors">
                      {member.name.toUpperCase()}
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-300 italic leading-relaxed line-clamp-2 pl-2.5 border-l-2 border-[#4379b8] dark:border-[#38BDF8]">
                      &ldquo;{member.motto}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="pt-2.5 border-t border-dashed border-[#092d45]/25 dark:border-[#38BDF8]/30 flex items-center justify-between gap-2">
                  {igHandle ? (
                    <a
                      href={`https://instagram.com/${igHandle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#4379b8] dark:text-[#38BDF8] hover:text-[#092d45] dark:hover:text-[#F59E0B] truncate max-w-[58%]"
                    >
                      <Instagram className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">@{igHandle}</span>
                    </a>
                  ) : (
                    <span className="font-mono text-[10px] text-slate-400">
                      @private_node
                    </span>
                  )}

                  <span className="px-2 py-1 bg-white dark:bg-[#06121E] group-hover:bg-[#092d45] dark:group-hover:bg-[#38BDF8] text-[#092d45] dark:text-white group-hover:text-white dark:group-hover:text-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] font-mono text-[10px] font-bold shrink-0 transition-colors">
                    [PROFILE] ↗
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Pagination Bar */}
      {!showAll && totalPages > 1 && (
        <div className="brutal-card p-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs">
          <div className="text-slate-600 dark:text-slate-300 font-bold">
            ■ MENAMPILKAN {(page - 1) * PAGE_SIZE + 1}–
            {Math.min(page * PAGE_SIZE, filteredMembers.length)} DARI{" "}
            {filteredMembers.length} MAHASISWA // HALAMAN {page} DARI{" "}
            {totalPages}
          </div>

          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-2.5 py-1.5 bg-white dark:bg-[#06121E] text-[#092d45] dark:text-white border-2 border-[#092d45] dark:border-[#38BDF8] font-bold disabled:opacity-40 hover:bg-[#F8FAFC] dark:hover:bg-[#0D2238] inline-flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              PREV
            </button>
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pNum = idx + 1;
              return (
                <button
                  key={pNum}
                  type="button"
                  onClick={() => setPage(pNum)}
                  className={`w-8 h-8 border-2 border-[#092d45] dark:border-[#38BDF8] font-bold cursor-pointer ${
                    page === pNum
                      ? "bg-[#092d45] dark:bg-[#38BDF8] text-white dark:text-[#06121E]"
                      : "bg-white dark:bg-[#06121E] text-[#092d45] dark:text-white hover:bg-[#F8FAFC] dark:hover:bg-[#0D2238]"
                  }`}
                >
                  {pNum}
                </button>
              );
            })}
            <button
              type="button"
              disabled={page === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-2.5 py-1.5 bg-white dark:bg-[#06121E] text-[#092d45] dark:text-white border-2 border-[#092d45] dark:border-[#38BDF8] font-bold disabled:opacity-40 hover:bg-[#F8FAFC] dark:hover:bg-[#0D2238] inline-flex items-center gap-1 cursor-pointer"
            >
              NEXT
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Bottom Distribution & Info Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 brutal-card p-5 space-y-3">
          <div className="flex items-center justify-between font-mono text-xs font-bold text-[#092d45] dark:text-white">
            <span>[COHORT DISTRIBUTION]</span>
            <span className="text-slate-400">KPI // 2025</span>
          </div>
          {[
            { label: "PSTI KELAS A", count: counts.a, color: "bg-[#4379b8]" },
            { label: "PSTI KELAS B", count: counts.b, color: "bg-[#0284C7]" },
            { label: "PSTI KELAS C", count: counts.c, color: "bg-[#F59E0B]" },
          ].map((row) => {
            const pct = ((row.count / counts.total) * 100).toFixed(1);
            return (
              <div key={row.label} className="space-y-1">
                <div className="flex justify-between font-mono text-xs font-bold text-[#092d45] dark:text-slate-200">
                  <span>{row.label}</span>
                  <span>
                    {row.count} SOULS ({pct}%)
                  </span>
                </div>
                <div className="w-full h-2.5 bg-[#F8FAFC] dark:bg-[#06121E] border border-[#092d45] dark:border-[#38BDF8]">
                  <div
                    className={`h-full ${row.color}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-4 brutal-card p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between font-mono text-xs font-bold text-[#092d45] dark:text-white">
            <span>[CORE FOCUS DOMAINS]</span>
            <span className="text-slate-400">TAGS_V2</span>
          </div>
          <div className="flex flex-wrap gap-2 font-mono text-[11px] font-bold">
            {[
              "[SYS_ARCHITECTURE]",
              "[CLOUD_DEV]",
              "[UI/UX_EXPERIENCE]",
              "[CYBER_DEFENSE]",
              "[AI_EMBEDDED]",
              "[EDUCATIONAL_TECH]",
            ].map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-[#F8FAFC] dark:bg-[#06121E] border border-[#092d45] dark:border-[#38BDF8] text-[#092d45] dark:text-slate-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 bg-[#092d45] dark:bg-[#0D2238] text-white border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[4px_4px_0px_#4379b8] dark:shadow-[4px_4px_0px_#0284C7] p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between font-mono text-[10px]">
              <span className="text-[#F59E0B] font-bold">// VERIFIED REPO</span>
              <span className="px-1.5 py-0.5 bg-[#0284C7] text-white font-bold">
                SYNC_LIVE
              </span>
            </div>
            <h3 className="font-mono font-bold text-sm">
              UPDATE DATA PROFIL?
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Ada typo nama, ganti username IG, atau mau update foto? Hubungi
              Admin Kominfo!
            </p>
          </div>
          <a
            href={SITE_CONFIG.admin.contactWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2 px-3 bg-[#4379b8] hover:bg-[#F59E0B] hover:text-[#092d45] text-white font-mono text-xs font-bold text-center border-2 border-white transition-colors"
          >
            [UPDATE NODE VIA WA] ↗
          </a>
        </div>
      </div>

      {/* ================= MEMBER DETAIL MODAL ================= */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
            className="fixed inset-0 z-50 bg-[#06121E]/80 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white dark:bg-[#0D2238] border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[8px_8px_0px_#092d45] dark:shadow-[8px_8px_0px_#0284C7] overflow-hidden max-h-[90vh] flex flex-col"
            >
              {/* Modal Titlebar */}
              <div className="bg-[#092d45] dark:bg-[#040C14] text-white px-4 py-3 flex items-center justify-between font-mono text-xs border-b-2 border-[#092d45] dark:border-[#38BDF8]">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-[#F59E0B]" />
                  <span className="font-bold">
                    MEMBER_PROFILE // NIM {selectedMember.nim}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedMember(null)}
                  aria-label="Close modal"
                  className="w-7 h-7 bg-[#F59E0B] text-[#092d45] border border-white flex items-center justify-center hover:bg-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
                <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                  <div className="w-36 h-36 sm:w-40 sm:h-40 shrink-0 bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[4px_4px_0px_#092d45] dark:shadow-[4px_4px_0px_#0284C7] overflow-hidden">
                    <MemberAvatar
                      src={selectedMember.photo}
                      alt={selectedMember.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="flex-1 text-center sm:text-left space-y-2">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 font-mono text-[11px] font-bold">
                      <span className="px-2 py-0.5 bg-[#4379b8] text-white border border-[#092d45]">
                        PSTI KELAS {selectedMember.kelas}
                      </span>
                      <span className="px-2 py-0.5 bg-[#F8FAFC] dark:bg-[#06121E] text-[#092d45] dark:text-white border border-[#092d45] dark:border-[#38BDF8]">
                        NIM: {selectedMember.nim}
                      </span>
                      <span className="px-2 py-0.5 bg-[#F59E0B] text-[#092d45] border border-[#092d45]">
                        {selectedMember.gender === "P" ? "PEREMPUAN" : "LAKI-LAKI"}
                      </span>
                    </div>

                    <h2 className="font-[family-name:var(--font-silkscreen)] text-xl text-[#092d45] dark:text-white leading-snug">
                      {selectedMember.name}
                    </h2>

                    <div className="pt-1">
                      {cleanInstagramHandle(selectedMember.instagram) ? (
                        <a
                          href={`https://instagram.com/${cleanInstagramHandle(
                            selectedMember.instagram
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#092d45] dark:bg-[#38BDF8] hover:bg-[#4379b8] text-white dark:text-[#06121E] font-mono text-xs font-bold brutal-btn"
                        >
                          <Instagram className="w-4 h-4 text-[#F59E0B] dark:text-[#06121E]" />
                          <span>
                            @{cleanInstagramHandle(selectedMember.instagram)}
                          </span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span className="inline-block px-3 py-1.5 bg-[#F8FAFC] dark:bg-[#06121E] border border-[#092d45] dark:border-[#38BDF8] font-mono text-xs text-slate-500 dark:text-slate-400">
                          Instagram belum ditautkan
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Motto Box */}
                <div className="bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] p-4 space-y-1.5">
                  <div className="font-mono text-[10px] font-bold text-[#4379b8] dark:text-[#38BDF8] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                    // MOTTO_HIDUP
                  </div>
                  <p className="text-sm font-medium italic text-[#092d45] dark:text-slate-100 leading-relaxed">
                    &ldquo;{selectedMember.motto}&rdquo;
                  </p>
                </div>

                {/* Bio / Description */}
                <div className="space-y-1.5">
                  <div className="font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400">
                    // BIO_DESKRIPSI
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {selectedMember.description}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
