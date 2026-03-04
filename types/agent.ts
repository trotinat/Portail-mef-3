// Types pour les Données de l'Agent - Développement & RH

export type SituationFamiliale = "Célibataire" | "Marié(e)" | "Divorcé(e)" | "Veuf(ve)";
export type StatutAgent = "Actif" | "En congé" | "Suspendu" | "Retraité" | "Détaché";
export type StatutAdministratif = "Titulaire" | "Contractuel" | "Stagiaire" | "Temporaire";

export interface CoordonneesPersonnelles {
  domicileFixe: string;
  adresseComplete: string;
  ville: string;
  codePostal: string;
  pays: string;
}

export interface CoordonneesProf {
  telephone: string;
  gsm: string;
  fax?: string;
  email: string;
  adresseAdministrative: string;
}

export interface CoordonneesBancaires {
  rib: string;
  banque: string;
  agence: string;
  titulaire: string;
}

export interface InformationsAdministratives {
  affectationActuelle: string;
  direction: string;
  service: string;
  grade: string;
  echelon: string;
  indiceBrut: number;
  indiceMajore: number;
  statutAdministratif: StatutAdministratif;
  dateRecrutement: string;
  dateNomination: string;
  ancienneteGenerale: string;
}

export interface Agent {
  id: string;
  matricule: string;
  nom: string;
  prenom: string;
  nomComplet: string;
  dateNaissance: string;
  lieuNaissance: string;
  situationFamiliale: SituationFamiliale;
  nombreEnfants: number;
  photo?: string;
  statut: StatutAgent;
  entite: string;
  ville: string;
  coordonneesPersonnelles: CoordonneesPersonnelles;
  coordonneesProfessionnelles: CoordonneesProf;
  coordonneesBancaires: CoordonneesBancaires;
  informationsAdministratives: InformationsAdministratives;
  createdAt: string;
  updatedAt: string;
}

// Type pour les filtres de la liste
export interface AgentFilters {
  search: string;
  entite: string;
  statut: StatutAgent | "";
  situationFamiliale: SituationFamiliale | "";
  ville: string;
}

// Type pour le tri
export type SortField = "matricule" | "nomComplet" | "dateNaissance" | "entite" | "statut";
export type SortOrder = "asc" | "desc";

export interface SortConfig {
  field: SortField;
  order: SortOrder;
}
