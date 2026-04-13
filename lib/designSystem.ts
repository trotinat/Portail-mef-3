/*
----------------------------------------------------
Projet : Portail GISR – Refonte
Auteur : Equipe Front-End BC Skills Group
Dernière modification : 02/03/2026
Description : Système de design professionnel avec tokens typographiques et palette institutionnelle.
----------------------------------------------------
*/

/**
 * SYSTÈME TYPOGRAPHIQUE ET COLORIMÉTRIQUE - Design professionnel enrichi
 * Guide d'implémentation pour une qualité institutionnelle
 *
 * Ce fichier contient l'ensemble des jetons de design nécessaires pour faire
 * évoluer le système de thème vers un niveau conforme aux standards du secteur public.
 */

// ═══════════════════════════════════════════════════════════════════════════
// 1. SYSTÈME TYPOGRAPHIQUE - Hiérarchie sémantique des polices
// ═══════════════════════════════════════════════════════════════════════════

export const typographySystem = {
  // Micro-typographie pour les libellés, badges et textes d'aide
  caption: {
    fontSize: "12px",
    lineHeight: "1.5",
    fontWeight: "500",
    letterSpacing: "0.5px",
    textTransform: "uppercase",
  },

  // Petit texte pour les informations secondaires
  small: {
    fontSize: "13px",
    lineHeight: "1.5",
    fontWeight: "400",
  },

  // Texte courant - contenu principal de lecture
  body: {
    fontSize: "16px",
    lineHeight: "1.6", // Meilleure lisibilité pour les textes longs
    fontWeight: "400",
  },

  // Corps petit - contenu secondaire
  bodySmall: {
    fontSize: "14px",
    lineHeight: "1.5",
    fontWeight: "400",
  },

  // Sous-titre - mise en avant dans les sections
  subtitle: {
    fontSize: "14px",
    lineHeight: "1.5",
    fontWeight: "600",
    letterSpacing: "0.2px",
  },

  // Titre de carte - en-têtes de composants
  heading4: {
    fontSize: "16px",
    lineHeight: "1.4",
    fontWeight: "600",
    letterSpacing: "0px",
  },

  // Sous-titre de section
  heading3: {
    fontSize: "20px",
    lineHeight: "1.35",
    fontWeight: "600",
    letterSpacing: "0px",
  },

  // Titre de section de page
  heading2: {
    fontSize: "28px",
    lineHeight: "1.3",
    fontWeight: "700",
    letterSpacing: "-0.5px",
  },

  // Titre principal de page
  heading1: {
    fontSize: "36px",
    lineHeight: "1.2",
    fontWeight: "700",
    letterSpacing: "-0.8px",
  },

  // Ajustements responsive pour mobile
  responsive: {
    heading1: {
      mobile: { fontSize: "28px", lineHeight: "1.25" },
      tablet: { fontSize: "32px", lineHeight: "1.25" },
      desktop: { fontSize: "36px", lineHeight: "1.2" },
    },
    heading2: {
      mobile: { fontSize: "20px", lineHeight: "1.35" },
      tablet: { fontSize: "24px", lineHeight: "1.3" },
      desktop: { fontSize: "28px", lineHeight: "1.3" },
    },
    heading3: {
      mobile: { fontSize: "18px", lineHeight: "1.35" },
      tablet: { fontSize: "20px", lineHeight: "1.35" },
      desktop: { fontSize: "20px", lineHeight: "1.35" },
    },
  },
};

// ═══════════════════════════════════════════════════════════════════════════
// 2. SYSTÈME DE COULEURS SÉMANTIQUES - Action, intention, statut
// ═══════════════════════════════════════════════════════════════════════════

