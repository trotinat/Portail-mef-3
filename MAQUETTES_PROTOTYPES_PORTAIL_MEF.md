# Portail de Gestion des Ressources Humaines
## Ministère de l'Économie et des Finances

---

# Document de Maquettes et Prototypes
### Validation de l'Expérience Utilisateur et des Flux de Navigation

---

**Projet :** GISR – Refonte du Portail RH Institutionnel  
**Version :** 2.0  
**Date :** Mars 2026  
**Statut :** Prototype fonctionnel – Phase de validation  
**Équipe :** BC Skills Group – Pôle Front-End  

---

## 1. Objectif du document

Ce document présente les maquettes et prototypes des principales fonctions du Portail de Gestion des Ressources Humaines du Ministère de l'Économie et des Finances.

Il a pour finalité de :

- Décrire les flux de navigation proposés
- Documenter les interactions utilisateur maquettées
- Servir de base de validation fonctionnelle auprès des équipes métier et de la maîtrise d'ouvrage
- Identifier les profils concernés par chaque fonction

---

## 2. Profils utilisateurs (rôles)

Le portail est conçu pour trois profils distincts, chacun disposant d'un accès différencié aux fonctions :

| Profil | Description | Accès |
|---|---|---|
| **Fonctionnaire** | Agent de la fonction publique | Services personnels, congés, documents |
| **Manager** | Responsable d'équipe | Services personnels + supervision d'équipe et approbations |
| **Gestionnaire RH** | Personnel de la direction RH | Accès complet, fonctions budgétaires et de pilotage |

---

## 3. Architecture générale du portail

### 3.1 Structure de navigation

Le portail s'articule autour de deux niveaux de navigation :

- **Navigation principale (barre horizontale)** : accès aux grands domaines fonctionnels via un mega menu contextuel
- **Navigation latérale (sidebar verticale)** : accès rapide aux sous-domaines avec menus dépliables, filtré selon le profil connecté

### 3.2 Domaines fonctionnels couverts

| # | Domaine | Description |
|---|---|---|
| 1 | Développement & Ressources Humaines | Gestion administrative de l'agent et vie professionnelle |
| 2 | Formations | Développement des compétences et suivi des demandes |
| 3 | Patrimoine & Logistique | Locaux, véhicules, achats et fournitures |
| 4 | Budgétaire | Gestion des dépenses, ordres de recette et régie |
| 5 | Juridique | Accès aux textes réglementaires et guides |
| 6 | Communication & Collaboration | Annuaire, rendez-vous et organigramme |

---

## 4. Maquettes des fonctions principales

---

### 4.1 Tableau de bord (Page d'accueil)

**URL maquettée :** `/`  
**Profils concernés :** Tous profils

#### Description
La page d'accueil est le point d'entrée principal de chaque session. Elle présente une vue consolidée et personnalisée selon le profil connecté.

#### Éléments prototypés

| Zone | Contenu | Interaction |
|---|---|---|
| **Bandeau de bienvenue** | Message personnalisé, carrousel d'images institutionnelles | Défilement automatique, navigation manuelle |
| **Carte profil utilisateur** | Nom, poste, direction, rôles actifs | Badges événementiels (anniversaire, évolution de carrière), accès profil complet |
| **Indicateurs clés (KPI)** | Congés, formations, absences, taux de traitement | Affichage numérique avec tendance |
| **Actions rapides** | Raccourcis vers les services fréquents | Navigation directe en un clic |
| **Demandes en cours** | Liste des dernières demandes et leur statut | Filtres, accès au détail |
| **Raccourcis personnalisés** | Liens favoris de l'utilisateur | Grille 2 colonnes, navigation directe |

#### Flux de navigation
```
Tableau de bord
├── Clic sur "Voir mon profil complet"   →  /personnel/profil
├── Clic action rapide "Congé"           →  /rh/conges/nouveau
├── Clic sur une demande en cours        →  Détail de la demande
└── Clic badge anniversaire              →  Modal de vœux animé MEF
```

---

### 4.2 Données de l'agent

**URL maquettée :** `/rh/donnees-agent`  
**Profils concernés :** Fonctionnaire, Manager, Gestionnaire

#### Description
Consultation de la fiche administrative complète de l'agent, regroupant toutes les données personnelles, professionnelles et de carrière.

#### Onglets prototypés

