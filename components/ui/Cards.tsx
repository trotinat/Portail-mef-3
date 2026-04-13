import React from "react";
import { Service } from "@/types";
import {
  User,
  Calendar,
  CalendarCheck,
  GraduationCap,
  BookOpen,
  FileText,
  ClipboardList,
  Users,
  CheckSquare,
  BarChart3,
  FolderOpen,
  UserCheck,
  BookMarked,
  ClipboardCheck,
  Package,
  PackageCheck,
  TrendingUp,
  DollarSign,
  Bell,
  HelpCircle,
  Search,
  Menu,
  Home,
  Briefcase,
  Building2,
  Truck,
  FileStack,
  Scale,
  ShoppingCart,
  PieChart,
  Wallet,
  Target,
  Award,
  UserPlus,
  ArrowRight,
  ChevronRight,
  LucideIcon,
} from "lucide-react";

// Map des icônes
const iconMap: { [key: string]: LucideIcon } = {
  User,
  Calendar,
  CalendarCheck,
  GraduationCap,
  BookOpen,
  FileText,
  ClipboardList,
  Users,
  CheckSquare,
  BarChart3,
  FolderOpen,
  UserCheck,
  BookMarked,
  ClipboardCheck,
  Package,
  PackageCheck,
  TrendingUp,
  DollarSign,
  Bell,
  HelpCircle,
  Search,
  Menu,
  Home,
  Briefcase,
  Building2,
  Truck,
  FileStack,
  Scale,
  ShoppingCart,
  PieChart,
  Wallet,
  Target,
  Award,
  UserPlus,
  Sitemap: Building2,
};

// ============================================
// Carte de service - style institutionnel
// ============================================
interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = iconMap[service.icon] || FileText;

  return (
    <a
      href={service.href}
      className="group relative bg-white border border-slate-200 rounded-lg p-5 
               hover:shadow-md transition-all duration-200"
      style={{
        borderColor: "var(--border-default)",
        backgroundColor: "var(--surface-base)"
      }}
      onMouseEnter={(e) => {(e.currentTarget.style.borderColor = "var(--action-light)");}}
      onMouseLeave={(e) => {(e.currentTarget.style.borderColor = "var(--border-default)");}}
    >
      {service.badge && service.badge > 0 && (
        <div className="absolute -top-2 -right-2 bg-rose-500 text-white text-xs font-semibold 
                      rounded-full w-6 h-6 flex items-center justify-center shadow-sm">
          {service.badge}
        </div>
      )}

      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center 
                      transition-all"
             style={{
               backgroundColor: "var(--action-light)",
               opacity: 0.1
             }}
        >
          <Icon className="w-5 h-5" style={{color: "var(--action-light)"}} />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm mb-1 transition-colors"
              style={{
                color: "var(--text-primary)"
              }}
              onMouseEnter={(e) => {(e.currentTarget.style.color = "var(--action-light)");}}
              onMouseLeave={(e) => {(e.currentTarget.style.color = "var(--text-primary)");}}
          >
            {service.title}
          </h3>
          <p className="text-xs line-clamp-2" style={{color: "var(--text-secondary)"}}>{service.description}</p>
        </div>

        <ChevronRight className="w-4 h-4 
                               opacity-0 group-hover:opacity-100 transition-all flex-shrink-0" 
                        style={{ color: "var(--text-secondary)" }}
                        onMouseEnter={(e) => {(e.currentTarget.style.color = "var(--action-light)");}}
                        onMouseLeave={(e) => {(e.currentTarget.style.color = "var(--text-secondary)");}} />
      </div>
    </a>
  );
}

// ============================================
// Carte d'action rapide - style compact
// ============================================
interface QuickActionCardProps {
  title: string;
  description?: string;
  icon: string;
  href: string;
  variant?: "default" | "primary" | "secondary" | "success" | "warning";
  badge?: number;
}

