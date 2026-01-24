import { User } from "@/types";

// Utilisateur de démonstration (sera remplacé par une vraie authentification)
export const MOCK_USER: User = {
  id: "1",
  firstName: "Houssam",
  lastName: "Haraf",
  email: "h.haraf@bcskills.com",
  role: ["fonctionnaire", "manager"],
  department: "Direction des Ressources Humaines",
  position: "Chef de Division",
  matricule: "MEF-2024-00145",
  avatar: undefined,
};

// Fonction pour obtenir l'utilisateur actuel
export function getCurrentUser(): User {
  return MOCK_USER;
}

// Fonction pour vérifier si l'utilisateur a un rôle spécifique
export function hasRole(user: User, role: string): boolean {
  return user.role.includes(role as any);
}

// Fonction pour obtenir les initiales de l'utilisateur
export function getUserInitials(user: User): string {
  return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
}

// Fonction pour obtenir le nom complet
export function getFullName(user: User): string {
  return `${user.firstName} ${user.lastName}`;
}
