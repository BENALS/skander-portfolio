# Portfolio — Skander Ben Salah

Portfolio personnel de **Skander Ben Salah**, étudiant en 3ème année du cycle ingénieur en informatique à **ESPRIT**, conçu avec **React** et **Vite**.

## Aperçu du contenu

- **Accueil** : présentation de mon profil d'étudiant ingénieur en informatique et accès rapide aux sections clés.
- **À propos de moi** : parcours, valeurs, langues et centres d'intérêt.
- **Parcours académique** : timeline verticale (ESPRIT, ISTIC, Lycée Boukornine).
- **Stages en entreprise** : expériences réalisées chez ATB, BIAT et Sotetel.
- **Compétences techniques** : technologies découvertes et utilisées, classées par domaines (backend, frontend, bases de données, autres langages, réseaux & systèmes, outils & méthodes).
- **Projets universitaires** : réalisations académiques et hackathon (ATB, GreenMove – Hackathon Climat & IA 2026, DeepSkyn, She said YES) avec emplacements dédiés aux captures d'écran et aux liens GitHub.
- **Objectifs** : perspectives d'évolution et recherche d'un PFE de 6 mois en développement full-stack à partir de janvier 2027.
- **Contact** : coordonnées directes (e-mail, LinkedIn, GitHub) et formulaire de contact validé côté client.

## Technologies utilisées

- **React 19**
- **Vite 6**
- **CSS moderne** (variables CSS, thème clair/sombre persistant, design responsive ordinateur / tablette / mobile, animations discrètes respectant `prefers-reduced-motion`)
- **Lucide React** (icônes vectorielles)

## Installation et exécution en local

Prérequis : **Node.js 18+** et **npm**.

```bash
# 1. Cloner le dépôt
git clone https://github.com/skanderbensalah/skander-portfolio.git
cd skander-portfolio

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

L'application est ensuite accessible sur `http://localhost:5173`.

## Build de production

```bash
npm run build
npm run preview
```

Le dossier de sortie généré pour le déploiement est `dist/`.

## Personnalisation

Toutes les données du portfolio sont centralisées dans [`src/data/portfolioData.js`](src/data/portfolioData.js) :

- Modifier vos coordonnées dans `contactInfo`.
- Ajouter les liens GitHub de vos projets dans `projectsData.items[...].githubUrl`.
- Ajouter vos captures d'écran dans `public/screenshots/` puis les référencer dans `projectsData.items[...].screenshots`.
- Compléter si besoin les stacks techniques du stage BIAT et des projets DeepSkyn / She said YES.

## Déploiement sur Vercel

Le projet inclut un fichier [`vercel.json`](vercel.json) configuré pour **Vite** :

- **Framework Preset** : `Vite`
- **Build Command** : `npm run build`
- **Output Directory** : `dist`

Chaque `git push` sur la branche `main` déclenche automatiquement un nouveau déploiement sur Vercel.
