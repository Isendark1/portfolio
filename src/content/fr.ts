import { experienceGalleryImage, experienceImage, contentReport } from "./media"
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
    "chu-metz-ai-engineer": [{ value: "3", label: "plateformes cloud livrées" }, { value: "Copilot", label: "analytics activé" }, { value: "1", label: "chatbot sémantique" }],
    "maif-data-analytics-engineer": [{ value: "40+", label: "indicateurs techniques" }, { value: "3", label: "secteurs d’assurance" }],
    "societe-generale-data-analytics-engineer": [{ value: "7", label: "filières" }, { value: "21", label: "centres de services" }],
    "etis-ai-engineer": [{ value: "97 %", label: "précision" }, { value: "43/s", label: "images traitées" }, { value: "3×", label: "latence réduite" }],
    "taza-data-analytics-engineer": [{ value: "300", label: "agents couverts" }, { value: "4", label: "KPIs RH automatisés" }],
  }
  const metadata: Record<string, Pick<ExperienceGroup, "id" | "organisation" | "organisationDetail" | "location" | "kind" | "logo" | "image" | "gallery" | "report">> = {
    Opteamis: {
      id: "opteamis",
      organisation: "Opteamis",
      organisationDetail: "Startup French Tech 120",
      location: "Paris, France",
      kind: "organisation",
      logo: { src: "/opteamis.png", alt: "Logo Opteamis", shape: "square" },
      image: experienceImage(
        "opteamis",
        "AgentStaffing — la suite de six outils IA derrière les produits staffing Opteamis",
      ),
    },
    "CHU Metz": {
      id: "chu-metz",
      organisation: "CHU Metz",
      organisationDetail: "Ingénierie Data & IA freelance",
      location: "Paris, France",
      kind: "freelance",
      logo: { src: "/brands/chu-metz.png", alt: "Logo CHU Metz", shape: "square" },
    },
    "MAIF Assurance": {
      id: "maif-insurance",
      organisation: "MAIF Assurance",
      organisationDetail: "Ingénierie Data & Analytics freelance",
      location: "Paris, France",
      kind: "freelance",
      logo: { src: "/brands/maif.svg", alt: "Logo MAIF", shape: "square" },
    },
    "Société Générale": {
      id: "societe-generale",
      organisation: "Société Générale",
      location: "Paris, France",
      kind: "organisation",
      logo: { src: "/brands/societe-generale.png", alt: "Logo Société Générale", shape: "wordmark" },
    },
    "ETIS Lab": {
      id: "etis-lab",
      organisation: "ETIS Lab",
      organisationDetail: "Laboratoire de recherche ENSEA",
      location: "Paris, France",
      kind: "organisation",
      logo: { src: "/etis.png", alt: "Logo ETIS Lab", shape: "wordmark" },
      gallery: [
        experienceGalleryImage(
          "etis-zedboard",
          "ZedBoard — carte Xilinx Zynq-7000 cible pour l’inférence FPGA LeNet-5",
        ),
        experienceGalleryImage(
          "etis-lenet5",
          "Architecture LeNet-5 — réseau convolutif entraîné sur MNIST",
        ),
      ],
      report: contentReport("Télécharger le rapport (PDF)"),
    },
    "Préfecture de Taza": {
      id: "taza-prefecture",
      organisation: "Préfecture de Taza",
      location: "Taza, Maroc",
      kind: "organisation",
    },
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
      { label: "Travaux sélectionnés", href: "/work" },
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
      types: ["Plateforme", "Produit", "IA"],
      positionTitle: "Data & AI Lead",
      periodLabel: "2026",
      context:
        "Opteamis avait besoin d’un socle de production commun pour ses produits IA internes et ses agents clients — pas d’un prototype isolé de plus.",
      challenge:
        "Transformer des initiatives IA distinctes en une plateforme sécurisée, observable et commercialisable, tout en alignant les priorités métiers et techniques.",
      role:
        "Pilotage de la roadmap Data & IA avec la Direction et les équipes Sales, Operations, Finance et Tech — de la priorisation aux standards de production.",
      solution:
        "Une couche produit partagée pour les capacités IA internes.\n\nChaque produit pouvait être enregistré, autorisé et exposé via une plateforme commune, avec gestion des clés API, suivi de consommation, onboarding et facturation.\n\nLes services sous-jacents tournaient sur un socle Google Cloud maîtrisé avec IAM, observabilité et standards de déploiement partagés.",
      highlights: [
        {
          category: "Produit",
          items: [
            "Pilotage de Talent Search, RatePricer, Matchmaker, CV Parser, Agent Sourcer et assistant MCP comme un portefeuille unique.",
          ],
        },
        {
          category: "Plateforme",
          items: [
            "Responsabilité de l’architecture, de l’IAM, de la sécurité, du monitoring, de la CI/CD et des coûts cloud.",
          ],
        },
        {
          category: "Opérations",
          items: [
            "Définition de standards de production et d’observabilité à partir des usages et retours utilisateurs.",
          ],
        },
      ],
      impactSummary:
        "Mise en place d’une plateforme partagée pour cataloguer, opérer et commercialiser les produits et agents IA internes.",
      proofPoints: [
        { value: "6", label: "produits IA", detail: "pilotés comme un portefeuille" },
        { value: "30 k€", label: "économie estimée", detail: "via remplacement SaaS" },
        { value: "50+", label: "KPIs métiers", detail: "alignés dans une couche sémantique" },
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
      types: ["IA", "Recherche", "Data"],
      positionTitle: "Data & AI Engineer",
      periodLabel: "2025",
      context:
        "Les équipes de staffing devaient accéder plus vite et plus précisément à un volume important de candidats et d’opportunités, sans dépendre d’un SaaS externe coûteux.",
      challenge:
        "Rechercher et rapprocher plus de 200 000 CV et 10 000 offres tout en maîtrisant latence, coût et pertinence.",
      role:
        "Conception des systèmes de recherche sémantique, de matching et d’estimation du TJM, du choix des embeddings aux APIs de production.",
      solution:
        "Une stack de retrieval sémantique autour des embeddings Qwen-3, d’une indexation Pinecone et de la similarité cosinus — enrichie par l’analyse candidats et le benchmark TJM via RatePricer.\n\nLe système a remplacé un fournisseur à 12 k€/mois par un pipeline interne à moins de 1 k€/an.",
      highlights: [
        {
          category: "Recherche",
          items: [
            "Benchmark des infrastructures vectorielles sur coût, performance et scalabilité avant mise en production.",
          ],
        },
        {
          category: "ML",
          items: [
            "Construction de RatePricer avec embeddings, PCA et CatBoost/LightGBM pour l’estimation du TJM.",
          ],
        },
        {
          category: "Livraison",
          items: [
            "Intégration recherche, matching et pricing derrière des APIs pour les parcours commerciaux et clients.",
          ],
        },
      ],
      impactSummary:
        "Remplacement d’une dépendance SaaS externe par une couche de recherche et matching propriétaire sur l’ensemble du vivier.",
      proofPoints: [
        { value: "200K+", label: "CV indexés", detail: "interrogeables en production" },
        { value: "10K", label: "opportunités", detail: "rapprochées aux profils" },
        { value: "80 %", label: "précision RatePricer", detail: "selon le benchmark métier" },
      ],
      technologies: ["Qwen-3", "Pinecone", "FastAPI", "PCA", "CatBoost", "LightGBM"],
      featured: true,
    },
    {
      id: "mcp-assistant",
      contextId: "opteamis",
      title: "Assistant métier (MCP)",
      types: ["Agents", "IA", "Produit"],
      positionTitle: "Data & AI Engineer",
      periodLabel: "2025",
      context:
        "Les équipes métiers avaient besoin d’interroger les datamarts et d’utiliser les APIs opérationnelles en langage naturel, sans contourner les frontières de service.",
      challenge:
        "Exposer un large périmètre fonctionnel en conversation tout en conservant des tools typés, des permissions et de l’auditabilité.",
      role:
        "Conception et développement de l’interface conversationnelle et de son intégration FastMCP avec datamarts et APIs internes.",
      solution:
        "Un assistant de type ChatGPT qui interroge les données métiers et orchestre les APIs internes pour besoins, missions, profils, revenus et marges.\n\nChaque capacité était exposée comme un tool MCP typé pour que le modèle raisonne sur des services structurés plutôt que sur un accès base brut.",
      highlights: [
        {
          category: "Produit",
          items: [
            "Couverture des parcours de création, recherche et analyse opérationnelle dans une surface conversationnelle unique.",
          ],
        },
        {
          category: "Intégration",
          items: [
            "Connexion des datamarts et APIs via des tools typés avec schémas et garde-fous cohérents.",
          ],
        },
      ],
      impactSummary:
        "Un point d’entrée conversationnel unique donnant accès à plus de 170 tools opérationnels.",
      proofPoints: [{ value: "170+", label: "tools MCP", detail: "dans une interface unique" }],
      technologies: ["FastMCP", "Python", "APIs internes", "BigQuery", "LLMs"],
      featured: true,
    },
    {
      id: "cloud-data-platform",
      contextId: "opteamis",
      title: "Plateforme data cloud et semantic layer",
      types: ["Plateforme", "Data", "Analytics"],
      positionTitle: "Data & AI Engineer",
      periodLabel: "2025",
      context:
        "Les équipes Sales, Marketing, Operations et les grands comptes s’appuyaient sur des données fragmentées et des définitions KPI incohérentes.",
      challenge:
        "Construire des pipelines fiables et partager des définitions de KPIs cohérentes entre pilotage métier et financier, sans ralentir les équipes de delivery.",
      role:
        "Industrialisation de l’ingestion et des transformations, avec animation d’ateliers d’alignement des KPIs auprès de la Direction, des clients et des métiers.",
      solution:
        "Une couche d’ingestion et de modélisation sur Google Cloud : connecteurs Airbyte, pipelines dbt modulaires et testés, datamarts BigQuery et reporting Looker.\n\nLes définitions KPI ont été documentées, testées et versionnées avant mise en production pour que métier et finance partagent une même couche sémantique.",
      highlights: [
        {
          category: "Data",
          items: [
            "Création de datamarts Sales, Marketing et Operations à partir de systèmes sources fragmentés.",
          ],
        },
        {
          category: "Couche sémantique",
          items: [
            "Structuration de plus de 50 KPIs dans une couche partagée entre reporting direction et clients.",
          ],
        },
        {
          category: "Gouvernance",
          items: [
            "Documentation et tests des transformations avant déploiement en production.",
          ],
        },
      ],
      impactReach: {
        label: "Déployé chez",
        value: "AXA · EDF · Hermès · Manpower",
      },
      proofPoints: [
        { value: "300+", label: "tables", detail: "industrialisées en production" },
        { value: "50+", label: "KPIs", detail: "alignés entre équipes" },
      ],
      technologies: ["Airbyte", "dbt", "BigQuery", "GCS", "Looker", "Google Cloud"],
      featured: false,
    },
    {
      id: "document-intelligence",
      contextId: "opteamis",
      title: "CV Parser LLM et intelligence documentaire",
      types: ["IA", "Document", "Produit"],
      positionTitle: "Data & AI Engineer",
      periodLabel: "2025",
      context:
        "Les parcours de staffing et d’onboarding dépendaient d’un parsing externe et d’extractions manuelles — coût, latence et qualité limitants.",
      challenge:
        "Améliorer la précision de l’extraction structurée et internaliser les capacités documentaires critiques.",
      role:
        "Conception et industrialisation du CV Parser LLM, puis mise en place du pipeline OCR pour pièces d’identité et documents d’entreprise.",
      solution:
        "Un schéma CV structuré par LLM combiné à Google Document AI et Vision AI pour pièces d’identité, Kbis et documents d’enregistrement.\n\nLe parser extrayait expériences, formations, langues, outils et certifications en enregistrements typés prêts pour les workflows de staffing.",
      highlights: [
        {
          category: "Extraction",
          items: [
            "Structuration des champs CV avec une précision supérieure à l’ancienne intégration ATS.",
          ],
        },
        {
          category: "Produit",
          items: [
            "Packaging des capacités OCR dans une offre commercialisée auprès des clients.",
          ],
        },
      ],
      impactSummary:
        "Remplacement d’un SaaS de parsing CV et internalisation de l’intelligence documentaire.",
      proofPoints: [
        { value: "30 k€", label: "économie estimée", detail: "par an via remplacement SaaS" },
      ],
      technologies: ["LLMs", "Google Document AI", "Vision AI", "Pydantic", "FastAPI"],
      featured: false,
    },
    {
      id: "chu-metz-ai-foundation",
      contextId: "chu-metz",
      title: "Socle cloud et IA du CHU Metz",
      types: ["Cloud", "IA", "Santé"],
      positionTitle: "Freelance AI Engineer",
      periodLabel: "2024–2025",
      context:
        "L’équipe data de l’hôpital avait besoin d’un socle sécurisé pour l’analytics cloud et l’exploration en langage naturel sur des données sensibles.",
      challenge:
        "Aligner architecture cible, gouvernance et accès IA entre GCP, Microsoft Fabric et les systèmes hospitaliers existants.",
      role:
        "Travail direct avec le Head of Data sur l’architecture, les priorités, l’IAM, le MFA et les premiers cas d’usage sémantiques.",
      solution:
        "Un socle dual-cloud : tenant GCP sécurisé avec IAM et MFA, Azure Data Factory et Microsoft Fabric pour l’analytics, plus un chatbot Qdrant basé sur les embeddings OpenAI pour l’exploration sémantique.\n\nPower BI Copilot a été activé pour que les équipes métiers interrogent les dashboards en langage naturel.",
      highlights: [
        {
          category: "Cloud",
          items: [
            "Configuration de la gouvernance GCP, des rôles IAM et du multi-factor authentication.",
          ],
        },
        {
          category: "Analytics",
          items: [
            "Déploiement d’ADF et Microsoft Fabric avec Power BI Copilot activé.",
          ],
        },
        {
          category: "IA",
          items: [
            "Construction d’un chatbot vectoriel pour l’exploration des données en langage naturel.",
          ],
        },
      ],
      impactSummary:
        "Livraison d’un socle cloud et IA sécurisé, prêt pour l’analytics hospitalier et l’accès sémantique aux données.",
      proofPoints: [
        { value: "3", label: "plateformes cloud", detail: "déployées et gouvernées" },
        { value: "1", label: "chatbot sémantique", detail: "en production" },
      ],
      technologies: ["GCP", "Azure Data Factory", "Microsoft Fabric", "Qdrant", "OpenAI", "Power BI"],
      featured: false,
    },
    {
      id: "maif-insurance-analytics",
      contextId: "maif-insurance",
      title: "Workflow analytics assurance MAIF",
      types: ["Analytics", "Automatisation", "Assurance"],
      positionTitle: "Freelance Data Analytics Engineer",
      periodLabel: "2024–2025",
      context:
        "La MAIF devait intégrer, nettoyer et comparer les données trimestrielles de plusieurs secteurs d’assurance — sans cycles manuels sur tableur.",
      challenge:
        "Remplacer le travail manuel sur tableur par un dataset harmonisé et un reporting fiable des indicateurs techniques.",
      role:
        "Automatisation de l’intégration et du nettoyage trimestriels, puis consolidation des indicateurs dans Power BI.",
      solution:
        "Intégration et nettoyage trimestriels pilotés par VBA, harmonisation des données Automobile, Construction et IRD, et reporting secteur/réseau dans Power BI.\n\nLe workflow standardisait les comparaisons trimestrielles sur trois lignes d’assurance.",
      highlights: [
        {
          category: "Automatisation",
          items: [
            "Connexion macros, règles de nettoyage et logique de refresh dans un pipeline trimestriel reproductible.",
          ],
        },
        {
          category: "Reporting",
          items: [
            "Consolidation des provisions et résultats techniques par secteur et réseau de distribution.",
          ],
        },
      ],
      impactSummary:
        "Une vue Power BI unique pour les indicateurs techniques sur les secteurs d’assurance.",
      proofPoints: [
        { value: "40+", label: "indicateurs techniques", detail: "dans une vue unique" },
        { value: "3", label: "secteurs d’assurance", detail: "harmonisés trimestriellement" },
      ],
      technologies: ["VBA", "Power BI", "Nettoyage data", "Intégration data"],
      featured: false,
    },
    {
      id: "societe-generale-performance-data",
      contextId: "societe-generale",
      title: "Produits data de performance — Société Générale",
      types: ["Data", "Analytics", "Banque"],
      positionTitle: "Data Analytics Engineer",
      periodLabel: "2024",
      context:
        "Les équipes de performance avaient besoin de produits data et de définitions KPI cohérentes dans une organisation bancaire étendue.",
      challenge:
        "Automatiser le reporting et fiabiliser les ratios de productivité, le suivi crédit et les indicateurs stratégiques.",
      role:
        "Conception de pipelines dbt, modèles de productivité et datamarts métiers, avec accompagnement des analystes et équipes reporting.",
      solution:
        "Transformations BigQuery/GCP avec dashboards MicroStrategy et Power BI automatisés, modèles de productivité (OPE, OPP, FIP, FPE) et datamarts de suivi crédit.\n\nLes définitions KPI ont été alignées dans un référentiel partagé pour que sept filières comparent la performance sur la même base.",
      highlights: [
        {
          category: "Modélisation",
          items: [
            "Modélisation des ratios OPE, OPP, FIP et FPE et des indicateurs SUCC/FTI.",
          ],
        },
        {
          category: "Livraison",
          items: [
            "Construction de datamarts de suivi crédit et accompagnement des analystes sur MicroStrategy.",
          ],
        },
      ],
      impactSummary:
        "Standardisation du reporting de performance sur sept filières et 21 centres de services.",
      proofPoints: [
        { value: "7", label: "filières", detail: "sur des KPIs partagés" },
        { value: "21", label: "centres de services", detail: "couverts par le reporting" },
      ],
      technologies: ["dbt", "BigQuery", "GCP", "MicroStrategy", "Power BI", "SQL"],
      featured: false,
    },
    {
      id: "etis-fpga-inference",
      contextId: "etis-lab",
      title: "Optimisation d’inférence FPGA — ETIS Lab",
      types: ["Recherche", "Vision", "FPGA"],
      positionTitle: "AI Engineer",
      periodLabel: "2023",
      context:
        "Le projet de recherche étudiait le passage de modèles de vision de prototypes logiciels à une inférence matérielle efficace sur une cible ZedBoard.",
      challenge:
        "Préserver la précision tout en réduisant la latence et en augmentant le débit sur une cible FPGA.",
      role:
        "Développement de CNN et de LeNet-5, pipeline de traitement d’image, portage et optimisation HLS.",
      solution:
        "Une boucle d’expérimentation PyTorch/TensorFlow alimentant un déploiement FPGA C++/HLS de LeNet-5 pour la reconnaissance de chiffres MNIST.\n\nLes implémentations software et matériel ont été benchmarkées sur des charges comparables pour quantifier le compromis latence/débit.",
      highlights: [
        {
          category: "Recherche",
          items: [
            "Couverture de la reconnaissance de chiffres, classification et segmentation.",
          ],
        },
        {
          category: "Ingénierie",
          items: [
            "Portage de LeNet-5 depuis les frameworks deep learning vers une inférence FPGA optimisée.",
          ],
        },
      ],
      impactSummary:
        "Réduction de latence d’un facteur 3 sur FPGA tout en maintenant 97 % de précision à 43 images par seconde.",
      proofPoints: [
        { value: "97 %", label: "précision", detail: "sur le benchmark MNIST" },
        { value: "43/s", label: "débit", detail: "images traitées" },
        { value: "3×", label: "latence réduite", detail: "vs baseline software" },
      ],
      technologies: ["PyTorch", "TensorFlow", "C++", "FPGA", "HLS", "Computer Vision"],
      report: contentReport("Télécharger le rapport (PDF)"),
      featured: false,
    },
    {
      id: "taza-hr-analytics",
      contextId: "taza-prefecture",
      title: "Automatisation du reporting RH — Taza",
      types: ["Automatisation", "Analytics", "Secteur public"],
      positionTitle: "Data Analytics Engineer",
      periodLabel: "2022",
      context:
        "La Préfecture de Taza devait disposer d’indicateurs RH à jour pour ~300 agents, sans répéter collectes et mises à jour manuelles.",
      challenge:
        "Relier collecte, nettoyage, calcul des KPIs et rafraîchissement des dashboards dans un workflow fiable.",
      role:
        "Construction du pipeline Python, SQL et Cloud Run et conception des vues Power BI utilisées par les équipes RH.",
      solution:
        "Un pipeline de bout en bout : webhooks Typeform vers Cloud Run, nettoyage automatisé et recalcul des KPIs, puis refresh Power BI pour rétention, turnover, absentéisme et reporting démographique.\n\nLes moyennes et scores par équipe étaient calculés via des pipelines Python réutilisables.",
      highlights: [
        {
          category: "Pipeline",
          items: [
            "Connexion Typeform → Cloud Run → SQL → Power BI avec ingestion pilotée par webhooks.",
          ],
        },
        {
          category: "Reporting",
          items: [
            "Conception de dashboards démographiques à rafraîchissement dynamique à chaque collecte.",
          ],
        },
      ],
      impactSummary:
        "Reporting RH automatisé pour environ 300 agents sur quatre KPIs centraux.",
      proofPoints: [
        { value: "300", label: "agents couverts", detail: "dans le reporting automatisé" },
        { value: "4", label: "KPIs RH", detail: "rafraîchis à chaque collecte" },
      ],
      technologies: ["Python", "SQL", "Typeform", "Cloud Run", "Power BI"],
      featured: false,
    },
  ],
  testimonials: [
    {
      id: "benjamin-adda",
      quote:
        "I had the pleasure of working with Nasrallah in my Data & AI team. He consistently demonstrated strong professionalism, reliability, and a real sense of ownership. He takes responsibility from start to finish, works autonomously, and can always be trusted to deliver with quality and commitment. I would gladly work with him again and highly recommend him as a Data & AI Engineer.",
      quoteLabel: "Recommandation LinkedIn originale en anglais",
      author: "Benjamin Adda",
      position: "CTPO chez Opteamis | French Tech 120",
      source: "LinkedIn",
    },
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
    {
      id: "opteamis",
      name: "Opteamis",
      detail: "Startup French Tech 120",
      period: "Mars 2025 — Aujourd’hui",
      summary: "Un portefeuille Data & IA en production, des produits staffing aux plateformes internes et systèmes clients.",
      logo: { src: "/opteamis.png", alt: "Logo Opteamis", shape: "square" },
      image: experienceImage(
        "opteamis",
        "AgentStaffing — la suite de six outils IA derrière les produits staffing Opteamis",
      ),
      caseStudyIds: ["ai-staffing-platform", "talent-search-matching", "mcp-assistant", "cloud-data-platform", "document-intelligence"],
      compact: false,
    },
    {
      id: "chu-metz",
      name: "CHU Metz",
      detail: "Ingénierie Data & IA freelance",
      period: "Septembre 2024 — Février 2025",
      summary: "Fondation cloud, analytics et données sémantiques sécurisée pour les équipes hospitalières.",
      logo: { src: "/brands/chu-metz.png", alt: "Logo CHU Metz", shape: "square" },
      caseStudyIds: ["chu-metz-ai-foundation"],
      compact: false,
    },
    {
      id: "maif-insurance",
      name: "MAIF Assurance",
      detail: "Ingénierie Data & Analytics freelance",
      period: "Septembre 2024 — Février 2025",
      summary: "Automatisation de l’intégration, du nettoyage et des indicateurs techniques d’assurance.",
      logo: { src: "/brands/maif.svg", alt: "Logo MAIF", shape: "square" },
      caseStudyIds: ["maif-insurance-analytics"],
      compact: false,
    },
    {
      id: "etis-lab",
      name: "ETIS Lab",
      detail: "Laboratoire de recherche ENSEA",
      period: "Juin 2023 — Septembre 2023",
      summary: "Optimisation de modèles de vision pour l’inférence software et FPGA.",
      logo: { src: "/etis.png", alt: "Logo ETIS Lab", shape: "wordmark" },
      gallery: [
        experienceGalleryImage(
          "etis-zedboard",
          "ZedBoard — carte Xilinx Zynq-7000 cible pour l’inférence FPGA LeNet-5",
        ),
        experienceGalleryImage(
          "etis-lenet5",
          "Architecture LeNet-5 — réseau convolutif entraîné sur MNIST",
        ),
      ],
      caseStudyIds: ["etis-fpga-inference"],
      compact: false,
    },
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
        "Je pilote la roadmap Data & IA sur six produits IA, de la priorisation produit à la fiabilité plateforme et aux résultats métier mesurables. Mon rôle couvre le socle cloud de production et les équipes qui transforment les nouvelles capacités en services fiables.",
      summary:
        "Pilotage de la roadmap Data & IA, de la plateforme de production et d’un portefeuille de six produits IA.",
      achievements: [
        "Pilotage d’un portefeuille de six produits IA avec la Direction",
        "Industrialisation d’une plateforme IA multi-tenant avec accès, usage et facturation",
        "Responsabilité de l’infrastructure Data & IA GCP, sécurité, observabilité et CI/CD",
        "Remplacement d’un SaaS CV-parser externe par un LLM interne — ~30 k€/an économisés",
        "Structuration de 50+ KPIs dans une couche sémantique commune",
      ],
      details: [
        {
          title: "Pilotage produit",
          items: [
            "Priorisation de la roadmap à partir des usages et objectifs métier",
            "Product building d’une plateforme de contractualisation de bout en bout",
            "Conception d’un ERP interne pour facturation, CA et marges",
          ],
        },
        {
          title: "Responsabilité plateforme",
          items: [
            "Gestion des environnements Vertex AI, BigQuery, GCS, Cloud Run et Cloud SQL",
            "Définition des standards de production et d’observabilité de la plateforme IA",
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
        "Construction des fondations de recherche sémantique, matching et IA agentique — de 200K+ CV à un assistant MCP à 170 tools et une data cloud industrialisée.",
      summary:
        "Construction de produits de recherche sémantique, matching, IA agentique et data cloud pour le staffing et les grands comptes.",
      achievements: [
        "Conception de Talent Search sur 200 000+ CV avec Qwen-3 et Pinecone",
        "Matching profils–missions remplaçant un SaaS à 12 k€/mois",
        "Développement d’un assistant FastMCP avec 170+ tools métiers",
        "Industrialisation de 300+ tables via Airbyte et pipelines dbt modulaires",
        "Extraction OCR avec Document AI pour une offre client",
      ],
      details: [
        {
          title: "Produits IA",
          items: [
            "Analyse des forces et benchmark TJM ajoutés à Talent Search",
            "RatePricer à 80 % de précision métier avec CatBoost/LightGBM",
            "Référentiel de 300K tags métiers par clustering et enrichissement LLM",
          ],
        },
        {
          title: "Plateforme data",
          items: [
            "Datamarts Sales, Marketing et Operations",
            "Dashboards Looker pour AXA, EDF, Hermès et Manpower",
          ],
        },
      ],
      technologies: ["Qwen-3", "Pinecone", "FastMCP", "Airbyte", "dbt", "BigQuery", "Looker"],
    },
    {
      id: "chu-metz-ai-engineer",
      title: "Freelance AI Engineer",
      company: "CHU Metz",
      location: "Paris, France",
      period: "Septembre 2024 — Février 2025",
      startDate: "2024-09",
      endDate: "2025-02",
      description:
        "Accompagnement du Head of Data pour livrer un socle cloud et IA sécurisé — analytics hospitaliers et exploration sémantique des données.",
      summary:
        "Mise en place d’un socle cloud, analytics et données sémantiques pour des équipes de santé.",
      achievements: [
        "Alignement de l’architecture Data/IA et des priorités avec la direction data",
        "Sécurisation du tenant GCP avec IAM et authentification multi-facteurs",
        "Déploiement d’ADF et Microsoft Fabric avec Power BI Copilot activé",
        "Chatbot Qdrant + embeddings pour l’exploration des données en langage naturel",
      ],
      details: [],
      technologies: ["GCP", "Azure Data Factory", "Microsoft Fabric", "Qdrant", "OpenAI", "Power BI"],
    },
    {
      id: "maif-data-analytics-engineer",
      title: "Freelance Data Analytics Engineer",
      company: "MAIF Assurance",
      location: "Paris, France",
      period: "Septembre 2024 — Février 2025",
      startDate: "2024-09",
      endDate: "2025-02",
      description:
        "Automatisation de l’intégration trimestrielle des données assurance et mise à disposition de 40+ indicateurs techniques dans Power BI.",
      summary:
        "Automatisation de l’intégration, du nettoyage et du reporting d’indicateurs techniques assurance.",
      achievements: [
        "Automatisation de l’intégration et du nettoyage trimestriels par macros VBA",
        "Harmonisation des données Automobile, Construction et IRD",
        "Consolidation des provisions et résultats techniques par secteur dans Power BI",
      ],
      details: [],
      technologies: ["VBA", "Power BI", "Nettoyage data", "Intégration data"],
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
        "Livraison de modèles data et reportings de performance sur sept filières et 21 centres de services à la Société Générale.",
      summary:
        "Construction de pipelines, datamarts et reportings de performance couvrant sept filières et 21 centres de services.",
      achievements: [
        "Pipelines dbt automatisés sur BigQuery/GCP pour le reporting de performance",
        "Standardisation des ratios OPE, OPP, FIP et FPE sur les filières",
        "Automatisation des dashboards MicroStrategy et Power BI",
        "Datamarts de suivi des crédits professionnels et entreprises",
        "Définition des KPIs stratégiques avec les Business Analysts et managers",
      ],
      details: [
        {
          title: "Livraison et accompagnement",
          items: [
            "Indicateurs successions et transferts/prélèvements",
            "Reporting ad hoc et accompagnement des équipes métiers",
            "Mentorat de stagiaires sur MicroStrategy",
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
        "Recherche sur le déploiement de réseaux de vision — du prototype logiciel à l’inférence FPGA avec une latence 3× plus faible.",
      summary:
        "Développement et optimisation de réseaux de neurones de vision pour déploiement logiciel et FPGA.",
      achievements: [
        "CNN pour reconnaissance de chiffres, classification et segmentation",
        "Portage de LeNet-5 de PyTorch/TensorFlow vers C++/FPGA",
        "97 % de précision à 43 images/s avec optimisation HLS",
        "Latence réduite de 3× par rapport au baseline logiciel",
      ],
      details: [
        {
          title: "Benchmark",
          items: ["0,023 s sur FPGA vs 0,074 s en logiciel sur le workload de référence"],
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
        "Transformation du reporting RH récurrent en flux automatisé pour ~300 agents — de Typeform aux dashboards Power BI.",
      summary:
        "Automatisation de la collecte RH, du calcul de KPIs et du reporting Power BI pour environ 300 agents.",
      achievements: [
        "Suivi automatisé de la rétention, du turnover, de l’absentéisme et des dossiers agents",
        "Dashboards démographiques à actualisation dynamique",
        "Chaîne Typeform → Cloud Run → SQL → Power BI de bout en bout",
        "Pipelines Python pour nettoyage et scoring par équipe",
      ],
      details: [
        {
          title: "Flux automatisé",
          items: [
            "Ingestion Typeform par webhooks vers Cloud Run",
            "Recalcul des KPIs et rafraîchissement Power BI à chaque collecte",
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
      format: "article",
    },
    {
      id: "etis-fpga-internship-report",
      title: "Inférence CNN/VHDL sur FPGA — rapport ETIS Lab",
      excerpt:
        "Rapport complet sur le déploiement de LeNet-5 sur Xilinx Zynq-7000 : expérimentations PyTorch/TensorFlow, portage VHDL/HLS et benchmarks software vs FPGA sur MNIST.",
      readTime: "PDF",
      date: "2023-09-01",
      category: "Recherche",
      tags: ["VHDL", "FPGA", "CNN", "LeNet-5", "HLS", "Computer Vision"],
      url: "/reports/etis-lab-fpga-cnn-inference-report.pdf",
      format: "pdf",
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
      eyebrow: "Travaux sélectionnés",
      title: "Des systèmes Data & IA évalués par ce qu’ils transforment.",
      introduction:
        "Une sélection de produits IA, recherche sémantique, interfaces agentiques et plateformes data cloud en production.",
      labsTitle: "Labs et explorations antérieures",
      timelineLabel: "Fil chronologique",
      detailsLabel: "Lire l’étude de cas",
      hideDetailsLabel: "Masquer l’étude de cas",
      contextLabel: "Contexte",
      challengeLabel: "Enjeu",
      roleLabel: "Mon rôle",
      overviewLabel: "Vue d’ensemble",
      builtLabel: "Ce que j’ai construit",
      scopeLabel: "Périmètre",
      impactLabel: "Impact",
      technologiesLabel: "Technologies",
    },
    experience: {
      eyebrow: "Expérience",
      title: "De l’ingénierie hands-on au pilotage de roadmap.",
      introduction:
        "Un parcours chronologique des systèmes, produits et équipes que j’ai contribué à faire avancer.",
      detailsLabel: "Plus de détails",
      hideDetailsLabel: "Masquer les détails",
      highlightsLabel: "Résultats clés",
      viewWorkLabel: "Voir les travaux sélectionnés",
      timelineLabel: "Fil chronologique",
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
      downloadLabel: "Télécharger le rapport (PDF)",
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
