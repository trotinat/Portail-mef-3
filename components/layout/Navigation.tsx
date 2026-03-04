/*
----------------------------------------------------
Projet : Portail GISR – Refonte
Auteur : Equipe Front-End BC Skills Group
Dernière modification : 04/03/2026
Description : Navigation principale avec menu hiérarchique et gestion multi-rôles.
----------------------------------------------------
*/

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
  Search,
  ShoppingCart,
  TrendingUp,
  BookOpen,
  Shield,
  Folder,
  Star,
  Zap,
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

interface EServiceSubDomain {
  id: string;
  title: string;
  icon: LucideIcon;
  services: {
    label: string;
    href: string;
    icon: LucideIcon;
    requiredRoles?: UserRole[];
  }[];
}

interface EServiceDomain {
  id: string;
  title: string;
  icon: LucideIcon;
  color: string;
  subDomains: EServiceSubDomain[];
}

export function Navigation({ userRoles }: NavigationProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);
  const [expandedDomain, setExpandedDomain] = useState<string | null>(null);
  const [mobileExpandedDomain, setMobileExpandedDomain] = useState<string | null>(null);
  const { selectedRoles } = useRoles();
  const closeTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  // Toggle d'un domaine (accordéon - un seul ouvert à la fois)
  const toggleDomain = (domainId: string) => {
    setExpandedDomain(expandedDomain === domainId ? null : domainId);
  };

  // Toggle d'un domaine mobile (accordéon - un seul ouvert à la fois)
  const toggleMobileDomain = (domainId: string) => {
    setMobileExpandedDomain(mobileExpandedDomain === domainId ? null : domainId);
  };

  const handleMouseEnter = (label: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveMenu(label);
    // Reset expanded domain when opening menu
    setExpandedDomain(null);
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

  // Structure des e-Services pour le mega menu - IDENTIQUE à page.tsx
  const eServiceDomains: EServiceDomain[] = [
    {
      id: "rh",
      title: "Développement & RH",
      icon: Users,
      color: "purple",
      subDomains: [
        {
          id: "donnees-agent",
          title: "Données de l'agent",
          icon: User,
          services: [
            { label: "Consulter ma fiche agent", href: "/rh/donnees-agent", icon: User },
            { label: "Identité et Contact", href: "/rh/donnees-agent/1", icon: FileText },
          ],
        },
        {
          id: "mon-espace",
          title: "Mon espace – Mes demandes",
          icon: Home,
          services: [
            { label: "Mes demandes en cours", href: "/rh/mon-espace/demandes", icon: FileText },
          ],
        },
        {
          id: "coordonnees-personnelles",
          title: "Coordonnées personnelles",
          icon: Phone,
          services: [
            { label: "Modification des coordonnées professionnelles", href: "/rh/coordonnees/professionnelles", icon: Phone },
            { label: "Nouvelle adresse", href: "/rh/coordonnees/adresse", icon: Home },
          ],
        },
        {
          id: "coordonnees-professionnelles",
          title: "Coordonnées professionnelles",
          icon: Briefcase,
          services: [
            { label: "Création des coordonnées professionnelles", href: "/rh/coordonnees-pro/creation", icon: Briefcase },
            { label: "Modification des coordonnées professionnelles", href: "/rh/coordonnees-pro/modification", icon: Briefcase },
          ],
        },
        {
          id: "coordonnees-bancaires",
          title: "Coordonnées bancaires",
          icon: DollarSign,
          services: [
            { label: "Nouvelles coordonnées bancaires", href: "/rh/bancaires/nouvelles", icon: DollarSign },
          ],
        },
        {
          id: "conjoints-enfants",
          title: "Conjoints / Enfants",
          icon: Users,
          services: [
            { label: "Déclaration de divorce", href: "/rh/famille/divorce", icon: FileText },
            { label: "Déclaration d'un décès", href: "/rh/famille/deces", icon: FileText },
            { label: "Modification données conjoint", href: "/rh/famille/modification-conjoint", icon: FileText },
            { label: "Déclaration d'une naissance", href: "/rh/famille/naissance", icon: FileText },
            { label: "Modification données d'un enfant", href: "/rh/famille/modification-enfant", icon: FileText },
          ],
        },
        {
          id: "diplome",
          title: "Diplôme",
          icon: GraduationCap,
          services: [
            { label: "Déclaration d'un nouveau diplôme", href: "/rh/diplomes/nouveau", icon: GraduationCap },
          ],
        },
        {
          id: "conges",
          title: "Congés",
          icon: Calendar,
          services: [
            { label: "Calendrier de l'équipe", href: "/rh/conges/calendrier", icon: Calendar },
            { label: "Synthèse de congés", href: "/rh/conges/synthese", icon: Calendar },
            { label: "Demande de congé / absence", href: "/rh/conges/nouveau", icon: Calendar },
            { label: "Reprise de congé", href: "/rh/conges/reprise", icon: Calendar },
          ],
        },
        {
          id: "attestations-arretes",
          title: "Attestations et arrêtés",
          icon: FileText,
          services: [
            { label: "Demande d'attestation", href: "/rh/documents/attestation", icon: FileText },
            { label: "Demande d'arrêté", href: "/rh/documents/arrete", icon: FileText },
          ],
        },
        {
          id: "concours-examens",
          title: "Concours et examens",
          icon: BookOpen,
          services: [
            { label: "Demande de participation", href: "/rh/concours/participation", icon: BookOpen },
            { label: "Mes candidatures", href: "/rh/concours/candidatures", icon: BookOpen },
          ],
        },
        {
          id: "heures-supplementaires",
          title: "Heures supplémentaires",
          icon: Clock,
          services: [
            { label: "Saisir heures supplémentaires", href: "/rh/heures-sup/saisie", icon: Clock },
            { label: "Mes heures supplémentaires", href: "/rh/heures-sup/consultation", icon: Clock },
          ],
        },
        {
          id: "deplacement-rh",
          title: "Déplacement RH",
          icon: MapPin,
          services: [
            { label: "Demande de déplacement", href: "/rh/deplacements/nouveau", icon: MapPin },
            { label: "Mes demandes de déplacement", href: "/rh/deplacements/mes-demandes", icon: MapPin },
          ],
        },
      ],
    },
    {
      id: "formations",
      title: "Formations",
      icon: GraduationCap,
      color: "orange",
      subDomains: [
        {
          id: "formations-besoins",
          title: "Expression des besoins",
          icon: FileText,
          services: [
            { label: "Expression du besoin en formation", href: "/formations/besoin", icon: GraduationCap },
            { label: "Demande de formation collective", href: "/formations/collective", icon: Users },
          ],
        },
        {
          id: "formations-consultation",
          title: "Suivi des demandes",
          icon: Clock,
          services: [
            { label: "Consultation de mes demandes", href: "/formations/consultation", icon: GraduationCap },
            { label: "Historique des formations", href: "/formations/historique", icon: FileText },
          ],
        },
      ],
    },
    {
      id: "patrimoine",
      title: "Patrimoine & Logistique",
      icon: Building2,
      color: "blue",
      subDomains: [
        {
          id: "salles-reunion",
          title: "Salles de réunion",
          icon: Home,
          services: [
            { label: "Réserver une salle de réunion", href: "/patrimoine/salles-reunion/reserver", icon: Home },
            { label: "Situation des salles", href: "/patrimoine/salles-reunion/situation", icon: MapPin },
            { label: "Situation des réservations", href: "/patrimoine/salles-reunion/reservations", icon: Calendar },
            { label: "Liste des salles", href: "/patrimoine/salles-reunion/liste", icon: FileText },
          ],
        },
        {
          id: "salles-formation-idf",
          title: "Salles de formation IDF",
          icon: GraduationCap,
          services: [
            { label: "Réserver une salle de formation IDF", href: "/patrimoine/salles-formation/reserver", icon: Home },
            { label: "Situation des salles", href: "/patrimoine/salles-formation/situation", icon: MapPin },
            { label: "Situation des réservations", href: "/patrimoine/salles-formation/reservations", icon: Calendar },
            { label: "Liste des salles", href: "/patrimoine/salles-formation/liste", icon: FileText },
          ],
        },
        {
          id: "deplacements-vehicules",
          title: "Déplacements & Véhicules",
          icon: Car,
          services: [
            { label: "Demande de déplacement", href: "/patrimoine/deplacements/nouveau", icon: MapPin },
            { label: "Mes demandes de déplacement", href: "/patrimoine/deplacements/mes-demandes", icon: Clock },
            { label: "Demande de véhicules", href: "/patrimoine/vehicules/demande", icon: Car },
            { label: "Situation des demandes", href: "/patrimoine/vehicules/situation", icon: MapPin },
          ],
        },
        {
          id: "achats",
          title: "Achats",
          icon: ShoppingCart,
          services: [
            { label: "Créer une demande d'achat", href: "/patrimoine/achats/nouveau", icon: ShoppingCart },
            { label: "Gérer mes demandes d'achat", href: "/patrimoine/achats/mes-demandes", icon: FileText },
            { label: "Consultation et recherche", href: "/patrimoine/achats/consultation", icon: Search },
            { label: "Mes demandes avec suivi", href: "/patrimoine/achats/suivi", icon: Clock },
          ],
        },
        {
          id: "fournitures",
          title: "Fournitures",
          icon: Package,
          services: [
            { label: "Demande de fournitures", href: "/patrimoine/fournitures/demande", icon: Package },
            { label: "Mon panier", href: "/patrimoine/fournitures/panier", icon: ShoppingCart },
            { label: "Ma consommation", href: "/patrimoine/fournitures/consommation", icon: TrendingUp },
          ],
        },
        {
          id: "prestations",
          title: "Prestations",
          icon: Briefcase,
          services: [
            { label: "Mes demandes de prestation", href: "/patrimoine/prestations/mes-demandes", icon: Briefcase },
          ],
        },
      ],
    },
    {
      id: "budgetaire",
      title: "Budgétaire",
      icon: DollarSign,
      color: "green",
      subDomains: [
        {
          id: "ordres-recette",
          title: "Ordres de Recette",
          icon: DollarSign,
          services: [
            { label: "Création et édition des ordres de recette", href: "/budgetaire/ordres-recette/nouveau", icon: DollarSign, requiredRoles: ["gestionnaire"] },
            { label: "Recherche des ordres de recette", href: "/budgetaire/ordres-recette/recherche", icon: Search },
          ],
        },
        {
          id: "certificats-annulation",
          title: "Certificats d'annulation",
          icon: FileText,
          services: [
            { label: "Création et édition des certificats d'annulation", href: "/budgetaire/certificats/nouveau", icon: FileText, requiredRoles: ["gestionnaire"] },
            { label: "Recherche des certificats d'annulation", href: "/budgetaire/certificats/recherche", icon: Search },
          ],
        },
        {
          id: "regie",
          title: "Régie",
          icon: DollarSign,
          services: [
            { label: "Création de dépenses", href: "/budgetaire/regie/depenses", icon: DollarSign, requiredRoles: ["gestionnaire"] },
          ],
        },
      ],
    },
    {
      id: "juridique",
      title: "Juridique",
      icon: Scale,
      color: "indigo",
      subDomains: [
        {
          id: "textes-juridiques",
          title: "Textes Juridiques",
          icon: FileText,
          services: [
            { label: "Textes Juridiques et Réglementaires", href: "/juridique/textes/consultation", icon: FileText },
            { label: "Recherche texte juridique", href: "/juridique/textes/recherche", icon: Search },
          ],
        },
        {
          id: "guide-recherche",
          title: "Guide de recherche",
          icon: BookOpen,
          services: [
            { label: "Guide de recherche simple", href: "/juridique/guides/simple", icon: BookOpen },
            { label: "Guide de recherche détaillée", href: "/juridique/guides/detaillee", icon: BookOpen },
          ],
        },
      ],
    },
    {
      id: "communication",
      title: "Communication & Collaboration",
      icon: MessageSquare,
      color: "cyan",
      subDomains: [
        {
          id: "annuaire",
          title: "Annuaire",
          icon: Phone,
          services: [
            { label: "Consultation Annuaire", href: "/communication/annuaire/consultation", icon: Phone },
          ],
        },
        {
          id: "rendez-vous",
          title: "Rendez-vous",
          icon: Calendar,
          services: [
            { label: "Créer un rendez-vous", href: "/communication/rendez-vous/nouveau", icon: Calendar },
            { label: "Mes rendez-vous", href: "/communication/rendez-vous/mes-rendez-vous", icon: Calendar },
          ],
        },
        {
          id: "visites",
          title: "Visites",
          icon: MapPin,
          services: [
            { label: "Créer une visite sans RV", href: "/communication/visites/nouvelle", icon: MapPin },
            { label: "Enregistrer une visite avec RV", href: "/communication/visites/avec-rv", icon: MapPin },
          ],
        },
        {
          id: "administration-communication",
          title: "Administration",
          icon: Settings,
          services: [
            { label: "Créer une visite sans RV", href: "/communication/administration/visite", icon: MapPin },
            { label: "Organigramme de ma direction", href: "/communication/administration/organigramme", icon: Building2 },
          ],
        },
      ],
    },
  ];

  // Filtrer les services selon les habilitations
  const filterEServicesByRole = (domains: EServiceDomain[]) => {
    return domains
      .map((domain) => ({
        ...domain,
        subDomains: domain.subDomains
          .map((subDomain) => ({
            ...subDomain,
            services: subDomain.services.filter((service) => {
              if (!service.requiredRoles || service.requiredRoles.length === 0) {
                return true;
              }
              return service.requiredRoles.some((role) => effectiveRoles.includes(role));
            }),
          }))
          .filter((subDomain) => subDomain.services.length > 0),
      }))
      .filter((domain) => domain.subDomains.length > 0);
  };

  const filteredEServices = filterEServicesByRole(eServiceDomains);
  
  // Compteur total de services
  const totalServices = filteredEServices.reduce(
    (acc, domain) => acc + domain.subDomains.reduce((acc2, sub) => acc2 + sub.services.length, 0),
    0
  );

  const navItems: NavItem[] = [
    {
      label: "Accueil",
      href: "/",
      icon: Home,
    },
    {
      label: "Catalogue des Services",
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

                  {/* Mega Menu pour e-Services - Design Créatif & User-Friendly */}
                  {isMegaMenu && isActive && (
                    <div
                      className="absolute left-0 top-full mt-0 w-[680px] bg-white dark:bg-slate-900 rounded-b-2xl shadow-2xl border border-slate-200 dark:border-slate-700 border-t-0 overflow-hidden z-[45] animate-fade-in"
                      onMouseEnter={() => handleMouseEnter(item.label)}
                      onMouseLeave={handleMouseLeave}
                    >
                      {/* Header avec gradient et stats */}
                      <div className="bg-gradient-to-r from-[#1e3a5f] via-[#2a4a73] to-[#1e3a5f] dark:from-[#0f1f3f] dark:via-[#1a2a4a] dark:to-[#0f1f3f] px-6 py-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center ring-2 ring-white/30">
                              <Zap className="w-5 h-5 text-amber-300" />
                            </div>
                            <div>
                              <h3 className="text-white font-bold text-base">Catalogue des Services</h3>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-white/20 rounded-full text-[10px] text-white/90 font-medium">
                                  <Folder className="w-3 h-3" />
                                  {filteredEServices.length} domaines
                                </span>
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-400/30 rounded-full text-[10px] text-amber-100 font-medium">
                                  <Star className="w-3 h-3" />
                                  {totalServices} services
                                </span>
                              </div>
                            </div>
                          </div>
                          <a
                            href="/e-services"
                            className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-amber-50 text-[#1e3a5f] rounded-xl text-sm font-semibold transition-all hover:scale-105 shadow-lg group"
                          >
                            <Search className="w-4 h-4" />
                            <span>Explorer tout</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                          </a>
                        </div>
                      </div>

                      {/* Quick Access - Services populaires */}
                      <div className="px-4 py-3 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border-b border-amber-200/50 dark:border-amber-800/30">
                        <div className="flex items-center gap-2 mb-2">
                          <Star className="w-3.5 h-3.5 text-amber-500" />
                          <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">Accès rapide</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {[
                            { label: "Demande de congé", href: "/rh/conges/nouveau", icon: Calendar },
                            { label: "Réserver salle", href: "/patrimoine/salles-reunion/reserver", icon: Home },
                            { label: "Annuaire", href: "/communication/annuaire/consultation", icon: Phone },
                            { label: "Mes demandes", href: "/rh/mon-espace/demandes", icon: FileText },
                          ].map((shortcut) => (
                            <a
                              key={shortcut.href}
                              href={shortcut.href}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-800 hover:bg-amber-100 dark:hover:bg-amber-900/30 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-400 shadow-sm transition-all hover:shadow group"
                            >
                              <shortcut.icon className="w-3.5 h-3.5 text-amber-500 group-hover:scale-110 transition-transform" />
                              {shortcut.label}
                            </a>
                          ))}
                        </div>
                      </div>

                      {/* Domaines en accordéon avec design amélioré */}
                      <div className="max-h-[450px] overflow-y-auto scrollbar-thin">
                        {filteredEServices.map((domain, index) => {
                          const DomainIcon = domain.icon;
                          const isExpanded = expandedDomain === domain.id;
                          const serviceCount = domain.subDomains.reduce((acc, sd) => acc + sd.services.length, 0);
                          const subDomainCount = domain.subDomains.length;
                          const colorClasses: Record<string, { bg: string; bgLight: string; bgGradient: string; icon: string; border: string; hover: string; ring: string }> = {
                            blue: { bg: "bg-blue-600", bgLight: "bg-blue-50 dark:bg-blue-950/40", bgGradient: "from-blue-500 to-blue-600", icon: "text-blue-600 dark:text-blue-400", border: "border-blue-200 dark:border-blue-800", hover: "hover:bg-blue-50 dark:hover:bg-blue-900/40", ring: "ring-blue-400/50" },
                            purple: { bg: "bg-purple-600", bgLight: "bg-purple-50 dark:bg-purple-950/40", bgGradient: "from-purple-500 to-purple-600", icon: "text-purple-600 dark:text-purple-400", border: "border-purple-200 dark:border-purple-800", hover: "hover:bg-purple-50 dark:hover:bg-purple-900/40", ring: "ring-purple-400/50" },
                            orange: { bg: "bg-orange-500", bgLight: "bg-orange-50 dark:bg-orange-950/40", bgGradient: "from-orange-400 to-orange-500", icon: "text-orange-600 dark:text-orange-400", border: "border-orange-200 dark:border-orange-800", hover: "hover:bg-orange-50 dark:hover:bg-orange-900/40", ring: "ring-orange-400/50" },
                            green: { bg: "bg-green-600", bgLight: "bg-green-50 dark:bg-green-950/40", bgGradient: "from-green-500 to-green-600", icon: "text-green-600 dark:text-green-400", border: "border-green-200 dark:border-green-800", hover: "hover:bg-green-50 dark:hover:bg-green-900/40", ring: "ring-green-400/50" },
                            cyan: { bg: "bg-cyan-600", bgLight: "bg-cyan-50 dark:bg-cyan-950/40", bgGradient: "from-cyan-500 to-cyan-600", icon: "text-cyan-600 dark:text-cyan-400", border: "border-cyan-200 dark:border-cyan-800", hover: "hover:bg-cyan-50 dark:hover:bg-cyan-900/40", ring: "ring-cyan-400/50" },
                            indigo: { bg: "bg-indigo-600", bgLight: "bg-indigo-50 dark:bg-indigo-950/40", bgGradient: "from-indigo-500 to-indigo-600", icon: "text-indigo-600 dark:text-indigo-400", border: "border-indigo-200 dark:border-indigo-800", hover: "hover:bg-indigo-50 dark:hover:bg-indigo-900/40", ring: "ring-indigo-400/50" },
                          };
                          const colors = colorClasses[domain.color] || colorClasses.blue;

                          return (
                            <div key={domain.id} className={`${index !== filteredEServices.length - 1 ? 'border-b border-slate-100 dark:border-slate-800' : ''}`}>
                              {/* En-tête du domaine */}
                              <button
                                onClick={() => toggleDomain(domain.id)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    toggleDomain(domain.id);
                                  }
                                }}
                                className={`w-full flex items-center gap-3 px-4 py-3.5 transition-all duration-200 ${
                                  isExpanded 
                                    ? `${colors.bgLight}` 
                                    : `hover:bg-slate-50 dark:hover:bg-slate-800/50`
                                }`}
                                aria-expanded={isExpanded}
                              >
                                {/* Icône avec gradient */}
                                <div className={`w-10 h-10 bg-gradient-to-br ${colors.bgGradient} rounded-xl flex items-center justify-center flex-shrink-0 shadow-md ${isExpanded ? `ring-2 ${colors.ring}` : ''}`}>
                                  <DomainIcon className="w-5 h-5 text-white" />
                                </div>
                                
                                {/* Info domaine */}
                                <div className="flex-1 text-left">
                                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                                    {domain.title}
                                  </h4>
                                  <div className="flex items-center gap-2 mt-0.5">
                                    <span className="text-[10px] px-1.5 py-0.5 bg-slate-100 dark:bg-slate-700 rounded text-slate-500 dark:text-slate-400">
                                      {subDomainCount} catégories
                                    </span>
                                    <span className={`text-[10px] px-1.5 py-0.5 ${colors.bgLight} rounded ${colors.icon}`}>
                                      {serviceCount} services
                                    </span>
                                  </div>
                                </div>

                                {/* Chevron avec animation */}
                                <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300 ${
                                  isExpanded ? `${colors.bgLight}` : 'bg-slate-100 dark:bg-slate-800'
                                }`}>
                                  <ChevronDown 
                                    className={`w-4 h-4 transition-transform duration-300 ease-out ${
                                      isExpanded ? `rotate-180 ${colors.icon}` : 'text-slate-400'
                                    }`}
                                  />
                                </div>
                              </button>

                              {/* Contenu déplié */}
                              <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                                  isExpanded ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
                                }`}
                              >
                                <div className={`px-4 pb-4 pt-2 ${colors.bgLight}`}>
                                  <div className="grid grid-cols-3 gap-3">
                                    {domain.subDomains.map((subDomain) => (
                                      <div key={subDomain.id} className="bg-white dark:bg-slate-800/80 rounded-xl p-3 shadow-sm border border-slate-100 dark:border-slate-700/50">
                                        {/* Header sous-domaine */}
                                        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-slate-100 dark:border-slate-700">
                                          <div className={`w-6 h-6 rounded-lg ${colors.bgLight} flex items-center justify-center`}>
                                            <subDomain.icon className={`w-3.5 h-3.5 ${colors.icon}`} />
                                          </div>
                                          <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200 truncate">
                                            {subDomain.title}
                                          </span>
                                        </div>
                                        {/* Services */}
                                        <div className="space-y-0.5">
                                          {subDomain.services.slice(0, 4).map((service) => (
                                            <a
                                              key={service.href}
                                              href={service.href}
                                              className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-[11px] text-slate-600 dark:text-slate-400 ${colors.hover} hover:text-slate-900 dark:hover:text-slate-100 transition-all group/svc`}
                                            >
                                              <ChevronRight className={`w-3 h-3 text-slate-300 dark:text-slate-600 group-hover/svc:translate-x-0.5 group-hover/svc:${colors.icon} transition-all`} />
                                              <span className="truncate">{service.label}</span>
                                            </a>
                                          ))}
                                          {subDomain.services.length > 4 && (
                                            <span className={`block text-[10px] ${colors.icon} pl-2 pt-1`}>
                                              +{subDomain.services.length - 4} autres services...
                                            </span>
                                          )}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Footer avec aide */}
                      <div className="bg-slate-50 dark:bg-slate-800/80 px-5 py-3 border-t border-slate-200 dark:border-slate-700">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                            <HelpCircle className="w-3.5 h-3.5" />
                            <span>Besoin d'aide ? <a href="/support" className="text-[#1e3a5f] dark:text-blue-400 hover:underline font-medium">Contactez le support</a></span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Shield className="w-3 h-3 text-green-500" />
                            <span className="text-[10px] text-slate-400 dark:text-slate-500">Accès sécurisé</span>
                          </div>
                        </div>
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
                            {/* CTA Mobile amélioré */}
                            <a
                              href="/e-services"
                              className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-[#1e3a5f] via-[#2a4a73] to-[#1e3a5f] dark:from-[#0f1f3f] dark:via-[#1a2a4a] dark:to-[#0f1f3f] rounded-xl shadow-lg group"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center ring-2 ring-white/30">
                                  <Zap className="w-5 h-5 text-amber-300" />
                                </div>
                                <div>
                                  <p className="text-white font-bold text-sm">Explorer tout le catalogue</p>
                                  <div className="flex items-center gap-2 mt-0.5">
                                    <span className="text-[10px] text-amber-200/90 font-medium">
                                      {filteredEServices.length} domaines · {totalServices} services
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                            </a>

                            {/* Accès rapide mobile */}
                            <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 rounded-xl p-3">
                              <div className="flex items-center gap-2 mb-2">
                                <Star className="w-3.5 h-3.5 text-amber-500" />
                                <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">Accès rapide</span>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                {[
                                  { label: "Demande de congé", href: "/rh/conges/nouveau", icon: Calendar },
                                  { label: "Réserver salle", href: "/patrimoine/salles-reunion/reserver", icon: Home },
                                  { label: "Annuaire", href: "/communication/annuaire/consultation", icon: Phone },
                                  { label: "Mes demandes", href: "/rh/mon-espace/demandes", icon: FileText },
                                ].map((shortcut) => (
                                  <a
                                    key={shortcut.href}
                                    href={shortcut.href}
                                    className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-slate-800 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 shadow-sm"
                                    onClick={() => setMobileMenuOpen(false)}
                                  >
                                    <shortcut.icon className="w-4 h-4 text-amber-500" />
                                    <span className="truncate">{shortcut.label}</span>
                                  </a>
                                ))}
                              </div>
                            </div>

                            {/* Domaines en accordéon mobile */}
                            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl overflow-hidden">
                              {filteredEServices.map((domain) => {
                                const DomainIcon = domain.icon;
                                const isMobileDomainExpanded = mobileExpandedDomain === domain.id;
                                const serviceCount = domain.subDomains.reduce((acc, sd) => acc + sd.services.length, 0);
                                const colorClasses: Record<string, { bg: string; icon: string; bgGradient: string }> = {
                                  blue: { bg: "bg-blue-600", icon: "text-blue-600 dark:text-blue-400", bgGradient: "from-blue-500 to-blue-600" },
                                  green: { bg: "bg-green-600", icon: "text-green-600 dark:text-green-400", bgGradient: "from-green-500 to-green-600" },
                                  orange: { bg: "bg-orange-500", icon: "text-orange-600 dark:text-orange-400", bgGradient: "from-orange-400 to-orange-500" },
                                  purple: { bg: "bg-purple-600", icon: "text-purple-600 dark:text-purple-400", bgGradient: "from-purple-500 to-purple-600" },
                                  indigo: { bg: "bg-indigo-600", icon: "text-indigo-600 dark:text-indigo-400", bgGradient: "from-indigo-500 to-indigo-600" },
                                  cyan: { bg: "bg-cyan-600", icon: "text-cyan-600 dark:text-cyan-400", bgGradient: "from-cyan-500 to-cyan-600" },
                                };
                                const colors = colorClasses[domain.color] || colorClasses.blue;

                                return (
                                  <div key={domain.id} className="border-b border-slate-200 dark:border-slate-700 last:border-b-0">
                                    {/* Header du domaine - cliquable */}
                                    <button
                                      onClick={() => toggleMobileDomain(domain.id)}
                                      className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                                        isMobileDomainExpanded 
                                          ? 'bg-white dark:bg-slate-800' 
                                          : 'hover:bg-white/50 dark:hover:bg-slate-800/50'
                                      }`}
                                    >
                                      <div className={`w-9 h-9 bg-gradient-to-br ${colors.bgGradient} rounded-xl flex items-center justify-center flex-shrink-0 shadow-md`}>
                                        <DomainIcon className="w-4 h-4 text-white" />
                                      </div>
                                      <div className="flex-1 text-left">
                                        <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                                          {domain.title}
                                        </p>
                                        <p className="text-[10px] text-slate-500 dark:text-slate-400">
                                          {domain.subDomains.length} catégories · {serviceCount} services
                                        </p>
                                      </div>
                                      <ChevronDown 
                                        className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${
                                          isMobileDomainExpanded ? 'rotate-180' : ''
                                        }`}
                                      />
                                    </button>

                                    {/* Contenu déplié */}
                                    <div className={`overflow-hidden transition-all duration-300 ${
                                      isMobileDomainExpanded ? 'max-h-[1000px]' : 'max-h-0'
                                    }`}>
                                      <div className="px-4 pb-3 bg-white dark:bg-slate-800">
                                        {domain.subDomains.map((subDomain) => (
                                          <div key={subDomain.id} className="mb-2 last:mb-0">
                                            {/* Titre sous-domaine */}
                                            <div className="flex items-center gap-2 px-2 py-1.5 mb-1">
                                              <subDomain.icon className={`w-3 h-3 ${colors.icon}`} />
                                              <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                                                {subDomain.title}
                                              </span>
                                            </div>
                                            {/* Services */}
                                            <div className="pl-2 space-y-0.5">
                                              {subDomain.services.map((service) => (
                                                <a
                                                  key={service.href}
                                                  href={service.href}
                                                  className="flex items-center gap-2 px-3 py-2 text-xs text-slate-600 dark:text-slate-400 hover:text-[#1e3a5f] dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors"
                                                  onClick={() => setMobileMenuOpen(false)}
                                                >
                                                  <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600 flex-shrink-0"></span>
                                                  <span className="flex-1">{service.label}</span>
                                                </a>
                                              ))}
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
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
