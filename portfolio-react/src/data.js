export const skills = [
  {
    title: 'Data & analyse',
    items: [
      'Nettoyage & préparation des données',
      'SQL',
      'Excel',
      'Excel VBA',
      'Power BI (DAX)',
      'IBM Cognos Analytics',
      'Visualisation de données',
      'Data storytelling',
      'Web scraping',
    ],
  },
  {
    title: 'Python pour la data',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'BeautifulSoup', 'yfinance'],
  },
  {
    title: 'Bases de données',
    items: ['MySQL / MariaDB', 'SQL', 'phpMyAdmin', 'XAMPP', 'Modélisation de données', 'Merise'],
  },
  {
    title: 'Développement web',
    items: ['HTML5', 'CSS3', 'JavaScript (ES6)', 'React', 'Angular', 'Tailwind CSS', 'Laravel', 'Spring Boot', 'REST API'],
  },
  {
    title: 'Programmation',
    items: ['C', 'C++', 'Java', 'Java EE (J2EE)', 'PHP'],
  },
  {
    title: 'Scripting & automatisation',
    items: ['Bash (Unix / Linux)', 'PowerShell', 'Automatisation de tâches répétitives'],
  },
  {
    title: 'Outils',
    items: ['Git', 'GitHub', 'Visual Studio Code', 'Figma', 'Adobe XD', 'PyCharm', 'Spyder', 'Eclipse'],
  },
  {
    title: 'Linux & systèmes',
    items: ['Linux', 'Windows', 'Ligne de commande', 'Fichiers & permissions', 'Administration système'],
  },
  {
    title: 'Réseaux informatiques',
    items: ['Switches & routeurs', 'VLAN', 'Cisco Packet Tracer', 'Sécurité informatique'],
  },
];

export const softSkills = [
  'Esprit analytique',
  'Rigueur et précision',
  'Curiosité',
  'Esprit de synthèse',
  'Résolution de problèmes',
  'Communication',
  'Travail en équipe',
  "Autonomie et capacité d\u2019apprentissage",
];

export const experience = [
  {
    date: 'Février 2025 — septembre 2026',
    title: 'Employé étudiant — Logistique et relation client',
    org: 'Intermarché — Genlis, France',
    bullets: [
      'Gestion des stocks, contrôle qualité et relation client en environnement exigeant.',
    ],
  },
  {
    date: 'Mai — Juillet 2023',
    title: 'Stagiaire — Développement web app',
    org: 'Procheck — Casablanca, Maroc',
    bullets: [
      "Développement et maintenance du front-end d\u2019une application web avec le framework JavaScript AngularJS.",
    ],
  },
];

export const projects = [
  {
    title: "Analyse de l\u2019attrition RH — pipeline data",
    stack: ['Python', 'Pandas', 'Power BI', 'DAX'],
    bullets: [
      'Nettoyage et analyse de 1 470 profils RH avec Pandas.',
      "Identification des facteurs clés d\u2019attrition via Python.",
      "Dashboard Power BI interactif en 3 pages, avec mesures DAX.",
      "Mise en évidence d\u2019un taux d\u2019attrition de 16,1 % et d\u2019un risque 3 fois supérieur lié aux heures supplémentaires.",
    ],
    links: [
      { label: 'github.com/khalid-oumima/hr-attrition-analysis', url: 'https://github.com/khalid-oumima/hr-attrition-analysis' },
    ],
  },
  {
    title: 'Erasme — site web pour une école',
    stack: ['HTML', 'CSS', 'JavaScript'],
    bullets: [
      "Site front-end conçu et développé pour une école, avec une interface fluide et intuitive.",
    ],
    links: [
      { label: 'Voir la démo ↗', url: 'https://khalid-oumima.github.io/Erasme/' },
      { label: 'github.com/khalid-oumima/Erasme', url: 'https://github.com/khalid-oumima/Erasme' },
    ],
  },
];

export const otherProjects = [
  {
    title: 'Analyse e-commerce & segmentation RFM',
    stack: ['Python', 'Pandas', 'RFM'],
    bullets: [
      'Analyse de 8000+ transactions et segmentation client par méthode RFM.',
      'Identification des clients à risque et des clients premium.',
    ],
    links: [
      { label: 'github.com/khalid-oumima/ecommerce-data-analysis', url: 'https://github.com/khalid-oumima/ecommerce-data-analysis' },
    ],
  },
  {
    title: 'Prédiction du churn client',
    stack: ['Python', 'Scikit-learn', 'Random Forest', 'Streamlit'],
    bullets: [
      "Modèle de machine learning pour prédire l\u2019attrition client sur 7000+ données ; accuracy de 80 %.",
      'Application interactive pour simuler des profils clients.',
    ],
    links: [
      { label: 'github.com/khalid-oumima/customer-churn-prediction', url: 'https://github.com/khalid-oumima/customer-churn-prediction' },
    ],
  },
  {
    title: 'Assistant IA — architecture RAG',
    stack: ['Python', 'LangChain', 'FAISS', 'Llama 3', 'Streamlit'],
    bullets: [
      "Chatbot qui analyse des documents PDF par recherche sémantique (base vectorielle FAISS).",
      'Déploiement local via Ollama pour la confidentialité des données.',
    ],
    links: [
      { label: 'github.com/khalid-oumima/MON-CHATBOT-RAG', url: 'https://github.com/khalid-oumima/MON-CHATBOT-RAG' },
    ],
  },
];

export const education = [
  {
    date: '2026 — 2027',
    title: 'BUT2 MMI — parcours Développement web',
    org: 'I.U.T. Clermont Auvergne — site du Puy-en-Velay',
  },
  {
    date: '2025 — 2026',
    title: 'Cycle ingénieur électronique informatique (BAC+3)',
    org: 'ESEO — campus de Dijon',
  },
  {
    date: '2024 — 2025',
    title: 'CPGE ATS — Ingénierie industrielle',
    org: 'Lycée Gustave Eiffel — Dijon',
  },
  {
    date: '2021 — 2024',
    title: 'BTS Systèmes et Réseaux Informatiques',
    org: 'Lycée Alkhaouarizmi — Casablanca, Maroc',
  },
  {
    date: '2020 — 2021',
    title: 'L1 Sciences économiques et gestion',
    org: 'FSJES Ain Chock — Casablanca, Maroc',
  },
  {
    date: '2019 — 2020',
    title: 'Baccalauréat technique — Génie électrique',
    org: 'Lycée Alkhaouarizmi — Casablanca, Maroc',
  },
];

export const certifications = [
  'Microsoft PL-300 Power BI Data Analyst — Coursera',
  'IBM Data Analyst — Coursera',
  'Python — HackerRank',
  'SQL — HackerRank',
  'JavaScript — HackerRank',
  'React — HackerRank',
  'CSS — HackerRank',
  'HTML — SoloLearn',
];

export const interests = [
  { label: 'Sport', value: 'football, musculation' },
  { label: 'Voyages', value: 'découverte de nouvelles cultures et destinations' },
  { label: 'Création de contenu', value: 'photographie et partage de voyages sur Instagram' },
];

export const languages = [
  { name: 'Français', level: 'Courant' },
  { name: 'Anglais', level: 'B2' },
  { name: 'Arabe', level: 'Maternelle' },
];

export const contact = {
  email: 'oumima.khalid.24@gmail.com',
  phone: '+33 6 15 15 41 02',
  phoneHref: 'tel:+33615154102',
  linkedin: 'https://www.linkedin.com/in/khalid-oumima/',
  github: 'https://github.com/khalid-oumima',
  instagram: 'https://www.instagram.com/itskhalidverse',
};
