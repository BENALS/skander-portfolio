/**
 * ============================================================================
 * CONFIGURATION PRINCIPALE DU PORTFOLIO — SKANDER BEN SALAH
 * ============================================================================
 * Informations complétées à partir du CV.
 * Éléments restant optionnels à renseigner ultérieurement :
 * - Les liens des dépôts GitHub de vos projets (`projectsData.items[...].githubUrl`)
 * - Vos captures d'écran dans `public/screenshots/` (`projectsData.items[...].screenshots`)
 * - Les stacks techniques marquées « à compléter » sur le CV (BIAT, DeepSkyn, She said YES)
 */

export const contactInfo = {
  email: 'skanderbensalah10@gmail.com',
  phone: '+216 26 731 892',
  phoneHref: 'tel:+21626731892',
  location: 'Hammam-Lif, Tunisie',
  linkedinUrl: 'https://www.linkedin.com/in/skanderbensalah',
  linkedinHandle: 'linkedin.com/in/skanderbensalah',
  githubUrl: 'https://github.com/skanderbensalah',
  githubHandle: 'github.com/skanderbensalah',
};

export const navigationLinks = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'apropos', label: 'À propos' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'stages', label: 'Stages' },
  { id: 'competences', label: 'Compétences' },
  { id: 'projets', label: 'Projets' },
  { id: 'objectifs', label: 'Objectifs' },
  { id: 'contact', label: 'Contact' },
];

export const heroData = {
  name: 'Skander Ben Salah',
  initials: 'SB',
  badge: '3ème année • Cycle ingénieur en informatique — ESPRIT',
  headline: 'Étudiant ingénieur en informatique | Développement logiciel et technologies web',
  paragraphs: [
    "Bienvenue sur mon portfolio ! Je m'appelle Skander Ben Salah et je suis actuellement étudiant en troisième année du cycle ingénieur en informatique à ESPRIT.",
    "Passionné par les nouvelles technologies et le développement informatique, je m'intéresse particulièrement à la conception et au développement d'applications web, aux systèmes d'information et aux solutions logicielles.",
    "Au cours de mon parcours universitaire, j'ai eu l'occasion de découvrir différentes technologies et de réaliser plusieurs projets qui m'ont permis de mettre en pratique mes connaissances, de développer mon esprit d'analyse et d'améliorer ma capacité à résoudre des problèmes.",
    "À travers ce portfolio, je souhaite partager mon parcours, mes compétences, mes réalisations et mon évolution dans le domaine de l'informatique.",
  ],
  highlights: [
    {
      label: 'Formation actuelle',
      value: '3ème année du cycle ingénieur en informatique',
      detail: 'ESPRIT, Ariana — Depuis Sept. 2024',
    },
    {
      label: 'Formation initiale',
      value: 'Licence en Réseaux et Télécommunications',
      detail: 'ISTIC, Borj Cédria — 2020 – 2024',
    },
    {
      label: 'Stages réalisés',
      value: '4 stages en développement web et réseaux',
      detail: 'ATB (×2), BIAT et Sotetel',
    },
    {
      label: 'Perspective',
      value: "Recherche d'un PFE de 6 mois en développement full-stack",
      detail: 'À partir de janvier 2027 • Hammam-Lif, Tunisie',
    },
  ],
};

