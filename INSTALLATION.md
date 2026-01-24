# Guide d'Installation - Portail RH MEF v3

## Prérequis

- **Node.js** : Version 18.x ou supérieure
- **npm** : Version 9.x ou supérieure (inclus avec Node.js)
- **Git** : Pour le contrôle de version

## Installation

### 1. Cloner ou accéder au projet

```bash
cd portail_mef_3
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Copier les assets

Assurez-vous que les fichiers suivants sont présents dans le dossier `public/` :
- `logo.png` - Logo du Ministère de l'Économie et des Finances
- `image.png` - Image de bannière (optionnel)

Vous pouvez copier ces fichiers depuis `portail_mef_2/public/` :

```bash
# Windows
copy ..\portail_mef_2\public\*.png public\

# Linux/Mac
cp ../portail_mef_2/public/*.png public/
```

### 4. Démarrer le serveur de développement

```bash
npm run dev
```

Le portail sera accessible à l'adresse : **http://localhost:3000**

## Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Démarre le serveur de développement |
| `npm run build` | Compile l'application pour la production |
| `npm run start` | Démarre le serveur de production |
| `npm run lint` | Vérifie le code avec ESLint |

## Structure des fichiers

```
portail_mef_3/
├── app/                    # Pages et layouts Next.js App Router
│   ├── globals.css         # Styles CSS globaux
│   ├── layout.tsx          # Layout racine de l'application
│   ├── page.tsx            # Page d'accueil
│   └── not-found.tsx       # Page d'erreur 404
├── components/             # Composants React réutilisables
│   ├── layout/             # Composants de mise en page
│   │   ├── Header.tsx      # En-tête avec navigation utilisateur
│   │   └── Navigation.tsx  # Barre de navigation principale
│   └── ui/                 # Composants d'interface
│       └── Cards.tsx       # Cards, badges, indicateurs
├── context/                # Contextes React
│   └── RoleContext.tsx     # Gestion des rôles utilisateur
├── lib/                    # Utilitaires et services
│   ├── auth.ts             # Fonctions d'authentification
│   └── services.ts         # Définitions des services
├── public/                 # Fichiers statiques
├── types/                  # Définitions TypeScript
│   └── index.ts
├── package.json            # Dépendances et scripts
├── tailwind.config.ts      # Configuration Tailwind CSS
├── tsconfig.json           # Configuration TypeScript
└── next.config.js          # Configuration Next.js
```

## Configuration

### Variables d'environnement (optionnel)

Créez un fichier `.env.local` à la racine du projet :

```env
# URL de base de l'API (pour une future intégration)
NEXT_PUBLIC_API_URL=http://localhost:3001/api

# Environnement
NEXT_PUBLIC_ENV=development
```

### Personnalisation des couleurs

Les couleurs institutionnelles sont définies dans `tailwind.config.ts` :

```typescript
colors: {
  primary: {
    DEFAULT: "#1E3A5F",    // Bleu marine profond
    // ... nuances
  },
  secondary: {
    DEFAULT: "#14532D",    // Vert institutionnel
    // ... nuances
  },
  accent: {
    DEFAULT: "#92400E",    // Or sobre
    // ... nuances
  },
}
```

## Différences avec la Proposition 2

Cette proposition se distingue par :

1. **Design plus sobre** : Moins de couleurs vives, plus de tons neutres
2. **Grille structurée** : Layout basé sur 12 colonnes
3. **Navigation épurée** : Menu horizontal avec indicateurs discrets
4. **Cards minimalistes** : Bordures fines, pas de gradients
5. **Typographie formelle** : Hiérarchie claire et professionnelle

## Dépannage

### Erreur "Module not found"

```bash
# Supprimez node_modules et réinstallez
rm -rf node_modules
npm install
```

### Erreur de port occupé

```bash
# Utilisez un port différent
npm run dev -- -p 3001
```

### Erreur de build TypeScript

```bash
# Vérifiez les erreurs de type
npm run lint
```

## Support

Pour toute question ou problème :
- Consultez le fichier README.md
- Vérifiez la documentation Next.js : https://nextjs.org/docs
- Consultez la documentation Tailwind CSS : https://tailwindcss.com/docs

---

*Ministère de l'Économie et des Finances - Royaume du Maroc*
