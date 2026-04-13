"use client";

import React from "react";
import { Check, Moon, Sun, Monitor, LucideIcon, Lightbulb } from "lucide-react";

// ═══════════════════════════════════════════════════════════════════════════════
// SÉLECTEUR DE MODE D'APPARENCE - Contrôle segmenté moderne (Clair | Sombre | Système)
// ═══════════════════════════════════════════════════════════════════════════════
type AppearanceMode = "light" | "dark" | "system";

interface AppearanceModeSelectorProps {
  mode: AppearanceMode;
  onModeChange: (mode: AppearanceMode) => void;
}

export function AppearanceModeSelector({ mode, onModeChange }: AppearanceModeSelectorProps) {
  const options: { id: AppearanceMode; label: string; icon: LucideIcon }[] = [
    { id: "light", label: "Clair", icon: Sun },
    { id: "dark", label: "Sombre", icon: Moon },
    { id: "system", label: "Système", icon: Monitor },
  ];

  return (
    <div className="p-1.5 bg-slate-100 rounded-xl border border-slate-200/80">
      <div className="grid grid-cols-3 gap-1">
        {options.map((option) => {
          const isActive = mode === option.id;
          const Icon = option.icon;
          return (
            <button
              key={option.id}
              onClick={() => onModeChange(option.id)}
              className={`relative flex flex-col items-center gap-1.5 py-3.5 px-2 rounded-lg font-medium text-xs transition-all duration-200
                ${isActive
                  ? "bg-white text-[#1e3a5f] shadow-sm"
                  : "text-slate-500 hover:text-slate-700 hover:bg-white/60"
                }`}
            >
              <Icon className={`w-5 h-5 transition-all duration-200 ${isActive ? "scale-110 text-[#1e3a5f]" : ""}`} />
              <span className="font-semibold">{option.label}</span>
              {isActive && (
                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-6 h-1 rounded-full bg-[#1e3a5f]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// APERÇU MINI UI - Simule l'apparence du portail avec les couleurs du thème
// ═══════════════════════════════════════════════════════════════════════════════
interface MiniUIPreviewProps {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background?: string;
    foreground?: string;
  };
  isDark?: boolean;
  size?: "sm" | "md" | "lg";
}

export function MiniUIPreview({ colors, isDark = false, size = "md" }: MiniUIPreviewProps) {
  const sizes = {
    sm: { wrapper: "h-14", sidebar: "w-3", header: "h-1.5", card: "h-2" },
    md: { wrapper: "h-20", sidebar: "w-5", header: "h-2.5", card: "h-3" },
    lg: { wrapper: "h-28", sidebar: "w-7", header: "h-3.5", card: "h-5" },
  };
  const s = sizes[size];
  
  const bg = isDark ? "#0f172a" : (colors.background || "#f8fafc");
  const cardBg = isDark ? "#1e293b" : "#ffffff";
  const borderColor = isDark ? "#334155" : "#e2e8f0";

  return (
    <div 
      className={`${s.wrapper} w-full rounded-lg overflow-hidden border`}
      style={{ backgroundColor: bg, borderColor }}
    >
      <div className="h-full flex">
        {/* Sidebar */}
        <div 
          className={`${s.sidebar} h-full flex-shrink-0 flex flex-col items-center pt-1 gap-1`}
          style={{ backgroundColor: colors.primary }}
        >
          <div className="w-1.5 h-1.5 rounded-sm opacity-80" style={{ backgroundColor: colors.accent }} />
          <div className="w-1.5 h-1.5 rounded-sm opacity-50" style={{ backgroundColor: "#fff" }} />
          <div className="w-1.5 h-1.5 rounded-sm opacity-50" style={{ backgroundColor: "#fff" }} />
        </div>
        
        {/* Contenu principal */}
        <div className="flex-1 flex flex-col p-1 gap-0.5">
          {/* En-tête */}
          <div 
            className={`${s.header} w-full rounded-sm flex items-center px-1 gap-0.5`}
            style={{ backgroundColor: cardBg }}
          >
            <div className="w-1 h-1 rounded-full" style={{ backgroundColor: colors.primary }} />
            <div className="flex-1 h-0.5 rounded-full bg-slate-200/60" />
            <div className="w-1 h-1 rounded-full" style={{ backgroundColor: colors.accent }} />
          </div>
          
          {/* Zone de contenu */}
          <div className="flex-1 flex gap-0.5">
            {/* Cartes principales */}
            <div className="flex-1 space-y-0.5">
              <div 
                className={`${s.card} w-full rounded-sm`}
                style={{ backgroundColor: colors.primary }}
              />
              <div className="flex gap-0.5">
                <div className={`${s.card} flex-1 rounded-sm`} style={{ backgroundColor: cardBg }} />
                <div className={`${s.card} flex-1 rounded-sm`} style={{ backgroundColor: cardBg }} />
              </div>
            </div>
            {/* Panneau latéral */}
            <div className="w-1/4 space-y-0.5">
              <div className={`${s.card} w-full rounded-sm`} style={{ backgroundColor: cardBg }} />
              <div className={`${s.card} w-full rounded-sm`} style={{ backgroundColor: colors.accent, opacity: 0.7 }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// CARTE D'APERÇU DU THÈME - Affiche le thème actif avec simulation mini UI
// ═══════════════════════════════════════════════════════════════════════════════
interface ThemePreviewCardProps {
  name: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
  };
  isDark: boolean;
}

export function ThemePreviewCard({ name, description, colors, isDark }: ThemePreviewCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      {/* Aperçu mini de l'interface */}
      <div className="p-3 bg-gradient-to-b from-slate-50 to-slate-100/50 border-b border-slate-100">
        <MiniUIPreview colors={colors} isDark={isDark} size="lg" />
      </div>
      
      {/* Informations sur le thème */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-bold text-slate-900 truncate">{name}</h3>
              <span className="flex-shrink-0 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 rounded-full flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Actif
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{description}</p>
          </div>
        </div>
        
        {/* Color palette row */}
        <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-1.5">
            {[
              { color: colors.primary, label: "P" },
              { color: colors.secondary, label: "S" },
              { color: colors.accent, label: "A" },
            ].map((c, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div
                  className="w-7 h-7 rounded-lg shadow-sm ring-1 ring-black/5"
                  style={{ backgroundColor: c.color }}
                />
                <span className="text-[9px] text-slate-400 font-medium">{c.label}</span>
              </div>
            ))}
          </div>
          <div className="flex-1 h-px bg-slate-200" />
          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Palette</span>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PUCES DE FILTRAGE - Filtres modernes de catégories en forme de pilule
// ═══════════════════════════════════════════════════════════════════════════════
interface FilterChip {
  id: string;
  label: string;
  icon?: LucideIcon;
  count?: number;
}

interface FilterChipsProps {
  chips: FilterChip[];
  activeChip: string;
  onChipChange: (id: string) => void;
}

export function FilterChips({ chips, activeChip, onChipChange }: FilterChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {chips.map((chip) => {
        const isActive = chip.id === activeChip;
        const Icon = chip.icon;
        return (
          <button
            key={chip.id}
            onClick={() => onChipChange(chip.id)}
            className={`inline-flex items-center gap-1.5 pl-2.5 pr-3 py-2 rounded-full text-xs font-semibold transition-all duration-200
              ${isActive
                ? "bg-[#1e3a5f] text-white shadow-sm"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300"
              }`}
          >
            {Icon && <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white/80" : ""}`} />}
            <span>{chip.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// CARTE DE THÈME - Carte de sélection de thème interactive avec aperçu mini
// ═══════════════════════════════════════════════════════════════════════════════
interface ThemeCardProps {
  id: string;
  name: string;
  gradient: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  isActive: boolean;
  isDark: boolean;
  onClick: () => void;
}

export function ThemeCard({ id, name, gradient, colors, isActive, isDark, onClick }: ThemeCardProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-xl overflow-hidden transition-all duration-200 group
        ${isActive
          ? "ring-2 ring-[#1e3a5f] shadow-md"
          : "ring-1 ring-slate-200 hover:ring-slate-300 hover:shadow-sm"
        }`}
    >
      {/* Section d'aperçu miniature */}
      <div className={`p-2.5 transition-colors duration-200 ${isActive ? "bg-[#1e3a5f]/5" : "bg-slate-50 group-hover:bg-slate-100"}`}>
        <MiniUIPreview colors={colors} isDark={isDark} size="sm" />
      </div>
      
      {/* Pied de carte */}
      <div className="px-3 py-2.5 bg-white flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`text-sm font-semibold truncate transition-colors ${isActive ? "text-[#1e3a5f]" : "text-slate-700"}`}>
            {name}
          </span>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Color dots */}
          <div className="flex -space-x-1">
            {[colors.primary, colors.secondary, colors.accent].map((color, i) => (
              <div
                key={i}
                className="w-3.5 h-3.5 rounded-full ring-2 ring-white"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          {/* Check indicator */}
          <div
            className={`w-5 h-5 rounded-full flex items-center justify-center transition-all duration-200
              ${isActive
                ? "bg-[#1e3a5f]"
                : "bg-slate-100 opacity-0 group-hover:opacity-100"
              }`}
          >
            <Check className={`w-3 h-3 ${isActive ? "text-white" : "text-slate-400"}`} />
          </div>
        </div>
      </div>
    </button>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// EN-TÊTE DE SECTION - Séparation claire des sections avec une meilleure hiérarchie
// ═══════════════════════════════════════════════════════════════════════════════
interface SectionHeaderProps {
  title: string;
  badge?: string | number;
  icon?: LucideIcon;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function SectionHeader({ title, badge, icon: Icon, action }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        {Icon && (
          <div className="w-6 h-6 rounded-md bg-slate-100 flex items-center justify-center">
            <Icon className="w-3.5 h-3.5 text-slate-500" />
          </div>
        )}
        <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
        {badge !== undefined && (
          <span className="px-2 py-0.5 text-[10px] font-bold text-slate-500 bg-slate-100 rounded-full">
            {badge}
          </span>
        )}
      </div>
      {action && (
        <button
          onClick={action.onClick}
          className="text-xs font-medium text-[#1e3a5f] hover:text-[#2a4a73] hover:underline transition-colors"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// CARTE DE CONSEIL - Affichage d'une information ou d'un conseil avec icône
// ═══════════════════════════════════════════════════════════════════════════════
interface TipCardProps {
  icon?: LucideIcon;
  iconColor?: string;
  children: React.ReactNode;
}

export function TipCard({ icon: Icon = Lightbulb, iconColor = "text-amber-600", children }: TipCardProps) {
  return (
    <div className="flex gap-3 p-3.5 rounded-xl bg-gradient-to-r from-amber-50 to-amber-50/50 border border-amber-200/60">
      <div className="w-6 h-6 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
        <Icon className={`w-3.5 h-3.5 ${iconColor}`} />
      </div>
      <div className="flex-1 text-xs text-amber-900/80 leading-relaxed">
        {children}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// EXPORTATIONS HÉRÉDITAIRES - Alias de compatibilité rétroactive
// ═══════════════════════════════════════════════════════════════════════════════

// DarkModeCard enveloppe désormais `AppearanceModeSelector` pour la compatibilité rétroactive
interface DarkModeCardProps {
  isDark: boolean;
  onToggle: () => void;
}

export function DarkModeCard({ isDark, onToggle }: DarkModeCardProps) {
  const mode: AppearanceMode = isDark ? "dark" : "light";
  const handleModeChange = (newMode: AppearanceMode) => {
    if ((newMode === "dark" && !isDark) || (newMode === "light" && isDark)) {
      onToggle();
    }
  };
  return <AppearanceModeSelector mode={mode} onModeChange={handleModeChange} />;
}

// Alias pour les composants renommés
export { ThemePreviewCard as PalettePreview };
export { ThemeCard as PaletteOption };
export { SectionHeader as ThemeSectionHeader };
export { TipCard as InfoCard };
export { FilterChips as CategoryTabs };
