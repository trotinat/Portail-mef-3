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
// Card de Service - Style institutionnel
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
               hover:border-[#1e3a5f]/30 hover:shadow-md transition-all duration-200"
    >
      {service.badge && service.badge > 0 && (
        <div className="absolute -top-2 -right-2 bg-rose-500 text-white text-xs font-semibold 
                      rounded-full w-6 h-6 flex items-center justify-center shadow-sm">
          {service.badge}
        </div>
      )}

      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center 
                      group-hover:bg-[#1e3a5f]/20 transition-all">
          <Icon className="w-5 h-5 text-[#1e3a5f]" />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-slate-900 text-sm mb-1 group-hover:text-[#1e3a5f] transition-colors">
            {service.title}
          </h3>
          <p className="text-xs text-slate-500 line-clamp-2">{service.description}</p>
        </div>

        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-[#1e3a5f] 
                               opacity-0 group-hover:opacity-100 transition-all flex-shrink-0" />
      </div>
    </a>
  );
}

// ============================================
// Card d'Action Rapide - Style compact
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
    default: "bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200 hover:border-slate-300",
    primary: "bg-[#1e3a5f]/10 text-[#1e3a5f] hover:bg-[#1e3a5f]/20 border-[#1e3a5f]/20 hover:border-[#1e3a5f]/30",
    secondary: "bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border-indigo-200 hover:border-indigo-300",
    success: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border-emerald-200 hover:border-emerald-300",
    warning: "bg-amber-50 text-amber-700 hover:bg-amber-100 border-amber-200 hover:border-amber-300",
  };

  return (
    <a
      href={href}
      className={`group relative flex flex-col items-center justify-center gap-2 p-4 
               rounded-lg border transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 ${variantStyles[variant]}`}
    >
      {badge && badge > 0 && (
        <div className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-xs font-semibold 
                      rounded-full w-5 h-5 flex items-center justify-center shadow-sm animate-pulse">
          {badge}
        </div>
      )}

      <Icon className="w-6 h-6" />
      <div className="text-center">
        <h3 className="font-medium text-sm">{title}</h3>
        {description && <p className="text-xs opacity-75 mt-0.5">{description}</p>}
      </div>
    </a>
  );
}

// ============================================
// Card de Statistique/KPI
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

  const colorStyles = {
    primary: "text-[#1e3a5f]",
    secondary: "text-indigo-600",
    success: "text-emerald-600",
    warning: "text-amber-600",
    error: "text-rose-600",
  };

  const bgStyles = {
    primary: "bg-[#1e3a5f]/10",
    secondary: "bg-indigo-100",
    success: "bg-emerald-100",
    warning: "bg-amber-100",
    error: "bg-rose-100",
  };

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm text-slate-500">{label}</p>
        {Icon && (
          <div className={`w-8 h-8 ${bgStyles[color]} rounded-xl flex items-center justify-center`}>
            <Icon className={`w-4 h-4 ${colorStyles[color]}`} />
          </div>
        )}
      </div>
      <div className="flex items-end justify-between">
        <p className={`text-2xl font-bold ${colorStyles[color]}`}>{value}</p>
        {trend && trendValue && (
          <span
            className={`text-xs font-medium px-1.5 py-0.5 rounded ${
              trend === "up"
                ? "text-success-DEFAULT bg-success-light"
                : trend === "down"
                ? "text-error-DEFAULT bg-error-light"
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
// Card de Demande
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
      className: "bg-warning-light text-warning-dark",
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
    <div className="bg-white border border-slate-200 rounded-lg p-4 hover:border-[#1e3a5f]/30 hover:shadow-md transition-all">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
          <Icon className="w-4 h-4 text-slate-600" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium text-slate-500">{type}</span>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded ${statusClassName}`}>
              {statusLabel}
            </span>
          </div>
          <h4 className="text-sm font-semibold text-slate-900 truncate">{title}</h4>
          {requester && <p className="text-xs text-slate-500 mt-0.5">{requester}</p>}
          <p className="text-xs text-slate-400 mt-1">{date}</p>
        </div>
      </div>

      {(onApprove || onReject || onView) && (
        <div className="flex gap-2 pt-3 border-t border-slate-100">
          {onApprove && (
            <button
              onClick={onApprove}
              className="flex-1 text-xs font-semibold py-2 rounded-lg bg-emerald-100 text-emerald-700 
                       hover:bg-emerald-200 transition-colors"
            >
              Approuver
            </button>
          )}
          {onReject && (
            <button
              onClick={onReject}
              className="flex-1 text-xs font-semibold py-2 rounded-lg bg-slate-100 text-slate-700 
                       hover:bg-slate-200 transition-colors"
            >
              Refuser
            </button>
          )}
          {onView && (
            <button
              onClick={onView}
              className="flex-1 text-xs font-semibold py-2 rounded-lg bg-[#1e3a5f]/10 text-[#1e3a5f] 
                       hover:bg-[#1e3a5f]/20 transition-colors"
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
// Section Header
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
    <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200">
      <div className="flex items-center gap-3">
        <div className="w-1 h-6 bg-[#1e3a5f] rounded-full" />
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900">{title}</h2>
            {badge !== undefined && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-amber-100 text-amber-700">
                {badge}
              </span>
            )}
          </div>
          {description && <p className="text-sm text-slate-500 mt-0.5">{description}</p>}
        </div>
      </div>
      {action && (
        <a
          href={action.href}
          className="flex items-center gap-1 text-sm font-semibold text-[#1e3a5f] hover:text-[#2a4a73] hover:underline transition-colors"
        >
          {action.label}
          <ArrowRight className="w-4 h-4" />
        </a>
      )}
    </div>
  );
}

// ============================================
// Empty State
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
      <div className="w-16 h-16 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
        <Icon className="w-8 h-8 text-[#1e3a5f]/60" />
      </div>
      <h3 className="text-sm font-semibold text-slate-900 mb-1">{title}</h3>
      {description && <p className="text-sm text-slate-500 mb-4">{description}</p>}
      {action && (
        <a href={action.href} className="btn-primary text-sm">
          {action.label}
        </a>
      )}
    </div>
  );
}

// ============================================
// Badge / Chip
// ============================================
interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "success" | "warning" | "error" | "neutral";
  size?: "sm" | "md";
}

export function Badge({ children, variant = "neutral", size = "sm" }: BadgeProps) {
  const variantStyles = {
    primary: "bg-[#1e3a5f]/10 text-[#1e3a5f]",
    secondary: "bg-indigo-100 text-indigo-700",
    success: "bg-emerald-100 text-emerald-700",
    warning: "bg-amber-100 text-amber-700",
    error: "bg-rose-100 text-rose-700",
    neutral: "bg-slate-100 text-slate-700",
  };

  const sizeStyles = {
    sm: "text-xs px-2.5 py-0.5",
    md: "text-sm px-3 py-1",
  };

  return (
    <span className={`inline-flex items-center font-semibold rounded ${variantStyles[variant]} ${sizeStyles[size]}`}>
      {children}
    </span>
  );
}

// ============================================
// Progress Bar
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

  const colorStyles = {
    primary: "bg-[#1e3a5f]",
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
        <div className="flex justify-between text-xs text-slate-500 mb-1.5">
          {label && <span>{label}</span>}
          {showValue && <span className="font-medium">{value}/{max}</span>}
        </div>
      )}
      <div className={`w-full bg-slate-200 rounded-full overflow-hidden ${sizeStyles[size]}`}>
        <div
          className={`${colorStyles[color]} rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%`, height: "100%" }}
        />
      </div>
    </div>
  );
}
