"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemeMode = "light" | "dark";

interface UIContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  soraOpen: boolean;
  setSoraOpen: (open: boolean) => void;
  toggleSora: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [soraOpen, setSoraOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("nexoraty_theme") as ThemeMode | null;
      if (saved === "dark") {
        setTheme("dark");
        document.documentElement.classList.add("dark");
      } else {
        setTheme("light");
        document.documentElement.classList.remove("dark");
      }
    } catch {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "light" ? "dark" : "light";
      if (next === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      try {
        localStorage.setItem("nexoraty_theme", next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const toggleSora = () => setSoraOpen((prev) => !prev);

  return (
    <UIContext.Provider
      value={{
        theme,
        toggleTheme,
        soraOpen,
        setSoraOpen,
        toggleSora,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) {
    throw new Error("useUI must be used within UIProvider");
  }
  return ctx;
}
