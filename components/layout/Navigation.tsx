"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Home,
  User,
  Users,
  Briefcase,
  BarChart3,
  Settings,
  HelpCircle,
  Calendar,
  FileText,
  GraduationCap,
  Wallet,
  ClipboardList,
  CheckCircle,
  AlertCircle,
  Building2,
  Target,
  Award,
  TrendingUp,
  Shield,
  Bell,
  BookOpen,
  MessageCircle,
  Mail,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  LucideIcon,
} from "lucide-react";
import { UserRole } from "@/types";

interface NavigationProps {
  userRoles: UserRole[];
}

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  roles?: UserRole[];
  children?: {
    label: string;
    href: string;
    description?: string;
    icon?: LucideIcon;
  }[];
}

export function Navigation({ userRoles }: NavigationProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Fermer le menu mobile au redimensionnement
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
        setMobileSubmenu(null);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Bloquer le scroll quand le menu mobile est ouvert
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const effectiveRoles =
    userRoles && userRoles.length > 0
      ? userRoles
      : ["fonctionnaire", "manager", "gestionnaire"];

  const navItems: NavItem[] = [
    {
      label: "Accueil",
      href: "/",
      icon: Home,
    },
    {
      label: "Espace Personnel",
      href: "/personnel",
      icon: User,
      roles: ["fonctionnaire", "manager", "gestionnaire"],
      children: [
        { label: "Mon Profil", href: "/personnel/profil", icon: User, description: "Informations personnelles" },
        { label: "Mes Congés", href: "/personnel/conges", icon: Calendar, description: "Gestion des congés" },
        { label: "Mes Formations", href: "/personnel/formations", icon: GraduationCap, description: "Suivi formation" },
        { label: "Mes Documents", href: "/personnel/documents", icon: FileText, description: "Documents administratifs" },
        { label: "Ma Paie", href: "/personnel/paie", icon: Wallet, description: "Bulletins de salaire" },
      ],
    },
    {
      label: "Mes Demandes",
      href: "/demandes",
      icon: ClipboardList,
      children: [
        { label: "En cours", href: "/demandes/en-cours", icon: ClipboardList, description: "Demandes en traitement" },
        { label: "Approuvées", href: "/demandes/approuvees", icon: CheckCircle, description: "Demandes validées" },
        { label: "Rejetées", href: "/demandes/rejetees", icon: AlertCircle, description: "Demandes refusées" },
        { label: "Brouillons", href: "/demandes/brouillons", icon: FileText, description: "Demandes à compléter" },
      ],
    },
    {
      label: "Gestion RH",
      href: "/rh",
      icon: Briefcase,
      roles: ["gestionnaire"],
      children: [
        { label: "Personnel", href: "/rh/personnel", icon: Users, description: "Gestion des agents" },
        { label: "Recrutement", href: "/rh/recrutement", icon: ClipboardList, description: "Postes et candidatures" },
        { label: "Formations", href: "/rh/formations", icon: GraduationCap, description: "Plan de formation" },
        { label: "Carrières", href: "/rh/carrieres", icon: TrendingUp, description: "Évolution professionnelle" },
        { label: "Paie", href: "/rh/paie", icon: Wallet, description: "Traitement paie" },
      ],
    },
    {
      label: "Management",
      href: "/management",
      icon: Users,
      roles: ["manager"],
      children: [
        { label: "Mon Équipe", href: "/management/equipe", icon: Users, description: "Vue équipe" },
        { label: "Organigramme", href: "/management/organigramme", icon: Building2, description: "Structure" },
        { label: "Validations", href: "/management/validations", icon: ClipboardList, description: "Approuver demandes" },
        { label: "Objectifs", href: "/management/objectifs", icon: Target, description: "KPIs équipe" },
        { label: "Évaluations", href: "/management/evaluations", icon: Award, description: "Performance" },
      ],
    },
    {
      label: "Tableaux de Bord",
      href: "/tableaux-bord",
      icon: BarChart3,
      roles: ["manager", "gestionnaire"],
      children: [
        { label: "Vue d'ensemble", href: "/tableaux-bord/overview", icon: BarChart3, description: "KPIs généraux" },
        { label: "Effectifs", href: "/tableaux-bord/effectifs", icon: Users, description: "Statistiques RH" },
        { label: "Absences", href: "/tableaux-bord/absences", icon: Calendar, description: "Suivi absences" },
        { label: "Formations", href: "/tableaux-bord/formations", icon: GraduationCap, description: "Bilan formation" },
        { label: "Masse Salariale", href: "/tableaux-bord/masse-salariale", icon: Wallet, description: "Budget RH" },
      ],
    },
    {
      label: "Administration",
      href: "/admin",
      icon: Settings,
      roles: ["gestionnaire"],
      children: [
        { label: "Utilisateurs", href: "/admin/users", icon: Users, description: "Comptes utilisateurs" },
        { label: "Rôles & Droits", href: "/admin/roles", icon: Shield, description: "Permissions" },
        { label: "Configuration", href: "/admin/config", icon: Settings, description: "Paramètres système" },
        { label: "Notifications", href: "/admin/notifications", icon: Bell, description: "Alertes système" },
      ],
    },
    {
      label: "Aide",
      href: "/aide",
      icon: HelpCircle,
      children: [
        { label: "Documentation", href: "/aide/docs", icon: BookOpen, description: "Guides utilisateur" },
        { label: "FAQ", href: "/aide/faq", icon: MessageCircle, description: "Questions fréquentes" },
        { label: "Contact Support", href: "/aide/contact", icon: Mail, description: "Assistance technique" },
      ],
    },
  ];

  const filteredNavItems = navItems.filter(
    (item) => !item.roles || item.roles.some((role) => effectiveRoles.includes(role))
  );

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setActiveMenu(label);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  return (
    <>
      {/* Navigation Desktop - Style moderne */}
      <nav className="hidden lg:block bg-white border-b border-slate-200 shadow-sm relative z-40">
        <div className="px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto">
          <div className="flex items-center h-12">
            {filteredNavItems.map((item) => {
              const Icon = item.icon;
              const hasChildren = item.children && item.children.length > 0;
              const isActive = activeMenu === item.label;

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <a
                    href={hasChildren ? "#" : item.href}
                    onClick={(e) => hasChildren && e.preventDefault()}
                    className={`flex items-center gap-2 px-4 h-12 text-sm font-medium transition-all border-b-2 ${
                      isActive
                        ? "text-[#1e3a5f] border-[#1e3a5f] bg-slate-50"
                        : "text-slate-600 border-transparent hover:text-[#1e3a5f] hover:bg-slate-50"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                    {hasChildren && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isActive ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </a>

                  {/* Dropdown Menu */}
                  {hasChildren && isActive && (
                    <div
                      className="absolute left-0 top-full w-72 bg-white rounded-b-lg shadow-lg border border-slate-200 border-t-0 py-2 animate-fade-in z-50"
                      onMouseEnter={() => handleMouseEnter(item.label)}
                      onMouseLeave={handleMouseLeave}
                    >
                      {item.children?.map((child) => {
                        const ChildIcon = child.icon;
                        return (
                          <a
                            key={child.href}
                            href={child.href}
                            className="flex items-start gap-3 px-4 py-2.5 hover:bg-slate-50 transition-colors group"
                          >
                            {ChildIcon && (
                              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0 group-hover:bg-[#1e3a5f]/10 transition-colors">
                                <ChildIcon className="w-4 h-4 text-slate-600 group-hover:text-[#1e3a5f]" />
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-slate-900 group-hover:text-[#1e3a5f]">
                                {child.label}
                              </p>
                              {child.description && (
                                <p className="text-xs text-slate-500 mt-0.5">
                                  {child.description}
                                </p>
                              )}
                            </div>
                            <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-[#1e3a5f] opacity-0 group-hover:opacity-100 transition-opacity" />
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Bouton menu mobile */}
      <div className="lg:hidden fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="w-14 h-14 bg-[#1e3a5f] text-white rounded-xl shadow-lg flex items-center justify-center hover:bg-[#2a4a73] transition-all active:scale-95"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Navigation Mobile - Panneau latéral */}
      {mobileMenuOpen && (
        <>
          {/* Overlay */}
          <div
            className="lg:hidden fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 animate-fade-in"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Panel */}
          <div className="lg:hidden fixed inset-y-0 right-0 w-full max-w-sm bg-white z-40 shadow-lg overflow-y-auto animate-slide-up">
            <div className="sticky top-0 bg-[#1e3a5f] px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Menu</h2>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4">
              {filteredNavItems.map((item) => {
                const Icon = item.icon;
                const hasChildren = item.children && item.children.length > 0;
                const isExpanded = mobileSubmenu === item.label;

                return (
                  <div key={item.label} className="mb-1">
                    {hasChildren ? (
                      <>
                        <button
                          onClick={() =>
                            setMobileSubmenu(isExpanded ? null : item.label)
                          }
                          className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                            isExpanded
                              ? "bg-[#1e3a5f]/10 text-[#1e3a5f]"
                              : "text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Icon className="w-5 h-5" />
                            <span>{item.label}</span>
                          </div>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {isExpanded && (
                          <div className="ml-4 mt-1 border-l-2 border-[#1e3a5f]/30 pl-4 space-y-1 animate-slide-down">
                            {item.children?.map((child) => (
                              <a
                                key={child.href}
                                href={child.href}
                                className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-600 hover:text-[#1e3a5f] hover:bg-slate-50 rounded-lg transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {child.icon && <child.icon className="w-4 h-4" />}
                                <span>{child.label}</span>
                              </a>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <a
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#1e3a5f] transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Icon className="w-5 h-5" />
                        <span>{item.label}</span>
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </>
  );
}