export const aboutData = {
  eyebrow: 'À propos de moi',
  title: 'Qui suis-je ?',
  paragraphs: [
    "Je suis un étudiant en informatique motivé, curieux et passionné par le monde du développement logiciel et des nouvelles technologies.",
    "Mon parcours a commencé par une licence en Réseaux et Télécommunications à l'ISTIC, où j'ai acquis des connaissances fondamentales dans les réseaux informatiques, les systèmes et les infrastructures de communication.",
    "Souhaitant approfondir mes connaissances et élargir mes compétences dans le domaine du développement informatique, j'ai poursuivi mes études à ESPRIT, où je suis actuellement en troisième année du cycle ingénieur en informatique.",
    "Durant mon parcours universitaire, j'ai travaillé sur différents projets académiques qui m'ont permis de découvrir plusieurs environnements de développement, de manipuler différentes technologies et de comprendre les différentes étapes de réalisation d'une application informatique.",
    "J'accorde une importance particulière à l'apprentissage continu, au travail en équipe, à la recherche de solutions et à l'amélioration de mes compétences techniques.",
    "Mon objectif est de continuer à progresser, de mettre en pratique mes connaissances dans des projets concrets et de développer progressivement mon expérience dans le monde professionnel.",
  ],
  pillars: [
    {
      icon: 'BookOpen',
      title: 'Apprentissage continu',
      description:
        "Découvrir régulièrement de nouvelles technologies, approfondir les bases et progresser à travers la pratique.",
    },
    {
      icon: 'Users',
      title: 'Travail en équipe',
      description:
        "Collaborer sur des projets universitaires et lors de mes stages pour avancer ensemble vers des solutions concrètes.",
    },
    {
      icon: 'Lightbulb',
      title: 'Esprit d’analyse',
      description:
        "Comprendre un besoin, décomposer un problème technique et construire une approche structurée étape par étape.",
    },
    {
      icon: 'Layers',
      title: 'Double culture technique',
      description:
        "Allier les bases acquises en réseaux et télécommunications au développement d'applications logicielles et web.",
    },
  ],
  languages: [
    { name: 'Français', level: 'Courant' },
    { name: 'Arabe', level: 'Courant' },
    { name: 'Anglais', level: 'Intermédiaire' },
  ],
  interests: ['Football', 'Nouvelles technologies', 'Développement personnel'],
};

export const educationData = {
  eyebrow: 'Mon parcours académique',
  title: 'Formation universitaire et scolaire',
  intro:
    "Un parcours progressif qui m'a permis de bâtir des bases solides en réseaux et systèmes avant de m'orienter vers l'ingénierie informatique et le développement logiciel.",
  items: [
    {
      id: 'esprit',
      status: 'En cours',
      period: 'Depuis Sept. 2024',
      location: 'Ariana, Tunisie',
      institution: "ESPRIT – École Supérieure Privée d'Ingénierie et de Technologies",
      levelLabel: 'Niveau',
      degree: '3ème année du cycle ingénieur en informatique',
      paragraphs: [
        "Je poursuis actuellement mes études en cycle ingénieur informatique à ESPRIT. Cette formation me permet d'approfondir mes connaissances en développement logiciel, programmation, conception des systèmes informatiques et nouvelles technologies.",
        "Les différents travaux pratiques et projets universitaires me permettent de mettre en application les notions étudiées et de développer une approche méthodique face aux problèmes techniques.",
      ],
      focusTags: [
        'Développement logiciel',
        'Programmation',
        'Conception des systèmes informatiques',
        'Projets universitaires',
      ],
    },
    {
      id: 'istic',
      status: 'Diplôme obtenu',
      period: 'Sept. 2020 – Mai 2024',
      location: 'Borj Cédria, Tunisie',
      institution:
        "ISTIC – Institut Supérieur des Technologies de l'Information et de la Communication",
      levelLabel: 'Diplôme',
      degree: 'Licence en Réseaux et Télécommunications',
      paragraphs: [
        "Cette formation m'a permis d'acquérir des bases solides dans les réseaux informatiques, les télécommunications, les systèmes et les technologies de communication.",
        "J'ai également découvert différents outils de configuration, de simulation et d'administration des réseaux informatiques.",
      ],
      focusTags: [
        'Réseaux informatiques',
        'Télécommunications',
        'Systèmes',
        'Simulation et administration réseau',
      ],
    },
    {
      id: 'lycee-boukornine',
      status: 'Diplôme obtenu',
      period: 'Sept. 2019 – Juin 2020',
      location: 'Hammam-Lif, Tunisie',
      institution: 'Lycée Boukornine',
      levelLabel: 'Diplôme',
      degree: 'Baccalauréat',
      paragraphs: [
        "Obtention du baccalauréat au Lycée Boukornine à Hammam-Lif, étape qui a ouvert mon parcours vers les études supérieures en informatique et technologies de la communication.",
      ],
      focusTags: ['Enseignement secondaire', 'Hammam-Lif'],
    },
  ],
};

