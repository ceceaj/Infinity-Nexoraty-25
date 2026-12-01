import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

const FOOTER_LINKS = [
  { href: "/", label: "[HOME]" },
  { href: "/structure", label: "[STRUCTURE]" },
  { href: "/members", label: "[MEMBERS]" },
  { href: "/gallery", label: "[GALLERY]" },
  { href: "/masterpiece", label: "[MASTERPIECE]" },
  { href: "/contact", label: "[CONTACT]" },
];

export function Footer() {
  return (
    <footer className="mt-16 w-full">
      {/* Bottom VHS Ticker Bar */}
      <div className="bg-[#092d45] dark:bg-[#040C14] text-white border-t-2 border-b-2 border-[#092d45] dark:border-[#38BDF8] py-2.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] tracking-wider">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] inline-block animate-pulse" />
            <span className="font-bold">
              ► PLAY [REC] | CH 25 | PSTI UPI PURWAKARTA
            </span>
          </div>

          <div className="hidden md:block text-slate-300">
            FPS: 60.0 // AUDIO: STEREO 48kHz // RESOLUTION: HI-RES RETRO
          </div>

          <a
            href={SITE_CONFIG.developer.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F59E0B] hover:text-[#38BDF8] font-bold underline underline-offset-4 transition-colors"
          >
            Engineered by {SITE_CONFIG.developer.name} ↗
          </a>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="bg-white dark:bg-[#0D2238] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b-2 border-dashed border-[#092d45]/20 dark:border-[#38BDF8]/30">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-white border-2 border-[#092d45] dark:border-[#38BDF8] p-0.5 flex items-center justify-center shrink-0">
                <img
                  src={SITE_CONFIG.logoUrl}
                  alt="Logo Resmi Nexoraty XXV"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="font-mono font-bold text-sm text-[#092d45] dark:text-white">
                  NEXORATY XXV{" "}
                  <span className="text-[#4379b8] dark:text-[#38BDF8] font-normal">
                    // SISTEM INFORMASI &amp; TEKNOLOGI
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  Angkatan 2025 PSTI — Universitas Pendidikan Indonesia Kampus
                  Purwakarta
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs font-bold text-[#092d45] dark:text-slate-200">
              {FOOTER_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-slate-600 dark:text-slate-300">
            <div>© 2025 PSTI UPI PURWAKARTA. ALL RIGHTS RESERVED.</div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={SITE_CONFIG.developer.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F8FAFC] dark:bg-[#06121E] hover:bg-[#092d45] dark:hover:bg-[#F59E0B] text-[#092d45] dark:text-[#F59E0B] hover:text-[#F59E0B] dark:hover:text-[#06121E] font-bold border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[2px_2px_0px_#092d45] dark:shadow-[2px_2px_0px_#0284C7] transition-colors"
              >
                Engineered by {SITE_CONFIG.developer.name} ↗
              </a>
              <span className="text-[11px] font-bold text-[#092d45] dark:text-[#38BDF8] hidden lg:inline">
                PRESS START TO EXPLORE // COHORT 2025
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