| Onglet | Contenu |
|---|---|
| **Identité** | Nom, prénom, date et lieu de naissance, situation familiale |
| **Coordonnées personnelles** | Domicile, adresse complète, ville, code postal |
| **Coordonnées professionnelles** | Téléphone, GSM, fax, email institutionnel, adresse administrative |
| **Coordonnées bancaires** | RIB, banque, agence, titulaire |
| **Informations administratives** | Affectation, direction, grade, échelon, indice brut et majoré, ancienneté |

#### Flux de navigation
```
Données de l'agent
├── Onglet Identité          →  Vue fiche agent
├── Onglet Coordonnées pro   →  Formulaire de modification
├── Onglet Bancaires         →  Saisie nouveaux RIB
└── Retour Tableau de bord   →  /
```

---

### 4.3 Gestion des congés

**URL maquettée :** `/rh/conges/*`  
**Profils concernés :** Tous profils (approbation : Manager et Gestionnaire)

#### Sous-fonctions maquettées

| Fonction | URL | Description |
|---|---|---|
| Nouvelle demande de congé | `/rh/conges/nouveau` | Formulaire de saisie : type, période, motif, pièces jointes |
| Synthèse des congés | `/rh/conges/synthese` | Soldes disponibles, consommés, restants par type |
| Calendrier de l'équipe | `/rh/conges/calendrier` | Vue calendrier des absences de l'équipe |
| Reprise de congé | `/rh/conges/reprise` | Déclaration de reprise anticipée |
| Approbation (Manager) | `/management/conges/approuver` | Liste des demandes en attente, validation/rejet avec motif |

#### Flux de navigation
```
Demande de congé
├── Saisie formulaire → Validation → Confirmation de soumission
├── Statut "En attente" → Manager reçoit notification
├── Manager : Approuver → Statut "Approuvé" → Notification agent
└── Manager : Rejeter  → Statut "Rejeté" + motif → Notification agent
```

---

### 4.4 Gestion des formations

**URL maquettée :** `/formations/*`  
**Profils concernés :** Tous profils

#### Sous-fonctions maquettées

| Fonction | URL | Description |
|---|---|---|
| Expression de besoin | `/formations/besoin` | Formulaire de besoin individuel en formation |
| Demande collective | `/formations/collective` | Demande groupée portée par le manager |
| Suivi des demandes | `/formations/consultation` | Liste des demandes et suivi du traitement |
| Historique | `/formations/historique` | Archives des formations suivies |
| Approbation (Manager) | `/management/formations/approuver` | Validation des demandes de l'équipe |

---

### 4.5 Management d'équipe

**URL maquettée :** `/management/*`  
**Profils concernés :** Manager, Gestionnaire

#### Sous-fonctions maquettées

| Fonction | URL | Description |
|---|---|---|
| Vue équipe | `/management/equipe` | Liste des collaborateurs, statuts, indicateurs individuels |
| Fiche collaborateur | `/management/equipe/[id]` | Fiche détaillée d'un membre de l'équipe |
| Organigramme | `/management/organigramme` | Représentation hiérarchique de la direction |
| Approbation congés | `/management/conges/approuver` | Tableau de bord d'approbation (badge compteur) |
| Approbation formations | `/management/formations/approuver` | Tableau de bord d'approbation formations |
| Suivi des absences | `/management/absences/suivi` | Vue consolidée des absences de l'équipe |

---

### 4.6 Patrimoine et Logistique

**URL maquettée :** `/patrimoine/*`  
**Profils concernés :** Tous profils

#### Sous-fonctions maquettées

| Domaine | Services maquettés |
|---|---|
| **Salles de réunion** | Réservation, consultation de la disponibilité, liste des salles |
| **Salles de formation IDF** | Réservation, situation des salles et réservations |
| **Déplacements & Véhicules** | Demande de déplacement, suivi, demande de véhicule |
| **Achats** | Création de demande d'achat, suivi, consultation |
| **Fournitures** | Commande, panier, suivi de consommation |
| **Prestations** | Suivi des demandes de prestation |

---

### 4.7 Budgétaire

**URL maquettée :** `/budgetaire/*`  
**Profils concernés :** Fonctionnaire (consultation), Gestionnaire (création)

| Fonction | Accès restreint |
|---|---|
| Création et édition des ordres de recette | Gestionnaire uniquement |
| Recherche des ordres de recette | Tous profils |
| Création et édition des certificats d'annulation | Gestionnaire uniquement |
| Recherche des certificats d'annulation | Tous profils |
| Création de dépenses (Régie) | Gestionnaire uniquement |

