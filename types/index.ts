/*
----------------------------------------------------
Projet : Portail GISR – Refonte
Auteur : Equipe Front-End BC Skills Group
Dernière modification : 23/01/2026
Description : Définitions TypeScript centralisées pour les types métiers et interfaces utilisateur.
----------------------------------------------------
*/

// Types pour la gestion des rôles utilisateurs avec mapping SAP ECC.
export type UserRole = "fonctionnaire" | "manager" | "gestionnaire";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole[];
  department?: string;
  position?: string;
  matricule?: string;
  avatar?: string;
  /** Date d'anniversaire au format MM-DD (ex: "03-09" pour 9 mars) */
  birthDate?: string;
  /** Évolution récente (promotion, avancement de grade, etc.) */
  recentEvolution?: {
    type: "promotion" | "avancement" | "nomination";
    date: string;
    description?: string;
  };
}

// Types pour les services
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
  category: string;
  requiredRoles: UserRole[];
  badge?: number;
}

// Types pour les actions rapides
export interface QuickAction {
  id: string;
  title: string;
  description?: string;
  icon: string;
  href: string;
  variant?: "default" | "primary" | "secondary" | "success" | "warning";
  badge?: number;
}

// Types pour les notifications
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "success" | "error";
  date: Date;
  read: boolean;
  href?: string;
}

// Types pour les demandes
export type RequestStatus = "en-attente" | "en-cours" | "approuvee" | "rejetee" | "brouillon";

export interface Request {
  id: string;
  type: "conge" | "formation" | "materiel" | "document" | "autre";
  title: string;
  description?: string;
  status: RequestStatus;
  createdAt: Date;
  updatedAt?: Date;
  requester?: string;
  approver?: string;
}

// Types pour les catégories de services
export type ServiceCategory =
  | "fonctionnaire"
  | "management"
  | "rh"
  | "logistique"
  | "imprimerie"
  | "juridique"
  | "achats"
  | "indicateurs";

export interface ServiceGroup {
  id: string;
  title: string;
  description?: string;
  category: ServiceCategory;
  color: string;
  services: Service[];
}

// Types pour les indicateurs
export interface KPIIndicator {
  id: string;
  label: string;
  value: string | number;
  previousValue?: string | number;
  trend?: "up" | "down" | "stable";
  unit?: string;
  color?: string;
}

// Types pour les éléments de navigation
export interface NavItem {
  label: string;
  href: string;
  icon: string;
  roles?: UserRole[];
  badge?: number;
  children?: NavSubItem[];
}

export interface NavSubItem {
  label: string;
  href: string;
  description?: string;
  icon?: string;
}
