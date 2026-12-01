"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/config/site";

export function IntroBootUp() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 1650; // ~1.65s kinetic motion + ~0.45s staggered split-curtain exit
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const eased = Math.min(1, elapsed / duration);
      // Slight ease-out curve for crisp arcade feel
      const pct = Math.min(100, Math.round((1 - Math.pow(1 - eased, 2)) * 100));
      setProgress(pct);

      if (eased < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const filledBlocks = Math.round((progress / 100) * 20);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="nexora-motion-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 0.55 } }}
          className="fixed inset-0 z-[100] pointer-events-auto overflow-hidden flex items-center justify-center"
        >
          {/* 4-Panel Staggered Split-Curtain Background */}
          <div className="absolute inset-0 grid grid-cols-4 pointer-events-none">
            {[0, 1, 2, 3].map((col) => (
              <motion.div
                key={col}
                initial={{ y: "0%" }}
                exit={{ y: col % 2 === 0 ? "-100%" : "100%" }}
                transition={{
                  duration: 0.48,
                  delay: col * 0.05,
                  ease: [0.76, 0, 0.24, 1],
                }}
                className="h-full w-full bg-[#06121E] border-r border-[#38BDF8]/15 relative overflow-hidden"
              >
                <div className="absolute inset-0 retro-scanlines opacity-60" />
              </motion.div>
            ))}
          </div>

          {/* Skip Button (Top Right) */}
          <motion.button
            type="button"
            onClick={() => setVisible(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="absolute top-4 right-4 z-20 px-3 py-1.5 bg-[#0D2238] hover:bg-[#F59E0B] text-[#38BDF8] hover:text-[#06121E] border-2 border-[#38BDF8] font-mono text-xs font-bold shadow-[3px_3px_0px_#0284C7] cursor-pointer transition-colors"
          >
            SKIP ⏭
          </motion.button>

          {/* Center Motion Graphic Stage */}
          <motion.div
            exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
            className="relative z-10 w-full max-w-xl px-5 flex flex-col items-center text-center space-y-5"
          >
            {/* Top BIOS Tag */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-[#0D2238] border-2 border-[#38BDF8] font-mono text-[11px] font-bold text-[#38BDF8] shadow-[3px_3px_0px_#0284C7]"
            >
              <span className="w-2 h-2 bg-[#F59E0B] animate-pulse" />
              <span>NEXORA_OS v25.0 // BOOT_SEQUENCE</span>
            </motion.div>

            {/* Official Logo Pop + Retro Glitch Jitter */}
            <motion.div
              initial={{ scale: 0.4, opacity: 0, rotate: -8 }}
              animate={{
                scale: [0.4, 1.08, 1],
                opacity: 1,
                rotate: 0,
                x: [0, -5, 5, -2, 0],
              }}
              transition={{
                duration: 0.55,
                times: [0, 0.55, 1],
                ease: "easeOut",
              }}
              className="relative"
            >
              {/* Retro Glitch Shadow Layers */}
              <motion.div
                animate={{ x: [-3, 3, 0], opacity: [0.7, 0.3, 0] }}
                transition={{ duration: 0.45, repeat: 1 }}
                className="absolute inset-0 rounded-full bg-[#38BDF8]/40 blur-[1px] pointer-events-none"
              />
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-white p-1.5 border-4 border-[#38BDF8] shadow-[6px_6px_0px_#0284C7] flex items-center justify-center">
                <img
                  src={SITE_CONFIG.logoUrl}
                  alt="Logo Resmi Nexoraty XXV"
                  className="w-full h-full object-contain"
                />
              </div>
            </motion.div>

            {/* Kinetic Typography */}
            <div className="space-y-2 overflow-hidden w-full flex flex-col items-center">
              <motion.div
                initial={{ x: -60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.38, delay: 0.25, ease: "easeOut" }}
                className="inline-block bg-[#4379b8] border-2 border-[#38BDF8] shadow-[4px_4px_0px_#0284C7] px-4 py-1.5 -rotate-1"
              >
                <span className="font-[family-name:var(--font-silkscreen)] text-xl sm:text-3xl font-bold text-white tracking-wider">
                  INFINITY NEXORA
                </span>
              </motion.div>

              <motion.div
                initial={{ x: 60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.38, delay: 0.42, ease: "easeOut" }}
                className="inline-block bg-[#0D2238] border-2 border-[#F59E0B] shadow-[4px_4px_0px_#F59E0B] px-4 py-1 rotate-[0.5deg]"
              >
                <span className="font-[family-name:var(--font-silkscreen)] text-sm sm:text-xl font-bold text-[#F59E0B] tracking-widest">
                  DE CODING THE FUTURE
                </span>
              </motion.div>
            </div>

            {/* Fast Counter + Segmented Arcade Progress Bar */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.48 }}
              className="w-full max-w-md space-y-2 pt-1"
            >
              <div className="flex items-center justify-between font-mono text-[11px] sm:text-xs font-bold">
                <span className="text-[#38BDF8]">
                  SYNCING 113 MINDS // PSTI 2025
                </span>
                <span className="text-[#F59E0B] text-sm">{progress}%</span>
              </div>

              <div className="w-full p-1 border-2 border-[#38BDF8] bg-[#040C14] grid grid-cols-20 gap-1">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-3.5 transition-colors duration-75 ${
                      i < filledBlocks
                        ? progress === 100
                          ? "bg-[#F59E0B]"
                          : i > 13
                          ? "bg-[#38BDF8]"
                          : "bg-[#4379b8]"
                        : "bg-[#0D2238]"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
