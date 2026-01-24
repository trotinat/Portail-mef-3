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
      label: "Espace Personnel",
      icon: User,
      roles: ["fonctionnaire", "manager", "gestionnaire"],
      submenu: [
        { label: "Mon Profil", href: "/personnel/profil" },
        { label: "Mes Congés", href: "/personnel/conges" },
        { label: "Mes Absences", href: "/personnel/absences" },
        { label: "Mes Formations", href: "/personnel/formations" },
        { label: "Mes Documents", href: "/personnel/documents" },
        { label: "Mes Demandes", href: "/personnel/demandes", badge: 3 },
      ],
    },
    {
      label: "Management",
      icon: Users,
      roles: ["manager", "gestionnaire"],
      submenu: [
        { label: "Mon Équipe", href: "/management/equipe" },
        { label: "Organigramme", href: "/management/organigramme" },
        { label: "Approuver Congés", href: "/management/conges/approuver", badge: 5 },
        { label: "Approuver Formations", href: "/management/formations/approuver", badge: 3 },
        { label: "Suivi Absences", href: "/management/absences/suivi" },
        { label: "Objectifs", href: "/management/objectifs" },
        { label: "Évaluations", href: "/management/evaluations" },
      ],
    },
    {
      label: "Gestion RH",
      icon: Building2,
      roles: ["gestionnaire"],
      submenu: [
        { label: "Personnel", href: "/rh/personnel" },
        { label: "Recrutement", href: "/rh/recrutement" },
        { label: "Carrières", href: "/rh/carrieres" },
        { label: "Plan de Formation", href: "/rh/formation" },
        { label: "Traitement Paie", href: "/rh/paie" },
      ],
    },
    {
      label: "Indicateurs",
      icon: BarChart3,
      roles: ["manager", "gestionnaire"],
      submenu: [
        { label: "Tableau de bord", href: "/indicateurs/dashboard" },
        { label: "Budget", href: "/indicateurs/budget" },
        { label: "Performances", href: "/indicateurs/performances" },
        { label: "Rapports", href: "/indicateurs/rapports" },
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
      {/* Mobile Hamburger Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-3.5 left-3 z-50 p-2.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm active:scale-95"
        title="Toggle sidebar"
        aria-label="Toggle menu"
        aria-expanded={isMobileOpen}
      >
        {isMobileOpen ? (
          <X className="w-5 h-5" />
        ) : (
          <Menu className="w-5 h-5" />
        )}
      </button>

      {/* Mobile Sidebar Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/40 z-30 backdrop-blur-sm"
          onClick={() => setIsMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`lg:hidden fixed left-0 top-0 h-screen w-64 bg-white border-r border-slate-200 transition-all duration-300 z-40 shadow-2xl overflow-y-auto flex flex-col ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        role="navigation"
        aria-label="Mobile menu"
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="MEF" className="h-9 w-auto" />
            <div>
              <h2 className="text-sm font-bold text-[#1e3a5f]">Portail MEF</h2>
              <p className="text-xs text-slate-500">Gestion RH</p>
            </div>
          </div>
        </div>

        {/* Role Demo Selector */}
        <div className="h-14 flex items-center px-3 border-b border-slate-200 bg-white">
          <div className="w-full relative">
            <button
              onClick={() => setShowRoleSelector(!showRoleSelector)}
              className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 transition-colors"
            >
              <Shield className="w-4 h-4 text-[#1e3a5f]" />
              <span className="flex-1 text-left truncate">
                {selectedRoles.join(", ")}
              </span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform flex-shrink-0 ${showRoleSelector ? "rotate-180" : ""}`} />
            </button>
            
            {/* Role Dropdown */}
            {showRoleSelector && (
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

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto py-3 px-2">
          <div className="space-y-1">
            {filteredLinks.map((link) => {
              const Icon = link.icon;
              const hasSubmenu = link.submenu && link.submenu.length > 0;
              const isExpanded = expandedMenu === link.label;
              
              return (
                <div key={link.label}>
                  {/* Main Link */}
                  {hasSubmenu ? (
                    <button
                      onClick={() => toggleMenu(link.label)}
                      className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#1e3a5f]/5 hover:text-[#1e3a5f] active:bg-[#1e3a5f]/10 transition-colors relative group"
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      <span className="flex-1 text-left">{link.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#1e3a5f]/5 hover:text-[#1e3a5f] active:bg-[#1e3a5f]/10 transition-colors relative"
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      <span className="flex-1 text-left">{link.label}</span>
                      {link.badge && link.badge > 0 && (
                        <span className="bg-amber-500 text-white text-xs font-semibold rounded w-5 h-5 flex items-center justify-center">
                          {link.badge}
                        </span>
                      )}
                    </a>
                  )}

                  {/* Submenu */}
                  {hasSubmenu && isExpanded && (
                    <div className="space-y-1 mt-1 ml-4 pl-2 border-l-2 border-slate-200">
                      {link.submenu!.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={() => setIsMobileOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-md text-xs font-medium text-slate-600 hover:text-[#1e3a5f] hover:bg-slate-50 active:bg-[#1e3a5f]/5 transition-colors"
                        >
                          <span className="flex-1">{item.label}</span>
                          {item.badge && item.badge > 0 && (
                            <span className="bg-amber-500 text-white text-[10px] font-semibold rounded px-1.5 py-0.5">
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

        {/* Bottom Links */}
        <div className="border-t border-slate-200 py-3 px-3 bg-slate-50">
          <div className="space-y-0.5">
            {bottomLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-white hover:text-[#1e3a5f] hover:shadow-sm active:bg-slate-100 transition-all relative"
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="flex-1">{link.label}</span>
                  {link.badge && link.badge > 0 && (
                    <span className="bg-amber-500 text-white text-xs font-semibold rounded w-5 h-5 flex items-center justify-center">
                      {link.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col fixed left-0 top-0 h-screen bg-white border-r border-slate-200 transition-all duration-300 z-40 shadow-sm ${
          isCollapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200 bg-slate-50">
          {!isCollapsed && (
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="MEF" className="h-9 w-auto" />
              <div>
                <h2 className="text-sm font-bold text-[#1e3a5f]">Portail MEF</h2>
                <p className="text-xs text-slate-500">Gestion RH</p>
              </div>
            </div>
          )}
          {isCollapsed && (
            <img src="/logo.png" alt="MEF" className="h-9 w-auto mx-auto" />
          )}
        </div>

        {/* Role Demo Selector */}
        <div className="h-14 flex items-center px-3 border-b border-slate-200 bg-white">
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
            
            {/* Role Dropdown */}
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

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <div className="space-y-1">
            {filteredLinks.map((link) => {
              const Icon = link.icon;
              const hasSubmenu = link.submenu && link.submenu.length > 0;
              const isExpanded = expandedMenu === link.label;
              
              return (
                <div key={link.label}>
                  {/* Main Link */}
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

                  {/* Submenu */}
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

        {/* Bottom Links */}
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

        {/* Toggle Button */}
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

      {/* Spacer for main content */}
      <div className={`hidden lg:block ${isCollapsed ? "w-20" : "w-64"} flex-shrink-0`} />
    </>
  );
}
