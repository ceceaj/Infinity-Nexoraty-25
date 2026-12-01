export type MasterpieceCategory = "ALL" | "WEB & APPS" | "GAMES" | "COMPETITION";

export interface MasterpieceItem {
  id: string;
  sysRef: string;
  category: Exclude<MasterpieceCategory, "ALL">;
  badgeLabel: string;
  isAward?: boolean;
  domain: string;
  yearTag: string;
  title: string;
  description: string;
  creators: string;
  techStack: string[];
  demoUrl: string;
  repoUrl: string;
  demoLabel: string;
  repoLabel: string;
  previewTheme: "iot" | "portal" | "arcade" | "uiux" | "audio" | "smartcity";
}

export const MASTERPIECE_ITEMS: MasterpieceItem[] = [
  {
    id: "mp-01",
    sysRef: "SYS_REF // #001",
    category: "COMPETITION",
    badgeLabel: "★ JUARA LOMBA",
    isAward: true,
    domain: "IOT & AI APPS",
    yearTag: "2025 // UPI LABS",
    title: "SMARTERCAMPUS IOT & AI",
    description:
      "Platform deteksi kepadatan kelas otomatis, telemetri daya gedung presisi, dan automasi presensi berbasis edge computing.",
    creators: "Cece Aditya & Mufthi Althof",
    techStack: ["Next.js", "FastAPI", "YOLOv8"],
    demoUrl: "#submit-your-work",
    repoUrl: "https://github.com/nexoraty-xxv",
    demoLabel: "LIVE DEMO ↗",
    repoLabel: "GITHUB <>",
    previewTheme: "iot",
  },
  {
    id: "mp-02",
    sysRef: "SYS_REF // #002",
    category: "WEB & APPS",
    badgeLabel: "WEB PROJECT",
    domain: "CORE ARCHITECTURE",
    yearTag: "COHORT SYSTEM",
    title: "NEXORA HUB PORTAL XXV",
    description:
      "Single-source-of-truth portal resmi angkatan PSTI 2025 dengan direktori 113 mahasiswa, struktur organisasi, dan Sora AI Assistant.",
    creators: "Core Dev Team (Cece Aditya, Mufthi, Shaquel, Maulana, Tiara)",
    techStack: ["Next.js", "Tailwind", "Framer Motion"],
    demoUrl: "/",
    repoUrl: "https://github.com/nexoraty-xxv",
    demoLabel: "LIVE DEMO ↗",
    repoLabel: "GITHUB <>",
    previewTheme: "portal",
  },
  {
    id: "mp-03",
    sysRef: "SYS_REF // #003",
    category: "GAMES",
    badgeLabel: "ARCADE GAME",
    domain: "GAME ENGINE LAB",
    yearTag: "2D PIXEL PHYSICS",
    title: "PIXEL PURGATORY 1989",
    description:
      "Game platformer retro 16-bit yang menguji refleks pemain membersihkan bug di memori core mainframe kampus.",
    creators: "Shaquel Prialdebran & Dimas Krisna",
    techStack: ["Phaser.js", "WebAudio", "PixelArt"],
    demoUrl: "#submit-your-work",
    repoUrl: "https://github.com/nexoraty-xxv",
    demoLabel: "PLAY GAME 🕹️",
    repoLabel: "GITHUB <>",
    previewTheme: "arcade",
  },
  {
    id: "mp-04",
    sysRef: "SYS_REF // #004",
    category: "COMPETITION",
    badgeLabel: "★ JUARA LOMBA",
    isAward: true,
    domain: "GEMASTIK FINALIST",
    yearTag: "PRODUCT DESIGN",
    title: "GEMASTIK UI/UX - TANICONNECT",
    description:
      "Riset dan desain interaksi ekosistem logistik rantai pasok agrikultur untuk memangkas tengkulak bagi petani Jawa Barat.",
    creators: "Tiara Ananda & Zahra Mutia",
    techStack: ["Figma", "Design System", "User Research"],
    demoUrl: "#submit-your-work",
    repoUrl: "https://github.com/nexoraty-xxv",
    demoLabel: "CASE STUDY ↗",
    repoLabel: "FIGMA ◇",
    previewTheme: "uiux",
  },
  {
    id: "mp-05",
    sysRef: "SYS_REF // #005",
    category: "WEB & APPS",
    badgeLabel: "WEB PROJECT",
    domain: "GRAPHICS EXPERIMENT",
    yearTag: "WEBGL & DSP",
    title: "ALGORHYTHM: AUDIO VISUALIZER",
    description:
      "Eksplorasi grafika komputer interaktif dan Fast Fourier Transform real-time yang memproyeksikan frekuensi audio ke visual 3D.",
    creators: "Maulana Akbar & Tim R&D",
    techStack: ["Three.js", "Web Audio API", "TypeScript"],
    demoUrl: "#submit-your-work",
    repoUrl: "https://github.com/nexoraty-xxv",
    demoLabel: "LIVE DEMO ↗",
    repoLabel: "GITHUB <>",
    previewTheme: "audio",
  },
  {
    id: "mp-06",
    sysRef: "SYS_REF // #006",
    category: "COMPETITION",
    badgeLabel: "★ JUARA LOMBA",
    isAward: true,
    domain: "HACKATHON WINNER",
    yearTag: "SMART CITY 2025",
    title: "SAFEROUTE PURWAKARTA",
    description:
      "Sistem perutean ramah pejalan kaki malam hari terintegrasi peta penerangan jalan umum dan tombol darurat digital.",
    creators: "Adelio Rafa, Delia Mutiara & Dzul Fikri",
    techStack: ["Next.js", "OpenStreetMap", "Python"],
    demoUrl: "#submit-your-work",
    repoUrl: "https://github.com/nexoraty-xxv",
    demoLabel: "LIVE DEMO ↗",
    repoLabel: "GITHUB <>",
    previewTheme: "smartcity",
  },
];
