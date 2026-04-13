// Données fictives pour les agents - Développement & RH
import { Agent } from "@/types/agent";

export const mockAgents: Agent[] = [
  {
    id: "1",
    matricule: "00123456",
    nom: "DEMO",
    prenom: "UTILISATEUR",
    nomComplet: "Monsieur DEMO UTILISATEUR",
    dateNaissance: "15/03/1985",
    lieuNaissance: "VILLE EXEMPLE",
    situationFamiliale: "Marié(e)",
    nombreEnfants: 2,
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    statut: "Actif",
    entite: "DAAG",
    ville: "Ville Exemple",
    coordonneesPersonnelles: {
      domicileFixe: "123 Rue Exemple, Résidence Test",
      adresseComplete: "Appt 42, Quartier Demo 10000 VILLE EXEMPLE",
      ville: "Ville Exemple",
      codePostal: "10000",
      pays: "Pays Exemple"
    },
    coordonneesProfessionnelles: {
      telephone: "0500-000000",
      gsm: "0600000000",
      fax: "0500-000001",
      email: "demo.utilisateur@finances.gov.ma",
      adresseAdministrative: "Avenue Administrative 10000 Ville Exemple"
    },
    coordonneesBancaires: {
      rib: "000 000 0000000000000 00",
      banque: "Banque Exemple",
      agence: "Agence Centrale",
      titulaire: "DEMO UTILISATEUR"
    },
    informationsAdministratives: {
      affectationActuelle: "Division des Systèmes d'Information",
      direction: "Direction des Affaires Administratives et Générales",
      service: "Service Développement",
      grade: "Ingénieur d'État 1er grade",
      echelon: "5",
      indiceBrut: 564,
      indiceMajore: 478,
      statutAdministratif: "Titulaire",
      dateRecrutement: "01/09/2012",
      dateNomination: "01/01/2020",
      ancienneteGenerale: "13 ans 6 mois"
    },
    createdAt: "2012-09-01",
    updatedAt: "2024-01-15"
  },
  {
    id: "2",
    matricule: "00234567",
    nom: "EXEMPLAIRE",
    prenom: "AMINA",
    nomComplet: "Madame EXEMPLAIRE AMINA",
    dateNaissance: "12/03/1990",
    lieuNaissance: "VILLE ALPHA",
    situationFamiliale: "Célibataire",
    nombreEnfants: 0,
    statut: "Actif",
    entite: "DGI",
    ville: "Ville Alpha",
    coordonneesPersonnelles: {
      domicileFixe: "Boulevard Principal",
      adresseComplete: "N°45, Imm Test, Ville Alpha 20000",
      ville: "Ville Alpha",
      codePostal: "20000",
      pays: "Pays Exemple"
    },
    coordonneesProfessionnelles: {
      telephone: "0500-111111",
      gsm: "0611111111",
      email: "amina.exemplaire@finances.gov.ma",
      adresseAdministrative: "Boulevard Central, Ville Alpha 20000"
    },
    coordonneesBancaires: {
      rib: "000 111 0000000000001 11",
      banque: "Banque Test",
      agence: "Ville Alpha Centre",
      titulaire: "EXEMPLAIRE AMINA"
    },
    informationsAdministratives: {
      affectationActuelle: "Division de la Fiscalité des Entreprises",
      direction: "Direction Générale des Impôts",
      service: "Service Contrôle Fiscal",
      grade: "Administrateur 2ème grade",
      echelon: "3",
      indiceBrut: 478,
      indiceMajore: 405,
      statutAdministratif: "Titulaire",
      dateRecrutement: "01/01/2015",
      dateNomination: "01/07/2021",
      ancienneteGenerale: "10 ans 2 mois"
    },
    createdAt: "2015-01-01",
    updatedAt: "2024-02-20"
  },
  {
    id: "3",
    matricule: "00345678",
    nom: "MODELE",
    prenom: "KARIM",
    nomComplet: "Monsieur MODELE KARIM",
    dateNaissance: "08/11/1985",
    lieuNaissance: "VILLE BETA",
    situationFamiliale: "Marié(e)",
    nombreEnfants: 3,
    statut: "Actif",
    entite: "TGR",
    ville: "Ville Beta",
    coordonneesPersonnelles: {
      domicileFixe: "Avenue Centrale",
      adresseComplete: "N°123, Quartier Nord, Ville Beta 30000",
      ville: "Ville Beta",
      codePostal: "30000",
      pays: "Pays Exemple"
    },
    coordonneesProfessionnelles: {
      telephone: "0500-222222",
      gsm: "0622222222",
      fax: "0500-222223",
      email: "karim.modele@finances.gov.ma",
      adresseAdministrative: "Avenue Principale, Ville Beta 30000"
    },
    coordonneesBancaires: {
      rib: "000 222 0000000000002 22",
      banque: "Banque Démo",
      agence: "Ville Beta Centre",
      titulaire: "MODELE KARIM"
    },
    informationsAdministratives: {
      affectationActuelle: "Trésorerie Régionale",
      direction: "Trésorerie Générale du Royaume",
      service: "Service Comptabilité",
      grade: "Inspecteur Principal",
      echelon: "7",
      indiceBrut: 612,
      indiceMajore: 520,
      statutAdministratif: "Titulaire",
      dateRecrutement: "01/09/2008",
      dateNomination: "01/01/2019",
      ancienneteGenerale: "17 ans 6 mois"
    },
    createdAt: "2008-09-01",
    updatedAt: "2024-03-01"
  },
  {
    id: "4",
    matricule: "00456789",
    nom: "SPECIMEN",
    prenom: "NADIA",
    nomComplet: "Madame SPECIMEN NADIA",
    dateNaissance: "22/07/1992",
    lieuNaissance: "VILLE GAMMA",
    situationFamiliale: "Marié(e)",
    nombreEnfants: 1,
    statut: "En congé",
    entite: "ADII",
    ville: "Ville Gamma",
    coordonneesPersonnelles: {
      domicileFixe: "Rue du Commerce",
      adresseComplete: "N°78, Centre Ville, Ville Gamma 40000",
      ville: "Ville Gamma",
      codePostal: "40000",
      pays: "Pays Exemple"
    },
    coordonneesProfessionnelles: {
      telephone: "0500-333333",
      gsm: "0633333333",
      email: "nadia.specimen@finances.gov.ma",
      adresseAdministrative: "Avenue du Port, Ville Gamma 40000"
    },
    coordonneesBancaires: {
      rib: "000 333 0000000000003 33",
      banque: "Banque Fictive",
      agence: "Ville Gamma Centre",
      titulaire: "SPECIMEN NADIA"
    },
    informationsAdministratives: {
      affectationActuelle: "Direction Régionale des Douanes",
      direction: "Administration des Douanes et Impôts Indirects",
      service: "Service des Opérations Commerciales",
      grade: "Inspecteur 1er grade",
      echelon: "4",
      indiceBrut: 520,
      indiceMajore: 442,
      statutAdministratif: "Titulaire",
      dateRecrutement: "01/01/2018",
      dateNomination: "01/07/2022",
      ancienneteGenerale: "8 ans 2 mois"
    },
    createdAt: "2018-01-01",
    updatedAt: "2024-01-10"
  },
  {
    id: "5",
    matricule: "00567890",
    nom: "FICTIF",
    prenom: "OMAR",
    nomComplet: "Monsieur FICTIF OMAR",
    dateNaissance: "15/04/1980",
    lieuNaissance: "VILLE DELTA",
    situationFamiliale: "Divorcé(e)",
    nombreEnfants: 2,
    statut: "Actif",
    entite: "DB",
    ville: "Ville Exemple",
    coordonneesPersonnelles: {
      domicileFixe: "Rue du Lac",
      adresseComplete: "N°15, Quartier Sud, Ville Exemple 10080",
      ville: "Ville Exemple",
      codePostal: "10080",
      pays: "Pays Exemple"
    },
    coordonneesProfessionnelles: {
      telephone: "0500-444444",
      gsm: "0644444444",
      fax: "0500-444445",
      email: "omar.fictif@finances.gov.ma",
      adresseAdministrative: "Avenue Centrale, Ville Exemple 10000"
    },
    coordonneesBancaires: {
      rib: "000 444 0000000000004 44",
      banque: "Banque Imaginaire",
      agence: "Ville Exemple Sud",
      titulaire: "FICTIF OMAR"
    },
    informationsAdministratives: {
      affectationActuelle: "Division du Budget de Fonctionnement",
      direction: "Direction du Budget",
      service: "Service Prévision Budgétaire",
      grade: "Administrateur Principal",
      echelon: "9",
      indiceBrut: 704,
      indiceMajore: 598,
      statutAdministratif: "Titulaire",
      dateRecrutement: "01/09/2005",
      dateNomination: "01/01/2018",
      ancienneteGenerale: "20 ans 6 mois"
    },
    createdAt: "2005-09-01",
    updatedAt: "2024-02-28"
  },
  {
    id: "6",
    matricule: "00678901",
    nom: "PROTOTYPE",
    prenom: "SALMA",
    nomComplet: "Mademoiselle PROTOTYPE SALMA",
    dateNaissance: "30/12/1995",
    lieuNaissance: "VILLE EPSILON",
    situationFamiliale: "Célibataire",
    nombreEnfants: 0,
    statut: "Actif",
    entite: "DAAG",
    ville: "Ville Exemple",
    coordonneesPersonnelles: {
      domicileFixe: "Rue des Jardins",
      adresseComplete: "N°88, Centre, Ville Exemple 10020",
      ville: "Ville Exemple",
      codePostal: "10020",
      pays: "Pays Exemple"
    },
    coordonneesProfessionnelles: {
      telephone: "",
      gsm: "0655555555",
      email: "salma.prototype@finances.gov.ma",
      adresseAdministrative: "Avenue Administrative 10000 Ville Exemple"
    },
    coordonneesBancaires: {
      rib: "000 555 0000000000005 55",
      banque: "Banque Virtuelle",
      agence: "Ville Exemple Centre",
      titulaire: "PROTOTYPE SALMA"
    },
    informationsAdministratives: {
      affectationActuelle: "Division des Ressources Humaines",
      direction: "Direction des Affaires Administratives et Générales",
      service: "Service Gestion des Carrières",
      grade: "Administrateur 3ème grade",
      echelon: "2",
      indiceBrut: 400,
      indiceMajore: 340,
      statutAdministratif: "Stagiaire",
      dateRecrutement: "01/01/2022",
      dateNomination: "01/01/2022",
      ancienneteGenerale: "4 ans 2 mois"
    },
    createdAt: "2022-01-01",
    updatedAt: "2024-03-01"
  },
  {
    id: "7",
    matricule: "00789012",
    nom: "SYNTHESE",
    prenom: "RACHID",
    nomComplet: "Monsieur SYNTHESE RACHID",
    dateNaissance: "05/09/1978",
    lieuNaissance: "VILLE ZETA",
    situationFamiliale: "Marié(e)",
    nombreEnfants: 4,
    statut: "Actif",
    entite: "DGI",
    ville: "Ville Zeta",
    coordonneesPersonnelles: {
      domicileFixe: "Boulevard des Nations",
      adresseComplete: "N°200, Quartier Est, Ville Zeta 50000",
      ville: "Ville Zeta",
      codePostal: "50000",
      pays: "Pays Exemple"
    },
    coordonneesProfessionnelles: {
      telephone: "0500-666666",
      gsm: "0666666666",
      fax: "0500-666667",
      email: "rachid.synthese@finances.gov.ma",
      adresseAdministrative: "Avenue Fiscale, Ville Zeta 50000"
    },
    coordonneesBancaires: {
      rib: "000 666 0000000000006 66",
      banque: "Banque Simulée",
      agence: "Ville Zeta Centre",
      titulaire: "SYNTHESE RACHID"
    },
    informationsAdministratives: {
      affectationActuelle: "Direction Régionale des Impôts",
      direction: "Direction Générale des Impôts",
      service: "Service Recouvrement",
      grade: "Inspecteur Divisionnaire",
      echelon: "10",
      indiceBrut: 780,
      indiceMajore: 663,
      statutAdministratif: "Titulaire",
      dateRecrutement: "01/09/2002",
      dateNomination: "01/01/2016",
      ancienneteGenerale: "23 ans 6 mois"
    },
    createdAt: "2002-09-01",
    updatedAt: "2024-01-05"
  },
  {
    id: "8",
    matricule: "00890123",
    nom: "TEMPLATE",
    prenom: "YASMINE",
    nomComplet: "Madame TEMPLATE YASMINE",
    dateNaissance: "18/02/1993",
    lieuNaissance: "VILLE ETA",
    situationFamiliale: "Marié(e)",
    nombreEnfants: 1,
    statut: "Détaché",
    entite: "TGR",
    ville: "Ville Eta",
    coordonneesPersonnelles: {
      domicileFixe: "Rue de l'Industrie",
      adresseComplete: "N°34, Zone Nord, Ville Eta 60000",
      ville: "Ville Eta",
      codePostal: "60000",
      pays: "Pays Exemple"
    },
    coordonneesProfessionnelles: {
      telephone: "0500-777777",
      gsm: "0677777777",
      email: "yasmine.template@finances.gov.ma",
      adresseAdministrative: "Boulevard Central, Ville Eta 60000"
    },
    coordonneesBancaires: {
      rib: "000 777 0000000000007 77",
      banque: "Banque Exemple",
      agence: "Ville Eta Principale",
      titulaire: "TEMPLATE YASMINE"
    },
    informationsAdministratives: {
      affectationActuelle: "Trésorerie Préfectorale",
      direction: "Trésorerie Générale du Royaume",
      service: "Service Paiement",
      grade: "Administrateur 2ème grade",
      echelon: "3",
      indiceBrut: 478,
      indiceMajore: 405,
      statutAdministratif: "Titulaire",
      dateRecrutement: "01/01/2017",
      dateNomination: "01/07/2021",
      ancienneteGenerale: "9 ans 2 mois"
    },
    createdAt: "2017-01-01",
    updatedAt: "2024-02-15"
  }
];

