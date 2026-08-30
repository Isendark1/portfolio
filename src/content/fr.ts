import type { ExperienceGroup, ExperienceRole, PortfolioContent } from "./types"

type LegacyFrenchRole = Omit<ExperienceRole, "proofPoints"> & {
  company: string
  companyDetail?: string
  location: string
  proofPoints?: ExperienceRole["proofPoints"]
}

function groupFrenchExperience(roles: LegacyFrenchRole[]): ExperienceGroup[] {
  const evidence: Record<string, ExperienceRole["proofPoints"]> = {
    "opteamis-data-ai-lead": [{ value: "6", label: "produits IA" }, { value: "30 k€", label: "économie annuelle estimée" }, { value: "50+", label: "KPIs alignés" }],
    "opteamis-data-ai-engineer": [{ value: "200K+", label: "CV indexés" }, { value: "170+", label: "tools MCP" }, { value: "300+", label: "tables industrialisées" }],
    "freelance-ai-engineer": [{ value: "2", label: "missions client" }, { value: "40+", label: "indicateurs MAIF" }],
    "societe-generale-data-analytics-engineer": [{ value: "7", label: "filières" }, { value: "21", label: "centres de services" }],
    "etis-ai-engineer": [{ value: "97 %", label: "précision" }, { value: "43/s", label: "images traitées" }, { value: "3×", label: "latence réduite" }],
    "taza-data-analytics-engineer": [{ value: "300", label: "agents couverts" }],
  }
  const metadata: Record<string, Pick<ExperienceGroup, "id" | "organisation" | "organisationDetail" | "location" | "kind">> = {
    Opteamis: { id: "opteamis", organisation: "Opteamis", organisationDetail: "Startup French Tech 120", location: "Paris, France", kind: "organisation" },
    "CHU Metz et MAIF Assurance": { id: "freelance", organisation: "Freelance", organisationDetail: "Ingénierie Data & IA indépendante", location: "Paris, France", kind: "freelance" },
    "Société Générale": { id: "societe-generale", organisation: "Société Générale", location: "Paris, France", kind: "organisation" },
    "ETIS Lab": { id: "etis-lab", organisation: "ETIS Lab", organisationDetail: "Laboratoire de recherche ENSEA", location: "Paris, France", kind: "organisation" },
    "Préfecture de Taza": { id: "taza-prefecture", organisation: "Préfecture de Taza", location: "Taza, Maroc", kind: "organisation" },
  }
  const grouped = new Map<string, ExperienceGroup>()
  for (const role of roles) {
    const info = metadata[role.company]
    if (!info) continue
    const { company: _company, companyDetail: _companyDetail, ...base } = role
    const normalized: ExperienceRole = {
      ...base,
      proofPoints: role.proofPoints ?? evidence[role.id] ?? [],
    }
    const group = grouped.get(info.id) ?? { ...info, engagements: [], roles: [] }
    group.roles.push(normalized)
    if (info.id === "freelance" && group.engagements.length === 0) {
      group.engagements = [
        { id: "chu-metz", client: "CHU Metz", location: "Paris, France", summary: "Socle cloud et IA sécurisé pour l’exploration des données de santé.", proofPoints: [{ value: "GCP", label: "gouvernance configurée" }], achievements: [], technologies: ["GCP", "Qdrant", "Microsoft Fabric"] },
        { id: "maif-insurance", client: "MAIF Assurance", location: "Paris, France", logo: { src: "/brands/maif.svg", alt: "Logo MAIF", shape: "square" }, summary: "Workflow trimestriel automatisé pour l’analytics assurance.", proofPoints: [{ value: "40+", label: "indicateurs techniques" }], achievements: [], technologies: ["VBA", "Power BI"] },
      ]
    }
    grouped.set(info.id, group)
  }
  return Array.from(grouped.values())
}

