"use client";

import React, { useState, useMemo } from "react";
import { Header } from "@/components/layout/Header";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { getCurrentUser } from "@/lib/auth";
import { useRoles } from "@/context/RoleContext";
import { UserRole } from "@/types";
import {
  Users,
  User,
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
  ChevronDown,
} from "lucide-react";

interface Service {
  id: string;
  title: string;
  href: string;
  icon: React.ElementType;
  requiredRoles?: string[];
}

interface SubDomain {
  id: string;
  title: string;
  icon: React.ElementType;
  services: Service[];
}

interface Domain {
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
  subDomains: SubDomain[];
}

export default function EServicesPage() {
  const user = getCurrentUser();
  const { selectedRoles } = useRoles();
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSubDomains, setExpandedSubDomains] = useState<Set<string>>(
    new Set()
  );

  // Configuration des domaines avec sous-domaines et services
  const domains: Domain[] = [
    {
      id: "rh",
      title: "Développement & Ressources Humaines",
      description: "Gestion RH, formations et carrière",
      icon: Users,
      color: {
        light: "bg-purple-50 dark:bg-purple-950/30",
        dark: "bg-purple-600 dark:bg-purple-700",
        accent: "text-purple-600 dark:text-purple-400",
        iconBg: "bg-purple-100 dark:bg-purple-900/50",
      },
      subDomains: [
        {
          id: "donnees-agent",
          title: "Données de l'agent",
          icon: User,
          services: [
            {
              id: "consulter-fiche-agent",
              title: "Consulter ma fiche agent",
              href: "/rh/donnees-agent",
              icon: User,
            },
          ],
        },
        {
          id: "management",
          title: "Management",
          icon: Users,
          services: [
            {
              id: "mon-equipe",
              title: "Mon équipe",
              href: "/management/equipe",
              icon: Users,
            },
          ],
        },
        {
          id: "mon-espace",
          title: "Mon espace – Mes demandes",
          icon: Home,
          services: [
            {
              id: "mes-demandes-cours",
              title: "Mes demandes en cours",
              href: "/rh/mon-espace/demandes",
              icon: FileText,
            },
          ],
        },
        {
          id: "coordonnees-personnelles",
          title: "Coordonnées personnelles",
          icon: Phone,
          services: [
            {
              id: "modif-coordonnees-pro",
              title: "Modification des coordonnées professionnelles",
              href: "/rh/coordonnees/professionnelles",
              icon: Phone,
            },
            {
              id: "nouvelle-adresse",
              title: "Nouvelle adresse",
              href: "/rh/coordonnees/adresse",
              icon: Home,
            },
          ],
        },
        {
          id: "coordonnees-professionnelles",
          title: "Coordonnées professionnelles",
          icon: Briefcase,
          services: [
            {
              id: "creation-coordonnees-pro",
              title: "Création des coordonnées professionnelles",
              href: "/rh/coordonnees-pro/creation",
              icon: Briefcase,
            },
            {
              id: "modification-coordonnees-pro",
              title: "Modification des coordonnées professionnelles",
              href: "/rh/coordonnees-pro/modification",
              icon: Briefcase,
            },
          ],
        },
        {
          id: "coordonnees-bancaires",
          title: "Coordonnées bancaires",
          icon: DollarSign,
          services: [
            {
              id: "nouvelles-coordonnees-bancaires",
              title: "Nouvelles coordonnées bancaires",
              href: "/rh/bancaires/nouvelles",
              icon: DollarSign,
            },
          ],
        },
        {
          id: "conjoints-enfants",
          title: "Conjoints / Enfants",
          icon: Users,
          services: [
            {
              id: "declaration-divorce",
              title: "Déclaration de divorce",
              href: "/rh/famille/divorce",
              icon: FileText,
            },
            {
              id: "declaration-deces",
              title: "Déclaration d'un décès",
              href: "/rh/famille/deces",
              icon: FileText,
            },
            {
              id: "modification-conjoint",
              title: "Modification données conjoint",
              href: "/rh/famille/modification-conjoint",
              icon: FileText,
            },
            {
              id: "declaration-naissance",
              title: "Déclaration d'une naissance",
              href: "/rh/famille/naissance",
              icon: FileText,
            },
            {
              id: "modification-enfant",
              title: "Modification données d'un enfant",
              href: "/rh/famille/modification-enfant",
              icon: FileText,
            },
          ],
        },
        {
          id: "diplome",
          title: "Diplôme",
          icon: GraduationCap,
          services: [
            {
              id: "declaration-diplome",
              title: "Déclaration d'un nouveau diplôme",
              href: "/rh/diplomes/nouveau",
              icon: GraduationCap,
            },
          ],
        },
        {
          id: "conges",
          title: "Congés",
          icon: Calendar,
          services: [
            {
              id: "calendrier-equipe",
              title: "Calendrier de l'équipe",
              href: "/rh/conges/calendrier",
              icon: Calendar,
            },
            {
              id: "synthese-conges",
              title: "Synthèse de congés",
              href: "/rh/conges/synthese",
              icon: Calendar,
            },
            {
              id: "demande-conge",
              title: "Demande de congé / absence",
              href: "/rh/conges/nouveau",
              icon: Calendar,
            },
            {
              id: "reprise-conge",
              title: "Reprise de congé",
              href: "/rh/conges/reprise",
              icon: Calendar,
            },
          ],
        },
        {
          id: "attestations-arretes",
          title: "Attestations et arrêtés",
          icon: FileText,
          services: [
            {
              id: "demande-attestation",
              title: "Demande d'attestation",
              href: "/rh/documents/attestation",
              icon: FileText,
            },
            {
              id: "demande-arrete",
              title: "Demande d'arrêté",
              href: "/rh/documents/arrete",
              icon: FileText,
            },
          ],
        },
        {
          id: "concours-examens",
          title: "Concours et examens",
          icon: BookOpen,
          services: [
            {
              id: "demande-participation",
              title: "Demande de participation",
              href: "/rh/concours/participation",
              icon: BookOpen,
            },
            {
              id: "mes-candidatures",
              title: "Mes candidatures",
              href: "/rh/concours/candidatures",
              icon: BookOpen,
            },
          ],
        },
        {
          id: "heures-supplementaires",
          title: "Heures supplémentaires",
          icon: Clock,
          services: [
            {
              id: "saisir-heures-sup",
              title: "Saisir heures supplémentaires",
              href: "/rh/heures-sup/saisie",
              icon: Clock,
            },
            {
              id: "mes-heures-sup",
              title: "Mes heures supplémentaires",
              href: "/rh/heures-sup/consultation",
              icon: Clock,
            },
          ],
        },
        {
          id: "deplacement-rh",
          title: "Déplacement RH",
          icon: MapPin,
          services: [
            {
              id: "demande-deplacement-rh",
              title: "Demande de déplacement",
              href: "/rh/deplacements/nouveau",
              icon: MapPin,
            },
            {
              id: "mes-demandes-deplacement-rh",
              title: "Mes demandes de déplacement",
              href: "/rh/deplacements/mes-demandes",
              icon: MapPin,
            },
          ],
        },
      ],
    },

    {
      id: "formations",
      title: "Formations",
      description: "Développement des compétences et catalogue",
      icon: GraduationCap,
      color: {
        light: "bg-orange-50 dark:bg-orange-950/30",
        dark: "bg-orange-600 dark:bg-orange-700",
        accent: "text-orange-600 dark:text-orange-400",
        iconBg: "bg-orange-100 dark:bg-orange-900/50",
      },
      subDomains: [
        {
          id: "formations-besoins",
          title: "Expression des besoins",
          icon: FileText,
          services: [
            {
              id: "expression-besoin",
              title: "Expression du besoin en formation",
              href: "/formations/besoin",
              icon: GraduationCap,
            },
            {
              id: "demande-collective",
              title: "Demande de formation collective",
              href: "/formations/collective",
              icon: Users,
            },
          ],
        },
        {
          id: "formations-consultation",
          title: "Suivi des demandes",
          icon: Clock,
          services: [
            {
              id: "consultation-formations",
              title: "Consultation de mes demandes",
              href: "/formations/consultation",
              icon: GraduationCap,
            },
            {
              id: "historique-formations",
              title: "Historique des formations",
              href: "/formations/historique",
              icon: FileText,
            },
          ],
        },
      ],
    },

    {
      id: "patrimoine",
      title: "Patrimoine & Logistique",
      description: "Gestion des locaux, véhicules et achats",
      icon: Building2,
      color: {
        light: "bg-blue-50 dark:bg-blue-950/30",
        dark: "bg-blue-600 dark:bg-blue-700",
        accent: "text-blue-600 dark:text-blue-400",
        iconBg: "bg-blue-100 dark:bg-blue-900/50",
      },
      subDomains: [
        {
          id: "salles-reunion",
          title: "Salles de réunion",
          icon: Home,
          services: [
            {
              id: "reserver-salle",
              title: "Réserver une salle de réunion",
              href: "/patrimoine/salles-reunion/reserver",
              icon: Home,
            },
            {
              id: "situation-salles",
              title: "Situation des salles",
              href: "/patrimoine/salles-reunion/situation",
              icon: MapPin,
            },
            {
              id: "situation-reservations",
              title: "Situation des réservations",
              href: "/patrimoine/salles-reunion/reservations",
              icon: Calendar,
            },
            {
              id: "liste-salles",
              title: "Liste des salles",
              href: "/patrimoine/salles-reunion/liste",
              icon: FileText,
            },
          ],
        },
        {
          id: "salles-formation-idf",
          title: "Salles de formation IDF",
          icon: GraduationCap,
          services: [
            {
              id: "reserver-salle-formation",
              title: "Réserver une salle de formation IDF",
              href: "/patrimoine/salles-formation/reserver",
              icon: Home,
            },
            {
              id: "situation-salles-formation",
              title: "Situation des salles",
              href: "/patrimoine/salles-formation/situation",
              icon: MapPin,
            },
            {
              id: "situation-reservations-formation",
              title: "Situation des réservations",
              href: "/patrimoine/salles-formation/reservations",
              icon: Calendar,
            },
            {
              id: "liste-salles-formation",
              title: "Liste des salles",
              href: "/patrimoine/salles-formation/liste",
              icon: FileText,
            },
          ],
        },
        {
          id: "deplacements-vehicules",
          title: "Déplacements & Véhicules",
          icon: Car,
          services: [
            {
              id: "demande-deplacement",
              title: "Demande de déplacement",
              href: "/patrimoine/deplacements/nouveau",
              icon: MapPin,
            },
            {
              id: "mes-demandes-deplacement",
              title: "Mes demandes de déplacement",
              href: "/patrimoine/deplacements/mes-demandes",
              icon: Clock,
            },
            {
              id: "demande-vehicules",
              title: "Demande de véhicules",
              href: "/patrimoine/vehicules/demande",
              icon: Car,
            },
            {
              id: "situation-demandes-vehicules",
              title: "Situation des demandes",
              href: "/patrimoine/vehicules/situation",
              icon: MapPin,
            },
          ],
        },
        {
          id: "achats",
          title: "Achats",
          icon: ShoppingCart,
          services: [
            {
              id: "creer-demande-achat",
              title: "Créer une demande d'achat",
              href: "/patrimoine/achats/nouveau",
              icon: ShoppingCart,
            },
            {
              id: "gerer-demandes-achat",
              title: "Gérer mes demandes d'achat",
              href: "/patrimoine/achats/mes-demandes",
              icon: FileText,
            },
            {
              id: "consultation-recherche",
              title: "Consultation et recherche",
              href: "/patrimoine/achats/consultation",
              icon: Search,
            },
            {
              id: "mes-demandes-suivi",
              title: "Mes demandes avec suivi",
              href: "/patrimoine/achats/suivi",
              icon: Clock,
            },
          ],
        },
        {
          id: "fournitures",
          title: "Fournitures",
          icon: Package,
          services: [
            {
              id: "demande-fournitures",
              title: "Demande de fournitures",
              href: "/patrimoine/fournitures/demande",
              icon: Package,
            },
            {
              id: "mon-panier",
              title: "Mon panier",
              href: "/patrimoine/fournitures/panier",
              icon: ShoppingCart,
            },
            {
              id: "ma-consommation",
              title: "Ma consommation",
              href: "/patrimoine/fournitures/consommation",
              icon: TrendingUp,
            },
          ],
        },
        {
          id: "prestations",
          title: "Prestations",
          icon: Briefcase,
          services: [
            {
              id: "mes-demandes-prestation",
              title: "Mes demandes de prestation",
              href: "/patrimoine/prestations/mes-demandes",
              icon: Briefcase,
            },
          ],
        },
      ],
    },

    {
      id: "budgetaire",
      title: "Budgétaire",
      description: "Gestion des finances et budgets",
      icon: DollarSign,
      color: {
        light: "bg-green-50 dark:bg-green-950/30",
        dark: "bg-green-600 dark:bg-green-700",
        accent: "text-green-600 dark:text-green-400",
        iconBg: "bg-green-100 dark:bg-green-900/50",
      },
      subDomains: [
        {
          id: "ordres-recette",
          title: "Ordres de Recette",
          icon: DollarSign,
          services: [
            {
              id: "creation-ordres-recette",
              title: "Création et édition des ordres de recette",
              href: "/budgetaire/ordres-recette/nouveau",
              icon: DollarSign,
              requiredRoles: ["gestionnaire"],
            },
            {
              id: "recherche-ordres-recette",
              title: "Recherche des ordres de recette",
              href: "/budgetaire/ordres-recette/recherche",
              icon: Search,
            },
          ],
        },
        {
          id: "certificats-annulation",
          title: "Certificats d'annulation",
          icon: FileText,
          services: [
            {
              id: "creation-certificats",
              title: "Création et édition des certificats d'annulation",
              href: "/budgetaire/certificats/nouveau",
              icon: FileText,
              requiredRoles: ["gestionnaire"],
            },
            {
              id: "recherche-certificats",
              title: "Recherche des certificats d'annulation",
              href: "/budgetaire/certificats/recherche",
              icon: Search,
            },
          ],
        },
        {
          id: "regie",
          title: "Régie",
          icon: DollarSign,
          services: [
            {
              id: "creation-depenses",
              title: "Création de dépenses",
              href: "/budgetaire/regie/depenses",
              icon: DollarSign,
              requiredRoles: ["gestionnaire"],
            },
          ],
        },
      ],
    },

    {
      id: "juridique",
      title: "Juridique",
      description: "Textes juridiques et réglementation",
      icon: Scale,
      color: {
        light: "bg-indigo-50 dark:bg-indigo-950/30",
        dark: "bg-indigo-600 dark:bg-indigo-700",
        accent: "text-indigo-600 dark:text-indigo-400",
        iconBg: "bg-indigo-100 dark:bg-indigo-900/50",
      },
      subDomains: [
        {
          id: "textes-juridiques",
          title: "Textes Juridiques",
          icon: FileText,
          services: [
            {
              id: "textes-juridiques-reglementaires",
              title: "Textes Juridiques et Réglementaires",
              href: "/juridique/textes/consultation",
              icon: FileText,
            },
            {
              id: "recherche-texte-juridique",
              title: "Recherche texte juridique",
              href: "/juridique/textes/recherche",
              icon: Search,
            },
          ],
        },
        {
          id: "guide-recherche",
          title: "Guide de recherche",
          icon: BookOpen,
          services: [
            {
              id: "guide-recherche-simple",
              title: "Guide de recherche simple",
              href: "/juridique/guides/simple",
              icon: BookOpen,
            },
            {
              id: "guide-recherche-detaillee",
              title: "Guide de recherche détaillée",
              href: "/juridique/guides/detaillee",
              icon: BookOpen,
            },
          ],
        },
      ],
    },

    {
      id: "communication",
      title: "Communication & Collaboration",
      description: "Échanges, annuaire et visites",
      icon: MessageSquare,
      color: {
        light: "bg-cyan-50 dark:bg-cyan-950/30",
        dark: "bg-cyan-600 dark:bg-cyan-700",
        accent: "text-cyan-600 dark:text-cyan-400",
        iconBg: "bg-cyan-100 dark:bg-cyan-900/50",
      },
      subDomains: [
        {
          id: "annuaire",
          title: "Annuaire",
          icon: Phone,
          services: [
            {
              id: "consultation-annuaire",
              title: "Consultation Annuaire",
              href: "/communication/annuaire/consultation",
              icon: Phone,
            },
          ],
        },
        {
          id: "rendez-vous",
          title: "Rendez-vous",
          icon: Calendar,
          services: [
            {
              id: "creer-rendez-vous",
              title: "Créer un rendez-vous",
              href: "/communication/rendez-vous/nouveau",
              icon: Calendar,
            },
            {
              id: "mes-rendez-vous",
              title: "Mes rendez-vous",
              href: "/communication/rendez-vous/mes-rendez-vous",
              icon: Calendar,
            },
          ],
        },
        {
          id: "visites",
          title: "Visites",
          icon: MapPin,
          services: [
            {
              id: "creer-visite-sans-rv",
              title: "Créer une visite sans RV",
              href: "/communication/visites/nouvelle",
              icon: MapPin,
            },
            {
              id: "enregistrer-visite-avec-rv",
              title: "Enregistrer une visite avec RV",
              href: "/communication/visites/avec-rv",
              icon: MapPin,
            },
          ],
        },
        {
          id: "administration-communication",
          title: "Administration",
          icon: Settings,
          services: [
            {
              id: "creer-visite-admin",
              title: "Créer une visite sans RV",
              href: "/communication/administration/visite",
              icon: MapPin,
            },
            {
              id: "organigramme",
              title: "Organigramme de ma direction",
              href: "/communication/administration/organigramme",
              icon: Building2,
            },
          ],
        },
      ],
    },
  ];

  // Filtrer les services selon les habilitations
  const filterServicesByRole = (services: Service[]) => {
    return services.filter((service) => {
      if (!service.requiredRoles || service.requiredRoles.length === 0) {
        return true;
      }
      return service.requiredRoles.some((role) =>
        selectedRoles.includes(role as UserRole)
      );
    });
  };

  // Filtrer les domaines selon la recherche
  const filteredDomains = useMemo(() => {
    return domains
      .map((domain: Domain) => {
        const filteredSubDomains = domain.subDomains
          .map((subDomain: SubDomain) => {
            const filteredServices = filterServicesByRole(
              subDomain.services
            ).filter((service: Service) =>
              searchQuery === ""
                ? true
                : service.title
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase())
            );

            return {
              ...subDomain,
              services: filteredServices,
            };
          })
          .filter((subDomain: SubDomain) => subDomain.services.length > 0);

        return {
          ...domain,
          subDomains: filteredSubDomains,
        };
      })
      .filter((domain: Domain) => domain.subDomains.length > 0);
  }, [selectedRoles, searchQuery, domains]);

  // Statistiques
  const totalServices = filteredDomains.reduce(
    (acc: number, domain: Domain) =>
      acc +
      domain.subDomains.reduce((acc2: number, sub: SubDomain) => acc2 + sub.services.length, 0),
    0
  );

  const toggleSubDomain = (subDomainId: string) => {
    const newExpanded = new Set(expandedSubDomains);
    if (newExpanded.has(subDomainId)) {
      newExpanded.delete(subDomainId);
    } else {
      newExpanded.add(subDomainId);
    }
    setExpandedSubDomains(newExpanded);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col lg:flex-row">
      <Sidebar userRoles={selectedRoles} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Conteneur fixe de l'en-tête et de la navigation */}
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
                    Catalogue des Services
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
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {filteredDomains.length}
                    </span>{" "}
                    domaines
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-amber-400 dark:bg-amber-500 rounded-full"></div>
                  <span className="text-slate-600 dark:text-slate-400">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {totalServices}
                    </span>{" "}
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
                  Aucun service ne correspond à votre recherche "{searchQuery}". Essayez
                  avec d'autres mots-clés.
                </p>
              </div>
            )}

            {/* Grille des domaines */}
            <div className="grid grid-cols-1 gap-6">
              {filteredDomains.map((domain: Domain) => {
                const DomainIcon = domain.icon;

                return (
                  <div
                    key={domain.id}
                    className={`${domain.color.light} rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-md transition-all group`}
                  >
                    {/* En-tête du domaine */}
                    <div className={`${domain.color.dark} px-6 py-4 rounded-t-2xl`}>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
                          <DomainIcon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h2 className="text-2xl font-bold text-white mb-1">
                            {domain.title}
                          </h2>
                          <p className="text-white/80 text-sm">
                            {domain.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Sous-domaines et services */}
                    <div className="p-4 space-y-4">
                      {domain.subDomains.map((subDomain: SubDomain) => {
                        const SubDomainIcon = subDomain.icon;
                        const isExpanded = expandedSubDomains.has(subDomain.id);

                        return (
                          <div key={subDomain.id} className="space-y-2">
                            {/* En-tête sous-domaine */}
                            <button
                              onClick={() => toggleSubDomain(subDomain.id)}
                              className="w-full flex items-center gap-3 px-4 py-3 bg-white dark:bg-slate-800 rounded-xl hover:bg-white/80 dark:hover:bg-slate-700 transition-all border border-slate-100 dark:border-slate-700 group/subdomain"
                            >
                              <div
                                className={`${domain.color.iconBg} w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0`}
                              >
                                <SubDomainIcon
                                  className={`w-4 h-4 ${domain.color.accent}`}
                                />
                              </div>
                              <span className="flex-1 text-left text-sm font-semibold text-slate-900 dark:text-slate-100">
                                {subDomain.title}
                              </span>
                              <ChevronDown
                                className={`w-4 h-4 text-slate-400 dark:text-slate-500 transition-transform duration-200 ${
                                  isExpanded ? "rotate-180" : ""
                                }`}
                              />
                            </button>

                            {/* Services du sous-domaine */}
                            {isExpanded && (
                              <div className="ml-4 space-y-2 border-l-2 border-slate-200 dark:border-slate-700 pl-4">
                                {subDomain.services.map((service: Service) => {
                                  const ServiceIcon = service.icon;

                                  return (
                                    <a
                                      key={service.id}
                                      href={service.href}
                                      className="bg-white dark:bg-slate-800 rounded-lg px-4 py-3 flex items-center gap-3 hover:bg-white/80 dark:hover:bg-slate-700 hover:shadow-sm transition-all group/item border border-slate-100 dark:border-slate-700"
                                    >
                                      <div
                                        className={`${domain.color.iconBg} w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0`}
                                      >
                                        <ServiceIcon
                                          className={`w-3.5 h-3.5 ${domain.color.accent}`}
                                        />
                                      </div>
                                      <span className="flex-1 text-sm font-medium text-slate-700 dark:text-slate-300 group-hover/item:text-slate-900 dark:group-hover/item:text-slate-100">
                                        {service.title}
                                      </span>
                                      <ArrowRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover/item:text-slate-600 dark:group-hover/item:text-slate-400 opacity-0 group-hover/item:opacity-100 transition-all transform group-hover/item:translate-x-1" />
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
                      services peuvent être réservés aux gestionnaires.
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
