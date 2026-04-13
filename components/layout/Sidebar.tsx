"use client";

import React, { useState } from "react";
import {
  Home,
  User,
  Users,
  Calendar,
  GraduationCap,
  FileText,
  ClipboardList,
  BarChart3,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Briefcase,
  Target,
  TrendingUp,
  Bell,
  Building2,
  CalendarCheck,
  BookOpen,
  FolderOpen,
  UserCheck,
  CheckSquare,
  Wallet,
  UserPlus,
  Award,
  LucideIcon,
  Shield,
  Scale,
  MessageSquare,
} from "lucide-react";
import { UserRole } from "@/types";
import { useRoles } from "@/context/RoleContext";
import { Menu, X } from "lucide-react";

interface SidebarProps {
  userRoles: UserRole[];
}

interface SubMenuItem {
  label: string;
  href: string;
  badge?: number;
}

interface SidebarLink {
  label: string;
  href?: string;
  icon: LucideIcon;
  badge?: number;
  roles?: UserRole[];
  submenu?: SubMenuItem[];
}

export function Sidebar({ userRoles }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  const [showRoleSelector, setShowRoleSelector] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { selectedRoles, toggleRole } = useRoles();
  const closeTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (label: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    if (!isCollapsed) {
      setExpandedMenu(label);
    }
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setExpandedMenu(null);
    }, 200);
  };

  React.useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const effectiveRoles =
    userRoles && userRoles.length > 0
      ? userRoles
      : ["fonctionnaire", "manager", "gestionnaire"];

  const sidebarLinks: SidebarLink[] = [
    {
      label: "Tableau de bord",
      href: "/",
      icon: Home,
    },
    {
      label: "Développement & Ressources Humaines",
      icon: Users,
      roles: ["fonctionnaire", "manager", "gestionnaire"],
      submenu: [
        { label: "Données de l'agent", href: "/rh/donnees-agent" },
        { label: "Management", href: "/management/equipe" },
        { label: "Mon espace – Mes demandes", href: "/rh/mon-espace/demandes", badge: 3 },
        { label: "Coordonnées personnelles", href: "/rh/coordonnees/professionnelles" },
        { label: "Coordonnées professionnelles", href: "/rh/coordonnees-pro/modification" },
        { label: "Coordonnées bancaires", href: "/rh/bancaires/nouvelles" },
        { label: "Conjoints / Enfants", href: "/rh/famille/modification-enfant" },
        { label: "Diplôme", href: "/rh/diplomes/nouveau" },
        { label: "Congés", href: "/rh/conges/nouveau" },
      ],
    },
    {
      label: "Formations",
      icon: GraduationCap,
      roles: ["fonctionnaire", "manager", "gestionnaire"],
      submenu: [
        { label: "Expression des besoins", href: "/formations/besoin" },
        { label: "Suivi des demandes", href: "/formations/consultation" },
        { label: "Historique des formations", href: "/formations/historique" },
      ],
    },
    {
      label: "Patrimoine & Logistique",
      icon: Building2,
      roles: ["fonctionnaire", "manager", "gestionnaire"],
      submenu: [
        { label: "Salles de réunion", href: "/patrimoine/salles-reunion/reserver" },
        { label: "Salles de formation IDF", href: "/patrimoine/salles-formation/reserver" },
        { label: "Déplacements & Véhicules", href: "/patrimoine/deplacements/nouveau" },
        { label: "Achats", href: "/patrimoine/achats/nouveau" },
        { label: "Fournitures", href: "/patrimoine/fournitures/demande" },
        { label: "Prestations", href: "/patrimoine/prestations/mes-demandes" },
      ],
    },
    {
      label: "Budgétaire",
      icon: Wallet,
      roles: ["fonctionnaire", "manager", "gestionnaire"],
      submenu: [
        { label: "Ordres de Recette", href: "/budgetaire/ordres-recette/recherche" },
        { label: "Certificats d'annulation", href: "/budgetaire/certificats/recherche" },
        { label: "Régie", href: "/budgetaire/regie/depenses" },
      ],
    },
    {
      label: "Juridique",
      icon: Scale,
      roles: ["fonctionnaire", "manager", "gestionnaire"],
      submenu: [
        { label: "Textes Juridiques", href: "/juridique/textes/consultation" },
        { label: "Guide de recherche", href: "/juridique/guides/simple" },
      ],
    },
    {
      label: "Communication & Collaboration",
      icon: MessageSquare,
      roles: ["fonctionnaire", "manager", "gestionnaire"],
      submenu: [
        { label: "Annuaire", href: "/communication/annuaire/consultation" },
        { label: "Rendez-vous", href: "/communication/rendez-vous/nouveau" },
        { label: "Visites", href: "/communication/visites/nouvelle" },
        { label: "Administration", href: "/communication/administration/organigramme" },
      ],
    },
  ];

  const bottomLinks: SidebarLink[] = [
    {
      label: "Notifications",
      href: "/notifications",
      icon: Bell,
      badge: 5,
    },
    {
      label: "Paramètres",
      href: "/parametres",
      icon: Settings,
    },
    {
      label: "Aide",
      href: "/aide",
      icon: HelpCircle,
    },
  ];

  const filteredLinks = sidebarLinks.filter(
    (link) => !link.roles || link.roles.some((role) => effectiveRoles.includes(role))
  );

  const toggleMenu = (label: string) => {
    if (isCollapsed) return;
    setExpandedMenu(expandedMenu === label ? null : label);
  };

  return (
    <>
      {/* Bouton hamburger mobile - style pilule flottante */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className={`lg:hidden fixed top-3 left-3 z-[60] p-2.5 rounded-xl transition-all duration-300 active:scale-90 ${
          isMobileOpen 
            ? "bg-white text-slate-900 shadow-lg" 
            : "bg-white/95 backdrop-blur-md border border-slate-200/80 text-slate-700 shadow-sm"
        }`}
        title="Afficher ou masquer la barre latérale"
        aria-label="Afficher ou masquer le menu"
        aria-expanded={isMobileOpen}
      >
        <div className="relative w-5 h-5">
          <span className={`absolute left-0 top-[3px] w-5 h-0.5 bg-current rounded-full transition-all duration-300 ${isMobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`absolute left-0 top-[9px] w-5 h-0.5 bg-current rounded-full transition-all duration-300 ${isMobileOpen ? 'opacity-0 translate-x-3' : ''}`} />
          <span className={`absolute left-0 top-[15px] w-5 h-0.5 bg-current rounded-full transition-all duration-300 ${isMobileOpen ? '-rotate-45 -translate-y-[5px]' : ''}`} />
        </div>
      </button>

      {/* Fond de superposition de la barre latérale mobile */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-slate-900/60 z-[45] backdrop-blur-sm transition-opacity duration-300"
          onClick={() => setIsMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Barre latérale mobile - panneau coulissant premium */}
      <aside
        className={`lg:hidden fixed left-0 top-0 bottom-0 w-[280px] bg-white z-[55] flex flex-col transition-transform duration-300 ease-out ${
          isMobileOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
        style={{ paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)' }}
        role="navigation"
        aria-label="Mobile menu"
      >
        {/* En-tête avec logo - version premium */}
        <div className="px-5 py-5 border-b border-slate-100/80 bg-gradient-to-br from-[#1e3a5f]/8 via-white to-amber-50/20 relative overflow-hidden">
          {/* Éléments décoratifs */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-200/20 to-transparent rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-[#1e3a5f]/10 to-transparent rounded-full blur-xl" />
          
          <div className="flex items-center gap-3.5 relative">
            <div className="relative group">
              {/* Conteneur principal du logo avec effet verre */}
              <div className="w-16 h-16 bg-gradient-to-br from-white via-white to-amber-50/50 rounded-2xl border-2 border-amber-300/60 shadow-lg backdrop-blur-sm ring-2 ring-[#1e3a5f]/15 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:shadow-xl group-hover:scale-105 group-hover:ring-[#1e3a5f]/25">
                <img src="/icon.png" alt="Portail Ressources" className="h-11 w-auto drop-shadow-[0_2px_4px_rgba(30,58,95,0.4)] transition-transform duration-300 group-hover:scale-110" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-[15px] font-bold text-[#1e3a5f] leading-tight mb-0.5 tracking-tight">Portail Ressources</h2>
              <p className="text-[10px] text-slate-600 leading-tight font-medium">Ministère de l'Économie et des Finances</p>
            </div>
          </div>
        </div>

        {/* Sélecteur de rôles démo - style pilule compact */}
        <div className="px-4 py-3 border-b border-slate-100">
          <div className="relative">
            <button
              onClick={() => setShowRoleSelector(!showRoleSelector)}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-50 to-amber-100/50 border border-amber-200/60 text-sm font-medium text-amber-800 transition-all active:scale-[0.98]"
            >
              <Shield className="w-4 h-4 text-amber-600" />
              <span className="flex-1 text-left truncate">
                Rôles: {selectedRoles.join(", ")}
              </span>
              <ChevronDown className={`w-4 h-4 text-amber-600 transition-transform duration-200 ${showRoleSelector ? "rotate-180" : ""}`} />
            </button>
            
            {/* Liste déroulante des rôles */}
            {showRoleSelector && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden">
                <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100">
                  <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Mode Démo</p>
                </div>
                {["fonctionnaire", "manager", "gestionnaire"].map((role) => (
                  <button
                    key={role}
                    onClick={() => toggleRole(role as UserRole)}
                    className={`w-full flex items-center gap-3 px-4 py-3.5 text-sm font-medium transition-colors active:bg-slate-100 ${
                      selectedRoles.includes(role as UserRole)
                        ? "bg-[#1e3a5f]/5 text-[#1e3a5f]"
                        : "text-slate-700"
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${
                      selectedRoles.includes(role as UserRole) 
                        ? "bg-[#1e3a5f] border-[#1e3a5f]" 
                        : "border-slate-300"
                    }`}>
                      {selectedRoles.includes(role as UserRole) && (
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className="capitalize">{role}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Liens de navigation - optimisés pour le tactile */}
        <nav className="flex-1 overflow-y-auto py-2 px-3 scrollbar-hide">
          <div className="space-y-0.5">
            {filteredLinks.map((link) => {
              const Icon = link.icon;
              const hasSubmenu = link.submenu && link.submenu.length > 0;
              const isExpanded = expandedMenu === link.label;
              
              return (
                <div key={link.label}>
                  {/* Lien principal */}
                  {hasSubmenu ? (
                    <button
                      onClick={() => toggleMenu(link.label)}
                      className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-[15px] font-medium transition-all active:scale-[0.98] ${
                        isExpanded 
                          ? "bg-[#1e3a5f]/8 text-[#1e3a5f]" 
                          : "text-slate-700 active:bg-slate-100"
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                        isExpanded ? "bg-[#1e3a5f]/10" : "bg-slate-100"
                      }`}>
                        <Icon className={`w-5 h-5 ${isExpanded ? "text-[#1e3a5f]" : "text-slate-500"}`} />
                      </div>
                      <span className="flex-1 text-left">{link.label}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
                          isExpanded ? "rotate-180 text-[#1e3a5f]" : ""
                        }`}
                      />
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-[15px] font-medium text-slate-700 active:bg-slate-100 active:scale-[0.98] transition-all"
                    >
                      <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-slate-500" />
                      </div>
                      <span className="flex-1 text-left">{link.label}</span>
                      {link.badge && link.badge > 0 && (
                        <span className="bg-rose-500 text-white text-xs font-bold rounded-full min-w-[22px] h-[22px] flex items-center justify-center px-1.5">
                          {link.badge}
                        </span>
                      )}
                    </a>
                  )}

                  {/* Sous-menu - style carte */}
                  {hasSubmenu && isExpanded && (
                    <div className="mt-1 mb-2 ml-[52px] space-y-0.5 overflow-hidden">
                      {link.submenu!.map((item, idx) => (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={() => setIsMobileOpen(false)}
                          className="flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium text-slate-600 active:bg-[#1e3a5f]/5 transition-colors relative before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-1.5 before:bg-slate-300 before:rounded-full"
                          style={{ animationDelay: `${idx * 50}ms` }}
                        >
                          <span className="flex-1">{item.label}</span>
                          {item.badge && item.badge > 0 && (
                            <span className="bg-amber-500 text-white text-[11px] font-bold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1.5">
                              {item.badge}
                            </span>
                          )}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>

        {/* Liens du bas - pied compact */}
        <div className="border-t border-slate-100 py-3 px-3 bg-gradient-to-t from-slate-50 to-white">
          <div className="flex justify-around">
            {bottomLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="relative flex flex-col items-center gap-1 px-4 py-2 rounded-xl text-slate-500 active:bg-slate-100 active:text-[#1e3a5f] transition-colors"
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[10px] font-medium">{link.label}</span>
                  {link.badge && link.badge > 0 && (
                    <span className="absolute -top-0.5 right-2 bg-rose-500 text-white text-[10px] font-bold rounded-full min-w-[16px] h-4 flex items-center justify-center px-1">
                      {link.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Barre latérale ordinateur */}
      <aside
        className={`hidden lg:flex flex-col fixed left-0 top-0 h-screen bg-white border-r border-slate-200 transition-all duration-300 z-40 shadow-sm ${
          isCollapsed ? "w-16" : "w-64"
        }`}
      >
        {/* Logo - version premium */}
        <div className="h-24 flex items-center justify-center px-4 bg-gradient-to-br from-[#1e3a5f]/8 via-slate-50 to-amber-50/20 relative overflow-hidden">
          {/* Orbes de dégradé décoratives */}
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-200/20 to-transparent rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-[#1e3a5f]/10 to-transparent rounded-full blur-xl" />
          
          {!isCollapsed && (
            <div className="w-full flex items-center gap-3 relative">
              <div className="relative group">
                {/* Conteneur principal du logo avec glassmorphism */}
                <div className="w-14 h-14 bg-gradient-to-br from-white via-white to-amber-50/50 rounded-xl border-2 border-amber-300/60 shadow-lg backdrop-blur-sm ring-2 ring-[#1e3a5f]/15 flex items-center justify-center flex-shrink-0 transition-all duration-300 hover:shadow-xl hover:scale-105 hover:ring-[#1e3a5f]/25">
                  <img src="/icon.png" alt="Portail Ressources" className="h-10 w-auto drop-shadow-[0_2px_4px_rgba(30,58,95,0.4)] transition-transform duration-300 group-hover:scale-110" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-[14px] font-bold text-[#1e3a5f] leading-tight tracking-tight">Portail Ressources</h2>
                <p className="text-[10px] text-slate-600 leading-tight font-medium">Ministère de l'Économie et des Finances</p>
              </div>
            </div>
          )}
          {isCollapsed && (
            <div className="relative group">
              <div className="w-11 h-11 bg-gradient-to-br from-white via-white to-amber-50/50 rounded-xl border-2 border-amber-300/60 shadow-md backdrop-blur-sm ring-1 ring-[#1e3a5f]/15 flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:scale-105 hover:ring-[#1e3a5f]/25">
                <img src="/icon.png" alt="Portail Ressources" className="h-8 w-auto drop-shadow-[0_2px_4px_rgba(30,58,95,0.4)]" />
              </div>
            </div>
          )}
        </div>

        {/* Sélecteur de rôles démo */}
        <div className="h-14 flex items-center px-3 bg-white">
          <div className="w-full relative">
            <button
              onClick={() => setShowRoleSelector(!showRoleSelector)}
              className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 transition-colors"
              title={isCollapsed ? "Rôles" : undefined}
            >
              <Shield className="w-4 h-4 text-[#1e3a5f]" />
              {!isCollapsed && (
                <>
                  <span className="flex-1 text-left truncate">
                    {selectedRoles.join(", ")}
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform flex-shrink-0 ${showRoleSelector ? "rotate-180" : ""}`} />
                </>
              )}
            </button>
            
            {/* Liste déroulante des rôles */}
            {showRoleSelector && !isCollapsed && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-md z-50">
                {["fonctionnaire", "manager", "gestionnaire"].map((role) => (
                  <button
                    key={role}
                    onClick={() => toggleRole(role as UserRole)}
                    className={`w-full text-left px-3 py-2 text-xs font-medium transition-colors border-b border-slate-100 last:border-b-0 hover:bg-slate-50 ${
                      selectedRoles.includes(role as UserRole)
                        ? "bg-blue-50 text-[#1e3a5f]"
                        : "text-slate-700"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={selectedRoles.includes(role as UserRole)}
                        onChange={() => {}}
                        className="w-3.5 h-3.5 rounded accent-[#1e3a5f]"
                      />
                      {role.charAt(0).toUpperCase() + role.slice(1)}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Liens de navigation */}
        <nav className="flex-1 overflow-y-auto scrollbar-thin py-4 px-3">
          <div className="space-y-1">
            {filteredLinks.map((link) => {
              const Icon = link.icon;
              const hasSubmenu = link.submenu && link.submenu.length > 0;
              const isExpanded = expandedMenu === link.label;
              
              return (
                <div 
                  key={link.label}
                  onMouseEnter={() => hasSubmenu && handleMouseEnter(link.label)}
                  onMouseLeave={() => hasSubmenu && handleMouseLeave()}
                >
                  {/* Lien principal */}
                  {hasSubmenu ? (
                    <button
                      onClick={() => toggleMenu(link.label)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#1e3a5f]/5 hover:text-[#1e3a5f] transition-colors relative group"
                      title={isCollapsed ? link.label : undefined}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      {!isCollapsed && (
                        <>
                          <span className="flex-1 text-left">{link.label}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </>
                      )}
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#1e3a5f]/5 hover:text-[#1e3a5f] transition-colors relative group"
                      title={isCollapsed ? link.label : undefined}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      {!isCollapsed && (
                        <>
                          <span className="flex-1">{link.label}</span>
                          {link.badge && link.badge > 0 && (
                            <span className="bg-rose-500 text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                              {link.badge}
                            </span>
                          )}
                        </>
                      )}
                      {isCollapsed && link.badge && link.badge > 0 && (
                        <span className="absolute top-1 right-1 bg-rose-500 text-white text-xs font-semibold rounded-full w-4 h-4 flex items-center justify-center">
                          {link.badge}
                        </span>
                      )}
                    </a>
                  )}

                  {/* Sous-menu */}
                  {hasSubmenu && isExpanded && !isCollapsed && (
                    <div className="ml-3 mt-1 mb-2 space-y-0.5 border-l-2 border-[#1e3a5f]/30 pl-3">
                      {link.submenu?.map((subitem) => (
                        <a
                          key={subitem.href}
                          href={subitem.href}
                          className="flex items-center justify-between px-3 py-2 rounded-lg text-xs text-slate-600 hover:bg-[#1e3a5f]/5 hover:text-[#1e3a5f] transition-colors group"
                        >
                          <span className="group-hover:translate-x-0.5 transition-transform">{subitem.label}</span>
                          {subitem.badge && subitem.badge > 0 && (
                            <span className="bg-amber-500 text-white text-[10px] font-semibold rounded w-4 h-4 flex items-center justify-center">
                              {subitem.badge}
                            </span>
                          )}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>

        {/* Liens du bas */}
        <div className="border-t border-slate-200 py-3 px-3 bg-slate-50">
          <div className="space-y-0.5">
            {bottomLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-white hover:text-[#1e3a5f] hover:shadow-sm transition-all relative"
                  title={isCollapsed ? link.label : undefined}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {!isCollapsed && (
                    <>
                      <span className="flex-1">{link.label}</span>
                      {link.badge && link.badge > 0 && (
                        <span className="bg-amber-500 text-white text-xs font-semibold rounded w-5 h-5 flex items-center justify-center">
                          {link.badge}
                        </span>
                      )}
                    </>
                  )}
                  {isCollapsed && link.badge && link.badge > 0 && (
                    <span className="absolute top-1 right-1 bg-amber-500 text-white text-[10px] font-semibold rounded w-4 h-4 flex items-center justify-center">
                      {link.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </div>
        </div>

        {/* Bouton de réduction / ouverture */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="h-12 flex items-center justify-center border-t border-slate-200 text-slate-400 hover:text-[#1e3a5f] hover:bg-slate-50 transition-colors"
        >
          {isCollapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
        </button>
      </aside>

      {/* Espace réservé pour le contenu principal */}
      <div className={`hidden lg:block ${isCollapsed ? "w-16" : "w-64"} flex-shrink-0`} />
    </>
  );
}