export function QuickActionCard({
  title,
  description,
  icon,
  href,
  variant = "default",
  badge,
}: QuickActionCardProps) {
  const Icon = iconMap[icon] || FileText;

  const variantStyles = {
    default: "text-slate-700 active:bg-slate-100 border-slate-200 sm:hover:bg-slate-100 sm:hover:border-slate-300",
    primary: "active:bg-opacity-20 border sm:hover:shadow-md",
    secondary: "bg-indigo-50 text-indigo-700 active:bg-indigo-100 border-indigo-200 sm:hover:bg-indigo-100 sm:hover:border-indigo-300",
    success: "bg-emerald-50 text-emerald-700 active:bg-emerald-100 border-emerald-200 sm:hover:bg-emerald-100 sm:hover:border-emerald-300",
    warning: "bg-amber-50 text-amber-700 active:bg-amber-100 border-amber-200 sm:hover:bg-amber-100 sm:hover:border-amber-300",
  };

  return (
    <a
      href={href}
      title={title}
      className={`group relative flex flex-col items-center justify-center gap-2 p-3.5 sm:p-4
               min-w-[85px] sm:min-w-0 rounded-xl border transition-all duration-200 
               active:scale-95 sm:hover:shadow-md sm:hover:-translate-y-0.5 ${variantStyles[variant]}`}
    >
      {badge && badge > 0 && (
        <div className="absolute top-1 right-1 z-10 bg-rose-500 text-white text-[10px] font-bold 
                      rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 shadow-md">
          {badge}
        </div>
      )}

      <div className="w-10 h-10 sm:w-auto sm:h-auto flex items-center justify-center">
        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
      </div>
      <div className="text-center">
        <h3 className="font-medium text-xs leading-snug line-clamp-2 break-words hyphens-none">{title}</h3>
        {description && <p className="text-[10px] sm:text-xs opacity-75 mt-0.5 hidden sm:block">{description}</p>}
      </div>
    </a>
  );
}

// ============================================
// Carte de Statistique/KPI - Thème adaptatif
// ============================================
interface StatCardProps {
  label: string;
  value: string | number;
  trend?: "up" | "down" | "stable";
  trendValue?: string;
  icon?: string;
  color?: "primary" | "secondary" | "success" | "warning" | "error";
}

