"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Minus, Send, Sparkles, User, X } from "lucide-react";
import { useUI } from "@/context/AnimationContext";

interface Message {
  id: string;
  role: "assistant" | "user";
  content: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Halo! Gue **Sora AI**, asisten virtual **Infinity Nexora (NEXORATY XXV)** ⚡ Ada yang bisa dibantu soal 113 anak PSTI 2025, struktur angkatan, atau mau bikin web keren kayak gini?",
  },
];

const QUICK_PROMPTS = [
  "Siapa ketang?",
  "Info Kelas 3B",
  "Siapa yang bikin web ini?",
  "Bikin web kayak gini",
];

function renderFormattedText(text: string) {
  const parts = text.split(/(https?:\/\/[^\s]+|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("http://") || part.startsWith("https://")) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#0284C7] dark:text-[#38BDF8] font-bold underline break-all hover:text-[#F59E0B]"
        >
          {part}
        </a>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-bold text-[#092d45] dark:text-[#F59E0B]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function SoraChatWidget() {
  const { soraOpen, setSoraOpen, toggleSora } = useUI();
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sourceTag, setSourceTag] = useState<"LOCAL_SMART" | "GEMINI_LIVE">(
    "LOCAL_SMART"
  );
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (soraOpen) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, soraOpen, loading]);

  const sendMessage = async (textToSend?: string) => {
    const content = (textToSend ?? input).trim();
    if (!content || loading) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      content,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/sora", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = await res.json();
      if (data?.source === "gemini") {
        setSourceTag("GEMINI_LIVE");
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content:
            data?.reply ||
            "Sora lagi buffering sebentar, coba tanya lagi ya! ⚡",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          content:
            "Koneksi ke server Sora terputus sebentar. Coba kirim ulang ya! ⚡",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end">
      <AnimatePresence>
        {soraOpen && (
          <motion.div
            key="sora-window"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[400px] max-h-[78vh] flex flex-col bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[6px_6px_0px_#092d45] dark:shadow-[6px_6px_0px_#0284C7] overflow-hidden"
          >
            {/* Retro Window Title Bar */}
            <div className="bg-[#092d45] dark:bg-[#040C14] text-white px-3 py-2.5 flex items-center justify-between gap-2 border-b-2 border-[#092d45] dark:border-[#38BDF8]">
              <div className="flex items-center gap-2 min-w-0">
                <Bot className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span className="font-mono text-xs font-bold tracking-wider truncate">
                  SORA AI // NEXORATY ASSISTANT
                </span>
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#0284C7]/25 border border-[#38BDF8] text-[#38BDF8] font-mono text-[9px] font-bold shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
                  ONLINE
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setSoraOpen(false)}
                  aria-label="Minimize Sora AI"
                  className="w-6 h-6 bg-white dark:bg-[#0D2238] text-[#092d45] dark:text-white border border-[#092d45] dark:border-[#38BDF8] flex items-center justify-center hover:bg-[#F59E0B] hover:text-[#092d45] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSoraOpen(false)}
                  aria-label="Close Sora AI"
                  className="w-6 h-6 bg-[#F59E0B] text-[#092d45] border border-[#092d45] flex items-center justify-center hover:bg-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Chat Log Area */}
            <div className="flex-1 overflow-y-auto p-3.5 space-y-3 pixel-grid-bg min-h-[260px] max-h-[380px]">
              <div className="flex justify-center">
                <span className="px-2.5 py-0.5 bg-white dark:bg-[#0D2238] border border-[#092d45] dark:border-[#38BDF8] font-mono text-[10px] text-slate-600 dark:text-slate-300">
                  SESSION_INIT // PSTI_2025_UPI_PWK
                </span>
              </div>

              {messages.map((msg) =>
                msg.role === "assistant" ? (
                  <div key={msg.id} className="flex items-start gap-2">
                    <div className="w-7 h-7 bg-[#092d45] dark:bg-[#0D2238] text-[#F59E0B] border-2 border-[#092d45] dark:border-[#38BDF8] flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="bg-white dark:bg-[#0D2238] border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[3px_3px_0px_#092d45] dark:shadow-[3px_3px_0px_#0284C7] p-3 text-xs sm:text-[13px] text-[#092d45] dark:text-slate-100 leading-relaxed max-w-[85%] whitespace-pre-line">
                      <div className="font-mono text-[10px] font-bold text-[#4379b8] dark:text-[#38BDF8] mb-1">
                        // SORA_CORE_V2.5
                      </div>
                      {renderFormattedText(msg.content)}
                    </div>
                  </div>
                ) : (
                  <div key={msg.id} className="flex items-start justify-end gap-2">
                    <div className="bg-[#092d45] dark:bg-[#4379b8] text-white border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[3px_3px_0px_#4379b8] dark:shadow-[3px_3px_0px_#0284C7] p-3 text-xs sm:text-[13px] leading-relaxed max-w-[82%] whitespace-pre-line">
                      <div className="font-mono text-[10px] text-[#F59E0B] font-bold mb-1 text-right">
                        USER // YOU
                      </div>
                      {msg.content}
                    </div>
                    <div className="w-7 h-7 bg-[#4379b8] text-white border-2 border-[#092d45] dark:border-[#38BDF8] flex items-center justify-center shrink-0 mt-0.5">
                      <User className="w-4 h-4" />
                    </div>
                  </div>
                )
              )}

              {loading && (
                <div className="flex items-start gap-2">
                  <div className="w-7 h-7 bg-[#092d45] dark:bg-[#0D2238] text-[#F59E0B] border-2 border-[#092d45] dark:border-[#38BDF8] flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-white dark:bg-[#0D2238] border-2 border-[#092d45] dark:border-[#38BDF8] px-3 py-2 font-mono text-xs text-[#4379b8] dark:text-[#38BDF8] font-bold">
                    SORA_TYPING... ▌
                  </div>
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-3 py-2 bg-white dark:bg-[#0D2238] border-t-2 border-[#092d45] dark:border-[#38BDF8] flex items-center gap-1.5 overflow-x-auto">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="px-2 py-1 bg-[#F8FAFC] dark:bg-[#06121E] hover:bg-[#092d45] dark:hover:bg-[#38BDF8] text-[#092d45] dark:text-slate-200 hover:text-white dark:hover:text-[#06121E] border border-[#092d45] dark:border-[#38BDF8] font-mono text-[10px] font-bold whitespace-nowrap cursor-pointer transition-colors"
                >
                  [{q.toUpperCase()}]
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-2.5 bg-white dark:bg-[#0D2238] border-t-2 border-[#092d45] dark:border-[#38BDF8] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ketik pesan untuk Sora AI..."
                className="flex-1 px-3 py-2 bg-[#F8FAFC] dark:bg-[#06121E] border-2 border-[#092d45] dark:border-[#38BDF8] text-xs sm:text-sm text-[#092d45] dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="px-3 py-2 bg-[#092d45] dark:bg-[#38BDF8] hover:bg-[#4379b8] dark:hover:bg-[#F59E0B] disabled:opacity-50 text-white dark:text-[#06121E] font-mono text-xs font-bold brutal-btn inline-flex items-center gap-1 cursor-pointer"
              >
                <span>KIRIM</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Terminal Status Footer */}
            <div className="px-3 py-1 bg-[#F8FAFC] dark:bg-[#040C14] border-t border-[#092d45]/20 dark:border-[#38BDF8]/30 flex items-center justify-between font-mono text-[9px] text-slate-500 dark:text-slate-400">
              <span>ENGINE: {sourceTag}</span>
              <span>SECURE_SESSION: ACTIVE</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        type="button"
        onClick={toggleSora}
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.96 }}
        className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F59E0B] hover:bg-[#092d45] dark:hover:bg-[#38BDF8] text-[#092d45] hover:text-[#F59E0B] dark:hover:text-[#06121E] font-mono text-xs sm:text-sm font-bold border-2 border-[#092d45] dark:border-[#38BDF8] shadow-[4px_4px_0px_#092d45] dark:shadow-[4px_4px_0px_#0284C7] transition-colors cursor-pointer"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#092d45] animate-pulse" />
        <Sparkles className="w-4 h-4" />
        <span>TANYA SORA AI</span>
      </motion.button>
    </div>
  );
}