export const internshipsData = {
  eyebrow: 'Expériences de stage',
  title: 'Mes stages en entreprise',
  intro:
    "En complément de ma formation universitaire, j'ai effectué quatre stages en entreprise qui m'ont permis de découvrir le fonctionnement des équipes informatiques, de participer à des applications concrètes et de relier mes acquis théoriques à des besoins réels.",
  items: [
    {
      id: 'stage-atb-2026',
      role: 'Stagiaire Développeur Full-Stack',
      company: 'Arab Tunisian Bank (ATB)',
      period: 'Juil. 2026 – Sept. 2026',
      location: 'Tunis, Tunisie',
      projectTitle: 'Portail web de gestion des ressources humaines',
      summary:
        "Stage d'été consacré à la conception et au développement d'un portail RH full-stack livré en 44 jours pour trois profils d'utilisateurs (employé, manager et administrateur).",
      tasks: [
        "Conception et développement d'un portail RH full-stack adapté à 3 profils : employé, manager et administrateur.",
        "Sécurisation de l'application avec authentification JWT, réinitialisation de mot de passe, changement obligatoire du mot de passe à la première connexion et permissions dynamiques par menu selon la hiérarchie.",
        "Implémentation de la gestion des congés avec calcul automatique des soldes, suivi des présences, génération de documents PDF (attestations, fiches de paie) et messagerie interne.",
        "Réalisation d'un tableau de bord statistique RH et des tests d'intégration.",
      ],
      technologies: ['Spring Boot', 'React', 'TypeScript', 'Material UI', 'MySQL'],
    },
    {
      id: 'stage-atb-2025',
      role: 'Stagiaire Développeur Full-Stack',
      company: 'Arab Tunisian Bank (ATB)',
      period: 'Août 2025 – Sept. 2025',
      location: 'Tunis, Tunisie',
      projectTitle: 'Application de gestion des cartes bancaires',
      summary:
        "Développement d'une application web de suivi et de gestion des cartes bancaires, de l'analyse des besoins jusqu'à l'interface utilisateur.",
      tasks: [
        "Développement d'une application web avec attribution automatique des positions de cartes et recherche rapide.",
        "Ajout d'un tableau de bord statistique de suivi des opérations.",
        "Participation à l'analyse des besoins, à la modélisation UML et au développement full-stack.",
      ],
      technologies: ['Spring Boot', 'React', 'MySQL', 'UML'],
    },
    {
      id: 'stage-biat-2024',
      role: 'Stagiaire Développeur',
      company: 'BIAT',
      period: 'Févr. 2024 – Mai 2024',
      location: 'Tunis, Tunisie',
      projectTitle: "Plateforme de supervision et d'analyse des logs réseau",
      summary:
        "Stage de fin de licence portant sur la centralisation, l'analyse et la visualisation des journaux d'équipements réseau.",
      tasks: [
        "Centralisation dans une base de données des logs de plusieurs routeurs, avec filtrage, recherche et visualisation en temps réel.",
        "Mise en place d'alertes automatiques et d'une gestion sécurisée des utilisateurs.",
      ],
      // Ajoutez ici la stack technique utilisée lors du stage BIAT si vous souhaitez l'afficher
      technologies: [],
    },
    {
      id: 'stage-sotetel-2023',
      role: 'Stagiaire Réseaux et Systèmes',
      company: 'Sotetel',
      period: 'Juil. 2023 – Août 2023',
      location: 'Charguia, Tunisie',
      projectTitle: 'Configuration, supervision et maintenance réseau',
      summary:
        "Première immersion en entreprise dans le domaine des réseaux et télécommunications au contact d'équipements et d'infrastructures réels.",
      tasks: [
        "Participation à la configuration, à la supervision et à la maintenance des équipements et infrastructures réseau.",
        "Analyse des logs des routeurs pour diagnostiquer les anomalies.",
      ],
      technologies: ['Réseaux', 'Supervision', 'Diagnostic des logs routeurs'],
    },
  ],
};

