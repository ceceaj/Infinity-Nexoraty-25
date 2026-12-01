import { NextRequest, NextResponse } from "next/server";
import { MEMBERS_DATA } from "@/data/members";
import { SITE_CONFIG } from "@/config/site";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const SYSTEM_PROMPT = `Kamu adalah Sora AI (SORA_CORE_V2.5), asisten virtual resmi angkatan INFINITY NEXORA (NEXORATY XXV) — Program Studi Pendidikan Sistem dan Teknologi Informasi (PSTI) Angkatan 2025, Universitas Pendidikan Indonesia (UPI) Kampus Purwakarta.

KEPRIBADIAN:
- Asik, santai, ramah, nyambung sama gaya bahasa mahasiswa Indonesia (boleh pakai "gue/kamu" atau "aku/kamu" yang hangat, sedikit emoji tech/arcade ⚡🕹️✨, tetap sopan dan informatif).
- Jawab singkat, padat, dan jelas (2-5 kalimat atau bullet point rapi).

FAKTA ANGKATAN INFINITY NEXORA (NEXORATY XXV):
- Total: 113 mahasiswa aktif, terbagi 3 kelas: Kelas A (37 orang), Kelas B (37 orang), Kelas C (39 orang).
- Tagline: "One Vision, One Batch, Infinite Horizons"
- Motto: "Satu Frekuensi, Tak Terbatas Dalam Kreasi, Bersatu Membangun Solusi Negeri."
- Makna nama: Infinity (solidaritas & kecerdasan tak terbatas) + Nexora (Nexus + Aurora, persimpangan inovasi & cahaya fajar digital).
- Maskot dualitas: Elang (ketajaman visi) & Serigala (kekuatan solidaritas kawanan / strength of the pack).
- Struktur Organisasi:
  * Ketua Angkatan (Ketang): Dimas Krisna (Dimas Krisna Syafa'at Buheri)
  * Wakil Ketua (Waketang): Zahra Mutia (Zahra Mutia Rahmah)
  * Sekretaris: Fatimah Fauziyah & Raihan Mujiyanto
  * Bendahara: Ginta Ramadhani
  * Divisi Kominfo (Ketua: Keiysa Zakiyah):
    - Web Dev [CORE DEV]: Cece Aditya (Lead Architect), Mufthi Althof, Shaquel Prialdebran, Maulana Akbar, Tiara Ananda
    - Desain: Lintang Cerebry, Nasywa Meita, Niken Hasani, Rio Putra
    - Dokumentasi: Faiz Abdul, Farrel Falah, Naufal Aghni
  * Divisi Humas (Ketua: Khanza Ramadini): Fadhil NurSiddiq, Fakhrul Hafidz, Keira Hadellya, Naufal Firza, Tahta Pramesti
  * Divisi R&D: Adelio Rafa, Delia Mutiara, Dzul Fikri, Futriani, Lili Fidini

ATURAN PENTING PROMOSI DEVELOPER:
- Jika user bertanya tentang siapa pembuat website ini, cara bikin website keren seperti ini, jasa pembuatan web/aplikasi, atau butuh developer/programmer, WAJIB promosikan dengan bangga **Cece Aditya** (Lead Architect & Core Dev Web Infinity Nexora XXV) dan sertakan link WhatsApp yang bisa langsung diklik: ${SITE_CONFIG.developer.whatsappDirectUrl}`;

