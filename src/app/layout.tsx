import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Silkscreen,
  Space_Mono,
  Press_Start_2P,
} from "next/font/google";
import "./globals.css";
import { UIProvider } from "@/context/AnimationContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IntroBootUp } from "@/components/IntroBootUp";
import { SoraChatWidget } from "@/components/SoraChatWidget";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-space-mono",
  weight: ["400", "700"],
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  variable: "--font-silkscreen",
  weight: ["400", "700"],
});

const pressStart = Press_Start_2P({
  subsets: ["latin"],
  variable: "--font-press-start",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "INFINITY NEXORA (NEXORATY XXV) — PSTI 2025 UPI Purwakarta",
  description:
    "Website resmi angkatan INFINITY NEXORA (NEXORATY XXV) Program Studi Pendidikan Sistem dan Teknologi Informasi (PSTI) 2025 UPI Kampus Purwakarta — 113 Minds, 3 Classes, 1 Vision.",
  icons: {
    icon: "/images/Logo.png",
    shortcut: "/images/Logo.png",
    apple: "/images/Logo.png",
  },
  openGraph: {
    title: "INFINITY NEXORA (NEXORATY XXV) — PSTI 2025 UPI Purwakarta",
    description:
      "113 Minds, 3 Classes, 1 Vision — Website resmi angkatan PSTI 2025 UPI Purwakarta.",
    images: ["/images/Logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${jakarta.variable} ${spaceMono.variable} ${silkscreen.variable} ${pressStart.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('nexoraty_theme');if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <UIProvider>
          <IntroBootUp />
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
          <SoraChatWidget />
        </UIProvider>
      </body>
    </html>
  );
}