// Listes pour les filtres
export const entites = ["DAAG", "DGI", "TGR", "ADII", "DB", "DEPP", "IGF"];
export const villes = ["Ville Exemple", "Ville Alpha", "Ville Beta", "Ville Gamma", "Ville Delta", "Ville Zeta", "Ville Eta", "Ville Epsilon"];
export const statuts: Agent["statut"][] = ["Actif", "En congé", "Suspendu", "Retraité", "Détaché"];
export const situationsFamiliales: Agent["situationFamiliale"][] = ["Célibataire", "Marié(e)", "Divorcé(e)", "Veuf(ve)"];

// Fonction pour obtenir un agent par ID
export function getAgentById(id: string): Agent | undefined {
  return mockAgents.find(agent => agent.id === id);
}

// Fonction pour filtrer les agents
export function filterAgents(
  agents: Agent[],
  filters: { search: string; entite: string; statut: string; situationFamiliale: string }
): Agent[] {
  return agents.filter(agent => {
    const matchSearch = !filters.search || 
      agent.nomComplet.toLowerCase().includes(filters.search.toLowerCase()) ||
      agent.matricule.includes(filters.search) ||
      agent.coordonneesProfessionnelles.email.toLowerCase().includes(filters.search.toLowerCase());
    
    const matchEntite = !filters.entite || agent.entite === filters.entite;
    const matchStatut = !filters.statut || agent.statut === filters.statut;
    const matchSituation = !filters.situationFamiliale || agent.situationFamiliale === filters.situationFamiliale;
    
    return matchSearch && matchEntite && matchStatut && matchSituation;
  });
}

// Fonction pour trier les agents
export function sortAgents(agents: Agent[], field: string, order: "asc" | "desc"): Agent[] {
  return [...agents].sort((a, b) => {
    let valueA: string | number;
    let valueB: string | number;
    
    switch (field) {
      case "matricule":
        valueA = a.matricule;
        valueB = b.matricule;
        break;
      case "nomComplet":
        valueA = a.nomComplet;
        valueB = b.nomComplet;
        break;
      case "dateNaissance":
        valueA = a.dateNaissance.split('/').reverse().join('');
        valueB = b.dateNaissance.split('/').reverse().join('');
        break;
      case "entite":
        valueA = a.entite;
        valueB = b.entite;
        break;
      case "statut":
        valueA = a.statut;
        valueB = b.statut;
        break;
      default:
        valueA = a.nomComplet;
        valueB = b.nomComplet;
    }
    
    if (order === "asc") {
      return valueA < valueB ? -1 : valueA > valueB ? 1 : 0;
    } else {
      return valueA > valueB ? -1 : valueA < valueB ? 1 : 0;
    }
  });
}
