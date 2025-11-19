# EZCENTIALS - E-commerce Premium

Application e-commerce Next.js pour la vente de produits de luxe et fitness.

## 🚀 Technologies

- **Next.js 16** - Framework React avec App Router
- **React 19** - Bibliothèque UI
- **TypeScript** - Typage statique
- **Tailwind CSS** - Styles
- **Supabase** - Base de données et authentification
- **Vercel Analytics** - Analytics
- **Next/Image** - Optimisation des images
- **SEO optimisé** - Sitemap, robots.txt, métadonnées dynamiques

## 📋 Prérequis

- Node.js 18+ ou supérieur
- npm, yarn ou pnpm
- Compte Supabase (pour la base de données)

## 🛠️ Installation

1. **Cloner le repository**
```bash
git clone <votre-repo-url>
cd E-commerce-1
```

2. **Installer les dépendances**
```bash
npm install
# ou
pnpm install
# ou
yarn install
```

3. **Configurer les variables d'environnement**

Créez un fichier `.env.local` à la racine du projet avec les variables suivantes :

```env
NEXT_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_cle_anon_ici
SUPARBASE_SERVICE_ROLE_KEY=votre_cle_service_role_ici
NEXT_PUBLIC_SITE_URL=https://votre-domaine.vercel.app
```

⚠️ **IMPORTANT** : 
- Ne commitez JAMAIS le fichier `.env.local` dans Git. Il contient des informations sensibles.
- Le projet supporte aussi les anciennes variables `NEXT_PUBLIC_SUPARBASE_URL` et `NEXT_PUBLIC_SUPARBSE_ANON_KEY` pour la compatibilité.

4. **Lancer le serveur de développement**
```bash
npm run dev
# ou
pnpm dev
# ou
yarn dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 🏗️ Build de production

```bash
npm run build
npm run start
```

## 📦 Scripts disponibles

- `npm run dev` - Lance le serveur de développement
- `npm run build` - Crée une build de production
- `npm run start` - Lance le serveur de production
- `npm run lint` - Vérifie le code avec ESLint
 - `npm run scrape:html` - Lance le scraper HTML léger (`scripts/scrape_24s_html.js`)
 - `npm run import:24s` - Normalise et génère `lib/imported_products.ts` à partir de `scripts/scrape-output/all-24s-products.json`
 - `npm run build:opt` - Build optimisée pour production (standalone output)

## 🚢 Déploiement

### Déploiement sur Vercel (Recommandé)

1. **Connecter votre repository GitHub à Vercel**
   - Allez sur [vercel.com](https://vercel.com)
   - Importez votre repository

2. **Configurer les variables d'environnement**
   - Dans les paramètres du projet Vercel
   - Ajoutez toutes les variables de `.env.local` dans la section "Environment Variables"
   - ⚠️ Assurez-vous que `SUPARBASE_SERVICE_ROLE_KEY` est bien configurée (cette clé ne doit jamais être exposée côté client)

3. **Déployer**
   - Vercel détectera automatiquement Next.js
   - Le déploiement se fera automatiquement à chaque push sur la branche principale

### Déploiement sur d'autres plateformes

#### Netlify
1. Connectez votre repository
2. Configurez les variables d'environnement dans les paramètres
3. Build command: `npm run build`
4. Publish directory: `.next`

#### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🔒 Sécurité

- ✅ Le fichier `.gitignore` est configuré pour exclure les fichiers sensibles
- ⚠️ Ne commitez JAMAIS les fichiers `.env*` ou `bd.env.local`
- ⚠️ La clé `SUPARBASE_SERVICE_ROLE_KEY` ne doit être utilisée que côté serveur (dans les API routes uniquement)
- ⚠️ Les variables `NEXT_PUBLIC_*` sont exposées côté client
- ✅ Headers de sécurité configurés dans `next.config.mjs`
- ✅ Validation des variables d'environnement au démarrage

## 📝 Structure du projet

```
E-commerce-1/
├── app/              # Pages et routes Next.js (App Router)
│   ├── auth/        # Pages d'authentification
│   ├── checkout/    # Pages de paiement
│   ├── product/     # Pages produits avec métadonnées SEO
│   ├── layout.tsx   # Layout principal avec métadonnées
│   ├── page.tsx     # Page d'accueil
│   ├── sitemap.ts   # Sitemap dynamique pour SEO
│   └── robots.ts    # Configuration robots.txt
├── components/       # Composants React réutilisables
├── lib/             # Utilitaires et contextes
│   └── supabaseClient.ts  # Client Supabase configuré
├── hooks/           # Hooks React personnalisés
├── public/          # Fichiers statiques
└── styles/          # Fichiers CSS globaux
```

## ✨ Optimisations implémentées

- ✅ **Images optimisées** : Utilisation de `next/image` avec lazy loading et formats modernes (AVIF, WebP)
- ✅ **SEO** : Métadonnées dynamiques, sitemap, robots.txt, Open Graph, Twitter Cards
- ✅ **Performance** : Compression, minification SWC, headers de sécurité
- ✅ **SSR/SSG** : Compatible avec le rendu serveur de Next.js
- ✅ **Accessibilité** : Attributs alt sur toutes les images, structure sémantique

## 🐛 Dépannage

### Erreur "next n'est pas reconnu"
```bash
npm install
```

### Erreurs de build TypeScript
Vérifiez que tous les types sont corrects. La configuration actuelle ignore les erreurs TypeScript (`ignoreBuildErrors: true`), mais il est recommandé de les corriger.

### Problèmes avec Supabase
- Vérifiez que vos variables d'environnement sont correctement configurées
- Assurez-vous que votre projet Supabase est actif
- Vérifiez les permissions RLS (Row Level Security) dans Supabase

## 📄 Licence

ISC

## 👤 Auteur

Votre nom ici

---

**Note** : Ce projet est en cours de développement. Assurez-vous de tester toutes les fonctionnalités avant le déploiement en production.

