import React from "react";
import Link from "next/link";
import {
  Shield,
  Users,
  Code2,
  Palette,
  Camera,
  Megaphone,
  FlaskConical,
  Star,
  ArrowRight,
} from "lucide-react";
import {
  PRESIDIUM_DATA,
  BPH_DATA,
  DIVISIONS_DATA,
  CORE_DEV_DATA,
  resolveStructureMember,
} from "@/data/structure";
import { MemberAvatar } from "@/components/MemberAvatar";
import { SITE_CONFIG } from "@/config/site";

export default function StructurePage() {
  const presidium = PRESIDIUM_DATA.map(resolveStructureMember);
  const bph = BPH_DATA.map(resolveStructureMember);
  const coreDev = CORE_DEV_DATA.map(resolveStructureMember);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      {/* Terminal Breadcrumb */}
      <div className="bg-[#092d45] dark:bg-[#0D2238] text-white border-2 border-[#092d45] dark:border-[#38BDF8] px-4 py-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
        <div className="font-bold">
          ■ SYS.RUN // NODE_01 [STRUCTURE // ORG_HIERARCHY] &gt; KABINET INFINITY
          NEXORA
        </div>
        <span className="text-[#F59E0B] font-bold">
          STATUS: ACTIVE_CONSTITUTION // 2025-2029
        </span>
      </div>

      {/* Hero Header Card */}
      <section className="brutal-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
          <span>LOC: PURWAKARTA_CAMPUS // PSTI_UPI</span>
          <span>ARCADE_VER: 25.4.1</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block px-3 py-1 bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] font-mono text-xs font-bold text-[#4379b8] dark:text-[#38BDF8]">
              🏛️ BAGAN STRUKTURAL KEPENGURUSAN
            </span>
            <h1 className="font-[family-name:var(--font-silkscreen)] text-2xl sm:text-4xl font-bold text-[#092d45] dark:text-white">
              STRUKTUR ORGANISASI // NEXORATY XXV
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Sistem tata kelola dan hierarki kepengurusan Angkatan 2025
              Pendidikan Sistem dan Teknologi Informasi (PSTI) UPI Kampus
              Purwakarta. Mengintegrasikan sinergi multi-kelas dengan
              kedisiplinan rekayasa perangkat lunak.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 shrink-0 font-mono text-xs font-bold">
            <div className="px-4 py-2.5 bg-[#092d45] dark:bg-[#06121E] text-white border-2 border-[#092d45] dark:border-[#38BDF8] flex items-center justify-between gap-6">
              <span className="text-slate-300">KONTINGEN</span>
              <span className="text-[#F59E0B]">113 MAHASISWA</span>
            </div>
            <div className="px-4 py-2.5 bg-[#4379b8] text-white border-2 border-[#092d45] dark:border-[#38BDF8] flex items-center justify-between gap-6">
              <span>ENTITAS</span>
              <span>3 DIVISI + CORE DEV</span>
            </div>
          </div>
        </div>

        {/* Quick Jump Links */}
        <div className="pt-4 border-t-2 border-dashed border-[#092d45]/20 dark:border-[#38BDF8]/30 flex flex-wrap items-center justify-between gap-3 font-mono text-xs font-bold">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-slate-500 dark:text-slate-400">JUMP_TO:</span>
            <a
              href="#presidium"
              className="px-2.5 py-1 bg-[#F8FAFC] dark:bg-[#06121E] hover:bg-[#092d45] dark:hover:bg-[#38BDF8] text-[#092d45] dark:text-slate-200 hover:text-white dark:hover:text-[#06121E] border border-[#092d45] dark:border-[#38BDF8] transition-colors"
            >
              #PRESIDIUM
            </a>
            <a
              href="#bph"
              className="px-2.5 py-1 bg-[#F8FAFC] dark:bg-[#06121E] hover:bg-[#092d45] dark:hover:bg-[#38BDF8] text-[#092d45] dark:text-slate-200 hover:text-white dark:hover:text-[#06121E] border border-[#092d45] dark:border-[#38BDF8] transition-colors"
            >
              #BPH
            </a>
            <a
              href="#divisi"
              className="px-2.5 py-1 bg-[#F8FAFC] dark:bg-[#06121E] hover:bg-[#092d45] dark:hover:bg-[#38BDF8] text-[#092d45] dark:text-slate-200 hover:text-white dark:hover:text-[#06121E] border border-[#092d45] dark:border-[#38BDF8] transition-colors"
            >
              #DIVISI
            </a>
            <a
              href="#core-dev"
              className="px-2.5 py-1 bg-[#F59E0B] text-[#092d45] border-2 border-[#092d45] hover:bg-[#092d45] hover:text-[#F59E0B] transition-colors"
            >
              ★ CORE_DEV
            </a>
          </div>
          <span className="text-[11px] text-[#0284C7] dark:text-[#38BDF8]">
            SYS_STATUS: SYNCHRONIZED // 100% OPERATIONAL
          </span>
        </div>
      </section>

      {/* ================= TIER 01: PRESIDIUM ================= */}
      <section id="presidium" className="space-y-5 scroll-mt-24">
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#092d45] dark:bg-[#0D2238] text-white font-mono text-xs font-bold border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[3px_3px_0px_#4379b8]">
            <Shield className="w-4 h-4 text-[#F59E0B]" />
            <span>TIER 01 // PRESIDIUM UTAMA ANGKATAN</span>
          </div>
          <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            // DUAL_CORE_LEADERSHIP
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {presidium.map((person) => (
            <div
              key={person.displayName}
              className="brutal-card brutal-card-hover p-5 flex flex-col sm:flex-row gap-5 items-center sm:items-stretch"
            >
              <div className="relative w-36 h-44 shrink-0 bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] overflow-hidden">
                <MemberAvatar
                  src={person.photo}
                  alt={person.displayName}
                  className="w-full h-full object-cover object-top"
                />
                <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-[#092d45] text-white font-mono text-[10px] font-bold">
                  {person.kelas}
                </span>
                <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 bg-[#4379b8] text-white font-mono text-[10px] font-bold">
                  {person.badge}
                </span>
              </div>

              <div className="flex-1 flex flex-col justify-between gap-3 text-center sm:text-left">
                <div className="space-y-1.5">
                  <div className="font-mono text-[11px] font-bold text-[#0284C7] dark:text-[#38BDF8]">
                    ■ {person.role.toUpperCase()}
                  </div>
                  <h2 className="font-[family-name:var(--font-silkscreen)] text-xl sm:text-2xl font-bold text-[#092d45] dark:text-white">
                    {person.displayName}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {person.bio}
                  </p>
                </div>

                <div className="pt-2 border-t border-dashed border-[#092d45]/25 dark:border-[#38BDF8]/30 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="font-bold text-[#092d45] dark:text-white">
                    NIM: {person.nim}
                  </span>
                  <span className="px-2 py-0.5 bg-[#F8FAFC] dark:bg-[#06121E] border border-[#092d45] dark:border-[#38BDF8] font-bold text-[#092d45] dark:text-[#38BDF8]">
                    KEY_AUTH: LVL_5
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Connector Bus */}
        <div className="flex justify-center">
          <div className="px-4 py-1.5 bg-white dark:bg-[#0D2238] border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[2px_2px_0px_#092d45] dark:shadow-[2px_2px_0px_#0284C7] font-mono text-[11px] font-bold text-slate-600 dark:text-slate-300">
            || BUS_CONTROL_BUS: TIER_01 &gt;&gt; TIER_02 ||
          </div>
        </div>
      </section>

      {/* ================= TIER 02: BPH ================= */}
      <section id="bph" className="space-y-4 scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#092d45] dark:border-[#38BDF8] pb-2 font-mono text-xs font-bold">
          <div className="flex items-center gap-2 text-[#092d45] dark:text-white">
            <Users className="w-4 h-4 text-[#4379b8] dark:text-[#38BDF8]" />
            <span>
              TIER 02 // BADAN PENGURUS HARIAN (BPH) — SEKRETARIS &amp; BENDAHARA
            </span>
          </div>
          <span className="text-slate-500 dark:text-slate-400">
            3 CORE POSITIONS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {bph.map((person) => (
            <div
              key={person.displayName}
              className="brutal-card brutal-card-hover p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[10px] font-bold">
                  <span className="px-2 py-0.5 bg-[#092d45] dark:bg-[#38BDF8] text-white dark:text-[#06121E]">
                    {person.kelas}
                  </span>
                  <span className="text-slate-400">// {person.badge}</span>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-16 h-16 shrink-0 border-2 border-[#092d45] dark:border-[#38BDF8] overflow-hidden bg-[#F8FAFC] dark:bg-[#06121E]">
                    <MemberAvatar
                      src={person.photo}
                      alt={person.displayName}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <h3 className="font-mono font-bold text-base text-[#092d45] dark:text-white">
                      {person.displayName}
                    </h3>
                    <div className="font-mono text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]">
                      {person.role}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {person.bio}
                </p>
              </div>

              <div className="pt-2.5 border-t border-dashed border-[#092d45]/25 dark:border-[#38BDF8]/30 flex items-center justify-between font-mono text-[10px] font-bold">
                <span className="text-slate-500 dark:text-slate-400">
                  NIM: {person.nim}
                </span>
                <span className="text-[#4379b8] dark:text-[#38BDF8]">
                  [SYNCED]
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= TIER 03: DIVISI ANGKATAN ================= */}
      <section id="divisi" className="space-y-6 scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#092d45] dark:border-[#38BDF8] pb-2 font-mono text-xs font-bold">
          <div className="flex items-center gap-2 text-[#092d45] dark:text-white">
            <span>TIER 03 // DIVISI &amp; BIRO TEKNIS ANGKATAN</span>
          </div>
          <span className="text-slate-500 dark:text-slate-400">
            KOMINFO · HUMAS · R&amp;D
          </span>
        </div>

        {DIVISIONS_DATA.map((div) => {
          const leader = div.leader ? resolveStructureMember(div.leader) : null;
          const directMembers = div.members
            ? div.members.map(resolveStructureMember)
            : [];

          return (
            <div key={div.id} className="brutal-card p-5 sm:p-6 space-y-6">
              {/* Division Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b-2 border-dashed border-[#092d45]/20 dark:border-[#38BDF8]/30">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold">
                    <span className="px-2 py-0.5 bg-[#092d45] dark:bg-[#38BDF8] text-white dark:text-[#06121E]">
                      {div.code}
                    </span>
                    <span className="text-[#0284C7] dark:text-[#38BDF8]">
                      {div.subtitle}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-silkscreen)] text-xl sm:text-2xl font-bold text-[#092d45] dark:text-white flex items-center gap-2">
                    {div.id === "kominfo" && (
                      <Code2 className="w-5 h-5 text-[#4379b8] dark:text-[#38BDF8]" />
                    )}
                    {div.id === "humas" && (
                      <Megaphone className="w-5 h-5 text-[#0284C7] dark:text-[#38BDF8]" />
                    )}
                    {div.id === "rnd" && (
                      <FlaskConical className="w-5 h-5 text-[#F59E0B]" />
                    )}
                    {div.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
                    {div.description}
                  </p>
                </div>

                {/* Division Leader Card */}
                {leader && (
                  <div className="bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[3px_3px_0px_#092d45] dark:shadow-[3px_3px_0px_#0284C7] p-3 flex items-center gap-3 shrink-0 min-w-[240px]">
                    <div className="w-12 h-12 border-2 border-[#092d45] dark:border-[#38BDF8] overflow-hidden shrink-0 bg-white">
                      <MemberAvatar
                        src={leader.photo}
                        alt={leader.displayName}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] font-bold text-[#4379b8] dark:text-[#38BDF8]">
                        CHIEF_COORDINATOR
                      </div>
                      <div className="font-mono font-bold text-sm text-[#092d45] dark:text-white">
                        {leader.displayName}
                      </div>
                      <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                        {leader.kelas} // {leader.role}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Sub-divisions (Kominfo) */}
              {div.subDivisions && (
                <div className="space-y-5">
                  {div.subDivisions.map((sub) => {
                    const resolved = sub.members.map(resolveStructureMember);
                    return (
                      <div
                        key={sub.name}
                        className={`p-4 border-2 border-[#092d45] dark:border-[#38BDF8] ${
                          sub.isCoreDev
                            ? "bg-[#092d45]/5 dark:bg-[#0284C7]/10 shadow-[4px_4px_0px_#4379b8]"
                            : "bg-[#F8FAFC] dark:bg-[#06121E]"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2 font-mono text-xs sm:text-sm font-bold text-[#092d45] dark:text-white">
                            {sub.isCoreDev ? (
                              <Code2 className="w-4 h-4 text-[#0284C7] dark:text-[#38BDF8]" />
                            ) : sub.name.includes("Desain") ? (
                              <Palette className="w-4 h-4 text-[#4379b8] dark:text-[#38BDF8]" />
                            ) : (
                              <Camera className="w-4 h-4 text-[#092d45] dark:text-[#F59E0B]" />
                            )}
                            <span>{sub.name.toUpperCase()}</span>
                          </div>

                          {sub.isCoreDev ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#F59E0B] text-[#092d45] border-2 border-[#092d45] shadow-[2px_2px_0px_#092d45] font-mono text-[10px] font-bold">
                              <Star className="w-3 h-3 fill-current" />
                              CORE DEV
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 bg-white dark:bg-[#0D2238] border border-[#092d45] dark:border-[#38BDF8] font-mono text-[10px] font-bold text-slate-600 dark:text-slate-300">
                              {sub.badge}
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                          {resolved.map((m) => (
                            <div
                              key={m.displayName}
                              className="bg-white dark:bg-[#0D2238] border-2 border-[#092d45] dark:border-[#38BDF8] p-3 flex items-center gap-3 shadow-[2px_2px_0px_#092d45] dark:shadow-[2px_2px_0px_#0284C7]"
                            >
                              <div className="w-11 h-11 shrink-0 border-2 border-[#092d45] dark:border-[#38BDF8] overflow-hidden bg-[#F8FAFC] dark:bg-[#06121E]">
                                <MemberAvatar
                                  src={m.photo}
                                  alt={m.displayName}
                                  className="w-full h-full object-cover object-top"
                                />
                              </div>
                              <div className="min-w-0">
                                {m.isCoreDev && (
                                  <span className="inline-block px-1.5 py-0.2 bg-[#F59E0B] text-[#092d45] font-mono text-[9px] font-bold mb-0.5">
                                    ★ CORE DEV
                                  </span>
                                )}
                                <div className="font-mono font-bold text-xs text-[#092d45] dark:text-white truncate">
                                  {m.displayName}
                                </div>
                                <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400 truncate">
                                  {m.kelas}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Direct Members (Humas & R&D) */}
              {directMembers.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {directMembers.map((m) => (
                    <div
                      key={m.displayName}
                      className="bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] p-3 flex items-center gap-3 shadow-[2px_2px_0px_#092d45] dark:shadow-[2px_2px_0px_#0284C7]"
                    >
                      <div className="w-11 h-11 shrink-0 border-2 border-[#092d45] dark:border-[#38BDF8] overflow-hidden bg-white">
                        <MemberAvatar
                          src={m.photo}
                          alt={m.displayName}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono font-bold text-xs text-[#092d45] dark:text-white truncate">
                          {m.displayName}
                        </div>
                        <div className="font-mono text-[10px] text-[#4379b8] dark:text-[#38BDF8] font-bold">
                          {m.role}
                        </div>
                        <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                          {m.kelas}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Highlights Strip */}
              <div className="flex flex-wrap gap-2 pt-2">
                {div.highlights.map((hl) => (
                  <span
                    key={hl}
                    className="px-2.5 py-1 bg-[#F8FAFC] dark:bg-[#06121E] border border-[#092d45]/40 dark:border-[#38BDF8]/40 font-mono text-[11px] text-[#092d45] dark:text-slate-200"
                  >
                    ▪ {hl}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* ================= SPOTLIGHT: CORE DEV TEAM ================= */}
      <section
        id="core-dev"
        className="brutal-card p-6 sm:p-8 space-y-6 scroll-mt-24"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#092d45] dark:bg-[#F59E0B] text-[#F59E0B] dark:text-[#06121E] font-mono text-xs font-bold">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>CORE DEV TEAM // NEXORATY ENGINE</span>
          </div>
          <span className="font-mono text-[11px] font-bold text-[#0284C7] dark:text-[#38BDF8]">
            ■ GIT_BRANCH: MAIN // REPO_SYNCED
          </span>
        </div>

        <div className="space-y-2 max-w-3xl">
          <h2 className="font-[family-name:var(--font-silkscreen)] text-2xl sm:text-3xl font-bold text-[#092d45] dark:text-white">
            TIM PENGEMBANG SISTEM &amp; INFRASTRUKTUR DIGITAL
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Sub-divisi Web Development Kominfo Infinity Nexora 2025 yang
            merancang arsitektur portal web resmi, modul interaktif, database
            113 mahasiswa, dan integrasi Sora AI.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {coreDev.map((dev) => (
            <div
              key={dev.displayName}
              className="bg-white dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[3px_3px_0px_#092d45] dark:shadow-[3px_3px_0px_#0284C7] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-square bg-[#F8FAFC] dark:bg-[#0D2238] border-b-2 border-[#092d45] dark:border-[#38BDF8] overflow-hidden">
                  <MemberAvatar
                    src={dev.photo}
                    alt={dev.displayName}
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-[#092d45] text-white font-mono text-[10px] font-bold">
                    {dev.kelas}
                  </span>
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-[#F59E0B] text-[#092d45] border border-[#092d45] font-mono text-[10px] font-bold">
                    ★ CORE DEV
                  </span>
                </div>

                <div className="p-3.5 space-y-1.5">
                  <h3 className="font-mono font-bold text-sm text-[#092d45] dark:text-white">
                    {dev.displayName.toUpperCase()}
                  </h3>
                  <div className="font-mono text-[11px] font-bold text-[#0284C7] dark:text-[#38BDF8]">
                    {dev.role}
                  </div>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {dev.tags?.map((t) => (
                      <span
                        key={t}
                        className="px-1.5 py-0.5 bg-[#F8FAFC] dark:bg-[#0D2238] border border-[#092d45]/40 dark:border-[#38BDF8]/40 font-mono text-[10px] text-[#092d45] dark:text-slate-200"
                      >
                        [{t}]
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-3.5 py-2 bg-[#F8FAFC] dark:bg-[#0D2238] border-t-2 border-[#092d45] dark:border-[#38BDF8] font-mono text-[10px] font-bold text-[#4379b8] dark:text-[#38BDF8] flex justify-between">
                <span>NIM</span>
                <span>{dev.nim}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Collaboration CTA */}
        <div className="bg-[#092d45] dark:bg-[#06121E] text-white p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-2 border-[#092d45] dark:border-[#38BDF8]">
          <div>
            <div className="font-mono font-bold text-sm text-[#F59E0B]">
              INGIN BERKOLABORASI DENGAN NEXORATY XXV?
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Hubungi Divisi Humas, Presidium, atau Tim Core Dev untuk kemitraan
              program kerja &amp; proyek digital.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/contact"
              className="px-4 py-2 bg-white text-[#092d45] hover:bg-[#F59E0B] font-mono text-xs font-bold border-2 border-white inline-flex items-center gap-1.5 transition-colors"
            >
              <span>HUBUNGI BPH</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={SITE_CONFIG.developer.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[#4379b8] text-white hover:bg-[#0284C7] font-mono text-xs font-bold border-2 border-white transition-colors"
            >
              CHAT CORE DEV ↗
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
