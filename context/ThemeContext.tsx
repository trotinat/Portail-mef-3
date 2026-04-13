/*
----------------------------------------------------
Projet : Portail GISR – Refonte
Auteur : Equipe Front-End BC Skills Group
Dernière modification : 03/03/2026
Description : Système de thèmes avancé avec palettes institutionnelles et mode sombre.
----------------------------------------------------
*/

"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type PaletteCategory = "institutional" | "nature" | "modern" | "elegant";

export interface ColorPalette {
  id: string;
  name: string;
  description: string;
  gradient: string;
  category: PaletteCategory;
  colors: {
    light: PaletteColors;
    dark: PaletteColors;
  };
}

interface PaletteColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  border: string;
}

export const paletteCategories: { id: PaletteCategory; label: string; description: string }[] = [
  { id: "institutional", label: "Institutionnel", description: "Palettes officielles et gouvernementales" },
  { id: "nature", label: "Nature", description: "Inspirées de la nature marocaine" },
  { id: "modern", label: "Moderne", description: "Designs contemporains et tendance" },
  { id: "elegant", label: "Élégant", description: "Palettes raffinées et sophistiquées" },
];

export const colorPalettes: ColorPalette[] = [
  {
    id: "mef-navy",
    name: "MEF Navy",
    description: "Bleu marine institutionnel avec ambre doré",
    category: "institutional",
    gradient: "from-[#0f1f3f] via-[#1e3a5f] via-[#2a4a73] to-[#d4af37]",
    colors: {
      light: {
        primary: "#1e3a5f",
        secondary: "#2a4a73",
        accent: "#d4af37",
        background: "#f8fafc",
        foreground: "#0f172a",
        muted: "#e2e8f0",
        border: "#cbd5e1",
      },
      dark: {
        primary: "#4a7ab5",
        secondary: "#6b9fd4",
        accent: "#d4af37",
        background: "#0a0f1a",
        foreground: "#f1f5f9",
        muted: "#1e293b",
        border: "#334155",
      },
    },
  },
  {
    id: "mef-classic",
    name: "MEF Classique",
    description: "Bleu royal institutionnel avec cyan moderne",
    gradient: "from-blue-950 via-blue-800 via-cyan-700 to-sky-500",
    category: "institutional",
    colors: {
      light: {
        primary: "#004a99",
        secondary: "#0094b6",
        accent: "#06b6d4",
        background: "#f0f4f8",
        foreground: "#0a1428",
        muted: "#e1e8f0",
        border: "#cbd5e1",
      },
      dark: {
        primary: "#0094b6",
        secondary: "#06b6d4",
        accent: "#0ea5e9",
        background: "#001a2c",
        foreground: "#f8fafc",
        muted: "#1e293b",
        border: "#334155",
      },
    },
  },
  {
    id: "moroccan-patriot",
    name: "🇲🇦 Marocain",
    description: "Rouge et vert du drapeau marocain",
    gradient: "from-red-800 via-red-600 via-rose-500 to-green-700",
    category: "institutional",
    colors: {
      light: {
        primary: "#c1272d",
        secondary: "#16a34a",
        accent: "#22c55e",
        background: "#fef6f6",
        foreground: "#1a0a0a",
        muted: "#fee2e2",
        border: "#fecaca",
      },
      dark: {
        primary: "#ef4444",
        secondary: "#22c55e",
        accent: "#16a34a",
        background: "#1a0505",
        foreground: "#fef2f2",
        muted: "#450a0a",
        border: "#7f1d1d",
      },
    },
  },
  {
    id: "royal-emerald",
    name: "Émeraude Royale",
    description: "Vert émeraude sophistiqué avec touches dorées",
    gradient: "from-emerald-950 via-emerald-700 via-green-600 to-emerald-400",
    category: "nature",
    colors: {
      light: {
        primary: "#047857",
        secondary: "#10b981",
        accent: "#34d399",
        background: "#f0fdf4",
        foreground: "#064e3b",
        muted: "#d1fae5",
        border: "#a7f3d0",
      },
      dark: {
        primary: "#10b981",
        secondary: "#34d399",
        accent: "#6ee7b7",
        background: "#022c22",
        foreground: "#ecfdf5",
        muted: "#064e3b",
        border: "#047857",
      },
    },
  },
  {
    id: "deep-ocean",
    name: "Océan Profond",
    description: "Bleu marine profond avec turquoise lumineux",
    gradient: "from-blue-950 via-sky-800 via-blue-600 to-cyan-500",
    category: "nature",
    colors: {
      light: {
        primary: "#0c4a6e",
        secondary: "#0284c7",
        accent: "#0ea5e9",
        background: "#f0f9ff",
        foreground: "#082f49",
        muted: "#e0f2fe",
        border: "#bae6fd",
      },
      dark: {
        primary: "#0ea5e9",
        secondary: "#38bdf8",
        accent: "#7dd3fc",
        background: "#01131f",
        foreground: "#f0f9ff",
        muted: "#0c4a6e",
        border: "#075985",
      },
    },
  },
  {
    id: "royal-purple",
    name: "Pourpre Impérial",
    description: "Violet royal avec accents magenta",
    gradient: "from-purple-950 via-purple-700 via-violet-600 to-fuchsia-500",
    category: "elegant",
    colors: {
      light: {
        primary: "#6b21a8",
        secondary: "#9333ea",
        accent: "#a855f7",
        background: "#faf5ff",
        foreground: "#3b0764",
        muted: "#ede9fe",
        border: "#d8b4fe",
      },
      dark: {
        primary: "#a855f7",
        secondary: "#c084fc",
        accent: "#d8b4fe",
        background: "#1e0933",
        foreground: "#faf5ff",
        muted: "#4c1d95",
        border: "#7e22ce",
      },
    },
  },
  {
    id: "sunset-professional",
    name: "Crépuscule Pro",
    description: "Orange chaleureux avec pourpre élégant",
    gradient: "from-orange-950 via-orange-700 via-amber-600 to-yellow-500",
    category: "modern",
    colors: {
      light: {
        primary: "#c2410c",
        secondary: "#ea580c",
        accent: "#f97316",
        background: "#fff7ed",
        foreground: "#431407",
        muted: "#fed7aa",
        border: "#fdba74",
      },
      dark: {
        primary: "#f97316",
        secondary: "#fb923c",
        accent: "#fdba74",
        background: "#1c0a00",
        foreground: "#fff7ed",
        muted: "#431407",
        border: "#9a3412",
      },
    },
  },
  {
    id: "midnight-teal",
    name: "Sarcelle Minuit",
    description: "Sarcelle profond avec cyan électrique",
    gradient: "from-teal-950 via-teal-700 via-cyan-600 to-teal-400",
    category: "nature",
    colors: {
      light: {
        primary: "#115e59",
        secondary: "#0d9488",
        accent: "#14b8a6",
        background: "#f0fdfa",
        foreground: "#042f2e",
        muted: "#ccfbf1",
        border: "#99f6e4",
      },
      dark: {
        primary: "#14b8a6",
        secondary: "#2dd4bf",
        accent: "#5eead4",
        background: "#021716",
        foreground: "#f0fdfa",
        muted: "#134e4a",
        border: "#0f766e",
      },
    },
  },
  {
    id: "moroccan-red",
    name: "Rouge Marocain",
    description: "Rouge traditionnel avec touches terracotta",
    gradient: "from-red-950 via-red-700 via-rose-600 to-orange-500",
    category: "institutional",
    colors: {
      light: {
        primary: "#991b1b",
        secondary: "#dc2626",
        accent: "#ef4444",
        background: "#fef2f2",
        foreground: "#450a0a",
        muted: "#fecaca",
        border: "#fca5a5",
      },
      dark: {
        primary: "#ef4444",
        secondary: "#f87171",
        accent: "#fca5a5",
        background: "#1a0505",
        foreground: "#fef2f2",
        muted: "#450a0a",
        border: "#991b1b",
      },
    },
  },
  {
    id: "rose-gold",
    name: "Or Rose Premium",
    description: "Rose poudré avec accents dorés luxueux",
    gradient: "from-rose-950 via-rose-700 via-pink-600 to-rose-400",
    category: "elegant",
    colors: {
      light: {
        primary: "#9f1239",
        secondary: "#e11d48",
        accent: "#f43f5e",
        background: "#fff1f2",
        foreground: "#4c0519",
        muted: "#fecdd3",
        border: "#fda4af",
      },
      dark: {
        primary: "#f43f5e",
        secondary: "#fb7185",
        accent: "#fda4af",
        background: "#190509",
        foreground: "#fff1f2",
        muted: "#4c0519",
        border: "#9f1239",
      },
    },
  },
  {
    id: "carbon-elite",
    name: "Carbone Élite",
    description: "Gris anthracite moderne avec accents argentés",
    gradient: "from-slate-950 via-gray-800 via-slate-600 to-gray-400",
    category: "modern",
    colors: {
      light: {
        primary: "#374151",
        secondary: "#4b5563",
        accent: "#6b7280",
        background: "#f9fafb",
        foreground: "#111827",
        muted: "#e5e7eb",
        border: "#d1d5db",
      },
      dark: {
        primary: "#9ca3af",
        secondary: "#d1d5db",
        accent: "#e5e7eb",
        background: "#030712",
        foreground: "#f9fafb",
        muted: "#1f2937",
        border: "#374151",
      },
    },
  },
];