export const skillsData = {
  eyebrow: 'Mes compétences techniques',
  title: "Les technologies que j'ai découvertes et utilisées",
  intro:
    "Au fil de mon parcours universitaire, de mes stages et de mes projets personnels et académiques, j'ai eu l'occasion de travailler avec plusieurs langages de programmation, frameworks et outils de développement. Je continue à approfondir ces technologies et à découvrir de nouveaux environnements.",
  categories: [
    {
      id: 'backend',
      icon: 'Server',
      title: 'Développement backend',
      skills: [
        'Java',
        'Spring Boot',
        'Spring Data JPA',
        'Spring Security',
        'JWT',
        'API REST',
        'PHP',
        'Symfony',
        'Doctrine ORM',
        'Laravel',
        'NestJS',
        'Django',
        'Programmation orientée objet',
      ],
    },
    {
      id: 'frontend',
      icon: 'Layout',
      title: 'Développement frontend',
      skills: [
        'React.js',
        'TypeScript',
        'JavaScript',
        'Angular',
        'Material UI',
        'Vite',
        'HTML',
        'CSS',
        'Bootstrap',
        'Twig',
        'AJAX',
      ],
    },
    {
      id: 'databases',
      icon: 'Database',
      title: 'Bases de données',
      skills: [
        'MySQL',
        'PostgreSQL',
        'Oracle',
        'SQL',
        'PL/SQL',
        'Conception et gestion des bases de données',
      ],
    },
    {
      id: 'languages',
      icon: 'Code2',
      title: 'Autres langages',
      skills: ['Python', 'C', 'C++', 'MATLAB'],
    },
    {
      id: 'networks',
      icon: 'Network',
      title: 'Réseaux et systèmes',
      skills: [
        'Linux',
        'Windows',
        'Cisco Packet Tracer',
        'GNS3',
        'EVE-NG',
        'Huawei eNSP',
      ],
    },
    {
      id: 'tools',
      icon: 'Wrench',
      title: 'Outils et méthodes',
      skills: [
        'Git',
        'GitHub',
        'IntelliJ IDEA',
        'Visual Studio Code',
        'Eclipse',
        'NetBeans',
        'UML',
        "Tests d'intégration",
      ],
    },
  ],
};

