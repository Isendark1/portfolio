import type { PortfolioContent } from "./types"

export const englishContent = {
  meta: {
    title: "Nasrallah Mohammi — Data & AI Lead",
    description:
      "Data & AI Lead designing production AI products, cloud data platforms and measurable business systems.",
  },
  navigation: {
    primaryLabel: "Primary navigation",
    skipToContentLabel: "Skip to content",
    openMenuLabel: "Open menu",
    closeMenuLabel: "Close menu",
    themeLabels: {
      useLight: "Use light theme",
      useDark: "Use dark theme",
    },
    homeLabel: "Home",
    items: [
      { label: "Work", href: "/work" },
      { label: "Experience", href: "/experience" },
      { label: "About", href: "/about" },
      { label: "Writing", href: "/writing" },
      { label: "Contact", href: "/contact" },
    ],
  },
  profile: {
    name: "Nasrallah Mohammi",
    role: "Data & AI Lead",
    hero: "I turn Data & AI roadmaps into production systems.",
    introduction:
      "I define Data & AI roadmaps and build the products, APIs and cloud platforms that deliver them. My work spans LLM pipelines, RAG and agentic systems, production APIs and data platforms, with a focus on measurable business outcomes.",
    location: "Paris, France",
    availability:
      "Open to permanent opportunities and freelance assignments on high-impact Data & AI projects.",
    email: "nasr.mohammi@gmail.com",
    phone: "+33765772699",
    portrait: "/pdp.jpg",
    portraitAlt: "Portrait of Nasrallah Mohammi",
    permanentCta: "Hire me",
    freelanceCta: "Discuss a project",
    cvLabel: "Download the English CV",
    cvPath: "/cv/nasrallah-mohammi-en.pdf",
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
      label: "AI products",
      detail: "Prioritised and managed as one product portfolio.",
    },
    {
      id: "candidate-profiles",
      value: "200K+",
      label: "CVs indexed",
      detail: "Searched and matched through semantic systems.",
    },
    {
      id: "mcp-tools",
      value: "170+",
      label: "MCP tools",
      detail: "Connected to business data and internal APIs.",
    },
    {
      id: "data-tables",
      value: "300+",
      label: "Tables industrialised",
      detail: "Ingested with Airbyte and transformed through dbt.",
    },
  ],
  caseStudies: [
    {
      id: "ai-staffing-platform",
      contextId: "opteamis",
      title: "AI staffing platform and product portfolio",
      context:
        "Opteamis needed a production foundation for internal AI products and client-facing agents.",
      challenge:
        "Turn separate AI initiatives into a secure, observable and commercialisable platform while aligning business and technical priorities.",
      role:
        "Defined and managed the Data & AI roadmap with Executive Management and the Sales, Operations, Finance and Tech teams.",
      solution:
        "Industrialised a multi-tenant platform with access rights, API-key management, onboarding, usage tracking and billing, backed by a managed Google Cloud foundation.",
      highlights: [
        "Prioritised Talent Search, RatePricer, Matchmaker, CV Parser, Agent Sourcer and MCP Assistant as one portfolio.",
        "Owned architecture, IAM, security, monitoring, CI/CD, environments and cloud cost optimisation.",
        "Set production and observability standards from product usage and user feedback.",
      ],
      outcomes: [
        "A portfolio of six AI products managed through a shared roadmap.",
        "A platform designed to catalogue and commercialise internal AI products and agents.",
      ],
      proofPoints: [
        { value: "6", label: "AI products" },
        { value: "€30k", label: "annual savings estimated" },
        { value: "50+", label: "KPIs aligned" },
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
      title: "Talent Search and profile-to-assignment matching",
      context:
        "Staffing teams needed faster, more relevant access to a large candidate and opportunity base.",
      challenge:
        "Search and match more than 200,000 CVs and 10,000 opportunities without relying on a costly external SaaS solution.",
      role:
        "Designed the semantic search, matching and rate-estimation systems from embedding selection through production integration.",
      solution:
        "Combined Qwen-3 embeddings, Pinecone indexing and cosine similarity, then enriched results with candidate analysis and daily-rate benchmarking.",
      highlights: [
        "Benchmarked vector infrastructure for cost, performance and scalability.",
        "Built RatePricer with embeddings, PCA and CatBoost/LightGBM.",
        "Integrated the capabilities behind production APIs for sales and client workflows.",
      ],
      outcomes: [
        "More than 200,000 CVs and 10,000 opportunities covered.",
        "Replaced a €12k/month SaaS product with infrastructure costing under €1k/year.",
        "RatePricer reached an 80% business-defined accuracy rate.",
      ],
      proofPoints: [
        { value: "200K+", label: "CVs indexed" },
        { value: "10K", label: "opportunities matched" },
        { value: "80%", label: "RatePricer accuracy" },
      ],
      technologies: ["Qwen-3", "Pinecone", "FastAPI", "PCA", "CatBoost", "LightGBM"],
      featured: true,
    },
    {
      id: "mcp-assistant",
      contextId: "opteamis",
      title: "MCP business assistant (MCP)",
      context:
        "Business teams needed natural-language access to internal datamarts and operational APIs.",
      challenge:
        "Expose a broad operational surface without losing the structure and controls of the underlying services.",
      role:
        "Designed and developed the conversational interface and its FastMCP integration.",
      solution:
        "Built a ChatGPT-like assistant that queries business data and orchestrates internal APIs for requirements, assignments, profiles, revenue and margin analysis.",
      highlights: [
        "Connected datamarts and APIs through typed tools.",
        "Covered operational creation, search and analysis workflows.",
      ],
      outcomes: ["More than 170 tools available through one conversational interface."],
      proofPoints: [{ value: "170+", label: "MCP tools" }],
      technologies: ["FastMCP", "Python", "Internal APIs", "BigQuery", "LLMs"],
      featured: true,
    },
    {
      id: "cloud-data-platform",
      contextId: "opteamis",
      title: "Cloud data platform and semantic layer",
      context:
        "Sales, Marketing, Operations and major client accounts relied on fragmented operational data.",
      challenge:
        "Create reliable pipelines and shared KPI definitions across business and financial reporting.",
      role:
        "Industrialised ingestion and transformation while facilitating KPI-alignment workshops with executives, clients and business teams.",
      solution:
        "Implemented Airbyte ingestion, modular tested dbt pipelines, BigQuery datamarts and Looker reporting on Google Cloud.",
      highlights: [
        "Created Sales, Marketing and Operations datamarts.",
        "Structured more than 50 KPIs into a shared semantic layer.",
        "Documented and tested transformations before production deployment.",
      ],
      outcomes: [
        "More than 300 tables industrialised.",
        "Dashboards used to manage accounts including AXA, EDF, Hermès and Manpower.",
      ],
      proofPoints: [
        { value: "300+", label: "tables industrialised" },
        { value: "50+", label: "KPIs aligned" },
      ],
      technologies: ["Airbyte", "dbt", "BigQuery", "GCS", "Looker", "Google Cloud"],
      featured: false,
    },
    {
      id: "document-intelligence",
      contextId: "opteamis",
      title: "LLM CV Parser and document intelligence",
      context:
        "Staffing and onboarding workflows depended on external parsing and manual document extraction.",
      challenge:
        "Improve structured extraction accuracy and bring key document-processing capabilities in-house.",
      role:
        "Designed and industrialised the LLM CV Parser and implemented the supporting OCR solution.",
      solution:
        "Combined an LLM-based structured CV schema with Google Document AI and Vision AI for identity, company-registration and onboarding documents.",
      highlights: [
        "Extracted experience, education, languages, tools and certifications into structured data.",
        "Integrated OCR capabilities into a commercial client offering.",
      ],
      outcomes: [
        "Improved extraction accuracy over the previous ATS solution.",
        "Replaced an external SaaS product, with estimated savings of €30k per year.",
      ],
      proofPoints: [{ value: "€30k", label: "annual savings estimated" }],
      technologies: ["LLMs", "Google Document AI", "Vision AI", "Pydantic", "FastAPI"],
      featured: false,
    },
    {
      id: "chu-metz-ai-foundation",
      contextId: "freelance",
      title: "CHU Metz cloud and AI foundation",
      context:
        "The hospital data team needed a secure foundation for cloud analytics and natural-language exploration.",
      challenge:
        "Align target architecture, governance and AI access patterns across GCP, Microsoft Fabric and business data.",
      role:
        "Worked directly with the Head of Data on architecture, priorities, IAM, MFA and the first semantic-data use cases.",
      solution:
        "Configured the GCP tenant, deployed Azure Data Factory and Microsoft Fabric, and built a Qdrant-backed chatbot using OpenAI embeddings.",
      highlights: [
        "Enabled Power BI Copilot and dashboards driven by natural-language prompts.",
        "Implemented IAM roles, multi-factor authentication and vector search for business data.",
      ],
      outcomes: [
        "A secure cloud and AI foundation ready for data exploration by business teams.",
      ],
      proofPoints: [
        { value: "GCP", label: "governance configured" },
        { value: "Qdrant", label: "semantic data access" },
      ],
      technologies: ["GCP", "Azure Data Factory", "Microsoft Fabric", "Qdrant", "OpenAI", "Power BI"],
      featured: false,
    },
    {
      id: "maif-insurance-analytics",
      contextId: "freelance",
      title: "MAIF insurance analytics workflow",
      context:
        "MAIF needed a repeatable way to integrate, clean and compare quarterly data across insurance sectors.",
      challenge:
        "Replace manual spreadsheet work with a harmonised dataset and reliable technical-indicator reporting.",
      role:
        "Automated the quarterly integration and cleansing process, then consolidated the indicators in Power BI.",
      solution:
        "Connected VBA automation, harmonised Automotive, Construction and Property & Casualty data, and built sector/network reporting.",
      highlights: [
        "Standardised quarter-over-quarter comparisons across three insurance sectors.",
        "Consolidated provisions and underwriting results by sector and distribution network.",
      ],
      outcomes: ["A Power BI view covering more than 40 technical indicators."],
      proofPoints: [
        { value: "40+", label: "technical indicators" },
        { value: "3", label: "insurance sectors" },
      ],
      technologies: ["VBA", "Power BI", "Data cleansing", "Data integration"],
      featured: false,
    },
    {
      id: "societe-generale-performance-data",
      contextId: "societe-generale",
      title: "Société Générale performance data products",
      context:
        "Performance teams needed consistent data products and KPI definitions across a broad banking organisation.",
      challenge:
        "Automate reporting while making productivity ratios, credit monitoring and strategic indicators reliable and comparable.",
      role:
        "Designed dbt pipelines, productivity models and business datamarts while supporting analysts and reporting teams.",
      solution:
        "Built BigQuery/GCP transformations, automated MicroStrategy and Power BI dashboards, and aligned KPIs in a shared repository.",
      highlights: [
        "Modelled OPE, OPP, FIP and FPE productivity ratios.",
        "Implemented SUCC and FTI indicators and built credit-monitoring datamarts.",
      ],
      outcomes: ["Performance reporting covered seven business units and 21 service centres."],
      proofPoints: [
        { value: "7", label: "business units" },
        { value: "21", label: "service centres" },
      ],
      technologies: ["dbt", "BigQuery", "GCP", "MicroStrategy", "Power BI", "SQL"],
      featured: false,
    },
    {
      id: "etis-fpga-inference",
      contextId: "etis-lab",
      title: "ETIS Lab FPGA inference optimisation",
      context:
        "The research project explored how computer-vision models could move from software prototypes to efficient hardware inference.",
      challenge:
        "Preserve model accuracy while reducing latency and increasing throughput on an FPGA target.",
      role:
        "Developed CNNs and LeNet-5, built the image-processing pipeline, then ported and optimised inference with HLS.",
      solution:
        "Combined PyTorch/TensorFlow experimentation with C++ and FPGA deployment and benchmarked it against the software version.",
      highlights: [
        "Covered digit recognition, image classification and segmentation.",
        "Measured software and FPGA implementations under comparable workloads.",
      ],
      outcomes: ["Achieved 97% accuracy, 43 images per second and three-times lower latency."],
      proofPoints: [
        { value: "97%", label: "accuracy" },
        { value: "43/s", label: "images processed" },
        { value: "3×", label: "lower latency" },
      ],
      technologies: ["PyTorch", "TensorFlow", "C++", "FPGA", "HLS", "Computer Vision"],
      featured: false,
    },
    {
      id: "taza-hr-analytics",
      contextId: "taza-prefecture",
      title: "Taza HR reporting automation",
      context:
        "The Prefecture of Taza needed current HR indicators without repeating manual collection and spreadsheet updates.",
      challenge:
        "Connect form collection, cleansing, KPI calculation and dashboard refresh into one dependable workflow.",
      role:
        "Built the Python, SQL and Cloud Run pipeline and designed the Power BI views used by HR teams.",
      solution:
        "Integrated Typeform webhooks, automated data preparation and refreshed retention, turnover, absenteeism and demographic reporting.",
      highlights: [
        "Designed demographic dashboards with dynamic refreshes.",
        "Calculated team-level averages and scores through reusable Python pipelines.",
      ],
      outcomes: ["Automated HR reporting for approximately 300 staff members."],
      proofPoints: [{ value: "300", label: "staff covered" }],
      technologies: ["Python", "SQL", "Typeform", "Cloud Run", "Power BI"],
      featured: false,
    },
  ],
  professionalContexts: [
    {
      id: "opteamis",
      name: "Opteamis",
      detail: "French Tech 120 startup",
      period: "March 2025 — Present",
      summary: "A production Data & AI portfolio spanning staffing products, internal platforms and client-facing systems.",
      logo: { src: "/opteamis.png", alt: "Opteamis logo", shape: "square" },
      caseStudyIds: [
        "ai-staffing-platform",
        "talent-search-matching",
        "mcp-assistant",
        "cloud-data-platform",
        "document-intelligence",
      ],
      compact: false,
    },
    {
      id: "freelance",
      name: "Freelance",
      detail: "Independent Data & AI engineering",
      period: "September 2024 — February 2025",
      summary: "Cloud, AI and analytics foundations delivered across healthcare and insurance engagements.",
      logo: { src: "/freelance.png", alt: "Freelance work illustration", shape: "square" },
      caseStudyIds: ["chu-metz-ai-foundation", "maif-insurance-analytics"],
      compact: false,
    },
    {
      id: "societe-generale",
      name: "Société Générale",
      period: "March 2024 — September 2024",
      summary: "Performance data products and KPI governance across a major banking organisation.",
      logo: { src: "/brands/societe-generale.png", alt: "Société Générale logo", shape: "wordmark" },
      caseStudyIds: ["societe-generale-performance-data"],
      compact: false,
    },
    {
      id: "etis-lab",
      name: "ETIS Lab",
      detail: "ENSEA research laboratory",
      period: "June 2023 — September 2023",
      summary: "Computer-vision model optimisation for software and FPGA inference.",
      logo: { src: "/etis.png", alt: "ETIS Lab logo", shape: "wordmark" },
      caseStudyIds: ["etis-fpga-inference"],
      compact: false,
    },
    {
      id: "taza-prefecture",
      name: "Prefecture of Taza",
      period: "June 2022 — September 2022",
      summary: "Earlier impact through automated HR data collection and reporting.",
      caseStudyIds: ["taza-hr-analytics"],
      compact: true,
    },
  ],
  testimonials: [
    {
      id: "gilles-hubschwerlin",
      quote:
        "I had great pleasure interacting with Nasrallah during his internship at Société Générale. I appreciated his ability to quickly propose relevant solutions to the issues raised in implementing KPIs (or other monitoring) for my department. His speed and rigor in their implementation as well as the quality of his follow-up (particularly to integrate all the ‘small’ improvement requests for the reports he produced) greatly contributed to the rapid adoption and appropriation of these reports by the teams.",
      quoteLabel: "Original LinkedIn recommendation",
      author: "Gilles Hubschwerlin",
      position:
        "Quality and Performance Manager, Professional and Corporate Financing Division",
      source: "LinkedIn",
    },
    {
      id: "jerome-filippone",
      quote:
        "It's a pleasure working with Nasr. As a developer, he demonstrated great rigor throughout the project. He strictly adhered to the specifications, was proactive, and open to discussion. This allowed us to work in good collaboration. I highly recommend Nasr.",
      quoteLabel: "Original LinkedIn recommendation",
      author: "Jerome Filippone",
      position:
        "Senior Clinical Data Ops Manager — Research & Development, Advanced Master in Databases at CHU Metz",
      source: "LinkedIn",
    },
  ],
  experience: [
    {
      id: "opteamis",
      organisation: "Opteamis",
      organisationDetail: "French Tech 120 startup",
      location: "Paris, France",
      logo: { src: "/opteamis.png", alt: "Opteamis logo", shape: "square" },
      kind: "organisation",
      engagements: [],
      roles: [
        {
          id: "opteamis-data-ai-lead",
          title: "Data & AI Lead",
          period: "January 2026 — Present",
          startDate: "2026-01",
          description: "I lead the Data & AI roadmap at Opteamis, connecting product priorities, platform reliability and measurable business outcomes. My role spans the six-product AI portfolio, the production cloud foundation and the teams turning new capabilities into dependable services.",
          summary: "Own the Data & AI roadmap, production platform and six-product AI portfolio across business and technical teams.",
          proofPoints: [{ value: "6", label: "AI products" }, { value: "€30k", label: "annual savings estimated" }, { value: "50+", label: "KPIs aligned" }],
          achievements: ["Defined and managed a portfolio of six AI products with Executive Management and cross-functional teams.", "Industrialised a multi-tenant AI platform with access, onboarding, usage and billing capabilities.", "Took ownership of the Google Cloud Data & AI infrastructure, security, observability, CI/CD and cost optimisation.", "Industrialised an LLM CV Parser that replaced an external SaaS product and is estimated to save €30k per year.", "Structured more than 50 KPIs into a shared semantic layer through executive and business workshops."],
          details: [{ title: "Product leadership", items: ["Prioritised features and model improvements from user feedback, observed usage and business objectives.", "Led product building for a digital contracting platform covering generation, approvals, versions, signatures and traceability.", "Designed an internal ERP centralising invoicing, payments, activity, revenue and margin processes."] }, { title: "Platform ownership", items: ["Managed architecture, sizing, IAM, security, monitoring and environments across Vertex AI, BigQuery, GCS, Cloud Run and Cloud SQL.", "Defined production and observability standards across the AI platform."] }],
          technologies: ["Google Cloud", "Vertex AI", "BigQuery", "Cloud Run", "Cloud SQL", "LLMs"],
        },
        {
          id: "opteamis-data-ai-engineer",
          title: "Data & AI Engineer",
          period: "March 2025 — December 2025",
          startDate: "2025-03",
          endDate: "2025-12",
          description: "I built the semantic search, matching and agentic AI foundations used across Opteamis staffing operations and client accounts. This role combined hands-on machine learning and data engineering with the industrialisation of APIs, pipelines and internal tools.",
          summary: "Built semantic search, matching, agentic AI and cloud data products for staffing operations and major client accounts.",
          proofPoints: [{ value: "200K+", label: "CVs indexed" }, { value: "170+", label: "MCP tools" }, { value: "300+", label: "tables industrialised" }],
          achievements: ["Designed Talent Search across more than 200,000 CVs with Qwen-3 embeddings and Pinecone.", "Built profile-to-assignment matching across 200,000+ CVs and 10,000 opportunities, replacing a €12k/month SaaS product.", "Developed a FastMCP assistant integrating more than 170 business-data and internal-API tools.", "Industrialised more than 300 tables through Airbyte and modular, tested dbt pipelines.", "Implemented OCR extraction with Google Document AI and Vision AI for a client offering."],
          details: [{ title: "AI products", items: ["Added candidate-strength analysis and market daily-rate benchmarking to Talent Search.", "Built RatePricer with Qwen-3 embeddings, PCA and CatBoost/LightGBM, reaching 80% business-defined accuracy.", "Created a skills repository from more than 300,000 business tags using clustering and LLM enrichment.", "Designed a multi-source sourcing agent covering collection, parsing, deduplication, scoring and vector indexing."] }, { title: "Data platform", items: ["Built Sales, Marketing and Operations datamarts for internal and major-client reporting.", "Fed Looker dashboards used for accounts including AXA, EDF, Hermès and Manpower."] }],
          technologies: ["Qwen-3", "Pinecone", "FastMCP", "Airbyte", "dbt", "BigQuery", "Looker"],
        },
      ],
    },
    {
      id: "freelance",
      organisation: "Freelance",
      organisationDetail: "Independent Data & AI engineering",
      location: "Paris, France",
      logo: { src: "/freelance.png", alt: "Freelance work illustration", shape: "square" },
      kind: "freelance",
      engagements: [
        { id: "chu-metz", client: "CHU Metz", location: "Paris, France", summary: "Secure cloud and AI foundations for healthcare data exploration.", proofPoints: [{ value: "GCP", label: "governance configured" }, { value: "Qdrant", label: "semantic data access" }], achievements: ["Worked directly with the Head of Data on target architecture, requirements and Data/AI priorities.", "Configured the GCP tenant, IAM roles and multi-factor authentication.", "Deployed Azure Data Factory and Microsoft Fabric, enabling Power BI Copilot."], technologies: ["GCP", "Azure Data Factory", "Microsoft Fabric", "Qdrant", "OpenAI", "Power BI"] },
        { id: "maif-insurance", client: "MAIF Insurance", location: "Paris, France", logo: { src: "/brands/maif.svg", alt: "MAIF logo", shape: "square" }, summary: "An automated quarterly workflow for harmonised insurance analytics.", proofPoints: [{ value: "40+", label: "technical indicators" }, { value: "3", label: "insurance sectors" }], achievements: ["Automated quarterly integration and cleansing with VBA macros.", "Harmonised Automotive, Construction and Property & Casualty data.", "Consolidated provision and underwriting-result metrics in Power BI."], technologies: ["VBA", "Power BI", "Data cleansing", "Data integration"] },
      ],
      roles: [{ id: "freelance-ai-engineer", title: "Freelance AI Engineer", period: "September 2024 — February 2025", startDate: "2024-09", endDate: "2025-02", description: "As a freelance engineer, I helped healthcare and insurance teams move from fragmented data initiatives to secure, usable cloud and AI foundations. I worked across architecture, governance, automation and analytics, from the first environment configuration through to business-facing reporting.", summary: "Delivered cloud, AI and analytics foundations for healthcare and insurance teams.", proofPoints: [{ value: "2", label: "client engagements" }, { value: "40+", label: "MAIF indicators" }], achievements: ["Worked directly with the hospital Head of Data on target architecture, requirements and Data/AI priorities.", "Configured GCP governance and Microsoft Fabric capabilities for secure analytics and natural-language reporting.", "Implemented Qdrant and an embeddings-based internal chatbot for semantic business-data exploration.", "Automated MAIF's quarterly integration and cleansing workflow across three insurance sectors.", "Built a Power BI dashboard for more than 40 technical indicators."], details: [{ title: "Metz University Hospital", items: ["Configured the GCP tenant, IAM roles and multi-factor authentication.", "Deployed Azure Data Factory and Microsoft Fabric, enabling Power BI Copilot.", "Built a Qdrant vector database and OpenAI-embeddings chatbot for business data."] }, { title: "MAIF Insurance", items: ["Automated quarterly integration and cleansing with VBA macros.", "Harmonised data across Automotive, Construction and Property & Casualty sectors.", "Consolidated provision and underwriting-result metrics by sector and network in Power BI."] }], technologies: ["GCP", "Azure Data Factory", "Microsoft Fabric", "Qdrant", "OpenAI", "Power BI", "VBA"] }],
    },
    {
      id: "societe-generale", organisation: "Société Générale", location: "Paris, France", logo: { src: "/brands/societe-generale.png", alt: "Société Générale logo", shape: "wordmark" }, kind: "organisation", engagements: [], roles: [{ id: "societe-generale-data-analytics-engineer", title: "Data Analytics Engineer", period: "March 2024 — September 2024", startDate: "2024-03", endDate: "2024-09", description: "At Société Générale, I delivered the data models and reporting foundations used to monitor performance across seven business units and 21 service centres. The role combined dbt pipeline automation, KPI governance, datamart design and close support for business teams.", summary: "Built data pipelines, datamarts and performance reporting across seven business units and 21 service centres.", proofPoints: [{ value: "7", label: "business units" }, { value: "21", label: "service centres" }], achievements: ["Designed automated dbt pipelines on BigQuery/GCP for performance reporting.", "Modelled OPE, OPP, FIP and FPE productivity ratios to standardise performance measurement.", "Automated MicroStrategy and Power BI dashboards and reduced manual reporting updates.", "Built credit-monitoring datamarts for professional and corporate customers.", "Defined and documented strategic KPIs with Business Analysts and managers."], details: [{ title: "Delivery and support", items: ["Implemented indicators for inheritance processing and transfers/direct debits.", "Handled ad hoc reporting requests and supported business teams.", "Supported interns and apprentices using MicroStrategy."] }], technologies: ["dbt", "BigQuery", "GCP", "MicroStrategy", "Power BI", "SQL"] }],
    },
    {
      id: "etis-lab", organisation: "ETIS Lab", organisationDetail: "ENSEA research laboratory", location: "Paris, France", logo: { src: "/etis.png", alt: "ETIS Lab logo", shape: "wordmark" }, kind: "organisation", engagements: [], roles: [{ id: "etis-ai-engineer", title: "AI Engineer — CNN optimisation on CPU vs FPGA", period: "June 2023 — September 2023", startDate: "2023-06", endDate: "2023-09", description: "At ETIS Lab, I researched how computer-vision neural networks could move from software prototypes to efficient FPGA inference. I worked across model development, image processing and hardware-aware optimisation to improve both speed and deployment readiness.", summary: "Developed and optimised computer-vision neural networks for software and FPGA deployment.", proofPoints: [{ value: "97%", label: "accuracy" }, { value: "43/s", label: "images processed" }, { value: "3×", label: "lower latency" }], achievements: ["Developed CNNs for digit recognition, image classification and segmentation.", "Implemented LeNet-5 in PyTorch and TensorFlow before porting it to C++/FPGA.", "Reached 97% accuracy and 43 images per second with HLS-optimised inference.", "Reduced latency by a factor of three versus the software implementation."], details: [{ title: "Benchmark", items: ["Measured 0.0234 seconds on FPGA versus 0.0741 seconds in software."] }], technologies: ["PyTorch", "TensorFlow", "C++", "FPGA", "HLS", "Computer Vision"] }],
    },
    {
      id: "taza-prefecture", organisation: "Prefecture of Taza", location: "Taza, Morocco", kind: "organisation", engagements: [], roles: [{ id: "taza-data-analytics-engineer", title: "Data Analytics Engineer", period: "June 2022 — September 2022", startDate: "2022-06", endDate: "2022-09", description: "At the Prefecture of Taza, I transformed recurring HR reporting into an automated data workflow for approximately 300 staff members. The work connected collection, cleansing, KPI calculation and Power BI refreshes so teams could rely on current information instead of manual updates.", summary: "Automated HR data collection, KPI calculation and Power BI reporting for approximately 300 staff members.", proofPoints: [{ value: "300", label: "staff covered" }], achievements: ["Automated retention, turnover, absenteeism and employee-record monitoring in Power BI.", "Designed dynamically refreshed demographic dashboards.", "Connected Typeform webhooks, Cloud Run scripts, SQL updates and Power BI refreshes end to end.", "Built Python pipelines for cleansing and team-level score calculation."], details: [{ title: "Automated workflow", items: ["Received new Typeform responses through webhooks.", "Executed Cloud Run scripts, updated SQL tables, recalculated KPIs and refreshed Power BI."] }], technologies: ["Python", "SQL", "Typeform", "Cloud Run", "Power BI"] }],
    },
  ],
  capabilities: [
    {
      id: "ai-products",
      title: "AI Products",
      summary:
        "From product framing to reliable LLM, RAG, agentic and machine-learning systems in production.",
      skills: [
        "LLMs and GenAI",
        "RAG and agentic systems",
        "Embeddings and vector search",
        "NLP and computer vision",
        "FastAPI and Pydantic",
        "Model evaluation and observability",
      ],
    },
    {
      id: "data-platforms",
      title: "Data Platforms",
      summary:
        "Cloud foundations, ingestion and tested transformations that make operational data trustworthy and usable.",
      skills: [
        "Google Cloud, Azure and AWS",
        "BigQuery and Cloud SQL",
        "Airbyte, dbt and Airflow",
        "Pinecone, Qdrant and Weaviate",
        "Docker, Kubernetes and CI/CD",
        "Looker, Power BI and MicroStrategy",
      ],
    },
    {
      id: "technical-leadership",
      title: "Technical Leadership",
      summary:
        "Roadmap ownership and cross-functional delivery that connect architecture, products and business measures.",
      skills: [
        "Data & AI roadmaps",
        "Product prioritisation",
        "Cloud architecture and IAM",
        "Semantic layers and KPI governance",
        "Stakeholder workshops",
        "Production standards and cost control",
      ],
    },
  ],
  education: [
    {
      id: "engineering-enseirb",
      degree: "Engineering Degree in Image and Signal Processing",
      institution: "ENSEIRB-MATMECA — Bordeaux INP",
      logo: { src: "/education/enseirb.png", alt: "ENSEIRB-MATMECA logo", shape: "wordmark" },
      period: "2021 — 2024",
      summary:
        "Engineering curriculum spanning applied mathematics, computer science, signal processing and machine learning.",
      coursework: [
        "Applied deep learning: neural networks, CNNs, RNNs and transformers",
        "Probabilistic methods and statistical inference",
        "Convex optimisation and large-scale systems",
        "Big Data, distributed systems, data pipelines and MLOps",
        "Reinforcement learning and decision-making",
        "Computer vision and signal processing",
        "Time series and stochastic processes",
      ],
    },
    {
      id: "master-erds",
      degree: "Master ERDS — Economic Risks and Data Science, double degree",
      institution: "University of Bordeaux — Bordeaux INP",
      logo: { src: "/education/enseirb.png", alt: "Bordeaux INP logo", shape: "wordmark" },
      period: "2023 — 2024",
      summary:
        "Data Science specialisation applied to economic risk, econometrics and high-dimensional modelling.",
      coursework: [
        "Machine learning and reinforcement learning",
        "Big Data analytics with Spark, Hadoop and MapReduce",
        "Econometrics, causal inference and high-dimensional methods",
        "Mathematics for Data Science",
        "Python, R, SQL and data management",
        "Stochastic processes and time-series analysis",
        "Natural-language processing and computer vision",
      ],
    },
    {
      id: "cpge-moulay-idriss",
      degree: "CPGE — Mathematics and Physics (MPSI/MP*)",
      institution: "Lycée Moulay Idriss",
      logo: { src: "/education/mlyidriss.jpeg", alt: "Lycée Moulay Idriss logo", shape: "square" },
      period: "2019 — 2021",
      summary:
        "Intensive mathematics and physics programme preparing for French engineering-school entrance exams.",
      coursework: [
        "Advanced mathematics and differential equations",
        "Algorithms and data structures",
        "Optimisation and graph theory",
        "Probability and stochastic processes",
        "Python and SQL programming projects",
      ],
    },
  ],
  certifications: [
    {
      id: "hf-ai-agents",
      name: "AI Agents: Fundamentals, Integration & Development",
      category: "AI & LLMs",
      issuer: "Hugging Face",
      date: "Date not listed",
    },
    {
      id: "hf-llm-fine-tuning",
      name: "End-to-End LLMs Fine-Tuning with Hugging Face Transformers",
      category: "AI & LLMs",
      issuer: "Hugging Face",
      date: "Date not listed",
    },
    {
      id: "hf-llm-fundamentals",
      name: "LLMs Fundamentals",
      category: "AI & LLMs",
      issuer: "Hugging Face",
      date: "Date not listed",
    },
    {
      id: "hf-mcp",
      name: "Model Context Protocol for Multi-Agent AI Integration",
      category: "AI & LLMs",
      issuer: "Hugging Face",
      date: "Date not listed",
    },
    {
      id: "dbt-fundamentals",
      name: "dbt Fundamentals",
      category: "Data Engineering & Analytics",
      issuer: "dbt Labs",
      date: "Date not listed",
      credentialId: "fda4da24-9c2b-40e9-8f4b-5070c5cfce76",
      credentialUrl: "https://credentials.getdbt.com/fda4da24-9c2b-40e9-8f4b-5070c5cfce76",
    },
    {
      id: "data-analyst-power-bi",
      name: "Certified Data Analyst & Power BI Specialist",
      category: "Data Engineering & Analytics",
      issuer: "365 Data Science",
      date: "Date not listed",
      credentialId: "CC-78826C8462",
      credentialUrl: "https://learn.365datascience.com/certificates/CC-78826C8462/",
    },
    {
      id: "sql-mysql-specialist",
      name: "Certified SQL & MySQL Specialist",
      category: "Data Engineering & Analytics",
      issuer: "365 Data Science",
      date: "Date not listed",
      credentialId: "CC-EC01B571E1",
      credentialUrl: "https://learn.365datascience.com/certificates/CC-EC01B571E1/",
    },
    {
      id: "google-cloud-foundations",
      name: "Google Cloud Foundations",
      category: "Data Engineering & Analytics",
      issuer: "LinkedIn Learning",
      date: "Date not listed",
      credentialUrl:
        "https://www.linkedin.com/learning/certificates/d10eacbb4859c9387dfbcefbf9c345f7d65193875dc1b37077c0c29ed014bfd0",
    },
    {
      id: "agile-project-management",
      name: "Agile Project Management with Jira (Scrum & Kanban)",
      category: "Management & Methods",
      issuer: "LinkedIn Learning",
      date: "Date not listed",
      credentialUrl:
        "https://www.linkedin.com/learning/certificates/43c6197863f0c9a38446252f8d62a5de36f557383e3f4e86e621a5543f89e299",
    },
    {
      id: "cdc-bordeaux-hackathon",
      name: "CDC Bordeaux Hackathon",
      category: "Competitions",
      issuer: "Caisse des Dépôts",
      date: "Date not listed",
    },
  ],
  articles: [
    {
      id: "vector-database-ai-stack",
      title: "How To Choose the Right Vector Database as the Foundation of Your AI Stack",
      excerpt:
        "A practical comparison of vector database choices from local prototyping to managed production infrastructure, grounded in work on a GenAI-powered HR platform.",
      readTime: "8 min read",
      date: "2025-08-07",
      category: "AI Engineering",
      tags: ["Vector Databases", "RAG", "GenAI", "Embeddings", "AI Infrastructure"],
      url: "https://medium.com/@nasrmohammi/how-to-choose-the-right-vector-database-as-the-foundation-of-your-ai-stack-a99eef6924e8",
    },
  ],
  labs: [
    {
      id: "next-word-lstm",
      title: "Next Word Prediction with LSTM",
      description:
        "An LSTM network trained on Sherlock Holmes text for next-word prediction, reaching 87.54% accuracy.",
      technologies: ["Python", "TensorFlow", "Keras", "LSTM", "NLP"],
      url: "https://github.com/nmohammi/Next-Word-Prediction-Project---LSTM",
    },
    {
      id: "climate-risk",
      title: "Climate and Physical Risk Modelling",
      description:
        "A credit-risk model combining borrower financial information with climate and catastrophe indicators.",
      technologies: ["Python", "Scikit-learn", "Random Forest", "Climate Data"],
      url: "https://github.com/nmohammi/Climate-and-Physical-Risk-Modelling---Square-Management",
    },
    {
      id: "capm-analysis",
      title: "CAPM Estimation and Analysis",
      description:
        "Statistical analysis of major NASDAQ equities using CAPM and Yahoo Finance data.",
      technologies: ["Python", "Pandas", "NumPy", "Financial Analysis"],
      url: "https://github.com/nmohammi/CAPM-Estimation-and-Analysis",
    },
    {
      id: "end-to-end-chatbot",
      title: "End-to-End Chatbot",
      description:
        "An intent-classification chatbot using logistic regression, TF-IDF and a Streamlit interface.",
      technologies: ["Python", "Streamlit", "Scikit-learn", "NLTK"],
      url: "https://github.com/nmohammi/End-to-End-Chatbot-using-Python-and-Streamlit",
    },
  ],
  languages: [
    { name: "French", level: "Bilingual" },
    { name: "English", level: "C2 — TOEIC 985/990" },
    { name: "Arabic", level: "Native" },
  ],
  pages: {
    home: {
      eyebrow: "Data products · Cloud platforms · Technical leadership",
      title: "Production systems, not AI theatre.",
      introduction:
        "A concise view of the systems I lead, build and industrialise.",
      evidenceTitle: "Evidence at production scale",
      impactTitle: "Selected impact",
      impactLinkLabel: "Explore all work",
      testimonialsTitle: "What collaborators say",
      careerTitle: "Career snapshot",
      careerLinkLabel: "View full experience",
      capabilitiesTitle: "How I contribute",
      writingTitle: "Writing",
      writingLinkLabel: "Read all writing",
      finalTitle: "Choose the conversation that fits.",
      finalIntroduction:
        "I am open to Data & AI leadership roles and focused freelance engagements.",
      roleLabel: "Role",
      outcomeLabel: "Outcome",
      systemMap: {
        platform: "Data Platform",
        products: "AI Products",
        impact: "Business Impact",
        summary:
          "A reliable data platform powers AI products that create measurable business impact.",
      },
    },
    work: {
      eyebrow: "Work",
      title: "Data & AI systems measured by what they change.",
      introduction:
        "Selected production work spanning AI products, semantic search, agentic interfaces and cloud data platforms.",
      labsTitle: "Labs and earlier explorations",
      contextLabel: "Context",
      challengeLabel: "Problem",
      roleLabel: "Role",
      solutionLabel: "Solution",
      highlightsLabel: "Highlights",
      outcomesLabel: "Outcomes",
      technologiesLabel: "Technologies",
    },
    experience: {
      eyebrow: "Experience",
      title: "From hands-on engineering to roadmap ownership.",
      introduction:
        "A chronological record of the systems, products and teams I have helped move forward.",
      detailsLabel: "More details",
    },
    about: {
      eyebrow: "About",
      title: "I work across product, platform and delivery.",
      introduction:
        "My practice combines hands-on engineering with the prioritisation and stakeholder alignment needed to put Data & AI into production.",
      approachTitle: "Working approach",
      educationTitle: "Education",
      certificationsTitle: "Certifications",
      languagesTitle: "Languages",
      courseworkLabel: "View relevant coursework",
      approach: [
        "Start from the business outcome and the data that can support it.",
        "Industrialise platforms, APIs and observability before scaling models.",
        "Align executives, sales, operations and engineering around one shared roadmap.",
      ],
    },
    writing: {
      eyebrow: "Writing",
      title: "Notes from building Data & AI systems.",
      introduction:
        "Technical decisions, infrastructure trade-offs and lessons from production work.",
      readLabel: "Read on Medium",
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "Start with the outcome you need.",
    introduction:
      "Tell me whether you are hiring for a long-term role or need a focused freelance engagement.",
    intentLegend: "What would you like to discuss?",
    intents: {
      permanent: "A permanent role",
      freelance: "A freelance project",
    },
    fields: {
      name: "Name",
      email: "Work email",
      organisation: "Organisation",
      message: "What are you trying to achieve?",
      submit: "Send message",
      submitting: "Sending message",
    },
    messages: {
      success: "Your message has been sent. I will get back to you shortly.",
      configuration:
        "The contact form is not configured yet. Please email me directly instead.",
      network:
        "The message could not be sent because of a network problem. Please retry or email me directly.",
      provider:
        "The form provider did not confirm delivery. Please retry or email me directly.",
    },
    directTitle: "Prefer a direct channel?",
    directIntroduction: "Email and LinkedIn are both open.",
  },
} satisfies PortfolioContent