interface ThemeContextValue {
  selectedPalette: string;
  isDark: boolean;
  applyTheme: (id: string) => void;
  toggleDarkMode: () => void;
  resetTheme: () => void;
  currentPalette: ColorPalette;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}

function applyThemeColors(paletteId: string, darkMode: boolean) {
  const palette = colorPalettes.find((p) => p.id === paletteId);
  if (!palette) return;
  const colors = darkMode ? palette.colors.dark : palette.colors.light;
  const root = document.documentElement;

  // Basculer la classe dark
  if (darkMode) {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }

  // Définir les variables CSS
  root.style.setProperty("--primary", colors.primary);
  root.style.setProperty("--primary-hover", shiftHex(colors.primary, darkMode ? 15 : -15));
  root.style.setProperty("--primary-muted", darkMode ? `${colors.primary}40` : `${colors.primary}20`);
  root.style.setProperty("--secondary", colors.secondary);
  root.style.setProperty("--accent", colors.accent);
  root.style.setProperty("--accent-soft", darkMode ? `${colors.accent}25` : `${colors.accent}30`);
  root.style.setProperty("--background", colors.background);
  root.style.setProperty("--foreground", colors.foreground);
  root.style.setProperty("--muted", colors.muted);
  root.style.setProperty("--border", colors.border);
  root.style.setProperty("--ring", colors.primary);
  root.style.setProperty("--card", darkMode ? colors.muted : "#ffffff");
  root.style.setProperty("--card-foreground", colors.foreground);
  
  // Couleurs d'action
  root.style.setProperty("--action-light", colors.primary);
  root.style.setProperty("--action-hover", shiftHex(colors.primary, darkMode ? 15 : -15));
  root.style.setProperty("--action-active", shiftHex(colors.primary, darkMode ? 25 : -25));
  root.style.setProperty("--action-subtle-bg", darkMode ? `${colors.primary}20` : `${colors.primary}10`);
  root.style.setProperty("--action-subtle-border", darkMode ? `${colors.primary}40` : `${colors.primary}30`);
  
  // Couleurs de surface pour l'élévation en mode sombre
  root.style.setProperty("--surface-base", darkMode ? colors.muted : "#ffffff");
  root.style.setProperty("--surface-subtle", darkMode ? colors.background : "#f8fafc");
  root.style.setProperty("--surface-hover", darkMode ? adjustBrightness(colors.muted, 12) : "#f1f5f9");
  root.style.setProperty("--surface-active", darkMode ? adjustBrightness(colors.muted, 20) : "#e2e8f0");
  
  // Couleurs des bordures
  root.style.setProperty("--border-default", darkMode ? adjustBrightness(colors.muted, 18) : "#e2e8f0");
  root.style.setProperty("--border-subtle", darkMode ? adjustBrightness(colors.muted, 10) : "#f1f5f9");
  root.style.setProperty("--border-strong", darkMode ? adjustBrightness(colors.muted, 30) : "#94a3b8");
  
  // Effets de lueur en mode sombre
  if (darkMode) {
    root.style.setProperty("--glow-primary", `0 0 20px ${colors.primary}30`);
    root.style.setProperty("--glow-accent", `0 0 20px ${colors.accent}25`);
  } else {
    root.style.setProperty("--glow-primary", "none");
    root.style.setProperty("--glow-accent", "none");
  }

  const primaryHex = colors.primary;
  const secondaryHex = colors.secondary;
  const accentHex = colors.accent;

  // ═══════════════════════════════════════════════════════════════════════════
  // Définir une correspondance complète des couleurs pour les modes clair et sombre
  // ═══════════════════════════════════════════════════════════════════════════
  
  // Couleurs de surface (arrière-plans)
  // En mode sombre, les cartes doivent être légèrement plus claires que l'arrière-plan pour le contraste
  const surface0    = darkMode ? colors.muted : "#ffffff";  // Les cartes utilisent muted (surface surélevée)
  const surface50   = darkMode ? adjustBrightness(colors.muted, 6)  : "#f8fafc";
  const surface100  = darkMode ? adjustBrightness(colors.muted, 12) : "#f1f5f9";
  const surface200  = darkMode ? adjustBrightness(colors.muted, 18) : "#e2e8f0";
  const surface300  = darkMode ? adjustBrightness(colors.muted, 24) : "#cbd5e1";
  
  // Couleurs de texte
  const text50  = darkMode ? "#020617" : "#f8fafc";
  const text100 = darkMode ? "#0f172a" : "#f1f5f9";
  const text200 = darkMode ? "#1e293b" : "#e2e8f0";
  const text300 = darkMode ? "#334155" : "#cbd5e1";
  const text400 = darkMode ? "#475569" : "#94a3b8";
  const text500 = "#64748b"; // la teinte neutre reste identique
  const text600 = darkMode ? "#94a3b8" : "#475569";
  const text700 = darkMode ? "#cbd5e1" : "#334155";
  const text800 = darkMode ? "#e2e8f0" : "#1e293b";
  const text900 = darkMode ? "#f1f5f9" : "#0f172a";
  const text950 = darkMode ? "#f8fafc" : "#020617";
  
  // Couleurs de bordure - basées sur muted pour rester cohérentes avec les surfaces des cartes
  const borderLight = darkMode ? adjustBrightness(colors.muted, 20) : "#e2e8f0";
  const borderSubtle = darkMode ? adjustBrightness(colors.muted, 14) : "#f1f5f9";
  const borderMedium = darkMode ? adjustBrightness(colors.muted, 28) : "#cbd5e1";

  // Couleurs d'ombre
  const shadowColor = darkMode ? "0,0,0" : "15,23,42";
  const shadowOpacity = darkMode ? "0.5" : "0.1";

  // Couleurs de statut - ajustées pour la visibilité en mode sombre
  const statusSuccess = darkMode ? "#22c55e" : "#16a34a";
  const statusSuccessBg = darkMode ? "rgba(34,197,94,0.15)" : "#dcfce7";
  const statusSuccessBorder = darkMode ? "rgba(34,197,94,0.3)" : "#bbf7d0";
  
  const statusWarning = darkMode ? "#fbbf24" : "#d97706";
  const statusWarningBg = darkMode ? "rgba(251,191,36,0.15)" : "#fef3c7";
  const statusWarningBorder = darkMode ? "rgba(251,191,36,0.3)" : "#fde68a";
  
  const statusError = darkMode ? "#f87171" : "#dc2626";
  const statusErrorBg = darkMode ? "rgba(248,113,113,0.15)" : "#fee2e2";
  const statusErrorBorder = darkMode ? "rgba(248,113,113,0.3)" : "#fecaca";
  
  const statusInfo = darkMode ? "#60a5fa" : "#2563eb";
  const statusInfoBg = darkMode ? "rgba(96,165,250,0.15)" : "#dbeafe";
  const statusInfoBorder = darkMode ? "rgba(96,165,250,0.3)" : "#bfdbfe";

  // Indigo (utilisé pour les accents secondaires)
  const indigo = darkMode ? "#818cf8" : "#6366f1";
  const indigoBg = darkMode ? "rgba(129,140,248,0.15)" : "#eef2ff";
  const indigoBorder = darkMode ? "rgba(129,140,248,0.3)" : "#c7d2fe";

  // ═══════════════════════════════════════════════════════════════════════════
  // Injecter l'ensemble des styles dynamiques
  // ═══════════════════════════════════════════════════════════════════════════
  
  let styleEl = document.getElementById("mef3-dynamic-theme") as HTMLStyleElement | null;
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "mef3-dynamic-theme";
    document.head.appendChild(styleEl);
  }

  styleEl.textContent = `
     /* ══════════════════════════════════════════════════════════════════════════
       SYSTÈME PROFESSIONNEL DE MODE SOMBRE MEF3
       Généré dynamiquement à partir de la palette sélectionnée : ${paletteId}
       ══════════════════════════════════════════════════════════════════════════ */

    /* ── Transitions globales ──────────────────────────────────────────────── */
    *, *::before, *::after {
      transition: background-color 0.25s ease, 
                  border-color 0.25s ease, 
                  color 0.25s ease,
                  box-shadow 0.25s ease,
                  fill 0.25s ease,
                  stroke 0.25s ease;
    }

    /* ── Document de base ──────────────────────────────────────────────────── */
    html {
      color-scheme: ${darkMode ? "dark" : "light"};
    }
    
    body {
      background-color: ${darkMode ? colors.background : surface50} !important;
      color: ${text900} !important;
    }

    /* ══════════════════════════════════════════════════════════════════════════
      COULEURS DE SURFACE / D'ARRIÈRE-PLAN
       ══════════════════════════════════════════════════════════════════════════ */
    
    .bg-white { background-color: ${surface0} !important; }
    .bg-slate-25 { background-color: ${darkMode ? adjustBrightness(colors.muted, 3) : "#fcfcfd"} !important; }
    .bg-slate-50 { background-color: ${surface50} !important; }
    .bg-slate-100 { background-color: ${surface100} !important; }
    .bg-slate-200 { background-color: ${surface200} !important; }
    .bg-slate-300 { background-color: ${surface300} !important; }
    
    .hover\\:bg-white:hover { background-color: ${surface0} !important; }
    .hover\\:bg-slate-50:hover { background-color: ${surface50} !important; }
    .hover\\:bg-slate-100:hover { background-color: ${surface100} !important; }
    .hover\\:bg-slate-200:hover { background-color: ${surface200} !important; }
    
    .sm\\:hover\\:bg-slate-100:hover { background-color: ${surface100} !important; }
    .sm\\:hover\\:border-slate-300:hover { border-color: ${borderMedium} !important; }
    
    .active\\:bg-slate-50:active { background-color: ${surface50} !important; }
    .active\\:bg-slate-100:active { background-color: ${surface100} !important; }

    /* ══════════════════════════════════════════════════════════════════════════
      COULEURS DE TEXTE
       ══════════════════════════════════════════════════════════════════════════ */
    
    .text-slate-50 { color: ${text50} !important; }
    .text-slate-100 { color: ${text100} !important; }
    .text-slate-200 { color: ${text200} !important; }
    .text-slate-300 { color: ${text300} !important; }
    .text-slate-400 { color: ${text400} !important; }
    .text-slate-500 { color: ${text500} !important; }
    .text-slate-600 { color: ${text600} !important; }
    .text-slate-700 { color: ${text700} !important; }
    .text-slate-800 { color: ${text800} !important; }
    .text-slate-900 { color: ${text900} !important; }
    .text-slate-950 { color: ${text950} !important; }
    
    .hover\\:text-slate-600:hover { color: ${text600} !important; }
    .hover\\:text-slate-700:hover { color: ${text700} !important; }
    .hover\\:text-slate-800:hover { color: ${text800} !important; }
    .hover\\:text-slate-900:hover { color: ${text900} !important; }
    
    .group:hover .group-hover\\:text-slate-900 { color: ${text900} !important; }

    /* ══════════════════════════════════════════════════════════════════════════
      COULEURS DE BORDURE
       ══════════════════════════════════════════════════════════════════════════ */
    
    .border-slate-50 { border-color: ${borderSubtle} !important; }
    .border-slate-100 { border-color: ${borderSubtle} !important; }
    .border-slate-200 { border-color: ${borderLight} !important; }
    .border-slate-300 { border-color: ${borderMedium} !important; }
    
    .hover\\:border-slate-300:hover { border-color: ${borderMedium} !important; }
    .focus\\:border-slate-400:focus { border-color: ${darkMode ? text400 : "#94a3b8"} !important; }
    
    .divide-slate-100 > * + * { border-color: ${borderSubtle} !important; }
    .divide-slate-200 > * + * { border-color: ${borderLight} !important; }

    /* ══════════════════════════════════════════════════════════════════════════
      COULEUR PRINCIPALE (bleu marine / primaire du thème)
       ══════════════════════════════════════════════════════════════════════════ */
    
    .bg-\\[\\#1e3a5f\\] { background-color: ${primaryHex} !important; }
    .text-\\[\\#1e3a5f\\] { color: ${primaryHex} !important; }
    .border-\\[\\#1e3a5f\\] { border-color: ${primaryHex} !important; }
    
    .bg-\\[\\#1e3a5f\\]\\/5 { background-color: ${primaryHex}0d !important; }
    .bg-\\[\\#1e3a5f\\]\\/8 { background-color: ${primaryHex}14 !important; }
    .bg-\\[\\#1e3a5f\\]\\/10 { background-color: ${primaryHex}1a !important; }
    .bg-\\[\\#1e3a5f\\]\\/20 { background-color: ${primaryHex}33 !important; }
    .bg-\\[\\#1e3a5f\\]\\/30 { background-color: ${primaryHex}4d !important; }
    .bg-\\[\\#1e3a5f\\]\\/50 { background-color: ${primaryHex}80 !important; }
    .bg-\\[\\#1e3a5f\\]\\/60 { background-color: ${primaryHex}99 !important; }
    .bg-\\[\\#1e3a5f\\]\\/70 { background-color: ${primaryHex}b3 !important; }
    .bg-\\[\\#1e3a5f\\]\\/80 { background-color: ${primaryHex}cc !important; }
    .bg-\\[\\#1e3a5f\\]\\/90 { background-color: ${primaryHex}e6 !important; }
    .bg-\\[\\#1e3a5f\\]\\/95 { background-color: ${primaryHex}f2 !important; }
    
    .text-\\[\\#1e3a5f\\]\\/80 { color: ${primaryHex}cc !important; }
    .text-\\[\\#1e3a5f\\]\\/90 { color: ${primaryHex}e6 !important; }
    
    .border-\\[\\#1e3a5f\\]\\/20 { border-color: ${primaryHex}33 !important; }
    .border-\\[\\#1e3a5f\\]\\/30 { border-color: ${primaryHex}4d !important; }
    .border-\\[\\#1e3a5f\\]\\/40 { border-color: ${primaryHex}66 !important; }
    
    .hover\\:bg-\\[\\#1e3a5f\\]:hover { background-color: ${primaryHex} !important; }
    .hover\\:text-\\[\\#1e3a5f\\]:hover { color: ${primaryHex} !important; }
    .hover\\:border-\\[\\#1e3a5f\\]:hover { border-color: ${primaryHex} !important; }
    .hover\\:border-\\[\\#1e3a5f\\]\\/30:hover { border-color: ${primaryHex}4d !important; }
    
    .active\\:bg-\\[\\#1e3a5f\\]:active { background-color: ${primaryHex} !important; }
    .active\\:bg-\\[\\#1e3a5f\\]\\/5:active { background-color: ${primaryHex}0d !important; }
    
    .group:hover .group-hover\\:text-\\[\\#1e3a5f\\] { color: ${primaryHex} !important; }
    .group:hover .group-hover\\:bg-\\[\\#1e3a5f\\]\\/20 { background-color: ${primaryHex}33 !important; }
    
    .focus\\:ring-\\[\\#1e3a5f\\]:focus { --tw-ring-color: ${primaryHex} !important; }
    .focus\\:ring-\\[\\#1e3a5f\\]\\/20:focus { --tw-ring-color: ${primaryHex}33 !important; }
    .focus\\:ring-\\[\\#1e3a5f\\]\\/30:focus { --tw-ring-color: ${primaryHex}4d !important; }
    .focus\\:border-\\[\\#1e3a5f\\]\\/40:focus { border-color: ${primaryHex}66 !important; }
    
    .ring-\\[\\#1e3a5f\\] { --tw-ring-color: ${primaryHex} !important; }
    .ring-\\[\\#1e3a5f\\]\\/20 { --tw-ring-color: ${primaryHex}33 !important; }
    
    /* Variantes de nuance de la couleur principale */
    .bg-\\[\\#152a45\\] { background-color: ${shiftHex(primaryHex, darkMode ? 15 : -20)} !important; }
    .hover\\:bg-\\[\\#152a45\\]:hover { background-color: ${shiftHex(primaryHex, darkMode ? 15 : -20)} !important; }
    .bg-\\[\\#2a4a73\\] { background-color: ${shiftHex(primaryHex, darkMode ? -10 : 15)} !important; }
    .text-\\[\\#2a4a73\\] { color: ${shiftHex(primaryHex, darkMode ? -10 : 15)} !important; }
    .hover\\:text-\\[\\#2a4a73\\]:hover { color: ${shiftHex(primaryHex, darkMode ? -10 : 15)} !important; }

    /* Dégradés de la couleur principale */
    .from-\\[\\#1e3a5f\\] { --tw-gradient-from: ${primaryHex} var(--tw-gradient-from-position) !important; }
    .via-\\[\\#1e3a5f\\] { --tw-gradient-via: ${primaryHex} var(--tw-gradient-via-position) !important; }
    .to-\\[\\#1e3a5f\\] { --tw-gradient-to: ${primaryHex} var(--tw-gradient-to-position) !important; }
    
    .from-\\[\\#1e3a5f\\]\\/50 { --tw-gradient-from: ${primaryHex}80 var(--tw-gradient-from-position) !important; }
    .from-\\[\\#1e3a5f\\]\\/60 { --tw-gradient-from: ${primaryHex}99 var(--tw-gradient-from-position) !important; }
    .from-\\[\\#1e3a5f\\]\\/70 { --tw-gradient-from: ${primaryHex}b3 var(--tw-gradient-from-position) !important; }
    .from-\\[\\#1e3a5f\\]\\/80 { --tw-gradient-from: ${primaryHex}cc var(--tw-gradient-from-position) !important; }
    .from-\\[\\#1e3a5f\\]\\/90 { --tw-gradient-from: ${primaryHex}e6 var(--tw-gradient-from-position) !important; }
    .from-\\[\\#1e3a5f\\]\\/95 { --tw-gradient-from: ${primaryHex}f2 var(--tw-gradient-from-position) !important; }
    
    .via-\\[\\#1e3a5f\\]\\/50 { --tw-gradient-via: ${primaryHex}80 var(--tw-gradient-via-position) !important; }
    .via-\\[\\#1e3a5f\\]\\/60 { --tw-gradient-via: ${primaryHex}99 var(--tw-gradient-via-position) !important; }
    .via-\\[\\#1e3a5f\\]\\/70 { --tw-gradient-via: ${primaryHex}b3 var(--tw-gradient-via-position) !important; }
    .via-\\[\\#1e3a5f\\]\\/80 { --tw-gradient-via: ${primaryHex}cc var(--tw-gradient-via-position) !important; }
    
    .to-\\[\\#1e3a5f\\]\\/50 { --tw-gradient-to: ${primaryHex}80 var(--tw-gradient-to-position) !important; }
    .to-\\[\\#1e3a5f\\]\\/60 { --tw-gradient-to: ${primaryHex}99 var(--tw-gradient-to-position) !important; }
    
    .to-\\[\\#2a4a73\\] { --tw-gradient-to: ${shiftHex(primaryHex, darkMode ? -10 : 15)} var(--tw-gradient-to-position) !important; }

    /* ══════════════════════════════════════════════════════════════════════════
      COULEUR D'ACCENT (ambre / doré)
       ══════════════════════════════════════════════════════════════════════════ */
    
    .text-amber-300 { color: ${accentHex} !important; }
    .text-amber-400 { color: ${accentHex} !important; }
    .text-amber-500 { color: ${accentHex} !important; }
    .text-amber-600 { color: ${darkMode ? accentHex : shiftHex(accentHex, -30)} !important; }
    .text-amber-700 { color: ${darkMode ? accentHex : shiftHex(accentHex, -45)} !important; }
    .text-amber-800 { color: ${darkMode ? shiftHex(accentHex, 20) : shiftHex(accentHex, -60)} !important; }
    
    .text-amber-300\\/90 { color: ${accentHex}e6 !important; }
    
    .bg-amber-50 { background-color: ${darkMode ? `${accentHex}15` : `${accentHex}18`} !important; }
    .bg-amber-100 { background-color: ${darkMode ? `${accentHex}25` : `${accentHex}30`} !important; }
    .bg-amber-200 { background-color: ${darkMode ? `${accentHex}35` : `${accentHex}45`} !important; }
    .bg-amber-400 { background-color: ${accentHex} !important; }
    .bg-amber-400\\/90 { background-color: ${accentHex}e6 !important; }
    .bg-amber-500 { background-color: ${accentHex} !important; }
    
    .border-amber-200 { border-color: ${accentHex}50 !important; }
    .border-amber-300 { border-color: ${accentHex}80 !important; }
    .border-amber-200\\/60 { border-color: ${accentHex}40 !important; }
    .border-amber-300\\/70 { border-color: ${accentHex}b3 !important; }
    
    .hover\\:bg-amber-100:hover { background-color: ${darkMode ? `${accentHex}30` : `${accentHex}38`} !important; }
    .active\\:bg-amber-100:active { background-color: ${darkMode ? `${accentHex}30` : `${accentHex}38`} !important; }
    .sm\\:hover\\:bg-amber-100:hover { background-color: ${darkMode ? `${accentHex}30` : `${accentHex}38`} !important; }
    .sm\\:hover\\:border-amber-300:hover { border-color: ${accentHex}80 !important; }
    
    .from-amber-50 { --tw-gradient-from: ${darkMode ? `${accentHex}15` : `${accentHex}18`} var(--tw-gradient-from-position) !important; }
    .to-amber-100\\/50 { --tw-gradient-to: ${darkMode ? `${accentHex}20` : `${accentHex}28`} var(--tw-gradient-to-position) !important; }
    .bg-amber-400\\/10 { background-color: ${accentHex}1a !important; }
    
    .to-\\[\\#d4af37\\] { --tw-gradient-to: ${accentHex} var(--tw-gradient-to-position) !important; }

    /* ══════════════════════════════════════════════════════════════════════════
      COULEURS DE STATUT - SUCCÈS (vert / émeraude)
       ══════════════════════════════════════════════════════════════════════════ */
    
    .text-green-500 { color: ${statusSuccess} !important; }
    .text-green-600 { color: ${statusSuccess} !important; }
    .text-green-700 { color: ${darkMode ? "#4ade80" : "#15803d"} !important; }
    .text-emerald-500 { color: ${statusSuccess} !important; }
    .text-emerald-600 { color: ${statusSuccess} !important; }
    
    .bg-green-50 { background-color: ${statusSuccessBg} !important; }
    .bg-green-100 { background-color: ${statusSuccessBg} !important; }
    .bg-emerald-50 { background-color: ${statusSuccessBg} !important; }
    .bg-emerald-100 { background-color: ${statusSuccessBg} !important; }
    
    .border-green-200 { border-color: ${statusSuccessBorder} !important; }
    .border-emerald-200 { border-color: ${statusSuccessBorder} !important; }
    .border-emerald-300 { border-color: ${darkMode ? "rgba(34,197,94,0.5)" : "#6ee7b7"} !important; }
    
    .hover\\:bg-emerald-100:hover { background-color: ${darkMode ? "rgba(34,197,94,0.25)" : "#d1fae5"} !important; }
    .active\\:bg-emerald-100:active { background-color: ${darkMode ? "rgba(34,197,94,0.25)" : "#d1fae5"} !important; }
    .sm\\:hover\\:bg-emerald-100:hover { background-color: ${darkMode ? "rgba(34,197,94,0.25)" : "#d1fae5"} !important; }
    .sm\\:hover\\:border-emerald-300:hover { border-color: ${darkMode ? "rgba(34,197,94,0.5)" : "#6ee7b7"} !important; }

    /* ══════════════════════════════════════════════════════════════════════════
      COULEURS DE STATUT - AVERTISSEMENT (ambre / jaune)
       ══════════════════════════════════════════════════════════════════════════ */
    
    .text-yellow-500 { color: ${statusWarning} !important; }
    .text-yellow-600 { color: ${statusWarning} !important; }
    .text-orange-500 { color: ${darkMode ? "#fb923c" : "#f97316"} !important; }
    .text-orange-600 { color: ${darkMode ? "#fdba74" : "#ea580c"} !important; }
    
    .bg-yellow-50 { background-color: ${statusWarningBg} !important; }
    .bg-yellow-100 { background-color: ${statusWarningBg} !important; }
    .bg-orange-50 { background-color: ${darkMode ? "rgba(251,146,60,0.15)" : "#fff7ed"} !important; }
    .bg-orange-100 { background-color: ${darkMode ? "rgba(251,146,60,0.25)" : "#ffedd5"} !important; }
    
    .border-yellow-200 { border-color: ${statusWarningBorder} !important; }
    .border-orange-200 { border-color: ${darkMode ? "rgba(251,146,60,0.3)" : "#fed7aa"} !important; }

    /* ══════════════════════════════════════════════════════════════════════════
      COULEURS DE STATUT - ERREUR (rose / rouge)
       ══════════════════════════════════════════════════════════════════════════ */
    
    .text-rose-500 { color: ${statusError} !important; }
    .text-rose-600 { color: ${statusError} !important; }
    .text-red-500 { color: ${statusError} !important; }
    .text-red-600 { color: ${statusError} !important; }
    
    .bg-rose-50 { background-color: ${statusErrorBg} !important; }
    .bg-rose-100 { background-color: ${statusErrorBg} !important; }
    .bg-red-50 { background-color: ${statusErrorBg} !important; }
    .bg-red-100 { background-color: ${statusErrorBg} !important; }
    .bg-rose-500 { background-color: ${statusError} !important; }
    .bg-red-500 { background-color: ${statusError} !important; }
    
    .border-rose-200 { border-color: ${statusErrorBorder} !important; }
    .border-red-200 { border-color: ${statusErrorBorder} !important; }
    
    .hover\\:bg-rose-50:hover { background-color: ${statusErrorBg} !important; }
    .active\\:bg-rose-50:active { background-color: ${statusErrorBg} !important; }

    /* ══════════════════════════════════════════════════════════════════════════
      COULEURS DE STATUT - INFORMATION (bleu / indigo)
       ══════════════════════════════════════════════════════════════════════════ */
    
    .text-blue-500 { color: ${statusInfo} !important; }
    .text-blue-600 { color: ${statusInfo} !important; }
    .text-indigo-500 { color: ${indigo} !important; }
    .text-indigo-600 { color: ${indigo} !important; }
    .text-indigo-700 { color: ${darkMode ? "#a5b4fc" : "#4338ca"} !important; }
    
    .bg-blue-50 { background-color: ${statusInfoBg} !important; }
    .bg-blue-100 { background-color: ${statusInfoBg} !important; }
    .bg-indigo-50 { background-color: ${indigoBg} !important; }
    .bg-indigo-100 { background-color: ${indigoBg} !important; }
    
    .border-blue-200 { border-color: ${statusInfoBorder} !important; }
    .border-indigo-200 { border-color: ${indigoBorder} !important; }
    .border-indigo-300 { border-color: ${darkMode ? "rgba(129,140,248,0.5)" : "#a5b4fc"} !important; }
    
    .hover\\:bg-indigo-100:hover { background-color: ${indigoBg} !important; }
    .active\\:bg-indigo-100:active { background-color: ${indigoBg} !important; }
    .sm\\:hover\\:bg-indigo-100:hover { background-color: ${indigoBg} !important; }
    .sm\\:hover\\:border-indigo-300:hover { border-color: ${darkMode ? "rgba(129,140,248,0.5)" : "#a5b4fc"} !important; }

    /* ══════════════════════════════════════════════════════════════════════════
      OMBRES - Adaptation au mode sombre
       ══════════════════════════════════════════════════════════════════════════ */
    
    .shadow-sm {
      box-shadow: 0 1px 2px 0 rgba(${shadowColor}, ${darkMode ? "0.3" : "0.05"}) !important;
    }
    .shadow {
      box-shadow: 0 1px 3px 0 rgba(${shadowColor}, ${darkMode ? "0.35" : "0.1"}), 
                  0 1px 2px -1px rgba(${shadowColor}, ${darkMode ? "0.35" : "0.1"}) !important;
    }
    .shadow-md {
      box-shadow: 0 4px 6px -1px rgba(${shadowColor}, ${darkMode ? "0.35" : "0.1"}), 
                  0 2px 4px -2px rgba(${shadowColor}, ${darkMode ? "0.35" : "0.1"}) !important;
    }
    .shadow-lg {
      box-shadow: 0 10px 15px -3px rgba(${shadowColor}, ${darkMode ? "0.4" : "0.1"}), 
                  0 4px 6px -4px rgba(${shadowColor}, ${darkMode ? "0.4" : "0.1"}) !important;
    }
    .shadow-xl {
      box-shadow: 0 20px 25px -5px rgba(${shadowColor}, ${darkMode ? "0.45" : "0.1"}), 
                  0 8px 10px -6px rgba(${shadowColor}, ${darkMode ? "0.45" : "0.1"}) !important;
    }
    .shadow-2xl {
      box-shadow: 0 25px 50px -12px rgba(${shadowColor}, ${darkMode ? "0.55" : "0.25"}) !important;
    }
    
    .hover\\:shadow-md:hover {
      box-shadow: 0 4px 6px -1px rgba(${shadowColor}, ${darkMode ? "0.35" : "0.1"}), 
                  0 2px 4px -2px rgba(${shadowColor}, ${darkMode ? "0.35" : "0.1"}) !important;
    }
    .hover\\:shadow-lg:hover {
      box-shadow: 0 10px 15px -3px rgba(${shadowColor}, ${darkMode ? "0.4" : "0.1"}), 
                  0 4px 6px -4px rgba(${shadowColor}, ${darkMode ? "0.4" : "0.1"}) !important;
    }
    .hover\\:shadow-xl:hover {
      box-shadow: 0 20px 25px -5px rgba(${shadowColor}, ${darkMode ? "0.45" : "0.1"}), 
                  0 8px 10px -6px rgba(${shadowColor}, ${darkMode ? "0.45" : "0.1"}) !important;
    }

    /* ══════════════════════════════════════════════════════════════════════════
      ÉLÉMENTS DE FORMULAIRE
       ══════════════════════════════════════════════════════════════════════════ */
    
    input, select, textarea {
      background-color: ${surface0} !important;
      color: ${text900} !important;
      border-color: ${borderLight} !important;
    }
    
    input:focus, select:focus, textarea:focus {
      border-color: ${primaryHex} !important;
      box-shadow: 0 0 0 3px ${primaryHex}20 !important;
    }
    
    input::placeholder, textarea::placeholder {
      color: ${text500} !important;
    }
    
    input[type="checkbox"] {
      accent-color: ${primaryHex} !important;
    }

    /* ══════════════════════════════════════════════════════════════════════════
      DÉGRADÉS SPÉCIFIQUES
       ══════════════════════════════════════════════════════════════════════════ */
    
    .bg-gradient-to-b.from-white.to-slate-50\\/80,
    .bg-gradient-to-b.from-slate-50.to-white {
      background-image: linear-gradient(to bottom, ${surface50}, ${surface0}) !important;
    }
    
    .bg-gradient-to-t.from-slate-50.to-white {
      background-image: linear-gradient(to top, ${surface50}, ${surface0}) !important;
    }
    
    .bg-gradient-to-b.from-slate-50.to-slate-100 {
      background-image: linear-gradient(to bottom, ${surface50}, ${surface100}) !important;
    }
    
    .bg-gradient-to-br.from-\\[\\#1e3a5f\\].to-\\[\\#2a4a73\\] {
      background-image: linear-gradient(to bottom right, ${primaryHex}, ${shiftHex(primaryHex, darkMode ? -10 : 15)}) !important;
    }

    /* ══════════════════════════════════════════════════════════════════════════
      STYLE DE LA BARRE DE DÉFILEMENT
       ══════════════════════════════════════════════════════════════════════════ */
    
    ::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    
    ::-webkit-scrollbar-track {
      background: ${surface100} !important;
    }
    
    ::-webkit-scrollbar-thumb {
      background: ${borderMedium} !important;
      border-radius: 4px;
    }
    
    ::-webkit-scrollbar-thumb:hover {
      background: ${text500} !important;
    }

    /* ══════════════════════════════════════════════════════════════════════════
      ANNEAU / ÉTATS DE FOCUS
       ══════════════════════════════════════════════════════════════════════════ */
    
    .ring-white { --tw-ring-color: ${surface0} !important; }
    .ring-slate-200 { --tw-ring-color: ${borderLight} !important; }
    
    .focus\\:ring-2:focus {
      --tw-ring-offset-color: ${surface0} !important;
    }

    /* ══════════════════════════════════════════════════════════════════════════
      COMPOSANTS SPÉCIFIQUES
       ══════════════════════════════════════════════════════════════════════════ */
    
    /* Composants de cartes en verre - conteneurs principaux de section */
    .glass-card,
    .glass-card-solid,
    .section-modern {
      background-color: ${surface0} !important;
      border-color: ${borderLight} !important;
    }
    
    .glass-card-solid:hover,
    .section-modern:hover {
      box-shadow: 0 4px 6px -1px rgba(${shadowColor}, ${darkMode ? "0.35" : "0.1"}), 
                  0 2px 4px -2px rgba(${shadowColor}, ${darkMode ? "0.35" : "0.1"}) !important;
    }

    /* Ajustement du fond de chargement */
    .loading-backdrop {
      background: radial-gradient(circle at top, ${primaryHex}20, transparent 55%),
                  radial-gradient(circle at bottom right, ${accentHex}25, transparent 45%),
                  ${darkMode ? `${surface50}e6` : "rgba(248, 250, 252, 0.72)"} !important;
    }

    /* Le panneau de thème lui-même doit s'adapter */
    .dark .bg-white\\/90 { background-color: ${surface100}e6 !important; }
  `;
}

