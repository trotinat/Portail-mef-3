"use client";

import React, { useState, useMemo } from "react";
import { X, RefreshCw, Palette, Sparkles, Building2, Leaf, Zap, Crown } from "lucide-react";
import { useTheme, colorPalettes, paletteCategories, PaletteCategory } from "@/context/ThemeContext";
import {
  DarkModeCard,
  PalettePreview,
  PaletteOption,
  ThemeSectionHeader,
  InfoCard,
  CategoryTabs,
} from "@/components/ui/ThemeComponents";

interface ThemePanelProps {
  open: boolean;
  onClose: () => void;
}

// Icons for each category
const categoryIcons: Record<PaletteCategory, typeof Building2> = {
  institutional: Building2,
  nature: Leaf,
  modern: Zap,
  elegant: Crown,
};

export function ThemePanel({ open, onClose }: ThemePanelProps) {
  const { selectedPalette, isDark, applyTheme, toggleDarkMode, resetTheme } =
    useTheme();

  const [activeCategory, setActiveCategory] = useState<PaletteCategory | "all">("all");

  // Current active palette
  const currentPalette = useMemo(
    () => colorPalettes.find((p) => p.id === selectedPalette),
    [selectedPalette]
  );

  // Filter palettes by category
  const filteredPalettes = useMemo(() => {
    if (activeCategory === "all") return colorPalettes;
    return colorPalettes.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Get current palette colors based on dark mode
  const currentColors = useMemo(() => {
    if (!currentPalette) return null;
    return isDark ? currentPalette.colors.dark : currentPalette.colors.light;
  }, [currentPalette, isDark]);

  // Category tabs configuration
  const tabs = useMemo(() => [
    { id: "all" as const, label: "Tous", icon: Palette },
    ...paletteCategories.map((cat) => ({
      id: cat.id,
      label: cat.label,
      icon: categoryIcons[cat.id],
    })),
  ], []);

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-[70] bg-gradient-to-br from-black/50 via-slate-900/40 to-black/50 backdrop-blur-md transition-all duration-500 animate-fade-in"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Slide-in drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-[420px] max-w-[95vw] z-[75] 
          bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-2xl border-l border-slate-200/50 dark:border-slate-700/50
          flex flex-col transition-all duration-500 ease-out
          ${open ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
        aria-label="Paramètres du thème"
      >
        {/* ═══════════ HEADER ═══════════ */}
        <div className="relative flex items-center justify-between px-6 py-5 border-b border-slate-200/80 dark:border-slate-700/80 flex-shrink-0 overflow-hidden">
          {/* Gradient background with animation */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-800/50 dark:via-slate-800/30 dark:to-slate-900/50 opacity-80" />
          <div 
            className={`absolute inset-0 bg-gradient-to-r opacity-20 dark:opacity-30 animate-pulse ${
              currentPalette?.gradient ?? "from-[#1e3a5f] via-[#2a4a73] to-[#d4af37]"
            }`} 
            style={{ animationDuration: "3s" }}
          />
          
          <div className="relative flex items-center gap-3 z-10">
            {/* Premium animated gradient icon with glow */}
            <div
              className={`relative p-3 rounded-2xl bg-gradient-to-br ${
                currentPalette?.gradient ?? "from-[#1e3a5f] via-[#2a4a73] to-[#d4af37]"
              } text-white shadow-xl overflow-hidden group`}
            >
              {/* Inner shine effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Glow effect */}
              <div className={`absolute -inset-1 bg-gradient-to-br ${
                currentPalette?.gradient ?? "from-[#1e3a5f] to-[#d4af37]"
              } opacity-50 blur-lg group-hover:opacity-75 transition-opacity duration-300`} />
              <Palette className="w-6 h-6 relative z-10 transform group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-tight bg-clip-text">
                Personnalisation
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 font-medium">
                Thème & Apparence
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="relative z-10 p-2.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-white/50 dark:hover:bg-slate-800/50 backdrop-blur-sm transition-all duration-200 hover:scale-105 active:scale-95"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ═══════════ SCROLLABLE CONTENT ═══════════ */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7 scrollbar-thin">
          
          {/* Dark Mode Toggle */}
          <section className="animate-slide-down" style={{ animationDelay: "0.1s" }}>
            <ThemeSectionHeader title="Mode d'affichage" />
            <DarkModeCard isDark={isDark} onToggle={toggleDarkMode} />
          </section>

          {/* Active Palette Preview */}
          {currentPalette && currentColors && (
            <section className="animate-slide-down" style={{ animationDelay: "0.2s" }}>
              <ThemeSectionHeader title="Thème actif" />
              <PalettePreview
                name={currentPalette.name}
                description={currentPalette.description}
                gradient={currentPalette.gradient}
                colors={currentColors}
              />
            </section>
          )}

          {/* Category Filter */}
          <section className="animate-slide-down" style={{ animationDelay: "0.3s" }}>
            <ThemeSectionHeader 
              title="Palettes disponibles" 
              badge={filteredPalettes.length} 
            />
            <CategoryTabs
              tabs={tabs}
              activeTab={activeCategory}
              onTabChange={(id) => setActiveCategory(id as PaletteCategory | "all")}
            />
          </section>

          {/* Palette Grid */}
          <section className="space-y-3 animate-slide-down" style={{ animationDelay: "0.4s" }}>
            {filteredPalettes.map((palette) => {
              const colors = isDark ? palette.colors.dark : palette.colors.light;
              return (
                <PaletteOption
                  key={palette.id}
                  id={palette.id}
                  name={palette.name}
                  gradient={palette.gradient}
                  colors={{
                    primary: colors.primary,
                    secondary: colors.secondary,
                    accent: colors.accent,
                  }}
                  isActive={palette.id === selectedPalette}
                  onClick={() => applyTheme(palette.id)}
                />
              );
            })}
          </section>

          {/* Info Note */}
          <InfoCard icon={Sparkles} iconColor="text-amber-500">
            <p className="text-sm">
              <strong className="font-semibold">Astuce:</strong> Les thèmes s'appliquent instantanément et sont 
              mémorisés automatiquement. Combinez thèmes clairs et sombres pour une 
              expérience optimale.
            </p>
          </InfoCard>
        </div>

        {/* ═══════════ FOOTER ═══════════ */}
        <div className="relative flex-shrink-0 px-6 py-5 border-t border-slate-200/80 dark:border-slate-700/80 overflow-hidden">
          {/* Premium gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-800/50 dark:via-slate-800/30 dark:to-slate-900/50 opacity-80" />
          <div 
            className={`absolute inset-0 bg-gradient-to-l opacity-10 dark:opacity-20 ${
              currentPalette?.gradient ?? "from-[#1e3a5f] to-[#d4af37]"
            }`}
          />
          
          <button
            onClick={resetTheme}
            className="relative w-full flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-xl text-sm font-semibold
              text-slate-700 dark:text-slate-200 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm
              border-2 border-slate-300/50 dark:border-slate-600/50
              hover:bg-white dark:hover:bg-slate-700 hover:border-slate-400 dark:hover:border-slate-500
              hover:shadow-lg hover:scale-[1.02]
              active:scale-[0.98] transition-all duration-300 group z-10"
          >
            <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
            Réinitialiser par défaut
          </button>
        </div>
      </aside>
    </>
  );
}