export const projectsData = {
  eyebrow: 'Mes projets universitaires',
  title: 'Mes réalisations',
  intro:
    "Les projets réalisés durant mon parcours universitaire et mes stages représentent une partie importante de mon apprentissage. Ils m'ont permis de passer de la théorie à la pratique, de découvrir de nouvelles technologies et de participer aux différentes étapes du développement d'applications informatiques.",
  items: [
    {
      id: 'gestion-cartes-atb',
      category: 'Projet universitaire • Contexte de stage',
      title: 'Application de gestion des cartes bancaires – ATB',
      paragraphs: [
        "Dans le cadre d'un projet universitaire réalisé à partir d'un contexte de stage, j'ai participé au développement d'une application web destinée à faciliter la gestion et le suivi des cartes bancaires.",
        "L'application permet notamment de gérer les cartes, d'effectuer des recherches, d'affecter des positions et de consulter différentes statistiques à travers une interface dédiée.",
        "Ce projet m'a permis de découvrir davantage le développement d'applications web avec une architecture frontend/backend et de travailler avec une base de données relationnelle.",
      ],
      technologies: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'UML'],
      features: [
        'Gestion des cartes bancaires.',
        'Recherche et filtrage.',
        'Affectation des positions.',
        'Tableau de bord et statistiques.',
        'Gestion des rôles Administrateur et Employé.',
      ],
      // Ajoutez l'URL exacte du dépôt GitHub ici dès qu'elle est disponible
      githubUrl: '',
      screenshots: [],
      screenshotPlaceholderLabel:
        "Emplacement prévu pour les captures d'écran de l'application ATB",
    },
    {
      id: 'greenmove-hackathon',
      category: 'Hackathon Climat & IA 2026',
      title: 'GreenMove – Hackathon Climat & IA 2026',
      paragraphs: [
        "GreenMove est un projet développé dans le cadre du Hackathon Climat & IA 2026. L'objectif est de proposer une plateforme encourageant les comportements écologiques à travers un système de défis, de récompenses et de participation collective.",
        "Le projet m'a permis de découvrir le développement avec Django, l'intégration de fonctionnalités interactives et l'utilisation de méthodes d'intelligence artificielle pour l'analyse et l'organisation des données.",
      ],
      technologies: ['Python', 'Django', 'WebSockets', 'Machine Learning', 'K-Means'],
      features: [
        'Gestion des défis écologiques.',
        'Système de badges et récompenses.',
        'Gestion des équipes.',
        'Attribution de points liés aux actions écologiques.',
        'Classement dynamique.',
      ],
      githubUrl: '',
      screenshots: [],
      screenshotPlaceholderLabel:
        "Emplacement prévu pour les captures d'écran de la plateforme GreenMove",
    },
    {
      id: 'deepskyn',
      category: 'Projet académique • IA & Web',
      title: "DeepSkyn – Application web d'analyse cutanée par IA",
      paragraphs: [
        "DeepSkyn est un projet académique visant à concevoir une application web dédiée au diagnostic de l'état de la peau à l'aide de l'intelligence artificielle, ainsi qu'au suivi personnalisé dans le temps.",
        "L'application associe l'analyse des paramètres cutanés à des recommandations ciblées et à un assistant conversationnel exploitant les résultats obtenus.",
      ],
      // Complétez ici la stack technique utilisée pour DeepSkyn
      technologies: [],
      features: [
        "Diagnostic de l'état de la peau (hydratation, acné, rides).",
        "Suivi de l'évolution et comparaison des analyses.",
        'Recommandations personnalisées de produits et filtrage avancé.',
        "Chatbot exploitant les résultats d'analyse.",
        'Gestion des sessions multi-appareils.',
      ],
      githubUrl: '',
      screenshots: [],
      screenshotPlaceholderLabel:
        "Emplacement prévu pour les captures d'écran de l'application DeepSkyn",
    },
    {
      id: 'she-said-yes',
      category: 'Projet académique • Application web',
      title: "She said YES – Application web d'organisation de mariage",
      paragraphs: [
        "She said YES est une application web académique dédiée à la planification complète d'un mariage. Elle centralise les différents prestataires afin d'aider les utilisateurs à organiser leur événement plus simplement.",
        "La plateforme permet de consulter les offres disponibles, de comparer les services proposés et de structurer chaque étape de la préparation.",
      ],
      // Complétez ici la stack technique utilisée pour She said YES
      technologies: [],
      features: [
        "Planification complète de l'événement.",
        'Gestion des prestataires (robes, coiffeuses, hôtels).',
        'Sélection et comparaison des services.',
      ],
      githubUrl: '',
      screenshots: [],
      screenshotPlaceholderLabel:
        "Emplacement prévu pour les captures d'écran de She said YES",
    },
  ],
};

export const objectivesData = {
  eyebrow: 'Mes objectifs',
  title: 'Mes objectifs et mes ambitions',
  calloutBadge: 'Perspective académique',
  calloutTitle: "Recherche d'un PFE de 6 mois en développement full-stack (Janvier 2027)",
  calloutSubtitle:
    "Intégrer une équipe informatique à partir de janvier 2027 pour mettre en pratique mes acquis, contribuer à un projet concret et franchir une nouvelle étape dans mon parcours.",
  paragraphs: [
    "Mon objectif est de continuer à développer mes compétences dans le domaine de l'informatique et de mettre en pratique les connaissances acquises durant mon parcours universitaire.",
    "Je souhaite notamment approfondir mes connaissances en développement logiciel, participer à des projets concrets et découvrir les méthodes de travail utilisées au sein des équipes informatiques.",
    "Je suis particulièrement intéressé par les opportunités qui me permettront d'apprendre, de relever de nouveaux défis techniques et de contribuer à la réalisation de solutions utiles et innovantes.",
    "Dans cette perspective, je suis actuellement à la recherche d'un projet de fin d'études (PFE 2027) d'une durée de 6 mois en développement full-stack à partir de janvier 2027, qui me permettra de franchir une nouvelle étape dans mon parcours académique et professionnel.",
  ],
};

export const contactSectionData = {
  eyebrow: 'Contact',
  title: 'Échangeons ensemble !',
  paragraphs: [
    "Vous souhaitez échanger avec moi à propos de mon parcours, de mes projets universitaires ou d'une éventuelle opportunité de stage ou de PFE ?",
    "Je serais ravi de pouvoir discuter avec vous et d'en apprendre davantage sur vos projets et vos activités.",
    "N'hésitez pas à me contacter.",
  ],
};