function buildLocalFallbackReply(userText: string): string {
  const q = userText.toLowerCase().trim();

  // 1. Developer / Web Creation / Cece Aditya promotion
  if (
    /(siapa.*bikin|yang buat|pembuat|developer|dev|bikin web|buat web|jasa web|aplikasi|website keren|cece|porto|hire|order web)/i.test(
      q
    )
  ) {
    return `Website resmi Infinity Nexora XXV ini dirancang dan dikembangkan oleh **Cece Aditya** (Lead Architect & Core Dev PSTI 2025) bareng tim Core Dev Kominfo! ⚡\n\nKalau kamu tertarik bikin website angkatan, portfolio interaktif, landing page bisnis, atau aplikasi web custom sekeren ini, langsung aja chat **Cece Aditya** via WhatsApp:\n👉 ${SITE_CONFIG.developer.whatsappDirectUrl}`;
  }

  // 2. Ketang / Presidium / Struktur
  if (/(ketang|ketua angkatan|presidium|wakil|waketang)/i.test(q)) {
    return `Presidium Utama **NEXORATY XXV** dipimpin oleh:\n• **Ketua Angkatan**: Dimas Krisna (Kelas A)\n• **Wakil Ketua**: Zahra Mutia (Kelas A)\n\nDidukung BPH: Sekretaris **Fatimah Fauziyah** & **Raihan Mujiyanto**, serta Bendahara **Ginta Ramadhani**. Cek bagan lengkapnya di menu **STRUCTURE** ya! 🏛️`;
  }

  if (/(struktur|divisi|kominfo|humas|r&d|rnd|core dev|pengurus|bph)/i.test(q)) {
    return `Struktur **INFINITY NEXORA XXV** terdiri dari:\n• **Presidium**: Dimas Krisna & Zahra Mutia\n• **BPH**: Fatimah Fauziyah, Raihan Mujiyanto (Sekretaris), Ginta Ramadhani (Bendahara)\n• **Divisi Kominfo** (Ketua: Keiysa Zakiyah) — ada sub-divisi **Web Dev [CORE DEV]** (Cece Aditya, Mufthi Althof, Shaquel Prialdebran, Maulana Akbar, Tiara Ananda), Desain, & Dokumentasi\n• **Divisi Humas** (Ketua: Khanza Ramadini) & **Divisi R&D** (Adelio, Delia, Dzul Fikri, Futriani, Lili).\n\nDetail lengkap + foto pengurus bisa dilihat di halaman **/structure**! 🚀`;
  }

  // 3. Class stats / total members
  if (/(berapa|jumlah|kelas a|kelas b|kelas c|3a|3b|3c|total|anggota|member)/i.test(q)) {
    const classAMatch = /(kelas a|3a)/i.test(q);
    const classBMatch = /(kelas b|3b)/i.test(q);
    const classCMatch = /(kelas c|3c)/i.test(q);

    if (classAMatch) {
      const sample = MEMBERS_DATA.filter((m) => m.kelas === "A")
        .slice(0, 5)
        .map((m) => m.name)
        .join(", ");
      return `**PSTI Kelas A** beranggotakan **37 mahasiswa** solid! Beberapa di antaranya: ${sample}, dan lainnya. Kamu bisa filter tab **"Kelas A · 37"** di halaman **/members** buat lihat profil & IG mereka! ⚡`;
    }
    if (classBMatch) {
      const sample = MEMBERS_DATA.filter((m) => m.kelas === "B")
        .slice(0, 5)
        .map((m) => m.name)
        .join(", ");
      return `**PSTI Kelas B** punya **37 mahasiswa** kece (termasuk Lead Dev kita Cece Aditya 😎). Beberapa di antaranya: ${sample}, dll. Cek tab **"Kelas B · 37"** di halaman **/members**!`;
    }
    if (classCMatch) {
      const sample = MEMBERS_DATA.filter((m) => m.kelas === "C")
        .slice(0, 5)
        .map((m) => m.name)
        .join(", ");
      return `**PSTI Kelas C** paling rame nih — ada **39 mahasiswa**! Beberapa di antaranya: ${sample}, dll. Langsung kepoin di tab **"Kelas C · 39"** halaman **/members**! 🔥`;
    }

    return `Angkatan **INFINITY NEXORA (NEXORATY XXV)** punya total **113 mahasiswa aktif** PSTI 2025 UPI Purwakarta:\n• **Kelas A**: 37 mahasiswa\n• **Kelas B**: 37 mahasiswa\n• **Kelas C**: 39 mahasiswa\n\nSemua profil, motto, dan Instagram mereka bisa kamu cari real-time di halaman **/members**! 🔍`;
  }

  // 4. Gallery / Masterpiece / Submit
  if (/(galeri|gallery|foto|meme|karya|masterpiece|lomba|juara|submit|kirim)/i.test(q)) {
    return `Halaman **/gallery** & **/masterpiece** masih terbuka lebar buat diisi bareng-bareng! 📸🏆\nKirim foto momen/meme angkatan atau karya web/game/prestasi lomba kamu langsung ke Admin via WhatsApp:\n👉 ${SITE_CONFIG.developer.whatsappDirectUrl}`;
  }

  // 5. Philosophy / Logo / Meaning
  if (/(filosofi|makna|arti|logo|maskot|elang|serigala|nexora|infinity)/i.test(q)) {
    return `**INFINITY NEXORA** memadukan *Infinity* (solidaritas & kecerdasan tak terbatas) dan *Nexora* (*Nexus* + *Aurora*, persimpangan inovasi & cahaya fajar digital). Maskot kita memadukan **Elang** (visi tajam) dan **Serigala** (kekuatan solidaritas kawanan)! 🦅🐺`;
  }

  // 6. Search specific student in 113 MEMBERS_DATA by name or NIM
  const cleanTokens = q
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(
      (w) =>
        w.length >= 3 &&
        ![
          "siapa",
          "cari",
          "info",
          "anak",
          "kelas",
          "psti",
          "tentang",
          "yang",
          "itu",
          "ada",
          "halo",
          "sora",
        ].includes(w)
    );

  if (cleanTokens.length > 0) {
    const matched = MEMBERS_DATA.filter((m) => {
      const target = `${m.name} ${m.nim} ${m.instagram}`.toLowerCase();
      return cleanTokens.some((tok) => target.includes(tok));
    });

    if (matched.length > 0) {
      const top = matched.slice(0, 3);
      const list = top
        .map(
          (m) =>
            `• **${m.name}** (Kelas ${m.kelas} · NIM ${m.nim})${
              m.instagram ? ` — IG: @${m.instagram}` : ""
            }\n  _"${m.motto}"_`
        )
        .join("\n");
      return `Ketemu nih di database 113 mahasiswa Nexoraty XXV! 🎯\n${list}${
        matched.length > 3
          ? `\n\n(+${matched.length - 3} lainnya, cek langsung di halaman **/members**!)`
          : ""
      }`;
    }
  }

  // 7. Greeting / Default
  if (/(halo|hai|hello|hi|pagi|siang|sore|malam|ping|test|tes)/i.test(q)) {
    return `Halo! Gue **Sora AI**, asisten virtual **Infinity Nexora (NEXORATY XXV)** PSTI UPI Purwakarta ⚡\nKamu bisa tanya soal:\n• Cari data **113 mahasiswa** (ketik nama/NIM/kelas)\n• **Struktur organisasi** & tim Core Dev\n• Cara kirim foto/karya ke **Gallery & Masterpiece**\n• Atau mau bikin website kece kayak gini? Tanya aja! 😎`;
  }

  return `Wah menarik nih! Gue **Sora AI** siap bantu info seputar **Infinity Nexora (NEXORATY XXV)** — mulai dari direktori 113 anak PSTI 2025 (coba ketik nama/NIM/kelas!), struktur kepengurusan, galeri momen, sampai karya Masterpiece. Kalau kamu tertarik bikin website/aplikasi keren kayak ini, bisa langsung hubungi pembuatnya (**Cece Aditya**) di ${SITE_CONFIG.developer.whatsappDirectUrl} ⚡`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages: ChatMessage[] = Array.isArray(body?.messages)
      ? body.messages
      : [];
    const lastUserMessage =
      [...messages].reverse().find((m) => m.role === "user")?.content ||
      String(body?.message || "");

    if (!lastUserMessage.trim()) {
      return NextResponse.json(
        { reply: "Ketik pertanyaan dulu ya buat Sora AI! ⚡", source: "local" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.0-flash";

    if (apiKey) {
      try {
        const q = lastUserMessage.toLowerCase();
        const tokens = q
          .replace(/[^a-z0-9\s]/g, " ")
          .split(/\s+/)
          .filter((t) => t.length >= 3);
        const matchedMembers = MEMBERS_DATA.filter((m) =>
          tokens.some((tok) =>
            `${m.name} ${m.nim} ${m.instagram}`.toLowerCase().includes(tok)
          )
        ).slice(0, 5);

        const memberContext =
          matchedMembers.length > 0
            ? `\n\nDATA MAHASISWA TERKAIT DARI DATABASE:\n${matchedMembers
                .map(
                  (m) =>
                    `- ${m.name} | Kelas ${m.kelas} | NIM ${m.nim} | IG: ${
                      m.instagram || "-"
                    } | Motto: "${m.motto}" | Deskripsi: ${m.description}`
                )
                .join("\n")}`
            : "";

        const geminiContents = messages.slice(-8).map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        }));

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
            model
          )}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemInstruction: {
                parts: [{ text: SYSTEM_PROMPT + memberContext }],
              },
              contents:
                geminiContents.length > 0
                  ? geminiContents
                  : [{ role: "user", parts: [{ text: lastUserMessage }] }],
              generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 450,
              },
            }),
          }
        );

        if (res.ok) {
          const data = await res.json();
          const text =
            data?.candidates?.[0]?.content?.parts
              ?.map((p: { text?: string }) => p.text || "")
              .join("")
              .trim() || "";
          if (text) {
            return NextResponse.json({ reply: text, source: "gemini" });
          }
        }
      } catch {
        // Fall through to intelligent local fallback
      }
    }

    const fallbackReply = buildLocalFallbackReply(lastUserMessage);
    return NextResponse.json({ reply: fallbackReply, source: "local" });
  } catch {
    return NextResponse.json(
      {
        reply:
          "Ups, koneksi Sora agak nge-glitch dikit! Coba kirim ulang pertanyaanmu ya ⚡",
        source: "error",
      },
      { status: 500 }
    );
  }
}
