import { MEMBERS_DATA, type Member } from "./members";

export interface StructureMember {
  displayName: string;
  memberQuery: string;
  role: string;
  badge?: string;
  isCoreDev?: boolean;
  isLeader?: boolean;
  subDivision?: string;
  bio?: string;
  tags?: string[];
}

export interface ResolvedStructureMember extends StructureMember {
  member?: Member;
  photo: string;
  kelas: string;
  nim: string;
  instagram: string;
}

export function resolveStructureMember(item: StructureMember): ResolvedStructureMember {
  const q = item.memberQuery.toLowerCase();
  const found = MEMBERS_DATA.find((m) => m.name.toLowerCase().includes(q));
  return {
    ...item,
    member: found,
    photo: found?.photo || "/images/members/default-avatar.webp",
    kelas: found ? `PSTI 3${found.kelas}` : "PSTI XXV",
    nim: found?.nim || "250XXXX",
    instagram: found?.instagram || "",
  };
}

export const PRESIDIUM_DATA: StructureMember[] = [
  {
    displayName: "Dimas Krisna",
    memberQuery: "dimas krisna",
    role: "Ketua Angkatan // Nexoraty XXV",
    badge: "#01_EXEC",
    isLeader: true,
    bio: "Kepemimpinan strategis, koordinasi 113 mahasiswa, pengayom visi angkatan, dan representasi tunggal ke prodi PSTI serta HIMASISTEK UPI Purwakarta.",
    tags: ["LEADERSHIP", "STRATEGY", "COHORT_25"],
  },
  {
    displayName: "Zahra Mutia",
    memberQuery: "zahra mutia",
    role: "Wakil Ketua // Nexoraty XXV",
    badge: "#02_EXEC",
    isLeader: true,
    bio: "Pengawasan operasional internal, akselerasi efisiensi program kerja, sinergitas antarkelas (A, B, C), serta kendali divisi struktural.",
    tags: ["OPERATIONS", "SYNERGY", "INTERNAL"],
  },
];

export const BPH_DATA: StructureMember[] = [
  {
    displayName: "Fatimah Fauziyah",
    memberQuery: "fathimah fauziyah",
    role: "Sekretaris I",
    badge: "SEC_OFFICE_01",
    bio: "Bertanggung jawab atas administrasi umum angkatan, pengarsipan notulensi rapat berkala, persuratan dinas, dan inventarisasi dokumen resmi.",
  },
  {
    displayName: "Raihan Mujiyanto",
    memberQuery: "raihan mujiyanto",
    role: "Sekretaris II",
    badge: "SEC_OFFICE_02",
    bio: "Pengelolaan database master 113 mahasiswa, kurasi dokumen digital angkatan, standardisasi proposal kegiatan, dan koordinasi delegasi.",
  },
  {
    displayName: "Ginta Ramadhani",
    memberQuery: "ginta ramadhani",
    role: "Bendahara Angkatan",
    badge: "TREASURY_01",
    bio: "Otoritas tata kelola arus kas operasional angkatan, transparansi anggaran kegiatan, dan laporan keuangan teraudit per semester.",
  },
];

export const CORE_DEV_DATA: StructureMember[] = [
  {
    displayName: "Cece Aditya",
    memberQuery: "cece aditya",
    role: "Lead Architect & Core Dev",
    badge: "CORE DEV",
    isCoreDev: true,
    subDivision: "Web Development",
    tags: ["Next.js", "TypeScript", "AI / Fullstack"],
  },
  {
    displayName: "Mufthi Althof",
    memberQuery: "mufti althof",
    role: "Full-Stack & Database",
    badge: "CORE DEV",
    isCoreDev: true,
    subDivision: "Web Development",
    tags: ["Node.js", "Backend", "Database"],
  },
  {
    displayName: "Shaquel Prialdebran",
    memberQuery: "shaquel",
    role: "Frontend & UI Interactive",
    badge: "CORE DEV",
    isCoreDev: true,
    subDivision: "Web Development",
    tags: ["React", "Tailwind", "Motion"],
  },
  {
    displayName: "Maulana Akbar",
    memberQuery: "maulana akbar",
    role: "Systems & UI Engineer",
    badge: "CORE DEV",
    isCoreDev: true,
    subDivision: "Web Development",
    tags: ["TypeScript", "Systems", "UI Eng"],
  },
  {
    displayName: "Tiara Ananda",
    memberQuery: "tiara dwi ananda",
    role: "UI/UX & Creative Assets",
    badge: "CORE DEV",
    isCoreDev: true,
    subDivision: "Web Development",
    tags: ["Figma", "Design Sys", "UI/UX"],
  },
];

export interface DivisionGroup {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  description: string;
  leader?: StructureMember;
  subDivisions?: {
    name: string;
    badge?: string;
    isCoreDev?: boolean;
    members: StructureMember[];
  }[];
  members?: StructureMember[];
  highlights: string[];
}