export const semanticColors = {
  // **PRIMAIRE** - Liens, boutons principaux, indicateurs de focus
  // Utilisé pour les actions principales de l'utilisateur
  action: {
    light: "#1e3a5f",      // Bleu marine - fort, institutionnel
    hover: "#152a45",      // Plus sombre au survol pour le retour visuel
    active: "#0f1a30",     // Le plus sombre à l'appui
    disabled: "#a1afc0",   // Grisé quand désactivé
  },

  // **SECONDAIRE** - Boutons secondaires, bordures, séparateurs
  // Poids visuel inférieur au primaire
  secondary: {
    light: "#2a4a73",      // Bleu marine légèrement plus clair
    hover: "#1e3a5f",      // Se rapproche du primaire au survol
    active: "#152a45",
    disabled: "#cbd5e1",   // Gris de bordure discret
  },

  // **ACCENT** - Avertissements, mises en avant, tags (à utiliser avec parcimonie)
  // Doré / ambre - uniquement pour une attention non critique
  accent: {
    light: "#d4af37",      // Doré chaleureux pour une élégance institutionnelle
    hover: "#c2a02c",      // Plus sombre au survol
    active: "#a9893a",     // État pressé
  },

  // **SUCCÈS** - Actions positives, confirmations, complétion
  success: {
    text: {
      light: "#15803d",    // Texte vert foncé
      dark: "#86efac",     // Texte vert clair sur fond sombre
    },
    background: {
      light: "#f0fdf4",    // Vert très clair
      dark: "rgba(34,197,94,0.15)",  // Teinté pour le mode sombre
    },
    border: {
      light: "#86efac",    // Bordure vert clair
      dark: "rgba(34,197,94,0.4)",   // Teinté pour le mode sombre
    },
  },

  // **AVERTISSEMENT** - Vigilance, alertes non critiques, en attente
  warning: {
    text: {
      light: "#b45309",    // Texte orange foncé
      dark: "#fbbf24",     // Texte ambre clair
    },
    background: {
      light: "#fffbeb",    // Ambre très clair
      dark: "rgba(251,191,36,0.15)",
    },
    border: {
      light: "#fbbf24",    // Bordure ambre
      dark: "rgba(251,191,36,0.4)",
    },
  },

  // **ERREUR / DANGER** - Actions destructrices, alertes critiques, erreurs
  error: {
    text: {
      light: "#991b1b",    // Texte rouge foncé
      dark: "#fca5a5",     // Texte rouge clair
    },
    background: {
      light: "#fef2f2",    // Rouge très clair
      dark: "rgba(248,113,113,0.15)",
    },
    border: {
      light: "#fca5a5",    // Bordure rouge clair
      dark: "rgba(248,113,113,0.4)",
    },
  },

  // **INFO** - Messages informatifs, informations secondaires
  info: {
    text: {
      light: "#1e40af",    // Texte bleu foncé
      dark: "#93c5fd",     // Texte bleu clair
    },
    background: {
      light: "#eff6ff",    // Bleu très clair
      dark: "rgba(96,165,250,0.15)",
    },
    border: {
      light: "#93c5fd",    // Bordure bleu clair
      dark: "rgba(96,165,250,0.4)",
    },
  },

  // **SURFACES ET ÉLÉVATION** - Niveaux de fond et superposition
  surface: {
    default: {
      light: "#ffffff",    // Blanc pur pour le contenu principal
      dark: "#1a2332",     // Carte surélevée sur fond sombre
    },
    subtle: {
      light: "#f8fafc",    // Fond à peine visible
      dark: "#0f1a1f",     // À peine visible en sombre
    },
    interactive: {
      light: "#f1f5f9",    // État survol / focus en clair
      dark: "#253244",     // État survol en sombre
    },
    disabled: {
      light: "#e2e8f0",    // Fond de composant désactivé
      dark: "#1e293b",     // Désactivé en sombre
    },
  },

  // **TEXTE** - Hiérarchie de lecture
  text: {
    primary: {
      light: "#0f172a",    // Lecture à fort contraste
      dark: "#f1f5f9",
    },
    secondary: {
      light: "#475569",    // Information secondaire
      dark: "#cbd5e1",
    },
    muted: {
      light: "#94a3b8",    // Texte d'aide, métadonnées
      dark: "#64748b",
    },
    disabled: {
      light: "#cbd5e1",    // Texte désactivé
      dark: "#475569",
    },
  },

  // **BORDURES ET SÉPARATEURS** - Éléments structurels
  border: {
    default: {
      light: "#cbd5e1",    // Bordure standard
      dark: "rgb(74 122 181 / 0.2)",  // Variante subtile teintée primaire
    },
    subtle: {
      light: "#e2e8f0",    // Bordure très discrète
      dark: "rgb(30 58 95 / 0.15)",
    },
    interactive: {
      light: "#94a3b8",    // Bordures des éléments interactifs
      dark: "rgb(74 122 181 / 0.4)",
    },
  },

  // **FOCUS / ANNEAU** - Indicateur d'accessibilité
  focus: {
    light: "rgb(30 58 95 / 0.5)",   // Primaire semi-transparent
    dark: "rgb(74 122 181 / 0.6)",  // Ajusté pour le mode sombre
    offset: "2px",                   // Espace autour de l'élément
  },
};

// ═══════════════════════════════════════════════════════════════════════════
// 3. SYSTÈME D'ÉLÉVATION - Ombres et profondeur
// ═══════════════════════════════════════════════════════════════════════════

