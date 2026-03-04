/*
----------------------------------------------------
Projet : Portail GISR – Refonte
Auteur : Equipe Front-End BC Skills Group
Dernière modification : 04/03/2026
Description : Page d'accueil avec tableaux de bord multi-rôles et carrousel d'information.
----------------------------------------------------
*/

"use client";

import React from "react";
import { Header } from "@/components/layout/Header";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { getCurrentUser, getUserInitials } from "@/lib/auth";
import { useRoles } from "@/context/RoleContext";
import {
  SectionHeader,
  StatCard,
  RequestCard,
  QuickActionCard,
  Badge,
  ProgressBar,
} from "@/components/ui/Cards";
import {
  Calendar,
  FileText,
  GraduationCap,
  Package,
  Users,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  User,
  CalendarCheck,
  BookOpen,
  ClipboardList,
  HelpCircle,
  Building2,
  CheckSquare,
  BarChart3,
  Bell,
  ChevronRight,
  ChevronLeft,
  Briefcase,
  Target,
  Activity,
} from "lucide-react";

export default function HomePage() {
  const user = getCurrentUser();
  const { selectedRoles, hasRole } = useRoles();
  const [currentBanner, setCurrentBanner] = React.useState(0);
  const [showLoadingDemo, setShowLoadingDemo] = React.useState(false);
  
  // Les bannières seront gérées dynamiquement via CMS backend pour les communications officielles.
  // TODO: Brancher sur l'API SAP ECC pour récupérer les annonces et actualités ministérielles.
  const bannerImages = [
    "/image.png",
    "/banner2.png" // New MEF building image
  ];

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % bannerImages.length);
  };

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + bannerImages.length) % bannerImages.length);
  };

  // Actions rapides - Fonctionnaire
  const quickActions = [
    { title: "Mon profil", icon: "User", href: "/fonctionnaire/profil", variant: "default" as const },
    { title: "Demander un congé", icon: "Calendar", href: "/fonctionnaire/conges/nouveau", variant: "primary" as const },
    { title: "Mes absences", icon: "CalendarCheck", href: "/fonctionnaire/absences", variant: "default" as const },
    { title: "Mes formations", icon: "GraduationCap", href: "/fonctionnaire/formations", variant: "default" as const },
    { title: "Demander formation", icon: "BookOpen", href: "/fonctionnaire/formations/nouveau", variant: "default" as const },
    { title: "Mes documents", icon: "FileText", href: "/fonctionnaire/documents", variant: "default" as const },
    { title: "Mes demandes", icon: "ClipboardList", href: "/fonctionnaire/demandes", variant: "default" as const, badge: 3 },
    { title: "Support", icon: "HelpCircle", href: "/support", variant: "default" as const },
  ];

  // Actions Manager
  const managerActions = [
    { title: "Mon équipe", icon: "Users", href: "/management/equipe", variant: "default" as const },
    { title: "Organigramme", icon: "Building2", href: "/management/organigramme", variant: "default" as const },
    { title: "Approuver congés", icon: "CheckSquare", href: "/management/conges/approuver", variant: "warning" as const, badge: 5 },
    { title: "Approuver formations", icon: "GraduationCap", href: "/management/formations/approuver", variant: "warning" as const, badge: 3 },
    { title: "Suivi absences", icon: "BarChart3", href: "/management/absences/suivi", variant: "default" as const },
    { title: "Notifications", icon: "Bell", href: "/notifications", variant: "default" as const, badge: 2 },
  ];

  // Demandes en attente d'approbation
  const pendingApprovals = [
    {
      id: "1",
      type: "Congé",
      title: "Congé annuel",
      requester: "Fatima Zahra Benali",
      date: "15 Jan - 22 Jan 2026",
      status: "en-attente" as const,
      icon: "Calendar",
    },
    {
      id: "2",
      type: "Formation",
      title: "Formation Excel Avancé",
      requester: "Mohamed Alami",
      date: "Soumis le 10 Jan 2026",
      status: "en-attente" as const,
      icon: "GraduationCap",
    },
    {
      id: "3",
      type: "Matériel",
      title: "Demande d'ordinateur portable",
      requester: "Karim Benali",
      date: "Soumis le 08 Jan 2026",
      status: "en-attente" as const,
      icon: "Package",
    },
    {
      id: "4",
      type: "Congé",
      title: "Congé maladie",
      requester: "Sara Idrissi",
      date: "13 Jan 2026",
      status: "en-attente" as const,
      icon: "Calendar",
    },
  ];

  // Mes demandes en cours
  const myRequests = [
    {
      id: "1",
      type: "Congé",
      title: "Congé annuel - Vacances",
      date: "Soumis le 10 Jan 2026",
      status: "en-cours" as const,
      icon: "Calendar",
    },
    {
      id: "2",
      type: "Formation",
      title: "Formation Leadership",
      date: "Soumis le 05 Jan 2026",
      status: "approuvee" as const,
      icon: "GraduationCap",
    },
    {
      id: "3",
      type: "Matériel",
      title: "Demande écran supplémentaire",
      date: "Soumis le 03 Jan 2026",
      status: "rejetee" as const,
      icon: "Package",
    },
    {
      id: "4",
      type: "Document",
      title: "Attestation de travail",
      date: "Soumis le 12 Jan 2026",
      status: "en-cours" as const,
      icon: "FileText",
    },
  ];

  // Indicateurs clés
  const keyIndicators = [
    { label: "Congés en attente", value: 5, icon: "Calendar", color: "primary" as const },
    { label: "Formations ce mois", value: 12, icon: "GraduationCap", color: "secondary" as const },
    { label: "Taux de présence", value: "94%", icon: "Users", color: "success" as const },
    { label: "Demandes traitées", value: 28, icon: "CheckCircle", color: "primary" as const },
  ];

  // Activité récente
  const recentActivity = [
    { text: "Fatima Zahra a soumis une demande de congé", time: "Il y a 2h", type: "info" },
    { text: "Votre demande de formation a été approuvée", time: "Il y a 5h", type: "success" },
    { text: "Mohamed Alami a demandé une formation", time: "Hier", type: "info" },
    { text: "Rappel: Évaluation annuelle à compléter", time: "Il y a 2 jours", type: "warning" },
  ];

  // Raccourcis
  const shortcuts = [
    { title: "Gestion Budgétaire", icon: TrendingUp, href: "/indicateurs/budget" },
    { title: "Demandes d'achat", icon: Briefcase, href: "/achats" },
    { title: "Gestionnaire RH", icon: Users, href: "/rh" },
    { title: "Objectifs", icon: Target, href: "/management/objectifs" },
  ];

  return (
    <>
      {showLoadingDemo && (
        <div className="fixed inset-0 z-[80] loading-backdrop flex items-center justify-center">
          <button
            onClick={() => setShowLoadingDemo(false)}
            className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/90 text-slate-600 border border-slate-200 shadow-sm hover:bg-white"
          >
            Fermer
          </button>
          <div className="flex flex-col items-center gap-4 sm:gap-5">
            <div className="relative w-28 h-28 sm:w-32 sm:h-32">
              <div className="absolute -inset-4 rounded-full loading-halo" aria-hidden="true" />
              <div className="absolute inset-0 rounded-full bg-white/90 border border-slate-200 shadow-md" />
              <div className="absolute inset-1 rounded-full border border-slate-200/70 loading-spin" />
              <div className="absolute inset-3 rounded-full border border-amber-300/70 loading-spin-reverse" />
              <div className="absolute inset-6 rounded-full bg-white flex items-center justify-center shadow-inner">
                <img
                  src="/icon.png"
                  alt="Portail Ressources"
                  className="h-10 sm:h-12 w-auto loading-breath"
                />
              </div>
            </div>
            <div className="text-center">
              <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-slate-500 font-semibold">
                Portail Ressources
              </p>
              <h1 className="mt-2 text-lg sm:text-xl font-semibold text-[#1e3a5f]">
                Chargement en cours
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Preparation des services institutionnels
              </p>
            </div>
            <div className="w-48 sm:w-56 h-1.5 rounded-full bg-slate-200/60 overflow-hidden">
              <div className="h-full w-1/2 loading-shimmer" />
            </div>
          </div>
        </div>
      )}

      <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
        <Sidebar userRoles={selectedRoles} />
        
        <div className="flex-1 flex flex-col min-w-0">
          {/* Sticky Header + Navigation Container */}
          <div className="sticky top-0 z-50 bg-white">
            <Header user={user} />
            <Navigation userRoles={selectedRoles} />
          </div>

          <main className="flex-1 overflow-y-auto scrollbar-thin px-4 sm:px-5 lg:px-8 py-5 sm:py-6 lg:py-8 relative z-0">
            <div className="max-w-[1600px] mx-auto w-full">
            {/* ============================================
                Bandeau de bienvenue avec image - Carousel
               ============================================ */}
            <div className="relative rounded-2xl sm:rounded-xl overflow-hidden mb-5 sm:mb-8 shadow-lg h-[160px] sm:h-[200px] lg:h-[240px] z-0 group">
              {/* Carousel Images */}
              {bannerImages.map((img, index) => (
                <img
                  key={img}
                  src={img}
                  alt={`Bannière MEF ${index + 1}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                    index === currentBanner ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
              
              <div className="absolute inset-0 bg-gradient-to-r from-[#1e3a5f]/95 via-[#1e3a5f]/80 to-[#1e3a5f]/60 sm:from-[#1e3a5f]/90 sm:via-[#1e3a5f]/70 sm:to-[#1e3a5f]/50"></div>
              
              {/* Carousel Navigation */}
              <button
                onClick={prevBanner}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all opacity-0 group-hover:opacity-100 z-10"
                aria-label="Image précédente"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
              <button
                onClick={nextBanner}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all opacity-0 group-hover:opacity-100 z-10"
                aria-label="Image suivante"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
              
              {/* Carousel Indicators */}
              <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {bannerImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentBanner(index)}
                    className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all ${
                      index === currentBanner
                        ? "bg-white w-6 sm:w-8"
                        : "bg-white/50 hover:bg-white/70"
                    }`}
                    aria-label={`Aller à l'image ${index + 1}`}
                  />
                ))}
              </div>

              <div className="relative px-5 sm:px-8 lg:px-10 h-full flex flex-col justify-center">
                <div className="hidden sm:flex items-center gap-2 text-white/80 text-sm mb-2">
                  <Clock className="w-4 h-4" />
                  <span>
                    {new Date().toLocaleDateString("fr-FR", {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <h1 className="text-xl sm:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2 drop-shadow-md">
                  Bonjour, {user.firstName}
                </h1>
                <p className="text-white/90 text-sm sm:text-base lg:text-lg drop-shadow max-w-2xl line-clamp-2 sm:line-clamp-none">
                  Bienvenue sur le Portail de gestion des ressources du MEF
                </p>
                {/* Badges de rôles - Mobile optimized */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4">
                  {selectedRoles.map((role) => (
                    <span
                      key={role}
                      className="px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold bg-amber-400/90 text-[#1e3a5f] rounded capitalize shadow-sm"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
              {/* Decorative elements - Hidden on mobile */}
              <div className="hidden sm:block absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
              <div className="hidden sm:block absolute bottom-0 left-1/3 w-56 h-56 bg-amber-400/10 rounded-full translate-y-1/2 blur-2xl"></div>
            </div>

            {/* ============================================
                Grille principale 12 colonnes
               ============================================ */}
            <div className="grid grid-cols-12 gap-6">
              
              {/* ============================================
                  Colonne principale (8/12 colonnes)
                 ============================================ */}
              <div className="col-span-12 xl:col-span-8 space-y-6">
                
                {/* Résumé rapide en cartes - Horizontal scroll on mobile */}
                <div className="-mx-4 sm:mx-0 px-4 sm:px-0 overflow-x-auto scrollbar-hide">
                  <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pb-2 sm:pb-0" style={{ minWidth: 'max-content' }}>
                    <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm min-w-[140px] sm:min-w-0">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 bg-[#1e3a5f]/10 rounded-xl flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-[#1e3a5f]" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-slate-900">18</p>
                          <p className="text-xs text-slate-500">Jours de congé</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm min-w-[140px] sm:min-w-0">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 bg-indigo-100 rounded-xl flex items-center justify-center">
                          <ClipboardList className="w-5 h-5 text-indigo-600" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-slate-900">3</p>
                          <p className="text-xs text-slate-500">Demandes en cours</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm min-w-[140px] sm:min-w-0">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 bg-amber-100 rounded-xl flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-amber-600" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-slate-900">5</p>
                          <p className="text-xs text-slate-500">À approuver</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm min-w-[140px] sm:min-w-0">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 bg-rose-100 rounded-xl flex items-center justify-center">
                          <Bell className="w-5 h-5 text-rose-600" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-slate-900">2</p>
                          <p className="text-xs text-slate-500">Notifications</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

            {/* Actions rapides */}
            <section className="glass-card-solid p-4 sm:p-6 rounded-xl">
              <SectionHeader
                title="Actions rapides"
                description="Accédez rapidement aux fonctionnalités courantes"
              />
              {/* Horizontal scroll on mobile, wrap grid on desktop */}
              <div className="-mx-4 sm:mx-0 px-4 sm:px-0 overflow-x-auto sm:overflow-x-visible scrollbar-hide">
                <div className="flex gap-2.5 sm:gap-4 py-2 min-w-max sm:min-w-0 sm:grid sm:grid-cols-4 md:grid-cols-8">
                  {quickActions.map((action) => (
                    <QuickActionCard
                      key={action.title}
                      title={action.title}
                      icon={action.icon}
                      href={action.href}
                      variant={action.variant}
                      badge={action.badge}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* Section Manager */}
            {hasRole("manager") && (
              <section className="glass-card-solid p-4 sm:p-6 rounded-xl">
                <SectionHeader
                  title="Espace Manager"
                  description="Gestion d'équipe et validations"
                  badge="Manager"
                />
                <div className="-mx-4 sm:mx-0 px-4 sm:px-0 overflow-x-auto sm:overflow-x-visible scrollbar-hide">
                  <div className="flex gap-2.5 sm:gap-4 py-2 min-w-max sm:min-w-0 sm:grid sm:grid-cols-3 md:grid-cols-6">
                    {managerActions.map((action) => (
                      <QuickActionCard
                        key={action.title}
                        title={action.title}
                        icon={action.icon}
                        href={action.href}
                        variant={action.variant}
                        badge={action.badge}
                      />
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Mes demandes */}
            <section className="glass-card-solid p-4 sm:p-6 rounded-xl">
              <SectionHeader
                title="Mes Demandes"
                description="Suivi de vos demandes en cours"
                action={{ label: "Voir tout", href: "/demandes" }}
              />
              <div className="-mx-4 sm:mx-0 px-4 sm:px-0 overflow-x-auto scrollbar-hide">
                <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pb-2 sm:pb-0" style={{ minWidth: 'max-content' }}>
                  {myRequests.map((request) => (
                    <RequestCard
                      key={request.id}
                      id={request.id}
                      type={request.type}
                      title={request.title}
                      date={request.date}
                      status={request.status}
                      icon={request.icon}
                      onView={() => console.log("View", request.id)}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* Approbations en attente (Manager) */}
            {hasRole("manager") && (
              <section className="glass-card-solid p-4 sm:p-6 rounded-xl">
                <SectionHeader
                  title="Approbations en attente"
                  description="Demandes nécessitant votre validation"
                  action={{ label: "Voir tout", href: "/management/validations" }}
                  badge={pendingApprovals.length}
                />
                <div className="-mx-4 sm:mx-0 px-4 sm:px-0 overflow-x-auto scrollbar-hide">
                  <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pb-2 sm:pb-0" style={{ minWidth: 'max-content' }}>
                    {pendingApprovals.map((approval) => (
                      <RequestCard
                        key={approval.id}
                        id={approval.id}
                        type={approval.type}
                        title={approval.title}
                        date={approval.date}
                        status={approval.status}
                        requester={approval.requester}
                        icon={approval.icon}
                        onApprove={() => console.log("Approve", approval.id)}
                        onView={() => console.log("View", approval.id)}
                      />
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Indicateurs clés */}
            <section className="glass-card-solid p-4 sm:p-6 rounded-xl">
              <SectionHeader
                title="Indicateurs clés"
                description="Vue d'ensemble des métriques RH"
                action={{ label: "Tableaux de bord", href: "/tableaux-bord" }}
              />
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {keyIndicators.map((indicator, index) => (
                  <StatCard
                    key={index}
                    label={indicator.label}
                    value={indicator.value}
                    icon={indicator.icon}
                    color={indicator.color}
                  />
                ))}
              </div>
            </section>
          </div>

          {/* ============================================
              Colonne latérale (4/12 colonnes) - Hidden on mobile, visible on xl
             ============================================ */}
          <div className="hidden xl:block col-span-4 space-y-5">
            
            {/* Profil utilisateur */}
            <section className="glass-card-solid p-5 rounded-xl">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a73] text-white rounded-xl flex items-center justify-center text-lg font-bold shadow-md">
                  {getUserInitials(user)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-900">
                    {user.firstName} {user.lastName}
                  </h3>
                  <p className="text-sm text-slate-500">{user.position || "Fonctionnaire"}</p>
                  {user.department && (
                    <p className="text-xs text-slate-400 mt-0.5 truncate">{user.department}</p>
                  )}
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1.5 mb-4">
                {selectedRoles.map((role) => (
                  <Badge key={role} variant="primary">
                    {role}
                  </Badge>
                ))}
                <Badge variant="success">Actif</Badge>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <a
                  href="/personnel/profil"
                  className="flex items-center justify-between text-sm text-[#1e3a5f] font-semibold hover:text-[#2a4a73] hover:underline"
                >
                  Voir mon profil complet
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </section>

            {/* Solde de congé */}
            <section className="glass-card-solid p-5 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-900">Solde de Congé</h3>
                <a href="/personnel/conges" className="text-xs text-[#1e3a5f] font-semibold hover:underline">
                  Détails
                </a>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-3xl font-bold text-[#1e3a5f]">18</p>
                  <p className="text-sm text-slate-500">jours disponibles</p>
                </div>
                <div className="w-14 h-14 bg-[#1e3a5f]/10 rounded-xl flex items-center justify-center">
                  <Calendar className="w-7 h-7 text-[#1e3a5f]" />
                </div>
              </div>

              <ProgressBar
                value={18}
                max={22}
                label="Congé Administratif - Utilisé: 4 jours"
                color="primary"
              />

              <a
                href="/fonctionnaire/conges/nouveau"
                className="btn-primary w-full justify-center mt-4"
              >
                <Calendar className="w-4 h-4" />
                Demander un congé
              </a>
            </section>

            {/* Raccourcis */}
            <section className="glass-card-solid p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-900">Mes Raccourcis</h3>
                <button className="text-xs text-[#1e3a5f] font-semibold hover:underline">
                  Modifier
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {shortcuts.map((shortcut) => {
                  const Icon = shortcut.icon;
                  return (
                    <a
                      key={shortcut.title}
                      href={shortcut.href}
                      className="flex flex-col items-center gap-2 p-4 bg-slate-50 rounded-lg 
                               hover:bg-[#1e3a5f]/5 hover:border-[#1e3a5f]/20 border border-transparent
                               transition-all group"
                    >
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center 
                                    shadow-sm group-hover:bg-[#1e3a5f]/10 group-hover:shadow-md transition-all">
                        <Icon className="w-5 h-5 text-slate-600 group-hover:text-[#1e3a5f]" />
                      </div>
                      <span className="text-xs font-medium text-slate-700 text-center group-hover:text-[#1e3a5f]">
                        {shortcut.title}
                      </span>
                    </a>
                  );
                })}
              </div>
            </section>

            {/* Activité récente */}
            <section className="glass-card-solid p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-900">Activité Récente</h3>
                <a href="#" className="text-xs text-[#1e3a5f] font-semibold hover:underline">
                  Voir tout
                </a>
              </div>

              <div className="space-y-3">
                {recentActivity.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <div
                      className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                        activity.type === "success"
                          ? "bg-emerald-500"
                          : activity.type === "warning"
                          ? "bg-amber-500"
                          : "bg-[#1e3a5f]"
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-700 leading-snug">{activity.text}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Footer - Mobile optimized */}
        <footer className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-slate-200 pb-6 sm:pb-0">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
              <img src="/logo.png" alt="MEF" className="h-7 sm:h-8 w-auto opacity-50" />
              <p className="text-xs sm:text-sm text-slate-500">
                © 2026 Ministère de l'Économie et des Finances
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm">
              <a href="/support" className="text-slate-500 active:text-[#1e3a5f] sm:hover:text-[#1e3a5f] transition-colors">
                Support
              </a>
              <a href="/faq" className="text-slate-500 active:text-[#1e3a5f] sm:hover:text-[#1e3a5f] transition-colors">
                FAQ
              </a>
              <a href="/guide" className="text-slate-500 active:text-[#1e3a5f] sm:hover:text-[#1e3a5f] transition-colors">
                Guide
              </a>
            </div>
          </div>
        </footer>
            </div>
          </main>
        </div>
      </div>

      <button
        onClick={() => setShowLoadingDemo(true)}
        className="fixed bottom-5 right-5 z-[70] bg-[#1e3a5f] text-white text-sm font-semibold px-4 py-3 rounded-full shadow-lg hover:shadow-xl hover:bg-[#152a45] transition-all"
      >
        Tester le chargement
      </button>
    </>
  );
}
