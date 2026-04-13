"use client";

import React, { useState, useMemo } from "react";
import { X, RefreshCw, Palette, Sparkles, Building2, Leaf, Zap, Crown, LayoutGrid } from "lucide-react";
import { useTheme, colorPalettes, paletteCategories, PaletteCategory } from "@/context/ThemeContext";
import {
  AppearanceModeSelector,
  ThemePreviewCard,
  ThemeCard,
  SectionHeader,
  TipCard,
  FilterChips,
} from "@/components/ui/ThemeComponents";

interface ThemePanelProps {
  open: boolean;
  onClose: () => void;
}

// Icônes pour chaque catégorie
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

  // Palette active actuelle
  const currentPalette = useMemo(
    () => colorPalettes.find((p) => p.id === selectedPalette),
    [selectedPalette]
  );

  // Filtrer les palettes par catégorie
  const filteredPalettes = useMemo(() => {
    if (activeCategory === "all") return colorPalettes;
    return colorPalettes.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Obtenir les couleurs de palette actuelle selon le mode sombre
  const currentColors = useMemo(() => {
    if (!currentPalette) return null;
    return isDark ? currentPalette.colors.dark : currentPalette.colors.light;
  }, [currentPalette, isDark]);

  // Configuration des onglets de catégories
  const categoryChips = useMemo(() => [
    { id: "all" as const, label: "Tous", icon: LayoutGrid },
    ...paletteCategories.map((cat) => ({
      id: cat.id,
      label: cat.label,
      icon: categoryIcons[cat.id],
    })),
  ], []);

  // Mode d'apparence pour le sélecteur
  const appearanceMode = isDark ? "dark" : "light";
  const handleAppearanceModeChange = (mode: "light" | "dark" | "system") => {
    if ((mode === "dark" && !isDark) || (mode === "light" && isDark)) {
      toggleDarkMode();
    }
    // Note : le mode "système" aurait besoin d'une implémentation supplémentaire
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[70] bg-black/40 transition-opacity duration-300 ease-out ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-in drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-[400px] max-w-[95vw] z-[75] 
          bg-white border-l border-slate-200 shadow-xl
          flex flex-col will-change-transform
          transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
          ${open ? "translate-x-0 opacity-100 pointer-events-auto" : "translate-x-[105%] opacity-0 pointer-events-none"}`}
        aria-label="Paramètres du thème"
        aria-hidden={!open}
      >
        {/* ═══════════ HEADER ═══════════ */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-slate-50 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#1e3a5f] flex items-center justify-center shadow-md">
              <Palette className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 leading-tight">
                Personnalisation
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Thème & Apparence
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ═══════════ SCROLLABLE CONTENT ═══════════ */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6 scrollbar-thin">
          
          {/* Sélecteur du mode d'apparence */}
          <section>
            <SectionHeader title="Mode d'affichage" />
            <AppearanceModeSelector 
              mode={appearanceMode as "light" | "dark" | "system"} 
              onModeChange={handleAppearanceModeChange} 
            />
          </section>

          {/* Aperçu de la palette active */}
          {currentPalette && currentColors && (
            <section>
              <SectionHeader title="Thème actif" />
              <ThemePreviewCard
                name={currentPalette.name}
                description={currentPalette.description}
                colors={{
                  ...currentColors,
                  background: isDark ? "#0f172a" : "#f8fafc",
                  foreground: isDark ? "#f8fafc" : "#0f172a",
                }}
                isDark={isDark}
              />
            </section>
          )}

          {/* Filtre par catégorie */}
          <section>
            <SectionHeader 
              title="Palettes disponibles" 
              badge={filteredPalettes.length} 
            />
            <FilterChips
              chips={categoryChips}
              activeChip={activeCategory}
              onChipChange={(id) => setActiveCategory(id as PaletteCategory | "all")}
            />
          </section>

          {/* Grille des palettes */}
          <section className="grid grid-cols-2 gap-3">
            {filteredPalettes.map((palette) => {
              const colors = isDark ? palette.colors.dark : palette.colors.light;
              return (
                <ThemeCard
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
                  isDark={isDark}
                  onClick={() => applyTheme(palette.id)}
                />
              );
            })}
          </section>

          {/* Note d'information */}
          <TipCard icon={Sparkles} iconColor="text-amber-500">
            <strong className="font-semibold text-amber-800">Astuce:</strong> Les thèmes s'appliquent instantanément et sont 
            mémorisés automatiquement.
          </TipCard>
        </div>

        {/* ═══════════ FOOTER ═══════════ */}
        <div className="flex-shrink-0 px-5 py-4 border-t border-slate-200 bg-slate-50">
          <button
            onClick={resetTheme}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold
              text-slate-600 bg-white border border-slate-200
              hover:bg-slate-50 hover:border-slate-300 hover:text-slate-700
              active:scale-[0.98] transition-all duration-200 group"
          >
            <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
            Réinitialiser par défaut
          </button>
        </div>
      </aside>
    </>
  );
}