export function StatCard({
  label,
  value,
  trend,
  trendValue,
  icon,
  color = "primary",
}: StatCardProps) {
  const Icon = icon ? iconMap[icon] : null;

  // Utiliser les classes de couleur adaptées au thème
  const colorStyles = {
    primary: "", // Utilisera un style en ligne avec variable CSS
    secondary: "text-indigo-600",
    success: "text-emerald-600",
    warning: "text-amber-600",
    error: "text-rose-600",
  };

  const bgStyles = {
    primary: "", // Utilisera un style en ligne avec variable CSS
    secondary: "bg-indigo-100",
    success: "bg-emerald-100",
    warning: "bg-amber-100",
    error: "bg-rose-100",
  };

  const isPrimary = color === "primary";

  return (
    <div 
      className="border rounded-xl p-4 sm:p-5 active:bg-slate-50 sm:hover:shadow-md sm:hover:-translate-y-0.5 transition-all"
      style={{ 
        backgroundColor: "var(--surface-base)", 
        borderColor: "var(--border-default)" 
      }}
    >
      <div className="flex items-start justify-between mb-2 sm:mb-3">
        <p className="text-xs sm:text-sm leading-tight" style={{ color: "var(--text-secondary)" }}>{label}</p>
        {Icon && (
          <div 
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${!isPrimary ? bgStyles[color] : ""}`}
            style={isPrimary ? { backgroundColor: "var(--action-subtle-bg)" } : undefined}
          >
            <Icon 
              className={`w-4 h-4 ${!isPrimary ? colorStyles[color] : ""}`} 
              style={isPrimary ? { color: "var(--action-light)" } : undefined}
            />
          </div>
        )}
      </div>
      <div className="flex items-end justify-between">
        <p 
          className={`text-xl sm:text-2xl font-bold ${!isPrimary ? colorStyles[color] : ""}`}
          style={isPrimary ? { color: "var(--action-light)" } : undefined}
        >
          {value}
        </p>
        {trend && trendValue && (
          <span
            className={`text-[10px] sm:text-xs font-medium px-1.5 py-0.5 rounded ${
              trend === "up"
                ? "text-emerald-600 bg-emerald-100"
                : trend === "down"
                ? "text-rose-600 bg-rose-100"
                : "text-slate-500 bg-slate-100"
            }`}
          >
            {trend === "up" ? "↑" : trend === "down" ? "↓" : "−"} {trendValue}
          </span>
        )}
      </div>
    </div>
  );
}

// ============================================
// Carte de Demande - Thème adaptatif
// ============================================
interface RequestCardProps {
  id: string | number;
  type: string;
  title: string;
  date: string;
  status: "en-attente" | "en-cours" | "approuvee" | "rejetee";
  requester?: string;
  icon?: string;
  onApprove?: () => void;
  onReject?: () => void;
  onView?: () => void;
}

export function RequestCard({
  type,
  title,
  date,
  status,
  requester,
  icon,
  onApprove,
  onReject,
  onView,
}: RequestCardProps) {
  const Icon = icon ? iconMap[icon] : ClipboardList;

  const statusConfig = {
    "en-attente": {
      label: "En attente",
      className: "bg-amber-100 text-amber-700",
    },
    "en-cours": {
      label: "En cours",
      className: "bg-sky-100 text-sky-700",
    },
    approuvee: {
      label: "Approuvée",
      className: "bg-emerald-100 text-emerald-700",
    },
    rejetee: {
      label: "Rejetée",
      className: "bg-rose-100 text-rose-700",
    },
  };

  const { label: statusLabel, className: statusClassName } = statusConfig[status];

  return (
    <div 
      className="border rounded-xl p-4 min-w-[260px] sm:min-w-0 active:bg-slate-50 sm:hover:shadow-md sm:hover:-translate-y-0.5 transition-all"
      style={{ 
        backgroundColor: "var(--surface-base)", 
        borderColor: "var(--border-default)" 
      }}
      onMouseEnter={(e) => {(e.currentTarget.style.borderColor = "var(--action-subtle-border)");}}
      onMouseLeave={(e) => {(e.currentTarget.style.borderColor = "var(--border-default)");}}
    >
      <div className="flex items-start gap-3 mb-3">
        <div 
          className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: "var(--surface-hover)" }}
        >
          <Icon className="w-5 h-5 sm:w-4 sm:h-4" style={{ color: "var(--text-secondary)" }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>{type}</span>
            <span className={`text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full ${statusClassName}`}>
              {statusLabel}
            </span>
          </div>
          <h4 className="text-sm font-semibold truncate" style={{ color: "var(--text-primary)" }}>{title}</h4>
          {requester && <p className="text-xs mt-0.5 truncate" style={{ color: "var(--text-secondary)" }}>{requester}</p>}
          <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{date}</p>
        </div>
      </div>

      {(onApprove || onReject || onView) && (
        <div className="flex gap-2 pt-3 border-t" style={{ borderColor: "var(--border-subtle)" }}>
          {onApprove && (
            <button
              onClick={onApprove}
              className="flex-1 text-xs font-semibold py-2.5 sm:py-2 rounded-xl bg-emerald-100 text-emerald-700 
                       active:bg-emerald-200 sm:hover:bg-emerald-200 transition-colors"
            >
              Approuver
            </button>
          )}
          {onReject && (
            <button
              onClick={onReject}
              className="flex-1 text-xs font-semibold py-2 rounded-lg transition-colors"
              style={{ backgroundColor: "var(--surface-hover)", color: "var(--text-primary)" }}
              onMouseEnter={(e) => {(e.currentTarget.style.backgroundColor = "var(--surface-active)");}}
              onMouseLeave={(e) => {(e.currentTarget.style.backgroundColor = "var(--surface-hover)");}}
            >
              Refuser
            </button>
          )}
          {onView && (
            <button
              onClick={onView}
              className="flex-1 text-xs font-semibold py-2 rounded-lg transition-colors"
              style={{ backgroundColor: "var(--action-subtle-bg)", color: "var(--action-light)" }}
              onMouseEnter={(e) => {(e.currentTarget.style.opacity = "0.85");}}
              onMouseLeave={(e) => {(e.currentTarget.style.opacity = "1");}}
            >
              Détails
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================
// En-tête de section - thème adaptatif
// ============================================
interface SectionHeaderProps {
  title: string;
  description?: string;
  action?: {
    label: string;
    href: string;
  };
  badge?: number | string;
}

export function SectionHeader({ title, description, action, badge }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between pb-4 mb-6 border-b" style={{ borderColor: "var(--border-default)" }}>
      <div className="flex items-center gap-3">
        <div className="w-1 h-6 rounded-full" style={{ backgroundColor: "var(--action-light)" }} />
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>{title}</h2>
            {badge !== undefined && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-amber-100 text-amber-700">
                {badge}
              </span>
            )}
          </div>
          {description && <p className="text-sm mt-0.5" style={{ color: "var(--text-secondary)" }}>{description}</p>}
        </div>
      </div>
      {action && (
        <a
          href={action.href}
          className="flex items-center gap-1 text-sm font-semibold transition-colors"
          style={{ color: "var(--action-light)" }}
          onMouseEnter={(e) => {(e.currentTarget.style.opacity = "0.8"); e.currentTarget.style.textDecoration = "underline";}}
          onMouseLeave={(e) => {(e.currentTarget.style.opacity = "1"); e.currentTarget.style.textDecoration = "none";}}
        >
          {action.label}
          <ArrowRight className="w-4 h-4" />
        </a>
      )}
    </div>
  );
}

// ============================================
// État Vide - Thème adaptatif
// ============================================
interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  action?: {
    label: string;
    href: string;
  };
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  const Icon = icon ? iconMap[icon] : FileText;

  return (
    <div className="text-center py-12">
      <div 
        className="w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4"
        style={{ backgroundColor: "var(--action-subtle-bg)" }}
      >
        <Icon className="w-8 h-8" style={{ color: "var(--action-light)", opacity: 0.6 }} />
      </div>
      <h3 className="text-sm font-semibold mb-1" style={{ color: "var(--text-primary)" }}>{title}</h3>
      {description && <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>{description}</p>}
      {action && (
        <a href={action.href} className="btn-primary text-sm">
          {action.label}
        </a>
      )}
    </div>
  );
}

// ============================================
// Badge / Chip - Thème adaptatif
// ============================================
interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "success" | "warning" | "error" | "neutral";
  size?: "sm" | "md";
}

export function Badge({ children, variant = "neutral", size = "sm" }: BadgeProps) {
  // Les variantes de statut utilisent Tailwind standard (gérées par CSS dynamique du thème)
  const variantStyles = {
    primary: "", // Utilise variable CSS
    secondary: "bg-indigo-100 text-indigo-700",
    success: "bg-emerald-100 text-emerald-700",
    warning: "bg-amber-100 text-amber-700",
    error: "bg-rose-100 text-rose-700",
    neutral: "", // Utilise variable CSS
  };
  
  const isPrimary = variant === "primary";
  const isNeutral = variant === "neutral";

  const sizeStyles = {
    sm: "text-xs px-2.5 py-0.5",
    md: "text-sm px-3 py-1",
  };

  const dynamicStyle = isPrimary 
    ? { backgroundColor: "var(--action-subtle-bg)", color: "var(--action-light)" }
    : isNeutral 
    ? { backgroundColor: "var(--surface-hover)", color: "var(--text-secondary)" }
    : undefined;

  return (
    <span 
      className={`inline-flex items-center font-semibold rounded ${!isPrimary && !isNeutral ? variantStyles[variant] : ""} ${sizeStyles[size]}`}
      style={dynamicStyle}
    >
      {children}
    </span>
  );
}

// ============================================
// Barre de Progression - Thème adaptatif
// ============================================
interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  color?: "primary" | "secondary" | "success" | "warning" | "error";
  size?: "sm" | "md" | "lg";
}

export function ProgressBar({
  value,
  max = 100,
  label,
  showValue = true,
  color = "primary",
  size = "md",
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);

  const isPrimary = color === "primary";
  const colorStyles = {
    primary: "", // Utilise variable CSS
    secondary: "bg-indigo-500",
    success: "bg-emerald-500",
    warning: "bg-amber-500",
    error: "bg-rose-500",
  };

  const sizeStyles = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-3.5",
  };

  return (
    <div>
      {(label || showValue) && (
        <div className="flex justify-between text-xs mb-1.5" style={{ color: "var(--text-secondary)" }}>
          {label && <span>{label}</span>}
          {showValue && <span className="font-medium">{value}/{max}</span>}
        </div>
      )}
      <div 
        className={`w-full rounded-full overflow-hidden ${sizeStyles[size]}`}
        style={{ backgroundColor: "var(--surface-active)" }}
      >
        <div
          className={`${!isPrimary ? colorStyles[color] : ""} rounded-full transition-all duration-500`}
          style={{ 
            width: `${percentage}%`, 
            height: "100%",
            backgroundColor: isPrimary ? "var(--action-light)" : undefined
          }}
        />
      </div>
    </div>
  );
}
