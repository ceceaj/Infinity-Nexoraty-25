"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Instagram,
  MessageSquare,
  Send,
  Github,
  CheckCircle2,
  Code2,
  ExternalLink,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [origin, setOrigin] = useState("");
  const [topic, setTopic] = useState("Kolaborasi / Event Angkatan");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const buildWhatsappDirectUrl = () => {
    const text = `Halo Pengurus Infinity Nexora (NEXORATY XXV)!%0A%0ANama: ${encodeURIComponent(
      name || "-"
    )}%0AKelas/Instansi: ${encodeURIComponent(
      origin || "-"
    )}%0ATopik: ${encodeURIComponent(topic)}%0APesan: ${encodeURIComponent(
      message || "-"
    )}`;
    return `https://wa.me/${SITE_CONFIG.admin.whatsappNumber}?text=${text}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Terminal Breadcrumb */}
      <div className="bg-[#092d45] dark:bg-[#0D2238] text-white border-2 border-[#092d45] dark:border-[#38BDF8] px-4 py-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
        <span className="font-bold">
          ■ COMM_CHANNEL // CONTACT_HUB &gt; NEXORATY_XXV_PSTI_UPI
        </span>
        <span className="text-[#F59E0B] font-bold">
          STATUS: READY_TO_CONNECT
        </span>
      </div>

      {/* Header */}
      <div className="space-y-2 max-w-2xl">
        <span className="inline-block px-2.5 py-0.5 bg-[#4379b8] text-white font-mono text-[11px] font-bold">
          // DIRECT_LINK: HUMAS &amp; KOMINFO
        </span>
        <h1 className="font-[family-name:var(--font-silkscreen)] text-3xl sm:text-4xl font-bold text-[#092d45] dark:text-white">
          CONTACT // CONNECT WITH US
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Hubungi pengurus Angkatan 2025 PSTI UPI Purwakarta untuk kolaborasi,
          media partner, kirim foto/karya, atau diskusi pengembangan proyek
          digital.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Contact Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-5 space-y-4"
        >
          {/* Official Channels */}
          <div className="brutal-card p-5 space-y-4">
            <div className="font-mono text-xs font-bold text-[#4379b8] dark:text-[#38BDF8] pb-2 border-b-2 border-dashed border-[#092d45]/20 dark:border-[#38BDF8]/30">
              // OFFICIAL_CHANNELS
            </div>

            <a
              href={SITE_CONFIG.admin.contactWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3.5 p-3 bg-[#F8FAFC] dark:bg-[#06121E] hover:bg-[#092d45] dark:hover:bg-[#38BDF8] text-[#092d45] dark:text-white hover:text-white dark:hover:text-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] transition-colors group"
            >
              <div className="w-10 h-10 bg-[#092d45] dark:bg-[#0D2238] group-hover:bg-[#F59E0B] text-[#F59E0B] group-hover:text-[#092d45] flex items-center justify-center shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-mono text-[10px] font-bold text-[#0284C7] dark:text-[#38BDF8] group-hover:text-[#F59E0B] dark:group-hover:text-[#06121E]">
                  WHATSAPP ADMIN ANGKATAN
                </div>
                <div className="font-mono font-bold text-sm truncate">
                  +{SITE_CONFIG.admin.whatsappNumber}
                </div>
                <div className="text-xs opacity-75">
                  Fast response Humas &amp; Kominfo
                </div>
              </div>
              <ExternalLink className="w-4 h-4 shrink-0 mt-1" />
            </a>

            <a
              href={SITE_CONFIG.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3.5 p-3 bg-[#F8FAFC] dark:bg-[#06121E] hover:bg-[#4379b8] text-[#092d45] dark:text-white hover:text-white border-2 border-[#092d45] dark:border-[#38BDF8] transition-colors group"
            >
              <div className="w-10 h-10 bg-[#4379b8] group-hover:bg-white text-white group-hover:text-[#092d45] flex items-center justify-center shrink-0">
                <Instagram className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-mono text-[10px] font-bold text-[#4379b8] dark:text-[#38BDF8] group-hover:text-[#F59E0B]">
                  INSTAGRAM RESMI
                </div>
                <div className="font-mono font-bold text-sm">
                  {SITE_CONFIG.socials.instagramHandle}
                </div>
                <div className="text-xs opacity-75">
                  Update dokumentasi, event &amp; info angkatan
                </div>
              </div>
              <ExternalLink className="w-4 h-4 shrink-0 mt-1" />
            </a>

            <a
              href={`mailto:${SITE_CONFIG.socials.email}`}
              className="flex items-start gap-3.5 p-3 bg-[#F8FAFC] dark:bg-[#06121E] hover:bg-[#0284C7] text-[#092d45] dark:text-white hover:text-white border-2 border-[#092d45] dark:border-[#38BDF8] transition-colors group"
            >
              <div className="w-10 h-10 bg-[#0284C7] group-hover:bg-white text-white group-hover:text-[#092d45] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-mono text-[10px] font-bold text-[#0284C7] dark:text-[#38BDF8] group-hover:text-[#F59E0B]">
                  EMAIL RESMI
                </div>
                <div className="font-mono font-bold text-sm truncate">
                  {SITE_CONFIG.socials.email}
                </div>
                <div className="text-xs opacity-75">
                  Persuratan resmi, kemitraan &amp; sponsorship
                </div>
              </div>
              <ExternalLink className="w-4 h-4 shrink-0 mt-1" />
            </a>

            <a
              href={SITE_CONFIG.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3.5 p-3 bg-[#F8FAFC] dark:bg-[#06121E] hover:bg-[#092d45] dark:hover:bg-[#38BDF8] text-[#092d45] dark:text-white hover:text-white dark:hover:text-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] transition-colors group"
            >
              <div className="w-10 h-10 bg-[#092d45] dark:bg-[#0D2238] text-white flex items-center justify-center shrink-0">
                <Github className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400 group-hover:text-[#F59E0B] dark:group-hover:text-[#06121E]">
                  GITHUB ORGANIZATION
                </div>
                <div className="font-mono font-bold text-sm truncate">
                  github.com/nexoraty-xxv
                </div>
              </div>
              <ExternalLink className="w-4 h-4 shrink-0 mt-1" />
            </a>
          </div>

          {/* Campus Location */}
          <div className="brutal-card p-5 space-y-2.5">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#092d45] dark:text-white">
              <MapPin className="w-4 h-4 text-[#F59E0B]" />
              <span>CAMPUS BASE // UPI PURWAKARTA</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {SITE_CONFIG.socials.location}
            </p>
            <div className="font-mono text-[10px] font-bold text-[#0284C7] dark:text-[#38BDF8]">
              {SITE_CONFIG.socials.coordinates}
            </div>
          </div>

          {/* Developer Signature Card */}
          <div className="bg-[#092d45] dark:bg-[#0D2238] text-white border-2 border-[#092d45] dark:border-[#F59E0B] shadow-[4px_4px_0px_#F59E0B] p-5 space-y-3">
            <div className="flex items-center gap-2 font-mono text-[10px] font-bold text-[#F59E0B]">
              <Code2 className="w-4 h-4" />
              <span>WEB_DEVELOPER // DIRECT_INQUIRY</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Tertarik membuat website angkatan, landing page, atau aplikasi web
              modern seperti ini? Hubungi langsung sang arsitek web:
            </p>
            <a
              href={SITE_CONFIG.developer.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 bg-[#F59E0B] hover:bg-white text-[#092d45] font-mono text-xs font-bold border-2 border-white flex items-center justify-center gap-2 transition-colors"
            >
              <span>Engineered by {SITE_CONFIG.developer.name} ↗</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Interactive Message Form */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-7 brutal-card p-6 sm:p-8 space-y-6"
        >
          <div className="flex items-center justify-between border-b-2 border-dashed border-[#092d45]/20 dark:border-[#38BDF8]/30 pb-3">
            <div>
              <div className="font-mono text-[10px] font-bold text-[#4379b8] dark:text-[#38BDF8]">
                // TRANSMIT_MESSAGE.EXE
              </div>
              <h2 className="font-[family-name:var(--font-silkscreen)] text-xl font-bold text-[#092d45] dark:text-white">
                KIRIM PESAN KE NEXORATY XXV
              </h2>
            </div>
            <span className="px-2 py-1 bg-[#F8FAFC] dark:bg-[#06121E] border border-[#092d45] dark:border-[#38BDF8] font-mono text-[10px] font-bold text-[#092d45] dark:text-[#38BDF8]">
              FORM_V2.5
            </span>
          </div>

          {submitted ? (
            <div className="bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] p-6 space-y-4 text-center">
              <div className="w-12 h-12 mx-auto bg-[#0284C7] text-white border-2 border-[#092d45] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-[family-name:var(--font-silkscreen)] text-lg text-[#092d45] dark:text-white">
                  PESAN SIAP DIKIRIM!
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Terima kasih, <strong>{name}</strong>! Klik tombol di bawah
                  untuk langsung meneruskan pesan ini ke WhatsApp Admin
                  Nexoraty XXV.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={buildWhatsappDirectUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-[#092d45] dark:bg-[#38BDF8] hover:bg-[#4379b8] text-white dark:text-[#06121E] font-mono text-xs font-bold brutal-btn inline-flex items-center gap-2"
                >
                  <Send className="w-4 h-4 text-[#F59E0B] dark:text-[#06121E]" />
                  <span>TERUSKAN KE WHATSAPP ADMIN ↗</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage("");
                  }}
                  className="px-4 py-2.5 bg-white dark:bg-[#0D2238] text-[#092d45] dark:text-white font-mono text-xs font-bold brutal-btn cursor-pointer"
                >
                  TULIS PESAN BARU
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block font-mono text-xs font-bold text-[#092d45] dark:text-slate-200">
                    NAMA LENGKAP *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full px-3.5 py-2.5 bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] text-sm text-[#092d45] dark:text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block font-mono text-xs font-bold text-[#092d45] dark:text-slate-200">
                    KELAS / INSTANSI
                  </label>
                  <input
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder="Contoh: PSTI 3B / HIMASISTEK"
                    className="w-full px-3.5 py-2.5 bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] text-sm text-[#092d45] dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block font-mono text-xs font-bold text-[#092d45] dark:text-slate-200">
                  TOPIK PESAN
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] text-sm text-[#092d45] dark:text-white focus:outline-none"
                >
                  <option>Kolaborasi / Event Angkatan</option>
                  <option>Kirim Foto Gallery / Meme</option>
                  <option>Submit Karya Masterpiece / Juara Lomba</option>
                  <option>Update Data Biodata / Foto Member</option>
                  <option>Lainnya</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block font-mono text-xs font-bold text-[#092d45] dark:text-slate-200">
                  PESAN *
                </label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tulis pesan, saran, atau detail kolaborasi kamu di sini..."
                  className="w-full px-3.5 py-2.5 bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] text-sm text-[#092d45] dark:text-white focus:outline-none resize-y"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#4379b8] dark:bg-[#0284C7] hover:bg-[#092d45] dark:hover:bg-[#38BDF8] text-white dark:hover:text-[#06121E] font-mono text-xs sm:text-sm font-bold brutal-btn inline-flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>KIRIM PESAN</span>
                </button>

                <a
                  href={buildWhatsappDirectUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-white dark:bg-[#06121E] hover:bg-[#F59E0B] dark:hover:bg-[#F59E0B] text-[#092d45] dark:text-white dark:hover:text-[#06121E] font-mono text-xs sm:text-sm font-bold brutal-btn inline-flex items-center gap-2"
                >
                  <span>LANGSUNG VIA WHATSAPP ↗</span>
                </a>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
