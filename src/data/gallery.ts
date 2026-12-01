export type GalleryCategory =
  | "ALL"
  | "MOKAKU 2025"
  | "MAKAB WANAYASA"
  | "LAB CODING & TUGAS"
  | "MEME & ABSURD";

export interface GalleryItem {
  id: string;
  tagId: string;
  tapeLabel: string;
  timestamp: string;
  title: string;
  caption: string;
  hashtag: string;
  category: Exclude<GalleryCategory, "ALL">;
  accent: "navy" | "royal" | "sky" | "gold";
  isMeme?: boolean;
  aspect: "square" | "tall" | "wide";
  emojiScene: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-01",
    tagId: "#001",
    tapeLabel: "[STICK_TAPE_01]",
    timestamp: "02:41 WIB // LAB_2",
    title: "BEGADANG KELAR TUGAS STRUKDAT DI LAB 2",
    caption: "Pusing rekursif tree traversal & linked list sampai subuh, kopi udah gelas ke-4.",
    hashtag: "#STRUKDAT",
    category: "LAB CODING & TUGAS",
    accent: "navy",
    aspect: "wide",
    emojiScene: "💻☕🌙",
  },
  {
    id: "gal-02",
    tagId: "#002",
    tapeLabel: "[MOKAKU_FRAME]",
    timestamp: "AUG 2025 // PLAZA_UPI",
    title: "MOMEN MOKAKU UPI PURWAKARTA 2025",
    caption: "113 mahasiswa berbaris kompak dengan slayer dan almamater kebanggaan PSTI 2025.",
    hashtag: "#MOKAKU_XXV",
    category: "MOKAKU 2025",
    accent: "royal",
    aspect: "tall",
    emojiScene: "🎓🏛️📸",
  },
  {
    id: "gal-03",
    tagId: "#003",
    tapeLabel: "[NIGHT_CAMP]",
    timestamp: "WANAYASA // 23:15",
    title: "MAKAB WANAYASA: BAKAR JAGUNG & GITARAN",
    caption: "Suasana hangat api unggun malam keakraban, melepaskan penat semester awal.",
    hashtag: "#MAKAB_2025",
    category: "MAKAB WANAYASA",
    accent: "gold",
    aspect: "square",
    emojiScene: "🔥🎸🌌",
  },
  {
    id: "gal-04",
    tagId: "#004",
    tapeLabel: "[MEME_ARCHIVE]",
    timestamp: "MEETING ROOM // 16:40",
    title: "MEME: KETANG LAGI BRIEFING SERIUS",
    caption: "\"Kalian dengerin saya dulu, semicolon hilang itu urusan takdir atau kelalaian?\"",
    hashtag: "#MEME_XXV",
    category: "MEME & ABSURD",
    accent: "gold",
    isMeme: true,
    aspect: "tall",
    emojiScene: "😤📋😂",
  },
  {
    id: "gal-05",
    tagId: "#005",
    tapeLabel: "[OFFICIAL_PORTRAIT]",
    timestamp: "STUDIO // BPH_PSTI",
    title: "FOTO STUDIO PENGURUS BPH & PRESIDIUM",
    caption: "Pose rapi formal semi-neo-brutalist kepengurusan angkatan Nexoraty XXV.",
    hashtag: "#STRUCTURE",
    category: "MOKAKU 2025",
    accent: "sky",
    aspect: "square",
    emojiScene: "👔✨📷",
  },
  {
    id: "gal-06",
    tagId: "#006",
    tapeLabel: "[ESPORTS_CUP]",
    timestamp: "DIES NATALIS // CUP",
    title: "MABAR TURNAMEN ML & VALORANT DIES NATALIS",
    caption: "Sorak sorai suporter divisi saat babak grand final di ruang sekretariat PSTI.",
    hashtag: "#ESPORTS_PSTI",
    category: "MEME & ABSURD",
    accent: "royal",
    aspect: "wide",
    emojiScene: "🎮🏆🔥",
  },
  {
    id: "gal-07",
    tagId: "#007",
    tapeLabel: "[DEBUG_HELL]",
    timestamp: "04:12 WIB // DEBUGGING",
    title: "PRAKTIKUM ALGORITMA: 404 SLEEP NOT FOUND",
    caption: "Kompilasi terminal error merah semua dan cangkir kopi kesepuluh pukul 4 pagi.",
    hashtag: "#ALGORITMA",
    category: "LAB CODING & TUGAS",
    accent: "navy",
    aspect: "square",
    emojiScene: "🐛⚡🖥️",
  },
  {
    id: "gal-08",
    tagId: "#008",
    tapeLabel: "[CAMP_MORNING]",
    timestamp: "WANAYASA // 06:30",
    title: "SENAM PAGI & OUTBOUND MAKAB 2025",
    caption: "Lomba estafet sarung & tarik tambang antar kelas A, B, dan C — seru maksimal!",
    hashtag: "#SOLIDARITY",
    category: "MAKAB WANAYASA",
    accent: "sky",
    aspect: "wide",
    emojiScene: "🌄🏃‍♂️🎉",
  },
];