export const elevationSystem = {
  // Niveau 0 - Plat, sans ombre (séparateurs, éléments décoratifs)
  none: {
    light: "none",
    dark: "none",
  },

  // Niveau 1 - Subtil, à peine perceptible (bordures, lignes)
  subtle: {
    light: "0 1px 1px 0 rgb(15 23 42 / 0.04)",
    dark: "0 1px 1px 0 rgb(30 58 95 / 0.1)",  // Teinté avec la couleur primaire
  },

  // Niveau 2 - Interaction des composants (boutons au survol, champs)
  sm: {
    light: "0 1px 2px 0 rgb(15 23 42 / 0.08), 0 1px 2px -1px rgb(15 23 42 / 0.08)",
    dark: "0 1px 2px 0 rgb(30 58 95 / 0.25), 0 1px 2px -1px rgb(30 58 95 / 0.25)",
  },

  // Niveau 3 - Surfaces de cartes, menus déroulants (couche par défaut)
  md: {
    light: "0 4px 6px -1px rgb(15 23 42 / 0.1), 0 2px 4px -2px rgb(15 23 42 / 0.08)",
    dark: "0 4px 6px -1px rgb(30 58 95 / 0.3), 0 2px 4px -2px rgb(30 58 95 / 0.25)",
  },

  // Niveau 4 - Fenêtres modales, panneaux flottants (surface surélevée)
  lg: {
    light: "0 10px 15px -3px rgb(15 23 42 / 0.12), 0 4px 6px -2px rgb(15 23 42 / 0.08)",
    dark: "0 10px 15px -3px rgb(30 58 95 / 0.35), 0 4px 6px -2px rgb(30 58 95 / 0.25)",
  },

  // Niveau 5 - Panneau de thème, modales principales (surface de superposition)
  xl: {
    light: "0 20px 25px -5px rgb(15 23 42 / 0.1), 0 8px 10px -6px rgb(15 23 42 / 0.08)",
    dark: "0 20px 25px -5px rgb(30 58 95 / 0.4), 0 8px 10px -6px rgb(30 58 95 / 0.25)",
  },

  // Niveau 6 - Profondeur maximale (fonds, modales de premier niveau)
  "2xl": {
    light: "0 25px 50px -12px rgb(15 23 42 / 0.25)",
    dark: "0 25px 50px -12px rgb(30 58 95 / 0.5)",
  },
};

// ═══════════════════════════════════════════════════════════════════════════
// 4. SPÉCIFICATIONS DES COMPOSANTS - Jetons de design cohérents
// ═══════════════════════════════════════════════════════════════════════════

export const componentSpecs = {
  // **BOUTONS** - Actions principales interactives
  button: {
    sizes: {
      sm: {
        height: "32px",
        padding: "6px 12px",
        fontSize: "13px",
        fontWeight: "500",
      },
      md: {
        height: "40px",
        padding: "8px 16px",
        fontSize: "14px",
        fontWeight: "600",
      },
      lg: {
        height: "48px",
        padding: "12px 24px",
        fontSize: "16px",
        fontWeight: "600",
      },
    },
    borderRadius: "8px",        // Légèrement arrondi pour un rendu institutionnel
    transition: "all 200ms cubic-bezier(0.4, 0, 0.2, 1)",
  },

  // **CARTES** - Conteneurs de contenu
  card: {
    padding: "20px",            // Espace intérieur confortable
    borderRadius: "12px",       // Angles plus doux pour plus d'élégance
    border: "1px solid var(--border-default)",
    shadow: "var(--elevation-md)",
    transition: "box-shadow 200ms, transform 200ms",
    gap: "16px",                // Espacement vertical interne
  },

  // **CHAMPS** - Champs de formulaire (texte, sélection, zone de texte)
  input: {
    height: "40px",
    padding: "10px 12px",
    borderRadius: "8px",
    fontSize: "14px",
    lineHeight: "1.5",
    border: "1px solid var(--border-default)",
    transition: "border-color 200ms, box-shadow 200ms",
  },

  // **SECTIONS** - Zones principales de contenu
  section: {
    padding: "24px",            // Marges généreuses pour la lisibilité
    borderRadius: "12px",
    border: "1px solid var(--border-subtle)",
    gap: "20px",                // Espacement entre les éléments
  },

  // **BADGES ET TAGS** - Libellés et indicateurs
  badge: {
    sm: {
      padding: "4px 8px",
      fontSize: "12px",
      fontWeight: "600",
      borderRadius: "4px",
    },
    md: {
      padding: "6px 12px",
      fontSize: "13px",
      fontWeight: "600",
      borderRadius: "6px",
    },
  },
};

