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
  // Pour la démo: anniversaire aujourd'hui (format MM-DD)
  birthDate: new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit' }).replace('/', '-'),
  // Pour la démo: évolution récente
  recentEvolution: {
    type: "promotion",
    date: "2026-02-15",
    description: "Promotion au grade de Chef de Division"
  },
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