/** Éclaircir (+) ou assombrir (−) une couleur hexadécimale */
function shiftHex(hex: string, amount: number): string {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, Math.min(255, (n >> 16) + amount));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 0xff) + amount));
  const b = Math.max(0, Math.min(255, (n & 0xff) + amount));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

/** Éclaircir une couleur hexadécimale sombre en ajoutant un décalage fixe par canal */
function adjustBrightness(hex: string, amount: number): string {
  return shiftHex(hex, amount);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [selectedPalette, setSelectedPalette] = useState("mef-navy");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("mef3_theme") || "mef-navy";
    const dark = localStorage.getItem("mef3_dark") === "true";
    setSelectedPalette(saved);
    setIsDark(dark);
    applyThemeColors(saved, dark);
  }, []);

  const applyTheme = (id: string) => {
    setSelectedPalette(id);
    localStorage.setItem("mef3_theme", id);
    applyThemeColors(id, isDark);
  };

  const toggleDarkMode = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem("mef3_dark", String(next));
    applyThemeColors(selectedPalette, next);
  };

  const resetTheme = () => {
    applyTheme("mef-navy");
    localStorage.removeItem("mef3_theme");
    localStorage.removeItem("mef3_dark");
    setIsDark(false);
    applyThemeColors("mef-navy", false);
  };

  const currentPalette =
    colorPalettes.find((p) => p.id === selectedPalette) ?? colorPalettes[0];

  return (
    <ThemeContext.Provider
      value={{ selectedPalette, isDark, applyTheme, toggleDarkMode, resetTheme, currentPalette }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
