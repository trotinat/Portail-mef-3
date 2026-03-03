"use client";

import React, { useState, useEffect } from "react";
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
  Building2,
  CheckSquare,
  Bell,
  Briefcase,
  Target,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  LucideIcon,
  LayoutGrid,
  Package,
  DollarSign,
  MessageSquare,
  Scale,
  Clock,
  MapPin,
  Car,
  Phone,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { UserRole } from "@/types";
import { useRoles } from "@/context/RoleContext";

interface NavigationProps {
  userRoles: UserRole[];
}

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  roles?: UserRole[];
  badge?: number;
  children?: {
    label: string;
    href: string;
    description?: string;
    icon?: LucideIcon;
  }[];
  isMegaMenu?: boolean;
}

interface EServiceDomain {
  id: string;
  title: string;
  icon: LucideIcon;
  color: string;
  services: {
    label: string;
    href: string;
    icon: LucideIcon;
    requiredRoles?: UserRole[];
  }[];
}

export function Navigation({ userRoles }: NavigationProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);
  const { selectedRoles } = useRoles();
  const closeTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (label: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveMenu(label);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 200);
  };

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

  // Nettoyer le timeout au démontage
  useEffect(() => {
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

  // Structure des e-Services pour le mega menu (3-5 services clés par domaine)
  const eServiceDomains: EServiceDomain[] = [
    {
      id: "rh",
      title: "Ressources Humaines",
      icon: Users,
      color: "blue",
      services: [
        { label: "Demande de congé", href: "/personnel/conges/nouveau", icon: Calendar },
        { label: "Demande d'absence", href: "/personnel/absences/nouveau", icon: Clock },
        { label: "Consultation salaires", href: "/personnel/salaires", icon: DollarSign },
        { label: "Demande attestation", href: "/personnel/documents/attestation", icon: FileText },
      ],
    },
    {
      id: "formation",
      title: "Développement & Mobilité",
      icon: GraduationCap,
      color: "purple",
      services: [
        { label: "Expression besoin formation", href: "/personnel/formations/besoin", icon: GraduationCap },
        { label: "Demande déplacement", href: "/personnel/deplacements/nouveau", icon: MapPin },
        { label: "Mobilité interne", href: "/personnel/mobilite", icon: Briefcase },
      ],
    },
    {
      id: "logistique",
      title: "Logistique & Patrimoine",
      icon: Package,
      color: "orange",
      services: [
        { label: "Réservation salle", href: "/logistique/salles", icon: Building2 },
        { label: "Demande véhicule", href: "/logistique/vehicules", icon: Car },
        { label: "Demande fournitures", href: "/logistique/fournitures", icon: Package },
        { label: "Helpdesk", href: "/support", icon: HelpCircle },
      ],
    },
    {
      id: "budget",
      title: "Gestion Budgétaire",
      icon: DollarSign,
      color: "green",
      services: [
        { label: "Création dépense", href: "/budget/depenses/nouveau", icon: DollarSign, requiredRoles: ["gestionnaire", "manager"] },
        { label: "Ordre de paiement", href: "/budget/paiements", icon: DollarSign, requiredRoles: ["gestionnaire"] },
        { label: "Gestion avance", href: "/budget/avances", icon: DollarSign, requiredRoles: ["gestionnaire"] },
      ],
    },
    {
      id: "communication",
      title: "Communication",
      icon: MessageSquare,
      color: "cyan",
      services: [
        { label: "Création rendez-vous", href: "/communication/rendez-vous", icon: Calendar },
        { label: "Consultation annuaire", href: "/communication/annuaire", icon: Phone },
        { label: "Communication interne", href: "/communication/interne", icon: MessageSquare },
      ],
    },
    {
      id: "juridique",
      title: "Juridique",
      icon: Scale,
      color: "indigo",
      services: [
        { label: "Recherche textes juridiques", href: "/juridique/textes", icon: FileText },
        { label: "Création projet juridique", href: "/juridique/projets/nouveau", icon: Scale, requiredRoles: ["gestionnaire"] },
      ],
    },
  ];

  // Filtrer les services selon les habilitations
  const filterEServicesByRole = (domains: EServiceDomain[]) => {
    return domains
      .map((domain) => ({
        ...domain,
        services: domain.services.filter((service) => {
          if (!service.requiredRoles || service.requiredRoles.length === 0) {
            return true;
          }
          return service.requiredRoles.some((role) => effectiveRoles.includes(role));
        }),
      }))
      .filter((domain) => domain.services.length > 0);
  };

  const filteredEServices = filterEServicesByRole(eServiceDomains);

  const navItems: NavItem[] = [
    {
      label: "Accueil",
      href: "/",
      icon: Home,
    },
    {
      label: "Mes e-Services",
      href: "/e-services",
      icon: LayoutGrid,
      roles: ["fonctionnaire", "manager", "gestionnaire"],
      isMegaMenu: true,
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
      ],
    },
    {
      label: "Management",
      href: "/management",
      icon: Users,
      roles: ["manager", "gestionnaire"],
      children: [
        { label: "Mon Équipe", href: "/management/equipe", icon: Users, description: "Vue d'équipe" },
        { label: "Organigramme", href: "/management/organigramme", icon: Building2, description: "Structure" },
        { label: "Approuver Congés", href: "/management/conges/approuver", icon: CheckSquare, description: "Validations" },
        { label: "Approuver Formations", href: "/management/formations/approuver", icon: GraduationCap, description: "Formations" },
        { label: "Objectifs", href: "/management/objectifs", icon: Target, description: "KPIs équipe" },
      ],
    },
    {
      label: "Gestion RH",
      href: "/rh",
      icon: Building2,
      roles: ["gestionnaire"],
      children: [
        { label: "Personnel", href: "/rh/personnel", icon: Users, description: "Gestion agents" },
        { label: "Recrutement", href: "/rh/recrutement", icon: Briefcase, description: "Postes et candidatures" },
        { label: "Carrières", href: "/rh/carrieres", icon: Target, description: "Évolution" },
        { label: "Plan de Formation", href: "/rh/formation", icon: GraduationCap, description: "Formation" },
      ],
    },
    {
      label: "Indicateurs",
      href: "/indicateurs",
      icon: BarChart3,
      roles: ["manager", "gestionnaire"],
      children: [
        { label: "Tableau de bord", href: "/indicateurs/dashboard", icon: BarChart3, description: "Vue générale" },
        { label: "Budget", href: "/indicateurs/budget", icon: Briefcase, description: "Gestion budgétaire" },
        { label: "Performances", href: "/indicateurs/performances", icon: BarChart3, description: "KPIs" },
        { label: "Rapports", href: "/indicateurs/rapports", icon: FileText, description: "Rapports" },
      ],
    },
    {
      label: "Notifications",
      href: "/notifications",
      icon: Bell,
      badge: 5,
    },
    {
      label: "Support",
      href: "/support",
      icon: HelpCircle,
    },
  ];

  const filteredNavItems = navItems.filter(
    (item) =>
      !item.roles ||
      item.roles.some((role) => effectiveRoles.includes(role))
  );

  return (
    <>
      {/* Navigation Desktop - Style moderne */}
      <nav className="hidden lg:block bg-white border-b border-slate-200 shadow-sm relative z-10">
        <div className="px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto">
          <div className="flex items-center h-12">
            {filteredNavItems.map((item) => {
              const Icon = item.icon;
              const hasChildren = item.children && item.children.length > 0;
              const isMegaMenu = item.isMegaMenu;
              const isActive = activeMenu === item.label;

              return (
                <div
                  key={item.label}
                  className="relative group"
                  onMouseEnter={() => (hasChildren || isMegaMenu) && handleMouseEnter(item.label)}
                  onMouseLeave={() => (hasChildren || isMegaMenu) && handleMouseLeave()}
                >
                  <a
                    href={(hasChildren || isMegaMenu) ? "#" : item.href}
                    onClick={(e) => (hasChildren || isMegaMenu) && e.preventDefault()}
                    className={`flex items-center gap-2 px-4 h-12 text-sm font-medium transition-all border-b-2 ${
                      isActive
                        ? "text-[#1e3a5f] border-[#1e3a5f] bg-slate-50"
                        : "text-slate-600 border-transparent hover:text-[#1e3a5f] hover:bg-slate-50"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                    {(hasChildren || isMegaMenu) && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isActive ? "rotate-180" : ""
                        }`}
                      />
                    )}
                    {item.badge && (
                      <span className="ml-1 px-1.5 py-0.5 text-xs font-bold bg-red-500 text-white rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </a>

                  {/* Mega Menu pour e-Services */}
                  {isMegaMenu && isActive && (
                    <div
                      className="absolute left-0 top-full mt-0 w-[900px] bg-white dark:bg-slate-900 rounded-b-lg shadow-2xl border border-slate-200 dark:border-slate-700 border-t-0 overflow-hidden z-[45] animate-fade-in"
                      onMouseEnter={() => handleMouseEnter(item.label)}
                      onMouseLeave={handleMouseLeave}
                    >
                      {/* Header avec CTA */}
                      <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2a4a73] dark:from-[#0f1f3f] dark:to-[#1a2a4a] px-6 py-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                              <Sparkles className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h3 className="text-white font-bold text-base">Catalogue de Services</h3>
                              <p className="text-white/70 text-xs">Accès rapide à vos services essentiels</p>
                            </div>
                          </div>
                          <a
                            href="/e-services"
                            className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-amber-50 dark:bg-slate-700 dark:hover:bg-slate-600 text-[#1e3a5f] dark:text-white rounded-lg text-sm font-semibold transition-all hover:scale-105 shadow-lg group"
                          >
                            <span>Voir tous les domaines</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </a>
                        </div>
                      </div>

                      {/* Grille des domaines */}
                      <div className="grid grid-cols-3 gap-px bg-slate-200 dark:bg-slate-700 p-px">
                        {filteredEServices.map((domain) => {
                          const DomainIcon = domain.icon;
                          const colorClasses: Record<string, { bg: string; icon: string; hover: string }> = {
                            blue: { bg: "bg-blue-50 dark:bg-blue-950/50", icon: "text-blue-600 dark:text-blue-400", hover: "hover:bg-blue-100 dark:hover:bg-blue-900/50" },
                            purple: { bg: "bg-purple-50 dark:bg-purple-950/50", icon: "text-purple-600 dark:text-purple-400", hover: "hover:bg-purple-100 dark:hover:bg-purple-900/50" },
                            orange: { bg: "bg-orange-50 dark:bg-orange-950/50", icon: "text-orange-600 dark:text-orange-400", hover: "hover:bg-orange-100 dark:hover:bg-orange-900/50" },
                            green: { bg: "bg-green-50 dark:bg-green-950/50", icon: "text-green-600 dark:text-green-400", hover: "hover:bg-green-100 dark:hover:bg-green-900/50" },
                            cyan: { bg: "bg-cyan-50 dark:bg-cyan-950/50", icon: "text-cyan-600 dark:text-cyan-400", hover: "hover:bg-cyan-100 dark:hover:bg-cyan-900/50" },
                            indigo: { bg: "bg-indigo-50 dark:bg-indigo-950/50", icon: "text-indigo-600 dark:text-indigo-400", hover: "hover:bg-indigo-100 dark:hover:bg-indigo-900/50" },
                          };
                          const colors = colorClasses[domain.color] || colorClasses.blue;

                          return (
                            <div key={domain.id} className="bg-white dark:bg-slate-800 p-4">
                              <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-200 dark:border-slate-700">
                                <div className={`w-8 h-8 ${colors.bg} rounded-lg flex items-center justify-center`}>
                                  <DomainIcon className={`w-4 h-4 ${colors.icon}`} />
                                </div>
                                <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wide">
                                  {domain.title}
                                </h4>
                              </div>
                              <div className="space-y-1">
                                {domain.services.map((service) => {
                                  const ServiceIcon = service.icon;
                                  return (
                                    <a
                                      key={service.href}
                                      href={service.href}
                                      className={`flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 transition-colors ${colors.hover} group/service`}
                                    >
                                      <ServiceIcon className={`w-3.5 h-3.5 ${colors.icon} flex-shrink-0`} />
                                      <span className="flex-1 truncate">{service.label}</span>
                                      <ChevronRight className="w-3 h-3 text-slate-300 dark:text-slate-600 opacity-0 group-hover/service:opacity-100 transition-opacity" />
                                    </a>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Footer info */}
                      <div className="bg-slate-50 dark:bg-slate-800 px-6 py-3 border-t border-slate-200 dark:border-slate-700">
                        <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
                          <span className="font-semibold text-slate-700 dark:text-slate-200">{filteredEServices.reduce((acc, d) => acc + d.services.length, 0)} services</span> disponibles selon vos habilitations
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Dropdown Menu classique */}
                  {hasChildren && !isMegaMenu && isActive && (
                    <div
                      className="absolute left-0 top-full mt-0 w-72 bg-white dark:bg-slate-900 rounded-b-lg shadow-xl border border-slate-200 dark:border-slate-700 border-t-0 py-2 z-[45] animate-fade-in"
                      onMouseEnter={() => handleMouseEnter(item.label)}
                      onMouseLeave={handleMouseLeave}
                    >
                      {item.children?.map((child) => {
                        const ChildIcon = child.icon;
                        return (
                          <a
                            key={child.href}
                            href={child.href}
                            className="flex items-start gap-3 px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
                          >
                            {ChildIcon && (
                              <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 group-hover:bg-[#1e3a5f]/10 dark:group-hover:bg-[#1e3a5f]/30 transition-colors">
                                <ChildIcon className="w-4 h-4 text-slate-600 dark:text-slate-400 group-hover:text-[#1e3a5f] dark:group-hover:text-blue-400" />
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-slate-900 dark:text-slate-100 group-hover:text-[#1e3a5f] dark:group-hover:text-blue-400">
                                {child.label}
                              </p>
                              {child.description && (
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                  {child.description}
                                </p>
                              )}
                            </div>
                            <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-[#1e3a5f] dark:group-hover:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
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
          <div className="lg:hidden fixed inset-y-0 right-0 w-full max-w-sm bg-white dark:bg-slate-900 z-40 shadow-lg overflow-y-auto scrollbar-thin animate-slide-up">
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
                const isMegaMenu = item.isMegaMenu;
                const isExpanded = mobileSubmenu === item.label;

                return (
                  <div key={item.label} className="mb-1">
                    {/* Mega Menu mobile - e-Services */}
                    {isMegaMenu ? (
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
                          <div className="ml-2 mt-2 space-y-3 animate-slide-down">
                            {/* CTA Mobile */}
                            <a
                              href="/e-services"
                              className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-[#1e3a5f] to-[#2a4a73] dark:from-[#0f1f3f] dark:to-[#1a2a4a] rounded-xl shadow-lg group"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              <div className="flex items-center gap-3">
                                <div className="w-9 h-9 bg-white/20 rounded-lg flex items-center justify-center">
                                  <Sparkles className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <p className="text-white font-semibold text-sm">Voir tous les domaines</p>
                                  <p className="text-white/70 text-xs">Catalogue complet</p>
                                </div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                            </a>

                            {/* Domaines */}
                            {filteredEServices.map((domain) => {
                              const DomainIcon = domain.icon;
                              return (
                                <div key={domain.id} className="border-l-2 border-[#1e3a5f]/30 dark:border-blue-700/50 pl-3">
                                  <div className="flex items-center gap-2 px-2 py-2 mb-1">
                                    <DomainIcon className="w-4 h-4 text-[#1e3a5f] dark:text-blue-400" />
                                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                                      {domain.title}
                                    </span>
                                  </div>
                                  <div className="space-y-0.5">
                                    {domain.services.map((service) => {
                                      const ServiceIcon = service.icon;
                                      return (
                                        <a
                                          key={service.href}
                                          href={service.href}
                                          className="flex items-center gap-2 px-3 py-2 text-xs text-slate-600 dark:text-slate-400 hover:text-[#1e3a5f] dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
                                          onClick={() => setMobileMenuOpen(false)}
                                        >
                                          <ServiceIcon className="w-3.5 h-3.5" />
                                          <span>{service.label}</span>
                                        </a>
                                      );
                                    })}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </>
                    ) : hasChildren ? (
                      <>
                        <button
                          onClick={() =>
                            setMobileSubmenu(isExpanded ? null : item.label)
                          }
                          className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                            isExpanded
                              ? "bg-[#1e3a5f]/10 dark:bg-blue-900/30 text-[#1e3a5f] dark:text-blue-400"
                              : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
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
                          <div className="ml-4 mt-1 border-l-2 border-[#1e3a5f]/30 dark:border-blue-700/50 pl-4 space-y-1 animate-slide-down">
                            {item.children?.map((child) => (
                              <a
                                key={child.href}
                                href={child.href}
                                className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-600 dark:text-slate-400 hover:text-[#1e3a5f] dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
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
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-[#1e3a5f] dark:hover:text-blue-400 transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Icon className="w-5 h-5" />
                        <span>{item.label}</span>
                        {item.badge && (
                          <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-red-500 text-white rounded-full">
                            {item.badge}
                          </span>
                        )}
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