---

### 4.8 Juridique

**URL maquettée :** `/juridique/*`  
**Profils concernés :** Tous profils

| Fonction | Description |
|---|---|
| Textes juridiques et réglementaires | Consultation du corpus juridique de référence |
| Recherche de textes | Moteur de recherche full-text dans les textes officiels |
| Guide de recherche simple | Aide à la recherche documentaire |
| Guide de recherche détaillée | Recherche avancée avec filtres multiples |

---

### 4.9 Communication et Collaboration

**URL maquettée :** `/communication/*`  
**Profils concernés :** Tous profils

| Fonction | URL | Description |
|---|---|---|
| Annuaire | `/communication/annuaire/consultation` | Recherche d'agents par nom, direction, poste |
| Créer un rendez-vous | `/communication/rendez-vous/nouveau` | Prise de rendez-vous en ligne |
| Mes rendez-vous | `/communication/rendez-vous/mes-rendez-vous` | Consultation et gestion du planning |
| Visite sans RV | `/communication/visites/nouvelle` | Enregistrement d'une visite spontanée |
| Visite avec RV | `/communication/visites/avec-rv` | Enregistrement sur rendez-vous programmé |
| Organigramme | `/communication/administration/organigramme` | Organigramme de la direction |

---

## 5. Fonctions transverses prototypées

### 5.1 Système de thèmes et personnalisation

- Sélecteur de palette de couleurs institutionnel (8 thèmes dont Navy institutionnel, Gold, Nature, Élégance)
- Mode clair / mode sombre / système
- Application instantanée avec mémorisation de la préférence
- Panneau de personnalisation accessible depuis le header (slide-in avec transition fluide)

### 5.2 Bandeau d'information (carrousel)

- Gestion dynamique jusqu'à 5 visuels
- Éditeur de cadrage (crop + zoom) avec prévisualisation
- Réorganisation par glisser-déposer
- Défilement automatique sur la page d'accueil

### 5.3 Notifications

- Centre de notifications accessible depuis le header
- Badges compteurs sur les actions en attente
- Catégorisation : succès, avertissement, information, erreur

### 5.4 Badges événementiels profil

- **Anniversaire** : badge discret affiché le jour J, message de vœux animé au clic au nom du Ministère
- **Évolution de carrière** : badge indicateur en cas de promotion, avancement de grade ou nomination récente

### 5.5 Catalogue des services (e-Services)

- Vue d'ensemble de tous les services disponibles, filtrés par habilitation
- Recherche full-text sur les intitulés de service
- Organisation par domaine avec accordéon
- Compteur de services disponibles par profil

---

## 6. Principes UX retenus

| Principe | Description |
|---|---|
| **Navigation contextuelle** | Le menu et la sidebar s'adaptent au profil connecté |
| **Accessibilité** | Contraste, navigation clavier, aria-labels sur les éléments interactifs |
| **Responsive design** | Adaptation mobile avec sidebar dépliable, navigation hamburger |
| **Mode sombre** | Surfaces étagées, glow effects, contrastes adaptés |
| **Micro-interactions** | Transitions fluides, retour visuel sur les actions, animations discrètes |
| **Cohérence** | Design system unifié (variables CSS globales, composants réutilisables) |

---

## 7. Livrables de la phase maquettage

| Livrable | Format | Statut |
|---|---|---|
| Prototype navigable (application Next.js) | Application web | ✅ Disponible |
| Catalogue e-Services | Page `/e-services` | ✅ Disponible |
| Flux de navigation documentés | Présent document | ✅ Disponible |
| Charte graphique et design system | Tokens CSS + composants | ✅ Disponible |
| Données de démonstration | Agents fictifs anonymisés | ✅ Disponible |

---

## 8. Déploiement et accès au prototype

| Environnement | Détail |
|---|---|
| **Repository source** | https://github.com/trotinat/Portail-MEF-3-V2.git |
| **Branche de référence** | `feature/portail-mef-3-edits` |
| **Framework** | Next.js 15 — React — TypeScript — TailwindCSS |
| **Mode démo** | Sélecteur de rôle intégré (fonctionnaire / manager / gestionnaire) |

---

*Document établi par l'équipe BC Skills Group — Mars 2026*  
*Ministère de l'Économie et des Finances — Direction des Ressources Humaines*
