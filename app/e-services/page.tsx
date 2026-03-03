"use client";

import React, { useState, useMemo } from "react";
import { Header } from "@/components/layout/Header";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { getCurrentUser } from "@/lib/auth";
import { useRoles } from "@/context/RoleContext";
import {
  Users,
  Calendar,
  GraduationCap,
  FileText,
  Package,
  Car,
  Printer,
  DollarSign,
  MessageSquare,
  BookOpen,
  Settings,
  Search,
  Clock,
  MapPin,
  Briefcase,
  TrendingUp,
  ShoppingCart,
  HelpCircle,
  Phone,
  UserPlus,
  Scale,
  FileSearch,
  Building2,
  Shield,
  Home,
  ArrowRight,
} from "lucide-react";

interface Service {
  id: string;
  title: string;
  href: string;
  icon: React.ElementType;
  requiredRoles?: string[];
}

interface ServiceDomain {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: {
    light: string;
    dark: string;
    accent: string;
    iconBg: string;
  };
  services: Service[];
}

export default function EServicesPage() {
  const user = getCurrentUser();
  const { selectedRoles, hasRole } = useRoles();
  const [searchQuery, setSearchQuery] = useState("");

  // Configuration des domaines de services
  const serviceDomains: ServiceDomain[] = [
    {
      id: "rh",
      title: "Ressources Humaines",
      description: "Gestion RH & carrières",
      icon: Users,
      color: {
        light: "bg-blue-50 dark:bg-blue-950/30",
        dark: "bg-blue-600 dark:bg-blue-700",
        accent: "text-blue-600 dark:text-blue-400",
        iconBg: "bg-blue-100 dark:bg-blue-900/50",
      },
      services: [
        { id: "conge", title: "Demande de congé", href: "/personnel/conges/nouveau", icon: Calendar },
        { id: "absence", title: "Demande d'absence", href: "/personnel/absences/nouveau", icon: Clock },
        { id: "attestation", title: "Demande attestation", href: "/personnel/documents/attestation", icon: FileText },
        { id: "arrete", title: "Demande arrêté", href: "/personnel/documents/arrete", icon: FileText },
        { id: "heures-sup", title: "Saisie heures supplémentaires", href: "/personnel/heures-sup", icon: Clock },
        { id: "salaires", title: "Consultation salaires", href: "/personnel/salaires", icon: DollarSign },
        { id: "eap", title: "Demande participation EAP", href: "/personnel/eap", icon: TrendingUp },
        { id: "avancement", title: "Simulation avancement", href: "/personnel/carriere/simulation", icon: TrendingUp },
      ],
    },
    {
      id: "formation",
      title: "Développement & Mobilité",
      description: "Formation & évolution",
      icon: GraduationCap,
      color: {
        light: "bg-purple-50 dark:bg-purple-950/30",
        dark: "bg-purple-600 dark:bg-purple-700",
        accent: "text-purple-600 dark:text-purple-400",
        iconBg: "bg-purple-100 dark:bg-purple-900/50",
      },
      services: [
        { id: "besoin-formation", title: "Expression besoin formation", href: "/personnel/formations/besoin", icon: GraduationCap },
        { id: "deplacement", title: "Demande déplacement", href: "/personnel/deplacements/nouveau", icon: MapPin },
        { id: "consultation-depl", title: "Consultation déplacements", href: "/personnel/deplacements", icon: MapPin },
        { id: "mobilite", title: "Mobilité interne", href: "/personnel/mobilite", icon: Briefcase },
        { id: "nomination", title: "Nomination régionale", href: "/personnel/nomination", icon: UserPlus },
      ],
    },
    {
      id: "logistique",
      title: "Logistique & Patrimoine",
      description: "Équipements & services",
      icon: Package,
      color: {
        light: "bg-orange-50 dark:bg-orange-950/30",
        dark: "bg-orange-600 dark:bg-orange-700",
        accent: "text-orange-600 dark:text-orange-400",
        iconBg: "bg-orange-100 dark:bg-orange-900/50",
      },
      services: [
        { id: "salle", title: "Réservation salle", href: "/logistique/salles", icon: Home },
        { id: "vehicule", title: "Demande véhicule", href: "/logistique/vehicules", icon: Car },
        { id: "fournitures", title: "Demande fournitures", href: "/logistique/fournitures", icon: Package },
        { id: "achat", title: "Demande d'achat", href: "/logistique/achats", icon: ShoppingCart },
        { id: "imprimerie", title: "Demande production imprimerie", href: "/logistique/imprimerie", icon: Printer },
        { id: "helpdesk", title: "Helpdesk", href: "/support", icon: HelpCircle },
      ],
    },
    {
      id: "budget",
      title: "Gestion Budgétaire",
      description: "Budget & finances",
      icon: DollarSign,
      color: {
        light: "bg-green-50 dark:bg-green-950/30",
        dark: "bg-green-600 dark:bg-green-700",
        accent: "text-green-600 dark:text-green-400",
        iconBg: "bg-green-100 dark:bg-green-900/50",
      },
      services: [
        { id: "recette", title: "Création ordre de recette", href: "/budget/recettes/nouveau", icon: DollarSign, requiredRoles: ["gestionnaire"] },
        { id: "depense", title: "Création dépense", href: "/budget/depenses/nouveau", icon: DollarSign, requiredRoles: ["gestionnaire", "manager"] },
        { id: "paiement", title: "Ordre de paiement", href: "/budget/paiements", icon: DollarSign, requiredRoles: ["gestionnaire"] },
        { id: "avance", title: "Gestion avance", href: "/budget/avances", icon: DollarSign, requiredRoles: ["gestionnaire"] },
        { id: "regie", title: "Gestion régie", href: "/budget/regies", icon: DollarSign, requiredRoles: ["gestionnaire"] },
      ],
    },
    {
      id: "communication",
      title: "Communication & Collaboration",
      description: "Échanges & annuaire",
      icon: MessageSquare,
      color: {
        light: "bg-cyan-50 dark:bg-cyan-950/30",
        dark: "bg-cyan-600 dark:bg-cyan-700",
        accent: "text-cyan-600 dark:text-cyan-400",
        iconBg: "bg-cyan-100 dark:bg-cyan-900/50",
      },
      services: [
        { id: "rendez-vous", title: "Création rendez-vous", href: "/communication/rendez-vous", icon: Calendar },
        { id: "visite", title: "Création visite", href: "/communication/visites", icon: MapPin },
        { id: "annuaire", title: "Consultation annuaire", href: "/communication/annuaire", icon: Phone },
        { id: "comm-interne", title: "Communication interne", href: "/communication/interne", icon: MessageSquare },
      ],
    },
    {
      id: "juridique",
      title: "Juridique",
      description: "Textes & projets juridiques",
      icon: Scale,
      color: {
        light: "bg-indigo-50 dark:bg-indigo-950/30",
        dark: "bg-indigo-600 dark:bg-indigo-700",
        accent: "text-indigo-600 dark:text-indigo-400",
        iconBg: "bg-indigo-100 dark:bg-indigo-900/50",
      },
      services: [
        { id: "recherche-textes", title: "Recherche textes juridiques", href: "/juridique/textes", icon: FileSearch },
        { id: "projet-juridique", title: "Création projet juridique", href: "/juridique/projets/nouveau", icon: BookOpen, requiredRoles: ["gestionnaire"] },
      ],
    },
    {
      id: "administration",
      title: "Administration & Paramétrage",
      description: "Configuration système",
      icon: Settings,
      color: {
        light: "bg-slate-50 dark:bg-slate-800/30",
        dark: "bg-slate-600 dark:bg-slate-700",
        accent: "text-slate-600 dark:text-slate-400",
        iconBg: "bg-slate-100 dark:bg-slate-800/50",
      },
      services: [
        { id: "users", title: "Gestion utilisateurs", href: "/admin/users", icon: Users, requiredRoles: ["gestionnaire"] },
        { id: "habilitations", title: "Gestion habilitations", href: "/admin/habilitations", icon: Shield, requiredRoles: ["gestionnaire"] },
        { id: "param-eap", title: "Paramétrage EAP", href: "/admin/eap", icon: Settings, requiredRoles: ["gestionnaire"] },
        { id: "param-formation", title: "Paramétrage formation", href: "/admin/formation", icon: GraduationCap, requiredRoles: ["gestionnaire"] },
      ],
    },
  ];

  // Filtrer les services selon les habilitations
  const filterServicesByRole = (services: Service[]) => {
    return services.filter((service) => {
      if (!service.requiredRoles || service.requiredRoles.length === 0) {
        return true;
      }
      return service.requiredRoles.some((role) => selectedRoles.includes(role as any));
    });
  };

  // Filtrer les domaines selon les habilitations et la recherche
  const filteredDomains = useMemo(() => {
    return serviceDomains
      .map((domain) => {
        const filteredServices = filterServicesByRole(domain.services).filter((service) =>
          searchQuery === ""
            ? true
            : service.title.toLowerCase().includes(searchQuery.toLowerCase())
        );

        return {
          ...domain,
          services: filteredServices,
        };
      })
      .filter((domain) => domain.services.length > 0);
  }, [selectedRoles, searchQuery]);

  // Statistiques
  const totalServices = filteredDomains.reduce(
    (acc, domain) => acc + domain.services.length,
    0
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col lg:flex-row">
      <Sidebar userRoles={selectedRoles} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky Header + Navigation Container */}
        <div className="sticky top-0 z-50 bg-white dark:bg-slate-900">
          <Header user={user} />
          <Navigation userRoles={selectedRoles} />
        </div>

        <main className="flex-1 overflow-y-auto scrollbar-thin px-4 sm:px-5 lg:px-8 py-5 sm:py-6 lg:py-8">
          <div className="max-w-[1600px] mx-auto w-full">
            {/* En-tête de la page */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a73] dark:from-[#0f1f3f] dark:to-[#1a2a4a] rounded-xl flex items-center justify-center">
                  <Search className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                    Mes e-Services
                  </h1>
                  <p className="text-slate-500 dark:text-slate-400 mt-1">
                    Catalogue transversal de tous les services du portail
                  </p>
                </div>
              </div>

              {/* Barre de recherche */}
              <div className="mt-6 relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="w-5 h-5 text-slate-400 dark:text-slate-500" />
                </div>
                <input
                  type="text"
                  placeholder="Rechercher un service..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f] dark:focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
                  >
                    <span className="text-sm font-medium">Effacer</span>
                  </button>
                )}
              </div>

              {/* Statistiques */}
              <div className="mt-4 flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#1e3a5f] dark:bg-blue-500 rounded-full"></div>
                  <span className="text-slate-600 dark:text-slate-400">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">{filteredDomains.length}</span>{" "}
                    domaines
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-amber-400 dark:bg-amber-500 rounded-full"></div>
                  <span className="text-slate-600 dark:text-slate-400">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">{totalServices}</span>{" "}
                    services disponibles
                  </span>
                </div>
              </div>
            </div>

            {/* Message si aucun résultat */}
            {filteredDomains.length === 0 && (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-10 h-10 text-slate-400 dark:text-slate-500" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  Aucun service trouvé
                </h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  Aucun service ne correspond à votre recherche "{searchQuery}". Essayez avec
                  d'autres mots-clés.
                </p>
              </div>
            )}

            {/* Grille des domaines de services */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredDomains.map((domain) => {
                const DomainIcon = domain.icon;
                const isAdminDomain = domain.id === "administration";

                return (
                  <div
                    key={domain.id}
                    className={`${domain.color.light} rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-md transition-all overflow-hidden group`}
                  >
                    {/* En-tête du domaine */}
                    <div className={`${domain.color.dark} px-6 py-4`}>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
                          <DomainIcon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h2 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
                            {domain.title}
                            {isAdminDomain && (
                              <span className="text-xs font-medium bg-white/20 px-2 py-0.5 rounded">
                                Gestionnaires
                              </span>
                            )}
                          </h2>
                          <p className="text-white/80 text-sm">
                            {domain.description}
                          </p>
                        </div>
                        <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">
                            {domain.services.length}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Liste des services */}
                    <div className="p-4">
                      <div className="grid gap-2">
                        {domain.services.map((service) => {
                          const ServiceIcon = service.icon;
                          return (
                            <a
                              key={service.id}
                              href={service.href}
                              className="bg-white dark:bg-slate-800 rounded-xl px-4 py-3.5 flex items-center gap-3 hover:bg-white/80 dark:hover:bg-slate-700 hover:shadow-sm transition-all group/item border border-slate-100 dark:border-slate-700"
                            >
                              <div className={`${domain.color.iconBg} w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0`}>
                                <ServiceIcon className={`w-4 h-4 ${domain.color.accent}`} />
                              </div>
                              <span className="flex-1 text-sm font-medium text-slate-700 dark:text-slate-300 group-hover/item:text-slate-900 dark:group-hover/item:text-slate-100">
                                {service.title}
                              </span>
                              <ArrowRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover/item:text-slate-600 dark:group-hover/item:text-slate-400 opacity-0 group-hover/item:opacity-100 transition-all transform group-hover/item:translate-x-1" />
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Note informative */}
            {filteredDomains.length > 0 && (
              <div className="mt-8 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
                <div className="flex gap-3">
                  <div className="w-5 h-5 bg-blue-500 dark:bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">i</span>
                  </div>
                  <div className="flex-1 text-sm text-blue-900 dark:text-blue-300">
                    <p className="font-medium mb-1">Affichage personnalisé</p>
                    <p className="text-blue-700 dark:text-blue-400">
                      Les services affichés sont filtrés selon vos habilitations. Certains
                      services peuvent être réservés aux gestionnaires ou managers.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
