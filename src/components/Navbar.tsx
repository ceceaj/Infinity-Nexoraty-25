"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, Menu, X, Sun, Moon, Sparkles } from "lucide-react";
import { useUI } from "@/context/AnimationContext";
import { SITE_CONFIG } from "@/config/site";

const NAV_LINKS = [
  { href: "/", label: "HOME" },
  { href: "/structure", label: "STRUCTURE" },
  { href: "/members", label: "MEMBERS" },
  { href: "/gallery", label: "GALLERY" },
  { href: "/masterpiece", label: "MASTERPIECE" },
  { href: "/contact", label: "CONTACT" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, toggleSora } = useUI();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Main Top Bar */}
      <div className="bg-white dark:bg-[#0D2238] border-b-2 border-[#092d45] dark:border-[#38BDF8] transition-colors">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
          {/* Brand Logo (Official Logo.png) */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group shrink-0"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="w-11 h-11 bg-white border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[2px_2px_0px_#092d45] dark:shadow-[2px_2px_0px_#0284C7] flex items-center justify-center p-0.5 overflow-hidden group-hover:scale-105 transition-transform">
              <img
                src={SITE_CONFIG.logoUrl}
                alt="Logo Resmi Nexoraty XXV"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <div className="font-mono font-bold text-sm sm:text-base tracking-tight text-[#092d45] dark:text-white">
                INFINITY NEXORA
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-mono">
                <span className="bg-[#092d45] dark:bg-[#38BDF8] text-white dark:text-[#06121E] px-1.5 py-0.5 font-bold">
                  PSTI UPI 2025
                </span>
                <span className="text-[#4379b8] dark:text-[#38BDF8] font-bold hidden sm:inline">
                  // COHORT_XXV
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Box */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center border-2 border-[#092d45] dark:border-[#38BDF8] bg-white dark:bg-[#06121E] shadow-[2px_2px_0px_#092d45] dark:shadow-[2px_2px_0px_#0284C7] p-1 gap-0.5"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 font-mono text-xs font-bold tracking-wider transition-colors ${
                    isActive
                      ? "bg-[#092d45] dark:bg-[#38BDF8] text-white dark:text-[#06121E]"
                      : "text-[#092d45] dark:text-slate-200 hover:bg-[#F8FAFC] dark:hover:bg-[#0D2238] hover:text-[#0284C7] dark:hover:text-[#38BDF8]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle (Light / Dark Mode) */}
            <button
              type="button"
              onClick={toggleTheme}
              title={
                theme === "dark"
                  ? "Ganti ke Light Mode"
                  : "Ganti ke Dark Mode"
              }
              aria-label="Toggle Light and Dark Mode"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-[#F8FAFC] dark:bg-[#06121E] hover:bg-[#F59E0B] dark:hover:bg-[#F59E0B] text-[#092d45] dark:text-[#F59E0B] dark:hover:text-[#06121E] font-mono text-[11px] font-bold brutal-btn cursor-pointer"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">LIGHT</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">DARK</span>
                </>
              )}
            </button>

            {/* Chat Sora AI Button */}
            <button
              type="button"
              onClick={toggleSora}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#4379b8] hover:bg-[#092d45] dark:bg-[#0284C7] dark:hover:bg-[#38BDF8] text-white dark:hover:text-[#06121E] font-mono text-[11px] font-bold brutal-btn cursor-pointer"
            >
              <Bot className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">CHAT SORA AI</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 bg-white dark:bg-[#06121E] text-[#092d45] dark:text-white brutal-btn cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Retro Terminal Ticker Bar */}
      <div className="bg-[#092d45] dark:bg-[#040C14] text-white border-b-2 border-[#092d45] dark:border-[#38BDF8]/60 overflow-hidden py-1.5">
        <div className="animate-marquee flex items-center gap-8 font-mono text-[11px] tracking-wider whitespace-nowrap">
          {[0, 1].map((idx) => (
            <div key={idx} className="flex items-center gap-8 pr-8">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#F59E0B] inline-block" />
                [TERMINAL_INIT]: COHORT_XXV LOADED
              </span>
              <span className="text-[#38BDF8]">//</span>
              <span>KAMPUS UPI PURWAKARTA</span>
              <span className="text-[#38BDF8]">//</span>
              <span>PENDIDIKAN SISTEM &amp; TEKNOLOGI INFORMASI</span>
              <span className="text-[#38BDF8]">//</span>
              <span className="text-[#F59E0B] font-bold">
                STATUS: 113 NODES SYNCED (3 CLASSES: A · B · C)
              </span>
              <span className="text-[#38BDF8]">//</span>
              <span>ONE VISION, ONE BATCH, INFINITE HORIZONS</span>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-[#0D2238] border-b-2 border-[#092d45] dark:border-[#38BDF8] shadow-[0_6px_0_#092d45] dark:shadow-[0_6px_0_#0284C7] px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2.5 font-mono text-xs font-bold text-center border-2 border-[#092d45] dark:border-[#38BDF8] ${
                    isActive
                      ? "bg-[#092d45] dark:bg-[#38BDF8] text-white dark:text-[#06121E] shadow-[2px_2px_0px_#4379b8]"
                      : "bg-[#F8FAFC] dark:bg-[#06121E] text-[#092d45] dark:text-white hover:bg-[#4379b8] hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-2 border-t-2 border-dashed border-[#092d45]/30 dark:border-[#38BDF8]/30 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#F8FAFC] dark:bg-[#06121E] text-[#092d45] dark:text-[#F59E0B] font-mono text-xs font-bold brutal-btn cursor-pointer"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="w-3.5 h-3.5" />
                  <span>LIGHT MODE</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span>DARK MODE</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                toggleSora();
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#F59E0B] text-[#092d45] font-mono text-xs font-bold brutal-btn cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>TANYA SORA AI</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
