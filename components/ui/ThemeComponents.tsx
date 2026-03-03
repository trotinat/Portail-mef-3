"use client";

import React from "react";
import { Check, Moon, Sun, LucideIcon } from "lucide-react";

// ═══════════════════════════════════════════════════════════════════════════════
// TOGGLE SWITCH - Reusable animated pill toggle
// ═══════════════════════════════════════════════════════════════════════════════
interface ToggleSwitchProps {
  checked: boolean;
  onChange: () => void;
  size?: "sm" | "md" | "lg";
  activeColor?: string;
  inactiveColor?: string;
}

export function ToggleSwitch({
  checked,
  onChange,
  size = "md",
  activeColor = "bg-blue-500",
  inactiveColor = "bg-slate-300 dark:bg-slate-600",
}: ToggleSwitchProps) {
  const sizes = {
    sm: { track: "w-8 h-4", thumb: "w-3 h-3", translate: "translate-x-4" },
    md: { track: "w-11 h-6", thumb: "w-5 h-5", translate: "translate-x-5" },
    lg: { track: "w-14 h-7", thumb: "w-6 h-6", translate: "translate-x-7" },
  };

  const s = sizes[size];

  return (
    <div
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onChange();
        }
      }}
      tabIndex={0}
      className={`relative ${s.track} rounded-full transition-colors duration-200 ease-in-out flex-shrink-0 cursor-pointer
        ${checked ? activeColor : inactiveColor}`}
    >
      <span
        className={`absolute top-0.5 left-0.5 ${s.thumb} rounded-full bg-white shadow-md 
          transition-transform duration-200 ease-in-out
          ${checked ? s.translate : "translate-x-0"}`}
      />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// DARK MODE CARD - Professional dark mode toggle card
// ═══════════════════════════════════════════════════════════════════════════════
interface DarkModeCardProps {
  isDark: boolean;
  onToggle: () => void;
}