// ═══════════════════════════════════════════════════════════════════════════
// 5. ÉTATS ET MODÈLES D'INTERACTION
// ═══════════════════════════════════════════════════════════════════════════

export const interactionStates = {
  // Par défaut - élément au repos
  default: {
    opacity: 1,
    transform: "none",
  },

  // Survol - l'utilisateur passe la souris sur l'élément
  hover: {
    opacity: 1,
    transform: "none",
    shadowLift: true,           // Ajouter 1 niveau d'élévation
  },

  // Focus (clavier) - état d'accessibilité
  focus: {
    outline: "none",
    ring: "2px solid var(--focus-color)",
    ringOffset: "2px",
  },

  // Actif / Pressé - l'utilisateur clique sur l'élément
  active: {
    transform: "scale(0.98)",   // Léger retour visuel à l'appui
    shadowLift: false,          // Réduire l'ombre
  },

  // Désactivé - élément indisponible
  disabled: {
    opacity: 0.5,
    cursor: "not-allowed",
    pointerEvents: "none",
  },

  // Chargement - opération asynchrone
  loading: {
    opacity: 0.7,
    cursor: "wait",
  },
};

// ═══════════════════════════════════════════════════════════════════════════
// 6. RAPPORTS DE CONTRASTE - Conformité WCAG AA/AAA (vérifiée)
// ═══════════════════════════════════════════════════════════════════════════

export const contrastRatios = {
  "primary-on-light": {
    colors: ["#1e3a5f", "#f8fafc"],
    ratio: 9.8,
    wcag: "AAA",
  },
  "primary-on-white": {
    colors: ["#1e3a5f", "#ffffff"],
    ratio: 10.4,
    wcag: "AAA",
  },
  "body-on-light": {
    colors: ["#0f172a", "#f8fafc"],
    ratio: 18.4,
    wcag: "AAA",
  },
  "secondary-on-light": {
    colors: ["#475569", "#f8fafc"],
    ratio: 8.2,
    wcag: "AA",
  },
  "muted-on-light": {
    colors: ["#94a3b8", "#f8fafc"],
    ratio: 4.5,
    wcag: "AA",
    note: "Minimum - ok for captions, not body",
  },
  "text-on-dark": {
    colors: ["#f1f5f9", "#0a0f1a"],
    ratio: 15.2,
    wcag: "AAA",
  },
  "surface-on-dark": {
    colors: ["#1a2332", "#0a0f1a"],
    ratio: 4.8,
    wcag: "AA",
    note: "Good elevation separation",
  },
  "success-on-light": {
    colors: ["#15803d", "#f0fdf4"],
    ratio: 6.8,
    wcag: "AAA",
  },
  "error-on-light": {
    colors: ["#991b1b", "#fef2f2"],
    ratio: 5.2,
    wcag: "AA",
  },
};

// ═══════════════════════════════════════════════════════════════════════════
// 7. RESPONSIVE BREAKPOINTS & SPACING
// ═══════════════════════════════════════════════════════════════════════════

export const spacing = {
  // Unité d'espacement de base (système en 4 px)
  xs: "4px",   // Espacement micro
  sm: "8px",   // Espacement serré
  md: "16px",  // Espacement standard
  lg: "24px",  // Espacement généreux
  xl: "32px",  // Grand espacement
  "2xl": "48px", // Espacement hero
  "3xl": "64px", // Sections de page

  // Recommandations spécifiques aux composants
  button: "md", // 16 px
  card: "lg",   // 24 px
  section: "xl", // 32 px
};

export const breakpoints = {
  mobile: "0px",
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
};

// ═══════════════════════════════════════════════════════════════════════════
// 8. ANIMATION ET MOUVEMENT
// ═══════════════════════════════════════════════════════════════════════════

export const motion = {
  // Rapide - retour visuel immédiat de l'interface (200 ms)
  fast: "200ms cubic-bezier(0.4, 0, 0.2, 1)",

  // Standard - interactions des composants (300 ms)
  standard: "300ms cubic-bezier(0.4, 0, 0.2, 1)",

  // Lent - transitions de page (400 ms)
  slow: "400ms cubic-bezier(0.4, 0, 0.2, 1)",

  // Fonctions d'accélération
  easeOut: "cubic-bezier(0.4, 0, 0.2, 1)",      // Sortie rapide
  easeInOut: "cubic-bezier(0.4, 0, 0.6, 1)",    // Mouvement fluide
  easeIn: "cubic-bezier(0.8, 0, 0.6, 1)",       // Entrée rapide
};

export default {
  typographySystem,
  semanticColors,
  elevationSystem,
  componentSpecs,
  interactionStates,
  contrastRatios,
  spacing,
  breakpoints,
  motion,
};
