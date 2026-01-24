import { Service, ServiceGroup, UserRole } from "@/types";

// Définition de tous les services du portail
export const ALL_SERVICES: Service[] = [
  // Services Fonctionnaire
  {
    id: "mon-profil",
    title: "Mon profil",
    description: "Consulter et modifier mes informations personnelles",
    icon: "User",
    href: "/fonctionnaire/profil",
    category: "fonctionnaire",
    requiredRoles: ["fonctionnaire", "manager", "gestionnaire"],
  },
  {
    id: "demander-conge",
    title: "Demander un congé",
    description: "Soumettre une demande de congé",
    icon: "Calendar",
    href: "/fonctionnaire/conges/nouveau",
    category: "fonctionnaire",
    requiredRoles: ["fonctionnaire", "manager", "gestionnaire"],
  },
  {
    id: "mes-absences",
    title: "Mes absences",
    description: "Consulter l'historique de mes absences",
    icon: "CalendarCheck",
    href: "/fonctionnaire/absences",
    category: "fonctionnaire",
    requiredRoles: ["fonctionnaire", "manager", "gestionnaire"],
  },
  {
    id: "mes-formations",
    title: "Mes formations",
    description: "Voir mes formations suivies et planifiées",
    icon: "GraduationCap",
    href: "/fonctionnaire/formations",
    category: "fonctionnaire",
    requiredRoles: ["fonctionnaire", "manager", "gestionnaire"],
  },
  {
    id: "demander-formation",
    title: "Demander une formation",
    description: "Soumettre une demande de formation",
    icon: "BookOpen",
    href: "/fonctionnaire/formations/nouveau",
    category: "fonctionnaire",
    requiredRoles: ["fonctionnaire", "manager", "gestionnaire"],
  },
  {
    id: "mes-documents",
    title: "Mes documents",
    description: "Accéder aux documents administratifs",
    icon: "FileText",
    href: "/fonctionnaire/documents",
    category: "fonctionnaire",
    requiredRoles: ["fonctionnaire", "manager", "gestionnaire"],
  },
  {
    id: "mes-demandes",
    title: "Mes demandes",
    description: "Suivre mes demandes en cours",
    icon: "ClipboardList",
    href: "/fonctionnaire/demandes",
    category: "fonctionnaire",
    requiredRoles: ["fonctionnaire", "manager", "gestionnaire"],
    badge: 3,
  },
  {
    id: "help-desk",
    title: "Support technique",
    description: "Assistance et support utilisateur",
    icon: "HelpCircle",
    href: "/support",
    category: "fonctionnaire",
    requiredRoles: ["fonctionnaire", "manager", "gestionnaire"],
  },

  // Services Management
  {
    id: "mon-equipe",
    title: "Mon équipe",
    description: "Gérer les membres de mon équipe",
    icon: "Users",
    href: "/management/equipe",
    category: "management",
    requiredRoles: ["manager"],
  },
  {
    id: "organigramme",
    title: "Organigramme",
    description: "Visualiser la structure organisationnelle",
    icon: "Building2",
    href: "/management/organigramme",
    category: "management",
    requiredRoles: ["manager"],
  },
  {
    id: "approuver-conges",
    title: "Approuver congés",
    description: "Valider les demandes de congés",
    icon: "CheckSquare",
    href: "/management/conges/approuver",
    category: "management",
    requiredRoles: ["manager"],
    badge: 5,
  },
  {
    id: "approuver-formations",
    title: "Approuver formations",
    description: "Valider les demandes de formation",
    icon: "GraduationCap",
    href: "/management/formations/approuver",
    category: "management",
    requiredRoles: ["manager"],
    badge: 3,
  },
  {
    id: "suivi-absences",
    title: "Suivi absences",
    description: "Tableau de bord des absences équipe",
    icon: "BarChart3",
    href: "/management/absences/suivi",
    category: "management",
    requiredRoles: ["manager"],
  },
  {
    id: "objectifs",
    title: "Objectifs équipe",
    description: "Gestion des objectifs et KPIs",
    icon: "Target",
    href: "/management/objectifs",
    category: "management",
    requiredRoles: ["manager"],
  },

  // Services RH
  {
    id: "gestion-personnel",
    title: "Gestion du personnel",
    description: "Administration des dossiers agents",
    icon: "Users",
    href: "/rh/personnel",
    category: "rh",
    requiredRoles: ["gestionnaire"],
  },
  {
    id: "recrutement",
    title: "Recrutement",
    description: "Gestion des postes et candidatures",
    icon: "UserPlus",
    href: "/rh/recrutement",
    category: "rh",
    requiredRoles: ["gestionnaire"],
  },
  {
    id: "plan-formation",
    title: "Plan de formation",
    description: "Planification des formations",
    icon: "BookMarked",
    href: "/rh/formations",
    category: "rh",
    requiredRoles: ["gestionnaire"],
  },
  {
    id: "carrieres",
    title: "Gestion des carrières",
    description: "Évolution et promotion",
    icon: "TrendingUp",
    href: "/rh/carrieres",
    category: "rh",
    requiredRoles: ["gestionnaire"],
  },
  {
    id: "paie",
    title: "Traitement paie",
    description: "Gestion de la paie",
    icon: "Wallet",
    href: "/rh/paie",
    category: "rh",
    requiredRoles: ["gestionnaire"],
  },
];

// Groupes de services par catégorie
export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "espace-personnel",
    title: "Espace Personnel",
    description: "Gérer mon profil et mes demandes",
    category: "fonctionnaire",
    color: "primary",
    services: ALL_SERVICES.filter((s) => s.category === "fonctionnaire"),
  },
  {
    id: "management",
    title: "Management",
    description: "Gestion d'équipe et validations",
    category: "management",
    color: "secondary",
    services: ALL_SERVICES.filter((s) => s.category === "management"),
  },
  {
    id: "ressources-humaines",
    title: "Ressources Humaines",
    description: "Administration RH",
    category: "rh",
    color: "accent",
    services: ALL_SERVICES.filter((s) => s.category === "rh"),
  },
];

// Fonction pour filtrer les services selon les rôles
export function getServicesForRoles(
  roles: UserRole[],
  category?: string
): Service[] {
  return ALL_SERVICES.filter((service) => {
    const hasRequiredRole = service.requiredRoles.some((role) =>
      roles.includes(role)
    );
    const matchesCategory = category ? service.category === category : true;
    return hasRequiredRole && matchesCategory;
  });
}

// Fonction pour obtenir un service par ID
export function getServiceById(id: string): Service | undefined {
  return ALL_SERVICES.find((s) => s.id === id);
}