export function DarkModeCard({ isDark, onToggle }: DarkModeCardProps) {
  return (
    <div
      className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl border-2 transition-all duration-300 cursor-pointer group relative overflow-hidden
        ${isDark
          ? "border-blue-500/50 bg-gradient-to-r from-slate-800 via-slate-800/80 to-slate-900/80 shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30"
          : "border-amber-300/50 bg-gradient-to-r from-amber-50 via-orange-50/80 to-yellow-50/60 hover:border-amber-400/60 hover:shadow-lg hover:shadow-amber-300/30"
        }`}
      onClick={onToggle}
    >
      {/* Animated background glow */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl
        ${isDark ? "bg-gradient-to-r from-blue-500/20 to-indigo-500/20" : "bg-gradient-to-r from-amber-400/20 to-orange-400/20"}`}
      />
      
      {/* Icon container */}
      <div
        className={`relative w-14 h-14 rounded-2xl flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:scale-110
          ${isDark 
            ? "bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-700 shadow-xl shadow-blue-500/40" 
            : "bg-gradient-to-br from-amber-400 via-orange-400 to-yellow-500 shadow-xl shadow-amber-400/40"
          }`}
      >
        {/* Inner glow effect */}
        <div className={`absolute inset-0 opacity-50 animate-pulse
          ${isDark ? "bg-blue-400" : "bg-amber-300"} blur-lg`} 
          style={{ animationDuration: "2s" }}
        />
        {/* Shine overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent opacity-60" />
        {isDark ? (
          <Moon className="w-7 h-7 text-white relative z-10 drop-shadow-lg" />
        ) : (
          <Sun className="w-7 h-7 text-white relative z-10 drop-shadow-lg" />
        )}
      </div>

      {/* Labels */}
      <div className="flex-1 text-left relative z-10">
        <p className={`font-bold text-base transition-colors
          ${isDark ? "text-white" : "text-slate-800"}`}
        >
          {isDark ? "Mode Sombre" : "Mode Clair"}
        </p>
        <p className={`text-xs mt-1 transition-colors
          ${isDark ? "text-slate-400" : "text-slate-600"}`}
        >
          {isDark ? "Interface optimisée pour la nuit" : "Interface lumineuse classique"}
        </p>
      </div>

      {/* Toggle */}
      <div className="relative z-10">
        <ToggleSwitch
          checked={isDark}
          onChange={onToggle}
          size="md"
          activeColor="bg-blue-500 shadow-lg shadow-blue-500/50"
          inactiveColor="bg-amber-400 shadow-lg shadow-amber-400/50"
        />
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// COLOR SWATCH - Individual color preview with tooltip
// ═══════════════════════════════════════════════════════════════════════════════
interface ColorSwatchProps {
  color: string;
  label?: string;
  size?: "xs" | "sm" | "md" | "lg";
  showBorder?: boolean;
}

export function ColorSwatch({ 
  color, 
  label, 
  size = "sm", 
  showBorder = true 
}: ColorSwatchProps) {
  const sizes = {
    xs: "w-4 h-4 rounded",
    sm: "w-5 h-5 rounded-md",
    md: "w-7 h-7 rounded-lg",
    lg: "w-9 h-9 rounded-xl",
  };

  return (
    <div
      className={`${sizes[size]} shadow-sm transition-transform hover:scale-110 cursor-default
        ${showBorder ? "ring-1 ring-white/40 ring-inset" : ""}`}
      style={{ backgroundColor: color }}
      title={label || color}
    />
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PALETTE PREVIEW CARD - Shows active palette with all colors
// ═══════════════════════════════════════════════════════════════════════════════
interface PalettePreviewProps {
  name: string;
  description: string;
  gradient: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
    muted: string;
    border: string;
  };
}

export function PalettePreview({ name, description, gradient, colors }: PalettePreviewProps) {
  const colorLabels = [
    { key: "primary", label: "Primaire" },
    { key: "secondary", label: "Secondaire" },
    { key: "accent", label: "Accent" },
    { key: "background", label: "Fond" },
    { key: "foreground", label: "Texte" },
  ] as const;

  return (
    <div className={`relative rounded-2xl bg-gradient-to-br ${gradient} p-6 overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group`}>
      {/* Animated decorative elements */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:scale-110 transition-transform duration-700" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl group-hover:scale-110 transition-transform duration-700" />
      <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl animate-pulse" style={{ animationDuration: "4s" }} />
      
      <div className="relative z-10">
        {/* Premium badge with pulse animation */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/20 backdrop-blur-md rounded-full mb-4 shadow-lg border border-white/30">
          <div className="relative">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <div className="absolute inset-0 w-2 h-2 bg-white rounded-full animate-ping" />
          </div>
          <span className="text-xs font-bold text-white/95 uppercase tracking-widest drop-shadow">Actif</span>
        </div>

        {/* Title with enhanced typography */}
        <h3 className="text-xl font-bold text-white mb-2 drop-shadow-lg tracking-tight">{name}</h3>
        <p className="text-sm text-white/80 mb-5 drop-shadow max-w-xs">{description}</p>

        {/* Color swatches with enhanced layout */}
        <div className="flex flex-wrap gap-3">
          {colorLabels.map(({ key, label }) => (
            <div key={key} className="flex flex-col items-center gap-1.5 group/swatch">
              <div className="relative">
                <ColorSwatch 
                  color={colors[key]} 
                  label={label} 
                  size="md" 
                />
                {/* Swatch glow effect */}
                <div className="absolute inset-0 rounded-lg opacity-0 group-hover/swatch:opacity-100 transition-opacity blur-md" 
                  style={{ backgroundColor: colors[key] }}
                />
              </div>
              <span className="text-[10px] text-white/70 font-semibold uppercase tracking-wide drop-shadow">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PALETTE OPTION CARD - Selectable palette in the grid
// ═══════════════════════════════════════════════════════════════════════════════
interface PaletteOptionProps {
  id: string;
  name: string;
  gradient: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  isActive: boolean;
  onClick: () => void;
}

export function PaletteOption({ id, name, gradient, colors, isActive, onClick }: PaletteOptionProps) {
  return (
    <button
      onClick={onClick}
      className={`relative flex items-center gap-3.5 p-4 rounded-2xl border-2 text-left transition-all duration-300 group overflow-hidden
        ${isActive
          ? "border-[color:var(--primary)] bg-[color:var(--primary)]/10 shadow-xl shadow-[color:var(--primary)]/20 scale-[1.02]"
          : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:scale-[1.01] hover:shadow-lg"
        }`}
    >
      {/* Active state background glow */}
      {isActive && (
        <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--primary)]/5 via-transparent to-[color:var(--primary)]/5 animate-pulse" 
          style={{ animationDuration: "3s" }}
        />
      )}
      
      {/* Gradient preview with enhanced effects */}
      <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex-shrink-0 shadow-lg overflow-hidden group-hover:shadow-xl transition-all duration-300 group-hover:scale-105`}>
        {/* Shine effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {/* Animated glow */}
        <div className={`absolute -inset-1 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-50 blur-xl transition-opacity duration-300`} />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0 relative z-10">
        <p className={`text-sm font-bold truncate transition-colors mb-2
          ${isActive 
            ? "text-[color:var(--primary)]" 
            : "text-slate-700 dark:text-slate-200 group-hover:text-[color:var(--primary)]"
          }`}
        >
          {name}
        </p>
        <div className="flex gap-2">
          <ColorSwatch color={colors.primary} size="sm" />
          <ColorSwatch color={colors.secondary} size="sm" />
          <ColorSwatch color={colors.accent} size="sm" />
        </div>
      </div>

      {/* Selection indicator with animation */}
      <div
        className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 relative z-10
          ${isActive 
            ? "bg-[color:var(--primary)] scale-100 shadow-lg shadow-[color:var(--primary)]/40" 
            : "bg-slate-200 dark:bg-slate-700 scale-75 opacity-0 group-hover:opacity-100 group-hover:scale-90"
          }`}
      >
        {isActive && (
          <div className="absolute inset-0 rounded-full bg-[color:var(--primary)] animate-ping opacity-75" />
        )}
        <Check className={`w-4 h-4 transition-all relative z-10
          ${isActive ? "text-white" : "text-slate-400 dark:text-slate-500"}`} 
        />
      </div>
    </button>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SECTION HEADER - Reusable section title with optional badge
// ═══════════════════════════════════════════════════════════════════════════════
interface SectionHeaderProps {
  title: string;
  badge?: string | number;
  icon?: LucideIcon;
}

export function ThemeSectionHeader({ title, badge, icon: Icon }: SectionHeaderProps) {
  return (
    <div className="flex items-center gap-2 mb-3">
      {Icon && (
        <Icon className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
      )}
      <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
        {title}
      </h3>
      {badge !== undefined && (
        <span className="px-1.5 py-0.5 text-[10px] font-bold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 rounded-full">
          {badge}
        </span>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// INFO CARD - Tip/note card at bottom
// ═══════════════════════════════════════════════════════════════════════════════
interface InfoCardProps {
  icon: LucideIcon;
  iconColor?: string;
  children: React.ReactNode;
}

export function InfoCard({ icon: Icon, iconColor = "text-amber-500", children }: InfoCardProps) {
  return (
    <div className="rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-4 flex gap-3">
      <Icon className={`w-4 h-4 ${iconColor} flex-shrink-0 mt-0.5`} />
      <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
        {children}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// CATEGORY TABS - For organizing palettes by category
// ═══════════════════════════════════════════════════════════════════════════════
interface CategoryTab {
  id: string;
  label: string;
  icon?: LucideIcon;
}

interface CategoryTabsProps {
  tabs: CategoryTab[];
  activeTab: string;
  onTabChange: (id: string) => void;
}

export function CategoryTabs({ tabs, activeTab, onTabChange }: CategoryTabsProps) {
  return (
    <div className="flex gap-1.5 p-1.5 bg-slate-100/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-inner">
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 relative overflow-hidden group
              ${isActive
                ? "bg-white dark:bg-slate-700 text-[color:var(--primary)] shadow-lg scale-105"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-white/50 dark:hover:bg-slate-700/50"
              }`}
          >
            {isActive && (
              <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--primary)]/5 via-transparent to-[color:var(--primary)]/5" />
            )}
            {tab.icon && <tab.icon className={`w-4 h-4 transition-transform ${isActive ? "scale-110" : "group-hover:scale-110"}`} />}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
