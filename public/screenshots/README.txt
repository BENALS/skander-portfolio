Emplacement des captures d'écran des projets
============================================

Pour ajouter des captures d'écran à vos projets :

1. Placez vos images (.png, .jpg ou .webp) dans ce dossier, par exemple :
   - public/screenshots/atb-dashboard.png
   - public/screenshots/atb-cartes.png
   - public/screenshots/greenmove-defis.png
   - public/screenshots/greenmove-classement.png

2. Ouvrez le fichier src/data/portfolioData.js et complétez le tableau `screenshots`
   du projet correspondant :

   screenshots: [
     {
       src: '/screenshots/atb-dashboard.png',
       alt: 'Tableau de bord de l’application de gestion des cartes bancaires',
       caption: 'Vue d’ensemble du tableau de bord',
     },
   ]

Dès qu'au moins une capture est renseignée, la galerie interactive du projet
s'affichera automatiquement à la place de l'aperçu d'attente.