export const frenchContent = {
  meta: {
    title: "Nasrallah Mohammi — Data & AI Lead",
    description:
      "Data & AI Lead spécialisé dans les produits IA en production, les plateformes data cloud et les systèmes à impact métier mesurable.",
  },
  navigation: {
    primaryLabel: "Navigation principale",
    skipToContentLabel: "Aller au contenu",
    openMenuLabel: "Ouvrir le menu",
    closeMenuLabel: "Fermer le menu",
    themeLabels: {
      useLight: "Utiliser le thème clair",
      useDark: "Utiliser le thème sombre",
    },
    homeLabel: "Accueil",
    items: [
      { label: "Réalisations", href: "/work" },
      { label: "Expérience", href: "/experience" },
      { label: "À propos", href: "/about" },
      { label: "Articles", href: "/writing" },
      { label: "Contact", href: "/contact" },
    ],
  },
  profile: {
    name: "Nasrallah Mohammi",
    role: "Data & AI Lead",
    hero: "Je transforme les roadmaps Data & IA en systèmes de production.",
    introduction:
      "Je définis des roadmaps Data & IA et construis les produits, APIs et plateformes cloud qui les concrétisent. Mon travail couvre les pipelines LLM, les systèmes RAG et agentiques, les APIs production-ready et les plateformes data, avec un objectif constant : un impact métier mesurable.",
    location: "Paris, France",
    availability:
      "Ouvert aux CDI et aux missions freelance sur des projets Data & IA à fort impact.",
    email: "nasr.mohammi@gmail.com",
    phone: "+33765772699",
    portrait: "/pdp.jpg",
    portraitAlt: "Portrait de Nasrallah Mohammi",
    permanentCta: "Me recruter",
    freelanceCta: "Discuter d’un projet",
    cvLabel: "Télécharger le CV français",
    cvPath: "/cv/nasrallah-mohammi-fr.pdf",
    links: [
      { label: "LinkedIn", href: "https://linkedin.com/in/nasrallah-mohammi" },
      { label: "GitHub", href: "https://github.com/nmohammi" },
      { label: "Medium", href: "https://medium.com/@nasrmohammi" },
    ],
  },
  metrics: [
    {
      id: "ai-products",
      value: "6",
      label: "produits IA",
      detail: "Priorisés et pilotés au sein d’un même portefeuille.",
    },
    {
      id: "candidate-profiles",
      value: "200K+",
      label: "CV indexés",
      detail: "Interrogés et rapprochés par des systèmes sémantiques.",
    },
    {
      id: "mcp-tools",
      value: "170+",
      label: "tools MCP",
      detail: "Connectés aux données métiers et aux APIs internes.",
    },
    {
      id: "data-tables",
      value: "300+",
      label: "tables industrialisées",
      detail: "Ingestion Airbyte et transformations dbt.",
    },
  ],
  caseStudies: [
    {
      id: "ai-staffing-platform",
      contextId: "opteamis",
      title: "Plateforme IA de staffing et portefeuille produits",
      context:
        "Opteamis avait besoin d’un socle de production commun pour ses produits IA internes et ses agents destinés aux clients.",
      challenge:
        "Transformer des initiatives IA distinctes en une plateforme sécurisée, observable et commercialisable, tout en alignant les priorités métiers et techniques.",
      role:
        "Définition et pilotage de la roadmap Data & IA avec la Direction et les équipes Sales, Operations, Finance et Tech.",
      solution:
        "Industrialisation d’une plateforme multi-tenant avec gestion des droits et clés API, onboarding, suivi de consommation et facturation, sur un socle Google Cloud maîtrisé.",
      highlights: [
        "Pilotage de Talent Search, RatePricer, Matchmaker, CV Parser, Agent Sourcer et assistant MCP comme un portefeuille unique.",
        "Responsabilité de l’architecture, de l’IAM, de la sécurité, du monitoring, de la CI/CD et des coûts cloud.",
        "Définition de standards de production et d’observabilité à partir des usages et retours utilisateurs.",
      ],
      outcomes: [
        "Un portefeuille de six produits IA piloté par une roadmap partagée.",
        "Une plateforme conçue pour cataloguer et commercialiser les produits et agents IA internes.",
      ],
      proofPoints: [
        { value: "6", label: "produits IA" },
        { value: "30 k€", label: "économie annuelle estimée" },
        { value: "50+", label: "KPIs alignés" },
      ],
      technologies: [
        "Vertex AI",
        "BigQuery",
        "Cloud Run",
        "Cloud SQL",
        "GCS",
        "CI/CD",
      ],
      featured: true,
    },
    {
      id: "talent-search-matching",
      contextId: "opteamis",
      title: "Talent Search et matching profils–missions",
      context:
        "Les équipes de staffing devaient accéder plus vite et plus précisément à un volume important de candidats et d’opportunités.",
      challenge:
        "Rechercher et rapprocher plus de 200 000 CV et 10 000 offres sans dépendre d’une solution SaaS externe coûteuse.",
      role:
        "Conception des systèmes de recherche sémantique, de matching et d’estimation du TJM, du choix des embeddings à l’intégration en production.",
      solution:
        "Combinaison d’embeddings Qwen-3, d’une indexation Pinecone et de la similarité cosinus, enrichie par l’analyse des candidats et le benchmark des TJM.",
      highlights: [
        "Benchmark des infrastructures vectorielles sur le coût, la performance et la scalabilité.",
        "Construction de RatePricer avec embeddings, PCA et CatBoost/LightGBM.",
        "Intégration des fonctionnalités derrière des APIs de production pour les parcours commerciaux et clients.",
      ],
      outcomes: [
        "Plus de 200 000 CV et 10 000 opportunités couverts.",
        "Remplacement d’un SaaS à 12 k€ par mois par une infrastructure interne à moins de 1 k€ par an.",
        "80 % de précision selon la mesure métier définie pour RatePricer.",
      ],
      proofPoints: [
        { value: "200K+", label: "CV indexés" },
        { value: "10K", label: "opportunités rapprochées" },
        { value: "80 %", label: "précision RatePricer" },
      ],
      technologies: ["Qwen-3", "Pinecone", "FastAPI", "PCA", "CatBoost", "LightGBM"],
      featured: true,
    },
    {
      id: "mcp-assistant",
      contextId: "opteamis",
      title: "Assistant métier (MCP)",
      context:
        "Les équipes métiers avaient besoin d’interroger les datamarts et d’utiliser les APIs opérationnelles en langage naturel.",
      challenge:
        "Exposer un large périmètre fonctionnel sans perdre la structure et les contrôles des services sous-jacents.",
      role:
        "Conception et développement de l’interface conversationnelle et de son intégration FastMCP.",
      solution:
        "Création d’un assistant de type ChatGPT qui interroge les données métiers et orchestre les APIs internes pour les besoins, missions, profils, revenus et marges.",
      highlights: [
        "Connexion des datamarts et APIs à travers des tools typés.",
        "Couverture de parcours de création, recherche et analyse opérationnelle.",
      ],
      outcomes: ["Plus de 170 tools accessibles depuis une interface conversationnelle unique."],
      proofPoints: [{ value: "170+", label: "tools MCP" }],
      technologies: ["FastMCP", "Python", "APIs internes", "BigQuery", "LLMs"],
      featured: true,
    },
    {
      id: "cloud-data-platform",
      contextId: "opteamis",
      title: "Plateforme data cloud et semantic layer",
      context:
        "Les équipes Sales, Marketing, Operations et les grands comptes s’appuyaient sur des données opérationnelles fragmentées.",
      challenge:
        "Construire des pipelines fiables et partager des définitions de KPIs cohérentes entre pilotage métier et financier.",
      role:
        "Industrialisation de l’ingestion et des transformations, avec animation d’ateliers d’alignement des KPIs auprès de la Direction, des clients et des métiers.",
      solution:
        "Mise en place d’Airbyte, de pipelines dbt modulaires et testés, de datamarts BigQuery et de dashboards Looker sur Google Cloud.",
      highlights: [
        "Création de datamarts Sales, Marketing et Operations.",
        "Structuration de plus de 50 KPIs dans une couche sémantique partagée.",
        "Documentation et tests des transformations avant mise en production.",
      ],
      outcomes: [
        "Plus de 300 tables industrialisées.",
        "Des dashboards utilisés pour piloter notamment AXA, EDF, Hermès et Manpower.",
      ],
      proofPoints: [
        { value: "300+", label: "tables industrialisées" },
        { value: "50+", label: "KPIs alignés" },
      ],
      technologies: ["Airbyte", "dbt", "BigQuery", "GCS", "Looker", "Google Cloud"],
      featured: false,
    },
    {
      id: "document-intelligence",
      contextId: "opteamis",
      title: "CV Parser LLM et intelligence documentaire",
      context:
        "Les parcours de staffing et d’onboarding dépendaient d’un parsing externe et d’extractions documentaires manuelles.",
      challenge:
        "Améliorer la précision de l’extraction structurée et internaliser les capacités documentaires critiques.",
      role:
        "Conception et industrialisation du CV Parser LLM, puis mise en place de la solution OCR associée.",
      solution:
        "Association d’un schéma structuré extrait par LLM avec Google Document AI et Vision AI pour les pièces d’identité, Kbis et documents d’enregistrement.",
      highlights: [
        "Extraction structurée des expériences, formations, langues, outils et certifications.",
        "Intégration de l’OCR dans une offre commercialisée auprès des clients.",
      ],
      outcomes: [
        "Précision d’extraction améliorée par rapport à l’ancienne solution ATS.",
        "Remplacement d’un SaaS externe et économie estimée à 30 k€ par an.",
      ],
      proofPoints: [{ value: "30 k€", label: "économie annuelle estimée" }],
      technologies: ["LLMs", "Google Document AI", "Vision AI", "Pydantic", "FastAPI"],
      featured: false,
    },
    {
      id: "chu-metz-ai-foundation",
      contextId: "freelance",
      title: "Socle cloud et IA du CHU Metz",
      context: "L’équipe data de l’hôpital avait besoin d’un socle sécurisé pour l’analytics cloud et l’exploration en langage naturel.",
      challenge: "Aligner architecture cible, gouvernance et accès IA entre GCP, Microsoft Fabric et les données métiers.",
      role: "Travail direct avec le Head of Data sur l’architecture, les priorités, l’IAM, le MFA et les premiers cas d’usage sémantiques.",
      solution: "Configuration du tenant GCP, déploiement d’Azure Data Factory et Microsoft Fabric, puis construction d’un chatbot Qdrant basé sur les embeddings OpenAI.",
      highlights: ["Activation de Power BI Copilot et de dashboards pilotés par des prompts en langage naturel.", "Mise en place des rôles IAM, du MFA et de la recherche vectorielle sur les données métiers."],
      outcomes: ["Un socle cloud et IA sécurisé, prêt pour l’exploration data par les équipes métiers."],
      proofPoints: [{ value: "GCP", label: "gouvernance configurée" }, { value: "Qdrant", label: "accès sémantique" }],
      technologies: ["GCP", "Azure Data Factory", "Microsoft Fabric", "Qdrant", "OpenAI", "Power BI"],
      featured: false,
    },
    {
      id: "maif-insurance-analytics",
      contextId: "freelance",
      title: "Workflow analytics assurance MAIF",
      context: "La MAIF devait intégrer, nettoyer et comparer les données trimestrielles de plusieurs secteurs d’assurance.",
      challenge: "Remplacer le travail manuel sur tableur par un dataset harmonisé et un reporting fiable des indicateurs techniques.",
      role: "Automatisation de l’intégration et du nettoyage trimestriels, puis consolidation des indicateurs dans Power BI.",
      solution: "Connexion de macros VBA, harmonisation des données Automobile, Construction et IRD, et création du reporting par secteur et réseau.",
      highlights: ["Standardisation des comparaisons trimestrielles sur trois secteurs.", "Consolidation des provisions et résultats techniques par secteur et réseau de distribution."],
      outcomes: ["Une vue Power BI couvrant plus de 40 indicateurs techniques."],
      proofPoints: [{ value: "40+", label: "indicateurs techniques" }, { value: "3", label: "secteurs d’assurance" }],
      technologies: ["VBA", "Power BI", "Nettoyage data", "Intégration data"],
      featured: false,
    },
    {
      id: "societe-generale-performance-data",
      contextId: "societe-generale",
      title: "Produits data de performance — Société Générale",
      context: "Les équipes de performance avaient besoin de produits data et de définitions KPI cohérentes dans une organisation bancaire étendue.",
      challenge: "Automatiser le reporting et fiabiliser les ratios de productivité, le suivi crédit et les indicateurs stratégiques.",
      role: "Conception de pipelines dbt, modèles de productivité et datamarts métiers, avec accompagnement des analystes et équipes reporting.",
      solution: "Construction de transformations BigQuery/GCP, automatisation des dashboards MicroStrategy et Power BI, et alignement des KPIs.",
      highlights: ["Modélisation des ratios OPE, OPP, FIP et FPE.", "Mise en place des indicateurs SUCC et FTI et de datamarts de suivi crédit."],
      outcomes: ["Le reporting de performance couvrait sept filières et 21 centres de services."],
      proofPoints: [{ value: "7", label: "filières" }, { value: "21", label: "centres de services" }],
      technologies: ["dbt", "BigQuery", "GCP", "MicroStrategy", "Power BI", "SQL"],
      featured: false,
    },
    {
      id: "etis-fpga-inference",
      contextId: "etis-lab",
      title: "Optimisation d’inférence FPGA — ETIS Lab",
      context: "Le projet de recherche étudiait le passage de modèles de vision de prototypes logiciels à une inférence matérielle efficace.",
      challenge: "Préserver la précision tout en réduisant la latence et en augmentant le débit sur une cible FPGA.",
      role: "Développement de CNN et de LeNet-5, pipeline de traitement d’image, portage et optimisation HLS.",
      solution: "Combinaison d’expérimentations PyTorch/TensorFlow, de C++ et de déploiement FPGA avec benchmark face à la version logicielle.",
      highlights: ["Reconnaissance de chiffres, classification et segmentation.", "Mesure des implémentations software et FPGA sur des charges comparables."],
      outcomes: ["97 % de précision, 43 images par seconde et latence réduite d’un facteur trois."],
      proofPoints: [{ value: "97 %", label: "précision" }, { value: "43/s", label: "images traitées" }, { value: "3×", label: "latence réduite" }],
      technologies: ["PyTorch", "TensorFlow", "C++", "FPGA", "HLS", "Computer Vision"],
      featured: false,
    },
    {
      id: "taza-hr-analytics",
      contextId: "taza-prefecture",
      title: "Automatisation du reporting RH — Taza",
      context: "La Préfecture de Taza devait disposer d’indicateurs RH à jour sans répéter les collectes et mises à jour manuelles.",
      challenge: "Relier collecte, nettoyage, calcul des KPIs et rafraîchissement des dashboards dans un workflow fiable.",
      role: "Construction du pipeline Python, SQL et Cloud Run et conception des vues Power BI utilisées par les équipes RH.",
      solution: "Intégration des webhooks Typeform, préparation automatisée des données et rafraîchissement des indicateurs RH.",
      highlights: ["Conception de dashboards démographiques à rafraîchissement dynamique.", "Calcul des moyennes et scores par équipe via des pipelines Python réutilisables."],
      outcomes: ["Reporting RH automatisé pour environ 300 agents."],
      proofPoints: [{ value: "300", label: "agents couverts" }],
      technologies: ["Python", "SQL", "Typeform", "Cloud Run", "Power BI"],
      featured: false,
    },
  ],
  testimonials: [
    {
      id: "gilles-hubschwerlin",
      quote:
        "I had great pleasure interacting with Nasrallah during his internship at Société Générale. I appreciated his ability to quickly propose relevant solutions to the issues raised in implementing KPIs (or other monitoring) for my department. His speed and rigor in their implementation as well as the quality of his follow-up (particularly to integrate all the ‘small’ improvement requests for the reports he produced) greatly contributed to the rapid adoption and appropriation of these reports by the teams.",
      quoteLabel: "Recommandation LinkedIn originale en anglais",
      author: "Gilles Hubschwerlin",
      position:
        "Responsable Qualité et Performance, Direction des financements professionnels et entreprises",
      source: "LinkedIn",
    },
    {
      id: "jerome-filippone",
      quote:
        "It's a pleasure working with Nasr. As a developer, he demonstrated great rigor throughout the project. He strictly adhered to the specifications, was proactive, and open to discussion. This allowed us to work in good collaboration. I highly recommend Nasr.",
      quoteLabel: "Recommandation LinkedIn originale en anglais",
      author: "Jerome Filippone",
      position:
        "Senior Clinical Data Ops Manager — Recherche & Développement, Mastère spécialisé Bases de données au CHU Metz",
      source: "LinkedIn",
    },
  ],
  professionalContexts: [
    { id: "opteamis", name: "Opteamis", detail: "Startup French Tech 120", period: "Mars 2025 — Aujourd’hui", summary: "Un portefeuille Data & IA en production, des produits staffing aux plateformes internes et systèmes clients.", logo: { src: "/opteamis.png", alt: "Logo Opteamis", shape: "square" }, caseStudyIds: ["ai-staffing-platform", "talent-search-matching", "mcp-assistant", "cloud-data-platform", "document-intelligence"], compact: false },
    { id: "freelance", name: "Freelance", detail: "Ingénierie Data & IA indépendante", period: "Septembre 2024 — Février 2025", summary: "Fondations cloud, IA et analytics livrées pour des missions santé et assurance.", logo: { src: "/freelance.png", alt: "Illustration freelance", shape: "square" }, caseStudyIds: ["chu-metz-ai-foundation", "maif-insurance-analytics"], compact: false },
    { id: "societe-generale", name: "Société Générale", period: "Mars 2024 — Septembre 2024", summary: "Produits data de performance et gouvernance des KPIs dans une organisation bancaire majeure.", logo: { src: "/brands/societe-generale.png", alt: "Logo Société Générale", shape: "wordmark" }, caseStudyIds: ["societe-generale-performance-data"], compact: false },
    { id: "etis-lab", name: "ETIS Lab", detail: "Laboratoire de recherche ENSEA", period: "Juin 2023 — Septembre 2023", summary: "Optimisation de modèles de vision pour l’inférence software et FPGA.", logo: { src: "/etis.png", alt: "Logo ETIS Lab", shape: "wordmark" }, caseStudyIds: ["etis-fpga-inference"], compact: false },
    { id: "taza-prefecture", name: "Préfecture de Taza", period: "Juin 2022 — Septembre 2022", summary: "Automatisation de la collecte RH et du reporting.", caseStudyIds: ["taza-hr-analytics"], compact: true },
  ],
  experience: groupFrenchExperience([
    {
      id: "opteamis-data-ai-lead",
      title: "Data & AI Lead",
      company: "Opteamis",
      companyDetail: "Startup French Tech 120",
      location: "Paris, France",
      period: "Janvier 2026 — Aujourd’hui",
      startDate: "2026-01",
      description:
        "Je pilote la roadmap Data & IA d’Opteamis en reliant les priorités produit, la fiabilité de la plateforme et les résultats métier. Mon rôle couvre le portefeuille de six produits IA, le socle cloud de production et les équipes qui transforment les nouvelles capacités en services fiables.",
      summary:
        "Pilotage de la roadmap Data & IA, de la plateforme de production et d’un portefeuille de six produits IA.",
      achievements: [
        "Définition et pilotage d’un portefeuille de six produits IA avec la Direction et les équipes transverses.",
        "Industrialisation d’une plateforme IA multi-tenant avec gestion des accès, onboarding, consommation et facturation.",
        "Responsabilité de l’infrastructure Data & IA GCP, de sa sécurité, de son observabilité, de la CI/CD et des coûts.",
        "Industrialisation d’un CV Parser LLM remplaçant un SaaS externe, avec 30 k€ d’économie annuelle estimée.",
        "Structuration de plus de 50 KPIs dans une couche sémantique commune.",
      ],
      details: [
        {
          title: "Pilotage produit",
          items: [
            "Priorisation des fonctionnalités et améliorations des modèles à partir des usages, retours et objectifs métier.",
            "Product building d’une plateforme de contractualisation couvrant génération, validation, versions, signatures et traçabilité.",
            "Conception d’un ERP interne centralisant facturation, paiements, activité, chiffre d’affaires et marge.",
          ],
        },
        {
          title: "Responsabilité plateforme",
          items: [
            "Gestion de l’architecture, du dimensionnement, de l’IAM, de la sécurité, du monitoring et des environnements Vertex AI, BigQuery, GCS, Cloud Run et Cloud SQL.",
            "Définition des standards de production et d’observabilité de la plateforme IA.",
          ],
        },
      ],
      technologies: ["Google Cloud", "Vertex AI", "BigQuery", "Cloud Run", "Cloud SQL", "LLMs"],
    },
    {
      id: "opteamis-data-ai-engineer",
      title: "Data & AI Engineer",
      company: "Opteamis",
      companyDetail: "Startup French Tech 120",
      location: "Paris, France",
      period: "Mars 2025 — Décembre 2025",
      startDate: "2025-03",
      endDate: "2025-12",
      description:
        "J’ai construit les fondations de recherche sémantique, de matching et d’IA agentique utilisées par les opérations de staffing et les grands comptes d’Opteamis. Ce rôle associait machine learning, data engineering et industrialisation d’APIs, de pipelines et d’outils internes.",
      summary:
        "Construction de produits de recherche sémantique, matching, IA agentique et data cloud pour le staffing et les grands comptes.",
      achievements: [
        "Conception de Talent Search sur plus de 200 000 CV avec embeddings Qwen-3 et Pinecone.",
        "Construction du matching profils–missions sur 200 000+ CV et 10 000 offres, remplaçant un SaaS à 12 k€ par mois.",
        "Développement d’un assistant FastMCP intégrant plus de 170 tools métiers et APIs internes.",
        "Industrialisation de plus de 300 tables avec Airbyte et des pipelines dbt modulaires et testés.",
        "Mise en place d’une extraction OCR avec Google Document AI et Vision AI pour une offre client.",
      ],
      details: [
        {
          title: "Produits IA",
          items: [
            "Ajout à Talent Search d’une analyse des forces et axes d’amélioration et d’un benchmark des TJM.",
            "Construction de RatePricer avec Qwen-3, PCA et CatBoost/LightGBM, atteignant 80 % de précision métier.",
            "Création d’un référentiel à partir de plus de 300 000 tags métiers par clustering et enrichissement LLM.",
            "Conception d’un agent de sourcing multi-source couvrant collecte, parsing, déduplication, scoring et indexation.",
          ],
        },
        {
          title: "Plateforme data",
          items: [
            "Création de datamarts Sales, Marketing et Operations.",
            "Alimentation de dashboards Looker utilisés notamment pour AXA, EDF, Hermès et Manpower.",
          ],
        },
      ],
      technologies: ["Qwen-3", "Pinecone", "FastMCP", "Airbyte", "dbt", "BigQuery", "Looker"],
    },
    {
      id: "freelance-ai-engineer",
      title: "Freelance AI Engineer",
      company: "CHU Metz et MAIF Assurance",
      location: "Paris, France",
      period: "Septembre 2024 — Février 2025",
      startDate: "2024-09",
      endDate: "2025-02",
      description:
        "En tant qu’ingénieur freelance, j’ai aidé des équipes de santé et d’assurance à passer d’initiatives data dispersées à des fondations cloud et IA sécurisées et utilisables. J’ai travaillé de l’architecture et la gouvernance jusqu’à l’automatisation et aux reportings métier.",
      summary:
        "Mise en place de fondations cloud, IA et analytics pour des équipes de santé et d’assurance.",
      achievements: [
        "Travail direct avec le Head of Data du CHU sur l’architecture cible, les besoins et les priorités Data/IA.",
        "Configuration de la gouvernance GCP et de Microsoft Fabric pour des usages analytics sécurisés.",
        "Mise en place de Qdrant et d’un chatbot basé sur les embeddings pour explorer les données métiers.",
        "Automatisation du processus trimestriel d’intégration et nettoyage de la MAIF sur trois secteurs d’assurance.",
        "Création d’un dashboard Power BI couvrant plus de 40 indicateurs techniques.",
      ],
      details: [
        {
          title: "CHU Metz",
          items: [
            "Configuration du tenant GCP, des rôles IAM et du MFA.",
            "Déploiement d’Azure Data Factory et Microsoft Fabric avec activation de Power BI Copilot.",
            "Construction d’une base Qdrant et d’un chatbot OpenAI pour les données métiers.",
          ],
        },
        {
          title: "MAIF Assurance",
          items: [
            "Automatisation de l’intégration et du nettoyage trimestriels par macros VBA.",
            "Harmonisation des données Automobile, Construction et IRD.",
            "Consolidation des provisions et résultats techniques par secteur et réseau dans Power BI.",
          ],
        },
      ],
      technologies: ["GCP", "Azure Data Factory", "Microsoft Fabric", "Qdrant", "OpenAI", "Power BI", "VBA"],
    },
    {
      id: "societe-generale-data-analytics-engineer",
      title: "Data Analytics Engineer",
      company: "Société Générale",
      location: "Paris, France",
      period: "Mars 2024 — Septembre 2024",
      startDate: "2024-03",
      endDate: "2024-09",
      description:
        "À la Société Générale, j’ai livré les modèles data et les fondations de reporting utilisées pour suivre la performance de sept filières et 21 centres de services. Le poste combinait automatisation de pipelines dbt, gouvernance des KPIs, conception de datamarts et accompagnement des équipes métiers.",
      summary:
        "Construction de pipelines, datamarts et reportings de performance couvrant sept filières et 21 centres de services.",
      achievements: [
        "Conception de pipelines dbt automatisés sur BigQuery/GCP pour le reporting de performance.",
        "Modélisation des ratios OPE, OPP, FIP et FPE pour standardiser la mesure de performance.",
        "Automatisation de dashboards MicroStrategy et Power BI et réduction des mises à jour manuelles.",
        "Construction de datamarts de suivi des crédits professionnels et entreprises.",
        "Définition et documentation de KPIs stratégiques avec les Business Analysts et managers.",
      ],
      details: [
        {
          title: "Livraison et accompagnement",
          items: [
            "Mise en place d’indicateurs pour les successions et les transferts/prélèvements.",
            "Traitement des demandes ad hoc et accompagnement des équipes métiers.",
            "Accompagnement des stagiaires et alternants sur MicroStrategy.",
          ],
        },
      ],
      technologies: ["dbt", "BigQuery", "GCP", "MicroStrategy", "Power BI", "SQL"],
    },
    {
      id: "etis-ai-engineer",
      title: "AI Engineer — optimisation de CNN sur CPU vs FPGA",
      company: "ETIS Lab",
      location: "Paris, France",
      period: "Juin 2023 — Septembre 2023",
      startDate: "2023-06",
      endDate: "2023-09",
      description:
        "À l’ETIS Lab, j’ai étudié le passage de réseaux de neurones de vision de prototypes logiciels à une inférence FPGA efficace. Le travail couvrait le développement des modèles, le traitement d’image et l’optimisation orientée matériel.",
      summary:
        "Développement et optimisation de réseaux de neurones de vision pour déploiement logiciel et FPGA.",
      achievements: [
        "Développement de CNN pour la reconnaissance de chiffres, la classification et la segmentation.",
        "Implémentation de LeNet-5 en PyTorch et TensorFlow puis portage en C++/FPGA.",
        "Atteinte de 97 % de précision et 43 images par seconde avec l’inférence optimisée HLS.",
        "Réduction de la latence par un facteur trois face à la version logicielle.",
      ],
      details: [
        {
          title: "Benchmark",
          items: ["Mesure de 0,0234 seconde sur FPGA contre 0,0741 seconde en logiciel."],
        },
      ],
      technologies: ["PyTorch", "TensorFlow", "C++", "FPGA", "HLS", "Computer Vision"],
    },
    {
      id: "taza-data-analytics-engineer",
      title: "Data Analytics Engineer",
      company: "Préfecture de Taza",
      location: "Taza, Maroc",
      period: "Juin 2022 — Septembre 2022",
      startDate: "2022-06",
      endDate: "2022-09",
      description:
        "À la Préfecture de Taza, j’ai transformé le reporting RH récurrent en un flux data automatisé pour environ 300 agents. Le dispositif reliait collecte, nettoyage, calcul des KPIs et rafraîchissement Power BI afin de remplacer les mises à jour manuelles par une information fiable et à jour.",
      summary:
        "Automatisation de la collecte RH, du calcul de KPIs et du reporting Power BI pour environ 300 agents.",
      achievements: [
        "Automatisation du suivi de la rétention, du turnover, de l’absentéisme et des dossiers agents.",
        "Conception de dashboards démographiques à actualisation dynamique.",
        "Connexion de bout en bout des webhooks Typeform, scripts Cloud Run, mises à jour SQL et rafraîchissements Power BI.",
        "Création de pipelines Python pour le nettoyage et le calcul de scores par équipe.",
      ],
      details: [
        {
          title: "Flux automatisé",
          items: [
            "Réception des réponses Typeform par webhooks.",
            "Exécution des scripts Cloud Run, mise à jour SQL, recalcul des KPIs et rafraîchissement Power BI.",
          ],
        },
      ],
      technologies: ["Python", "SQL", "Typeform", "Cloud Run", "Power BI"],
    },
  ]),
  capabilities: [
    {
      id: "ai-products",
      title: "Produits IA",
      summary:
        "Du cadrage produit aux systèmes LLM, RAG, agentiques et Machine Learning fiables en production.",
      skills: [
        "LLMs et GenAI",
        "RAG et systèmes agentiques",
        "Embeddings et recherche vectorielle",
        "NLP et vision par ordinateur",
        "FastAPI et Pydantic",
        "Évaluation et observabilité des modèles",
      ],
    },
    {
      id: "data-platforms",
      title: "Plateformes Data",
      summary:
        "Des fondations cloud, ingestions et transformations testées pour rendre la donnée fiable et exploitable.",
      skills: [
        "Google Cloud, Azure et AWS",
        "BigQuery et Cloud SQL",
        "Airbyte, dbt et Airflow",
        "Pinecone, Qdrant et Weaviate",
        "Docker, Kubernetes et CI/CD",
        "Looker, Power BI et MicroStrategy",
      ],
    },
    {
      id: "technical-leadership",
      title: "Leadership technique",
      summary:
        "Pilotage de roadmap et livraison transverse pour relier architecture, produits et indicateurs métier.",
      skills: [
        "Roadmaps Data & IA",
        "Priorisation produit",
        "Architecture cloud et IAM",
        "Semantic layers et gouvernance des KPIs",
        "Ateliers parties prenantes",
        "Standards de production et maîtrise des coûts",
      ],
    },
  ],
  education: [
    {
      id: "engineering-enseirb",
      degree: "Diplôme d’ingénieur en traitement d’images et de signal",
      institution: "ENSEIRB-MATMECA — Bordeaux INP",
      logo: { src: "/education/enseirb.png", alt: "Logo ENSEIRB-MATMECA", shape: "wordmark" },
      period: "2021 — 2024",
      summary:
        "Cursus d’ingénieur couvrant mathématiques appliquées, informatique, traitement du signal et Machine Learning.",
      coursework: [
        "Deep Learning appliqué : réseaux de neurones, CNN, RNN et transformers",
        "Méthodes probabilistes et inférence statistique",
        "Optimisation convexe et systèmes à grande échelle",
        "Big Data, systèmes distribués, pipelines et MLOps",
        "Apprentissage par renforcement et prise de décision",
        "Vision par ordinateur et traitement du signal",
        "Séries temporelles et processus stochastiques",
      ],
    },
    {
      id: "master-erds",
      degree: "Master ERDS — Economic Risks and Data Science, double diplomation",
      institution: "Université de Bordeaux — Bordeaux INP",
      logo: { src: "/education/enseirb.png", alt: "Logo Bordeaux INP", shape: "wordmark" },
      period: "2023 — 2024",
      summary:
        "Spécialisation Data Science appliquée aux risques économiques, à l’économétrie et aux modèles de grande dimension.",
      coursework: [
        "Machine Learning et apprentissage par renforcement",
        "Big Data analytics avec Spark, Hadoop et MapReduce",
        "Économétrie, inférence causale et méthodes de grande dimension",
        "Mathématiques pour la Data Science",
        "Python, R, SQL et gestion de données",
        "Processus stochastiques et séries temporelles",
        "NLP et vision par ordinateur",
      ],
    },
    {
      id: "cpge-moulay-idriss",
      degree: "CPGE — Mathématiques et Physique (MPSI/MP*)",
      institution: "Lycée Moulay Idriss",
      logo: { src: "/education/mlyidriss.jpeg", alt: "Logo Lycée Moulay Idriss", shape: "square" },
      period: "2019 — 2021",
      summary:
        "Formation intensive en mathématiques et physique préparant aux concours des écoles d’ingénieurs françaises.",
      coursework: [
        "Mathématiques avancées et équations différentielles",
        "Algorithmes et structures de données",
        "Optimisation et théorie des graphes",
        "Probabilités et processus stochastiques",
        "Projets de programmation Python et SQL",
      ],
    },
  ],
  certifications: [
    {
      id: "hf-ai-agents",
      name: "AI Agents: Fundamentals, Integration & Development",
      category: "IA & LLMs",
      issuer: "Hugging Face",
      date: "Date non précisée",
    },
    {
      id: "hf-llm-fine-tuning",
      name: "End-to-End LLMs Fine-Tuning with Hugging Face Transformers",
      category: "IA & LLMs",
      issuer: "Hugging Face",
      date: "Date non précisée",
    },
    {
      id: "hf-llm-fundamentals",
      name: "LLMs Fundamentals",
      category: "IA & LLMs",
      issuer: "Hugging Face",
      date: "Date non précisée",
    },
    {
      id: "hf-mcp",
      name: "Model Context Protocol for Multi-Agent AI Integration",
      category: "IA & LLMs",
      issuer: "Hugging Face",
      date: "Date non précisée",
    },
    {
      id: "dbt-fundamentals",
      name: "dbt Fundamentals",
      category: "Data Engineering & Analytics",
      issuer: "dbt Labs",
      date: "Date non précisée",
      credentialId: "fda4da24-9c2b-40e9-8f4b-5070c5cfce76",
      credentialUrl: "https://credentials.getdbt.com/fda4da24-9c2b-40e9-8f4b-5070c5cfce76",
    },
    {
      id: "data-analyst-power-bi",
      name: "Certified Data Analyst & Power BI Specialist",
      category: "Data Engineering & Analytics",
      issuer: "365 Data Science",
      date: "Date non précisée",
      credentialId: "CC-78826C8462",
      credentialUrl: "https://learn.365datascience.com/certificates/CC-78826C8462/",
    },
    {
      id: "sql-mysql-specialist",
      name: "Certified SQL & MySQL Specialist",
      category: "Data Engineering & Analytics",
      issuer: "365 Data Science",
      date: "Date non précisée",
      credentialId: "CC-EC01B571E1",
      credentialUrl: "https://learn.365datascience.com/certificates/CC-EC01B571E1/",
    },
    {
      id: "google-cloud-foundations",
      name: "Google Cloud Foundations",
      category: "Data Engineering & Analytics",
      issuer: "LinkedIn Learning",
      date: "Date non précisée",
      credentialUrl:
        "https://www.linkedin.com/learning/certificates/d10eacbb4859c9387dfbcefbf9c345f7d65193875dc1b37077c0c29ed014bfd0",
    },
    {
      id: "agile-project-management",
      name: "Agile Project Management with Jira (Scrum & Kanban)",
      category: "Management & Méthodes",
      issuer: "LinkedIn Learning",
      date: "Date non précisée",
      credentialUrl:
        "https://www.linkedin.com/learning/certificates/43c6197863f0c9a38446252f8d62a5de36f557383e3f4e86e621a5543f89e299",
    },
    {
      id: "cdc-bordeaux-hackathon",
      name: "Hackathon CDC Bordeaux",
      category: "Compétitions",
      issuer: "Caisse des Dépôts",
      date: "Date non précisée",
    },
  ],
  articles: [
    {
      id: "vector-database-ai-stack",
      title: "How To Choose the Right Vector Database as the Foundation of Your AI Stack",
      excerpt:
        "Une comparaison pratique des bases vectorielles, du prototype local à l’infrastructure managée de production, issue de la construction d’une plateforme RH GenAI.",
      readTime: "8 min de lecture",
      date: "2025-08-07",
      category: "AI Engineering",
      tags: ["Bases vectorielles", "RAG", "GenAI", "Embeddings", "Infrastructure IA"],
      url: "https://medium.com/@nasrmohammi/how-to-choose-the-right-vector-database-as-the-foundation-of-your-ai-stack-a99eef6924e8",
    },
  ],
  labs: [
    {
      id: "next-word-lstm",
      title: "Prédiction du mot suivant avec un LSTM",
      description:
        "Un réseau LSTM entraîné sur Sherlock Holmes pour prédire le mot suivant, avec 87,54 % de précision.",
      technologies: ["Python", "TensorFlow", "Keras", "LSTM", "NLP"],
      url: "https://github.com/nmohammi/Next-Word-Prediction-Project---LSTM",
    },
    {
      id: "climate-risk",
      title: "Modélisation des risques climatiques et physiques",
      description:
        "Un modèle de risque de crédit croisant données financières des emprunteurs et indicateurs climatiques.",
      technologies: ["Python", "Scikit-learn", "Random Forest", "Données climatiques"],
      url: "https://github.com/nmohammi/Climate-and-Physical-Risk-Modelling---Square-Management",
    },
    {
      id: "capm-analysis",
      title: "Estimation et analyse CAPM",
      description:
        "Une analyse statistique de grandes actions du NASDAQ avec le CAPM et les données Yahoo Finance.",
      technologies: ["Python", "Pandas", "NumPy", "Analyse financière"],
      url: "https://github.com/nmohammi/CAPM-Estimation-and-Analysis",
    },
    {
      id: "end-to-end-chatbot",
      title: "Chatbot de bout en bout",
      description:
        "Un chatbot de classification d’intentions avec régression logistique, TF-IDF et interface Streamlit.",
      technologies: ["Python", "Streamlit", "Scikit-learn", "NLTK"],
      url: "https://github.com/nmohammi/End-to-End-Chatbot-using-Python-and-Streamlit",
    },
  ],
  languages: [
    { name: "Français", level: "Bilingue" },
    { name: "Anglais", level: "C2 — TOEIC 985/990" },
    { name: "Arabe", level: "Langue maternelle" },
  ],
  pages: {
    home: {
      eyebrow: "Produits Data · Plateformes cloud · Leadership technique",
      title: "Des systèmes en production, pas du théâtre IA.",
      introduction:
        "Une vue concise des systèmes que je pilote, construis et industrialise.",
      evidenceTitle: "Des preuves à l’échelle de la production",
      impactTitle: "Impacts sélectionnés",
      impactLinkLabel: "Voir toutes les réalisations",
      testimonialsTitle: "Ce qu’en disent mes collaborateurs",
      careerTitle: "Parcours en bref",
      careerLinkLabel: "Voir toute l’expérience",
      capabilitiesTitle: "Mes domaines d’intervention",
      writingTitle: "Articles",
      writingLinkLabel: "Voir tous les articles",
      finalTitle: "Choisissez la conversation qui vous correspond.",
      finalIntroduction:
        "Je suis ouvert aux postes de leadership Data & IA et aux missions freelance ciblées.",
      roleLabel: "Rôle",
      outcomeLabel: "Résultat",
      systemMap: {
        platform: "Plateforme data",
        products: "Produits IA",
        impact: "Impact métier",
        summary:
          "Une plateforme data fiable alimente des produits IA qui créent un impact métier mesurable.",
      },
    },
    work: {
      eyebrow: "Réalisations",
      title: "Des systèmes Data & IA évalués par ce qu’ils transforment.",
      introduction:
        "Une sélection de produits IA, recherche sémantique, interfaces agentiques et plateformes data cloud en production.",
      labsTitle: "Labs et explorations antérieures",
      contextLabel: "Contexte",
      challengeLabel: "Problème",
      roleLabel: "Rôle",
      solutionLabel: "Solution",
      highlightsLabel: "Points clés",
      outcomesLabel: "Résultats",
      technologiesLabel: "Technologies",
    },
    experience: {
      eyebrow: "Expérience",
      title: "De l’ingénierie hands-on au pilotage de roadmap.",
      introduction:
        "Un parcours chronologique des systèmes, produits et équipes que j’ai contribué à faire avancer.",
      detailsLabel: "Plus de détails",
    },
    about: {
      eyebrow: "À propos",
      title: "J’interviens à la croisée du produit, de la plateforme et de la livraison.",
      introduction:
        "Ma pratique associe ingénierie hands-on, priorisation et alignement des parties prenantes pour mettre la Data & l’IA en production.",
      approachTitle: "Méthode de travail",
      educationTitle: "Formation",
      certificationsTitle: "Certifications",
      languagesTitle: "Langues",
      courseworkLabel: "Voir les enseignements pertinents",
      approach: [
        "Partir du résultat métier et des données qui peuvent le soutenir.",
        "Industrialiser les plateformes, les APIs et l’observabilité avant de scaler les modèles.",
        "Aligner direction, ventes, operations et ingénierie autour d’une roadmap partagée.",
      ],
    },
    writing: {
      eyebrow: "Articles",
      title: "Retours de terrain sur les systèmes Data & IA.",
      introduction:
        "Décisions techniques, arbitrages d’infrastructure et enseignements tirés de la production.",
      readLabel: "Lire sur Medium",
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "Commençons par le résultat recherché.",
    introduction:
      "Indiquez-moi si vous recrutez pour un poste durable ou si vous avez besoin d’une mission freelance ciblée.",
    intentLegend: "De quoi souhaitez-vous discuter ?",
    intents: {
      permanent: "Un poste en CDI",
      freelance: "Une mission freelance",
    },
    fields: {
      name: "Nom",
      email: "E-mail professionnel",
      organisation: "Organisation",
      message: "Quel résultat cherchez-vous à atteindre ?",
      submit: "Envoyer le message",
      submitting: "Envoi du message",
    },
    messages: {
      success: "Votre message a bien été envoyé. Je vous répondrai rapidement.",
      configuration:
        "Le formulaire de contact n’est pas encore configuré. Écrivez-moi directement par e-mail.",
      network:
        "Le message n’a pas pu être envoyé à cause d’un problème réseau. Réessayez ou écrivez-moi directement.",
      provider:
        "Le service n’a pas confirmé la livraison. Réessayez ou écrivez-moi directement.",
    },
    directTitle: "Vous préférez un canal direct ?",
    directIntroduction: "Mon e-mail et LinkedIn sont ouverts.",
  },
} satisfies PortfolioContent