export const DIVISIONS_DATA: DivisionGroup[] = [
  {
    id: "kominfo",
    code: "DIV // 01",
    name: "DIVISI KOMINFO",
    subtitle: "Komunikasi, Informasi & Teknologi",
    description:
      "Mengorkestrasi identitas visual, dokumentasi momen angkatan, publikasi media sosial, serta pengembangan portal web resmi Infinity Nexora XXV.",
    leader: {
      displayName: "Keiysa Zakiyah",
      memberQuery: "keisya zakiyah",
      role: "Ketua Divisi Kominfo",
      badge: "HEAD_KOMINFO",
      isLeader: true,
    },
    subDivisions: [
      {
        name: "Sub-Divisi Web Development",
        badge: "CORE DEV",
        isCoreDev: true,
        members: CORE_DEV_DATA,
      },
      {
        name: "Sub-Divisi Desain",
        badge: "VISUAL_CREW",
        members: [
          { displayName: "Lintang Cerebry", memberQuery: "lintang cerebry", role: "Staff Desain", subDivision: "Desain" },
          { displayName: "Nasywa Meita", memberQuery: "nasywa meita", role: "Staff Desain", subDivision: "Desain" },
          { displayName: "Niken Hasani", memberQuery: "niken hasani", role: "Staff Desain", subDivision: "Desain" },
          { displayName: "Rio Putra", memberQuery: "rio putra", role: "Staff Desain", subDivision: "Desain" },
        ],
      },
      {
        name: "Sub-Divisi Dokumentasi",
        badge: "MEDIA_CAM",
        members: [
          { displayName: "Faiz Abdul", memberQuery: "faiz abdul", role: "Staff Dokumentasi", subDivision: "Dokumentasi" },
          { displayName: "Farrel Falah", memberQuery: "farrel fallah", role: "Staff Dokumentasi", subDivision: "Dokumentasi" },
          { displayName: "Naufal Aghni", memberQuery: "naufal aghni", role: "Staff Dokumentasi", subDivision: "Dokumentasi" },
        ],
      },
    ],
    highlights: [
      "Portal Web Resmi Infinity Nexora XXV (Core Dev)",
      "Konten Feed, Reels & Visual Branding Instagram",
      "Dokumentasi MOKAKU, MAKAB & Event Angkatan",
    ],
  },
  {
    id: "humas",
    code: "DIV // 02",
    name: "DIVISI HUMAS",
    subtitle: "Hubungan Masyarakat & Eksternal",
    description:
      "Jembatan relasi internal & eksternal angkatan: menjaga komunikasi dengan HIMASISTEK, BEM UPI Purwakarta, senior, dan mitra kolaborasi.",
    leader: {
      displayName: "Khanza Ramadini",
      memberQuery: "khanza ramadini",
      role: "Ketua Divisi Humas",
      badge: "HEAD_HUMAS",
      isLeader: true,
    },
    members: [
      { displayName: "Fadhil NurSiddiq", memberQuery: "fadhil nurshiddiq", role: "Staff Humas" },
      { displayName: "Fakhrul Hafidz", memberQuery: "fakhrul hafizhuddin", role: "Staff Humas" },
      { displayName: "Keira Hadellya", memberQuery: "keira hadellya", role: "Staff Humas" },
      { displayName: "Naufal Firza", memberQuery: "naufal firza", role: "Staff Humas" },
      { displayName: "Tahta Pramesti", memberQuery: "tahta pramesti", role: "Staff Humas" },
    ],
    highlights: [
      "Sinergi Antar-Angkatan & Himpunan HIMASISTEK",
      "Kanal Aspirasi & Informasi Mahasiswa PSTI 2025",
      "Relasi Media Partner & Sponsorship Event",
    ],
  },
  {
    id: "rnd",
    code: "DIV // 03",
    name: "DIVISI R&D",
    subtitle: "Research & Development",
    description:
      "Inkubasi talenta riset, inovasi akademik, kelompok belajar pemrograman, dan delegasi kompetisi teknologi (GEMASTIK, PKM, Hackathon).",
    members: [
      { displayName: "Adelio Rafa", memberQuery: "adelio rafa", role: "Tim R&D" },
      { displayName: "Delia Mutiara", memberQuery: "delia mutiara", role: "Tim R&D" },
      { displayName: "Dzul Fikri", memberQuery: "dzulfikri amsir", role: "Tim R&D" },
      { displayName: "Futriani", memberQuery: "futriani", role: "Tim R&D" },
      { displayName: "Lili Fidini", memberQuery: "lili fidini", role: "Tim R&D" },
    ],
    highlights: [
      "Peer-Tutoring Algoritma, Strukdat & Web Dev",
      "Inkubasi Delegasi Lomba IT, UI/UX & Hackathon",
      "Kurasi Bank Soal & Modul Belajar PSTI 2025",
    ],
  },
];
