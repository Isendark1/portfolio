import { experienceGalleryImage, experienceImage, contentReport } from "./media"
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
      { label: "Selected work", href: "/work" },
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
      types: ["Platform", "Product", "AI"],
      positionTitle: "Data & AI Lead",
      periodLabel: "2026",
      context:
        "Opteamis needed a production foundation for internal AI products and client-facing agents — not another isolated prototype.",
      challenge:
        "Turn separate AI initiatives into a secure, observable and commercialisable platform while aligning business and technical priorities.",
      role:
        "Owned the Data & AI roadmap with Executive Management and Sales, Operations, Finance and Tech — from prioritisation to production standards.",
      solution:
        "A shared product layer for internal AI capabilities.\n\nEach product could be registered, permissioned and exposed through a common platform, with API-key management, usage tracking, onboarding and billing.\n\nThe underlying services ran on a managed Google Cloud foundation with shared IAM, observability and deployment standards.",
      highlights: [
        {
          category: "Product",
          items: [
            "Prioritised Talent Search, RatePricer, Matchmaker, CV Parser, Agent Sourcer and MCP Assistant as one portfolio.",
          ],
        },
        {
          category: "Platform",
          items: [
            "Owned architecture, IAM, security, monitoring, CI/CD, environments and cloud cost optimisation.",
          ],
        },
        {
          category: "Operations",
          items: [
            "Set production and observability standards from product usage and user feedback.",
          ],
        },
      ],
      impactSummary:
        "Built a shared platform to catalogue, operate and commercialise internal AI products and agents.",
      proofPoints: [
        { value: "6", label: "AI products", detail: "managed as one portfolio" },
        { value: "€30k", label: "estimated savings", detail: "from SaaS replacement" },
        { value: "50+", label: "business KPIs", detail: "aligned in one semantic layer" },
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
      types: ["AI", "Search", "Data"],
      positionTitle: "Data & AI Engineer",
      periodLabel: "2025",
      context:
        "Staffing teams needed faster, more relevant access to a large candidate and opportunity base without paying for an external SaaS layer.",
      challenge:
        "Search and match more than 200,000 CVs and 10,000 opportunities while keeping latency, cost and relevance under control.",
      role:
        "Designed the semantic search, matching and rate-estimation systems from embedding selection through production APIs.",
      solution:
        "A semantic retrieval stack built around Qwen-3 embeddings, Pinecone indexing and cosine similarity — enriched with candidate analysis and daily-rate benchmarking through RatePricer.\n\nThe system replaced a €12k/month vendor with an internal pipeline costing under €1k/year.",
      highlights: [
        {
          category: "Search",
          items: [
            "Benchmarked vector infrastructure for cost, performance and scalability before production rollout.",
          ],
        },
        {
          category: "ML",
          items: [
            "Built RatePricer with embeddings, PCA and CatBoost/LightGBM for daily-rate estimation.",
          ],
        },
        {
          category: "Delivery",
          items: [
            "Integrated search, matching and pricing behind production APIs for sales and client workflows.",
          ],
        },
      ],
      impactSummary:
        "Replaced an external SaaS dependency with an owned search and matching layer covering the full candidate and opportunity base.",
      proofPoints: [
        { value: "200K+", label: "CVs indexed", detail: "searchable in production" },
        { value: "10K", label: "opportunities", detail: "matched to profiles" },
        { value: "80%", label: "RatePricer accuracy", detail: "against business benchmark" },
      ],
      technologies: ["Qwen-3", "Pinecone", "FastAPI", "PCA", "CatBoost", "LightGBM"],
      featured: true,
    },
    {
      id: "mcp-assistant",
      contextId: "opteamis",
      title: "MCP business assistant (MCP)",
      types: ["Agents", "AI", "Product"],
      positionTitle: "Data & AI Engineer",
      periodLabel: "2025",
      context:
        "Business teams needed natural-language access to internal datamarts and operational APIs without bypassing service boundaries.",
      challenge:
        "Expose a broad operational surface through conversational access while preserving typed tools, permissions and auditability.",
      role:
        "Designed and developed the conversational interface and its FastMCP integration with internal datamarts and APIs.",
      solution:
        "A ChatGPT-like assistant that queries business data and orchestrates internal APIs for requirements, assignments, profiles, revenue and margin analysis.\n\nEach capability was exposed as a typed MCP tool so the model could reason over structured services instead of raw database access.",
      highlights: [
        {
          category: "Product",
          items: [
            "Covered operational creation, search and analysis workflows in one conversational surface.",
          ],
        },
        {
          category: "Integration",
          items: [
            "Connected datamarts and APIs through typed tools with consistent schemas and guardrails.",
          ],
        },
      ],
      impactSummary:
        "Gave business teams a single conversational entry point to more than 170 operational tools.",
      proofPoints: [{ value: "170+", label: "MCP tools", detail: "available in one interface" }],
      technologies: ["FastMCP", "Python", "Internal APIs", "BigQuery", "LLMs"],
      featured: true,
    },
    {
      id: "cloud-data-platform",
      contextId: "opteamis",
      title: "Cloud data platform and semantic layer",
      types: ["Platform", "Data", "Analytics"],
      positionTitle: "Data & AI Engineer",
      periodLabel: "2025",
      context:
        "Sales, Marketing, Operations and major client accounts relied on fragmented operational data with inconsistent KPI definitions.",
      challenge:
        "Create reliable pipelines and shared KPI definitions across business and financial reporting without slowing delivery teams.",
      role:
        "Industrialised ingestion and transformation while facilitating KPI-alignment workshops with executives, clients and business teams.",
      solution:
        "An ingestion and modelling layer on Google Cloud: Airbyte connectors, modular tested dbt pipelines, BigQuery datamarts and Looker reporting.\n\nKPI definitions were documented, tested and versioned before production deployment so business and finance could share one semantic layer.",
      highlights: [
        {
          category: "Data",
          items: [
            "Created Sales, Marketing and Operations datamarts from fragmented source systems.",
          ],
        },
        {
          category: "Semantic layer",
          items: [
            "Structured more than 50 KPIs into a shared layer used across executive and client reporting.",
          ],
        },
        {
          category: "Governance",
          items: [
            "Documented and tested transformations before production deployment.",
          ],
        },
      ],
      impactReach: {
        label: "Deployed across",
        value: "AXA · EDF · Hermès · Manpower",
      },
      proofPoints: [
        { value: "300+", label: "tables", detail: "industrialised in production" },
        { value: "50+", label: "KPIs", detail: "aligned across teams" },
      ],
      technologies: ["Airbyte", "dbt", "BigQuery", "GCS", "Looker", "Google Cloud"],
      featured: false,
    },
    {
      id: "document-intelligence",
      contextId: "opteamis",
      title: "LLM CV Parser and document intelligence",
      types: ["AI", "Document", "Product"],
      positionTitle: "Data & AI Engineer",
      periodLabel: "2025",
      context:
        "Staffing and onboarding workflows depended on external parsing and manual document extraction — creating cost, latency and quality bottlenecks.",
      challenge:
        "Improve structured extraction accuracy and bring critical document-processing capabilities in-house.",
      role:
        "Designed and industrialised the LLM CV Parser and implemented the supporting OCR pipeline for identity and company documents.",
      solution:
        "An LLM-based structured CV schema combined with Google Document AI and Vision AI for identity, company-registration and onboarding documents.\n\nThe parser extracted experience, education, languages, tools and certifications into typed records ready for downstream staffing workflows.",
      highlights: [
        {
          category: "Extraction",
          items: [
            "Structured CV fields with higher accuracy than the previous ATS integration.",
          ],
        },
        {
          category: "Product",
          items: [
            "Packaged OCR capabilities into a commercial client offering.",
          ],
        },
      ],
      impactSummary:
        "Replaced an external CV-parser SaaS and brought document intelligence under internal control.",
      proofPoints: [
        { value: "€30k", label: "estimated savings", detail: "per year from SaaS replacement" },
      ],
      technologies: ["LLMs", "Google Document AI", "Vision AI", "Pydantic", "FastAPI"],
      featured: false,
    },
    {
      id: "chu-metz-ai-foundation",
      contextId: "chu-metz",
      title: "CHU Metz cloud and AI foundation",
      types: ["Cloud", "AI", "Healthcare"],
      positionTitle: "Freelance AI Engineer",
      periodLabel: "2024–2025",
      context:
        "The hospital data team needed a secure foundation for cloud analytics and natural-language exploration across sensitive business data.",
      challenge:
        "Align target architecture, governance and AI access patterns across GCP, Microsoft Fabric and existing hospital systems.",
      role:
        "Worked directly with the Head of Data on architecture, priorities, IAM, MFA and the first semantic-data use cases.",
      solution:
        "A dual-cloud foundation: secured GCP tenant with IAM and MFA, Azure Data Factory and Microsoft Fabric for analytics, plus a Qdrant-backed chatbot using OpenAI embeddings for semantic data exploration.\n\nPower BI Copilot was enabled so business teams could query dashboards through natural language.",
      highlights: [
        {
          category: "Cloud",
          items: [
            "Configured GCP governance, IAM roles and multi-factor authentication.",
          ],
        },
        {
          category: "Analytics",
          items: [
            "Deployed ADF and Microsoft Fabric with Power BI Copilot enabled.",
          ],
        },
        {
          category: "AI",
          items: [
            "Built a vector-search chatbot for natural-language exploration of business data.",
          ],
        },
      ],
      impactSummary:
        "Delivered a secure cloud and AI foundation ready for hospital analytics and semantic data access.",
      proofPoints: [
        { value: "3", label: "cloud platforms", detail: "deployed and governed" },
        { value: "1", label: "semantic chatbot", detail: "live for data exploration" },
      ],
      technologies: ["GCP", "Azure Data Factory", "Microsoft Fabric", "Qdrant", "OpenAI", "Power BI"],
      featured: false,
    },
    {
      id: "maif-insurance-analytics",
      contextId: "maif-insurance",
      title: "MAIF insurance analytics workflow",
      types: ["Analytics", "Automation", "Insurance"],
      positionTitle: "Freelance Data Analytics Engineer",
      periodLabel: "2024–2025",
      context:
        "MAIF needed a repeatable way to integrate, clean and compare quarterly data across insurance sectors — without manual spreadsheet cycles.",
      challenge:
        "Replace manual spreadsheet work with a harmonised dataset and reliable technical-indicator reporting.",
      role:
        "Automated the quarterly integration and cleansing process, then consolidated the indicators in Power BI.",
      solution:
        "VBA-driven quarterly integration and cleansing, harmonised Automotive, Construction and Property & Casualty datasets, and sector/network reporting in Power BI.\n\nThe workflow standardised quarter-over-quarter comparisons across three insurance lines.",
      highlights: [
        {
          category: "Automation",
          items: [
            "Connected macros, cleansing rules and refresh logic into one repeatable quarterly pipeline.",
          ],
        },
        {
          category: "Reporting",
          items: [
            "Consolidated provisions and underwriting results by sector and distribution network.",
          ],
        },
      ],
      impactSummary:
        "Gave business teams a single Power BI view for technical indicators across insurance sectors.",
      proofPoints: [
        { value: "40+", label: "technical indicators", detail: "in one reporting view" },
        { value: "3", label: "insurance sectors", detail: "harmonised quarterly" },
      ],
      technologies: ["VBA", "Power BI", "Data cleansing", "Data integration"],
      featured: false,
    },
    {
      id: "societe-generale-performance-data",
      contextId: "societe-generale",
      title: "Société Générale performance data products",
      types: ["Data", "Analytics", "Banking"],
      positionTitle: "Data Analytics Engineer",
      periodLabel: "2024",
      context:
        "Performance teams needed consistent data products and KPI definitions across a broad banking organisation.",
      challenge:
        "Automate reporting while making productivity ratios, credit monitoring and strategic indicators reliable and comparable.",
      role:
        "Designed dbt pipelines, productivity models and business datamarts while supporting analysts and reporting teams.",
      solution:
        "BigQuery/GCP transformations with automated MicroStrategy and Power BI dashboards, productivity models (OPE, OPP, FIP, FPE) and credit-monitoring datamarts.\n\nKPI definitions were aligned in a shared repository so seven business units could compare performance on the same basis.",
      highlights: [
        {
          category: "Modelling",
          items: [
            "Modelled OPE, OPP, FIP and FPE productivity ratios and SUCC/FTI indicators.",
          ],
        },
        {
          category: "Delivery",
          items: [
            "Built credit-monitoring datamarts and supported analysts on MicroStrategy delivery.",
          ],
        },
      ],
      impactSummary:
        "Standardised performance reporting across seven business units and 21 service centres.",
      proofPoints: [
        { value: "7", label: "business units", detail: "on shared KPI definitions" },
        { value: "21", label: "service centres", detail: "covered by reporting" },
      ],
      technologies: ["dbt", "BigQuery", "GCP", "MicroStrategy", "Power BI", "SQL"],
      featured: false,
    },
    {
      id: "etis-fpga-inference",
      contextId: "etis-lab",
      title: "ETIS Lab FPGA inference optimisation",
      types: ["Research", "Computer Vision", "FPGA"],
      positionTitle: "AI Engineer",
      periodLabel: "2023",
      context:
        "The research project explored how computer-vision models could move from software prototypes to efficient hardware inference on a ZedBoard target.",
      challenge:
        "Preserve model accuracy while reducing latency and increasing throughput on an FPGA target.",
      role:
        "Developed CNNs and LeNet-5, built the image-processing pipeline, then ported and optimised inference with HLS.",
      solution:
        "A PyTorch/TensorFlow experimentation loop feeding a C++/HLS FPGA deployment of LeNet-5 on MNIST digit recognition.\n\nSoftware and hardware implementations were benchmarked under comparable workloads to quantify the latency and throughput trade-off.",
      highlights: [
        {
          category: "Research",
          items: [
            "Covered digit recognition, image classification and segmentation use cases.",
          ],
        },
        {
          category: "Engineering",
          items: [
            "Ported LeNet-5 from deep-learning frameworks to optimised FPGA inference.",
          ],
        },
      ],
      impactSummary:
        "Demonstrated a 3× latency reduction on FPGA while maintaining 97% accuracy at 43 images per second.",
      proofPoints: [
        { value: "97%", label: "accuracy", detail: "on MNIST benchmark" },
        { value: "43/s", label: "throughput", detail: "images processed" },
        { value: "3×", label: "lower latency", detail: "vs software baseline" },
      ],
      technologies: ["PyTorch", "TensorFlow", "C++", "FPGA", "HLS", "Computer Vision"],
      report: contentReport("Download report (PDF)"),
      featured: false,
    },
    {
      id: "taza-hr-analytics",
      contextId: "taza-prefecture",
      title: "Taza HR reporting automation",
      types: ["Automation", "Analytics", "Public sector"],
      positionTitle: "Data Analytics Engineer",
      periodLabel: "2022",
      context:
        "The Prefecture of Taza needed current HR indicators without repeating manual collection and spreadsheet updates for ~300 staff.",
      challenge:
        "Connect form collection, cleansing, KPI calculation and dashboard refresh into one dependable workflow.",
      role:
        "Built the Python, SQL and Cloud Run pipeline and designed the Power BI views used by HR teams.",
      solution:
        "An end-to-end intake pipeline: Typeform webhooks into Cloud Run, automated cleansing and KPI recalculation, then Power BI refresh for retention, turnover, absenteeism and demographic reporting.\n\nTeam-level averages and scores were computed through reusable Python pipelines.",
      highlights: [
        {
          category: "Pipeline",
          items: [
            "Connected Typeform → Cloud Run → SQL → Power BI with webhook-driven ingestion.",
          ],
        },
        {
          category: "Reporting",
          items: [
            "Designed demographic dashboards with dynamic refreshes on each intake.",
          ],
        },
      ],
      impactSummary:
        "Automated HR reporting for approximately 300 staff members across four core KPIs.",
      proofPoints: [
        { value: "300", label: "staff covered", detail: "in automated reporting" },
        { value: "4", label: "HR KPIs", detail: "refreshed on intake" },
      ],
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
      image: experienceImage(
        "opteamis",
        "AgentStaffing — the six-tool AI suite behind Opteamis staffing products",
      ),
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
      id: "chu-metz",
      name: "CHU Metz",
      detail: "Freelance Data & AI engineering",
      period: "September 2024 — February 2025",
      summary: "Secure cloud, analytics and semantic-data foundation for hospital teams.",
      logo: { src: "/brands/chu-metz.png", alt: "CHU Metz logo", shape: "square" },
      caseStudyIds: ["chu-metz-ai-foundation"],
      compact: false,
    },
    {
      id: "maif-insurance",
      name: "MAIF Insurance",
      detail: "Freelance Data & Analytics engineering",
      period: "September 2024 — February 2025",
      summary: "Automated insurance data integration, cleansing and technical-indicator reporting.",
      logo: { src: "/brands/maif.svg", alt: "MAIF logo", shape: "square" },
      caseStudyIds: ["maif-insurance-analytics"],
      compact: false,
    },
    {
      id: "etis-lab",
      name: "ETIS Lab",
      detail: "ENSEA research laboratory",
      period: "June 2023 — September 2023",
      summary: "Computer-vision model optimisation for software and FPGA inference.",
      logo: { src: "/etis.png", alt: "ETIS Lab logo", shape: "wordmark" },
      gallery: [
        experienceGalleryImage(
          "etis-zedboard",
          "ZedBoard — Xilinx Zynq-7000 target for LeNet-5 FPGA inference",
        ),
        experienceGalleryImage(
          "etis-lenet5",
          "LeNet-5 architecture — convolutional network trained on MNIST",
        ),
      ],
      report: contentReport("Download report (PDF)"),
      caseStudyIds: ["etis-fpga-inference"],
      compact: false,
    },
  ],
  testimonials: [
    {
      id: "benjamin-adda",
      quote:
        "I had the pleasure of working with Nasrallah in my Data & AI team. He consistently demonstrated strong professionalism, reliability, and a real sense of ownership. He takes responsibility from start to finish, works autonomously, and can always be trusted to deliver with quality and commitment. I would gladly work with him again and highly recommend him as a Data & AI Engineer.",
      quoteLabel: "Original LinkedIn recommendation",
      author: "Benjamin Adda",
      position: "CTPO @ Opteamis | French Tech 120",
      source: "LinkedIn",
    },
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
      image: experienceImage(
        "opteamis",
        "AgentStaffing — the six-tool AI suite behind Opteamis staffing products",
      ),
      kind: "organisation",
      engagements: [],
      roles: [
        {
          id: "opteamis-data-ai-lead",
          title: "Data & AI Lead",
          period: "January 2026 — Present",
          startDate: "2026-01",
          description: "Leading the Data & AI roadmap across six AI products, from product prioritisation to platform reliability and measurable business outcomes. My role spans the production cloud foundation and the teams turning new capabilities into dependable services.",
          summary: "Own the Data & AI roadmap, production platform and six-product AI portfolio across business and technical teams.",
          proofPoints: [{ value: "6", label: "AI products" }, { value: "€30k", label: "annual savings estimated" }, { value: "50+", label: "KPIs aligned" }],
          achievements: [
            "Defined and managed a six-product AI portfolio with Executive Management",
            "Industrialised a multi-tenant AI platform with access, usage and billing",
            "Owned GCP Data & AI infrastructure, security, observability and CI/CD",
            "Replaced external CV-parser SaaS with an in-house LLM — ~€30k/year saved",
            "Structured 50+ KPIs into a shared semantic layer",
          ],
          details: [
            {
              title: "Product leadership",
              items: [
                "Prioritised roadmap from usage signals and business objectives",
                "Led a digital contracting platform from generation to signatures",
                "Designed an internal ERP for invoicing, revenue and margins",
              ],
            },
            {
              title: "Platform ownership",
              items: [
                "Managed Vertex AI, BigQuery, GCS, Cloud Run and Cloud SQL environments",
                "Defined production and observability standards across the AI platform",
              ],
            },
          ],
          technologies: ["Google Cloud", "Vertex AI", "BigQuery", "Cloud Run", "Cloud SQL", "LLMs"],
        },
        {
          id: "opteamis-data-ai-engineer",
          title: "Data & AI Engineer",
          period: "March 2025 — December 2025",
          startDate: "2025-03",
          endDate: "2025-12",
          description: "Built the semantic search, matching and agentic foundations behind Opteamis staffing — from 200K+ CV search to a 170-tool MCP assistant and industrialised cloud data products.",
          summary: "Built semantic search, matching, agentic AI and cloud data products for staffing operations and major client accounts.",
          proofPoints: [{ value: "200K+", label: "CVs indexed" }, { value: "170+", label: "MCP tools" }, { value: "300+", label: "tables industrialised" }],
          achievements: [
            "Designed Talent Search across 200,000+ CVs with Qwen-3 and Pinecone",
            "Built profile-to-assignment matching replacing a €12k/month SaaS",
            "Developed a FastMCP assistant with 170+ business-data tools",
            "Industrialised 300+ tables through Airbyte and modular dbt pipelines",
            "Delivered OCR extraction with Document AI for a client offering",
          ],
          details: [
            {
              title: "AI products",
              items: [
                "Added strength analysis and daily-rate benchmarking to Talent Search",
                "Built RatePricer at 80% business-defined accuracy with CatBoost/LightGBM",
                "Created a 300K-tag skills repository via clustering and LLM enrichment",
              ],
            },
            {
              title: "Data platform",
              items: [
                "Built Sales, Marketing and Operations datamarts",
                "Fed Looker dashboards for AXA, EDF, Hermès and Manpower",
              ],
            },
          ],
          technologies: ["Qwen-3", "Pinecone", "FastMCP", "Airbyte", "dbt", "BigQuery", "Looker"],
        },
      ],
    },
    {
      id: "chu-metz", organisation: "CHU Metz", organisationDetail: "Freelance Data & AI engineering", location: "Paris, France", logo: { src: "/brands/chu-metz.png", alt: "CHU Metz logo", shape: "square" }, kind: "freelance", engagements: [], roles: [{ id: "chu-metz-ai-engineer", title: "Freelance AI Engineer", period: "September 2024 — February 2025", startDate: "2024-09", endDate: "2025-02", description: "Partnered with the Head of Data to deliver a secure cloud and AI foundation for hospital analytics and semantic data exploration.", summary: "Delivered a secure cloud, analytics and semantic-data foundation for healthcare teams.", proofPoints: [{ value: "3", label: "cloud platforms deployed" }, { value: "Copilot", label: "analytics enabled" }, { value: "1", label: "semantic chatbot live" }], achievements: ["Aligned target Data/AI architecture and priorities with hospital leadership", "Secured GCP tenant with IAM roles and multi-factor authentication", "Deployed ADF and Microsoft Fabric with Power BI Copilot enabled", "Built Qdrant + embeddings chatbot for natural-language data exploration"], details: [], technologies: ["GCP", "Azure Data Factory", "Microsoft Fabric", "Qdrant", "OpenAI", "Power BI"] }],
    },
    {
      id: "maif-insurance", organisation: "MAIF Insurance", organisationDetail: "Freelance Data & Analytics engineering", location: "Paris, France", logo: { src: "/brands/maif.svg", alt: "MAIF logo", shape: "square" }, kind: "freelance", engagements: [], roles: [{ id: "maif-data-analytics-engineer", title: "Freelance Data Analytics Engineer", period: "September 2024 — February 2025", startDate: "2024-09", endDate: "2025-02", description: "Automated MAIF's quarterly insurance data integration and made 40+ technical indicators available to business teams in Power BI.", summary: "Automated insurance data integration, cleansing and technical-indicator reporting.", proofPoints: [{ value: "40+", label: "technical indicators" }, { value: "3", label: "insurance sectors" }], achievements: ["Automated quarterly integration and cleansing with VBA macros", "Harmonised Automotive, Construction and Property & Casualty data", "Consolidated provision and underwriting metrics by sector in Power BI"], details: [], technologies: ["VBA", "Power BI", "Data cleansing", "Data integration"] }],
    },
    {
      id: "societe-generale", organisation: "Société Générale", location: "Paris, France", logo: { src: "/brands/societe-generale.png", alt: "Société Générale logo", shape: "wordmark" }, kind: "organisation", engagements: [], roles: [{ id: "societe-generale-data-analytics-engineer", title: "Data Analytics Engineer", period: "March 2024 — September 2024", startDate: "2024-03", endDate: "2024-09", description: "Delivered performance data models and reporting across seven business units and 21 service centres at Société Générale.", summary: "Built data pipelines, datamarts and performance reporting across seven business units and 21 service centres.", proofPoints: [{ value: "7", label: "business units" }, { value: "21", label: "service centres" }], achievements: ["Automated dbt pipelines on BigQuery/GCP for performance reporting", "Standardised productivity ratios (OPE, OPP, FIP, FPE) across filières", "Automated MicroStrategy and Power BI dashboards", "Built credit-monitoring datamarts for corporate customers", "Defined strategic KPIs with Business Analysts and managers"], details: [{ title: "Delivery and support", items: ["Implemented inheritance and transfer/direct-debit indicators", "Handled ad hoc reporting and business-team support", "Mentored interns on MicroStrategy delivery"] }], technologies: ["dbt", "BigQuery", "GCP", "MicroStrategy", "Power BI", "SQL"] }],
    },
    {
      id: "etis-lab", organisation: "ETIS Lab", organisationDetail: "ENSEA research laboratory", location: "Paris, France", logo: { src: "/etis.png", alt: "ETIS Lab logo", shape: "wordmark" }, gallery: [experienceGalleryImage("etis-zedboard", "ZedBoard — Xilinx Zynq-7000 target for LeNet-5 FPGA inference"), experienceGalleryImage("etis-lenet5", "LeNet-5 architecture — convolutional network trained on MNIST")], report: contentReport("Download report (PDF)"), kind: "organisation", engagements: [], roles: [{ id: "etis-ai-engineer", title: "AI Engineer — CNN optimisation on CPU vs FPGA", period: "June 2023 — September 2023", startDate: "2023-06", endDate: "2023-09", description: "Researched computer-vision deployment from software prototypes to FPGA inference with 3× lower latency.", summary: "Developed and optimised computer-vision neural networks for software and FPGA deployment.", proofPoints: [{ value: "97%", label: "accuracy" }, { value: "43/s", label: "images processed" }, { value: "3×", label: "lower latency" }], achievements: ["Developed CNNs for digit recognition, classification and segmentation", "Ported LeNet-5 from PyTorch/TensorFlow to C++/FPGA", "Reached 97% accuracy at 43 images/second with HLS optimisation", "Cut inference latency by 3× versus the software baseline"], details: [{ title: "Benchmark", items: ["0.023s on FPGA vs 0.074s in software on the reference workload"] }], technologies: ["PyTorch", "TensorFlow", "C++", "FPGA", "HLS", "Computer Vision"] }],
    },
    {
      id: "taza-prefecture", organisation: "Prefecture of Taza", location: "Taza, Morocco", kind: "organisation", engagements: [], roles: [{ id: "taza-data-analytics-engineer", title: "Data Analytics Engineer", period: "June 2022 — September 2022", startDate: "2022-06", endDate: "2022-09", description: "Turned recurring HR reporting into an automated workflow for ~300 staff — from Typeform collection to Power BI dashboards.", summary: "Automated HR data collection, KPI calculation and Power BI reporting for approximately 300 staff members.", proofPoints: [{ value: "300", label: "staff covered" }, { value: "4", label: "HR KPIs automated" }], achievements: ["Automated retention, turnover, absenteeism and record monitoring", "Built dynamically refreshed demographic dashboards", "Connected Typeform → Cloud Run → SQL → Power BI end to end", "Built Python pipelines for cleansing and team-level scoring"], details: [{ title: "Automated workflow", items: ["Webhook-driven Typeform ingestion into Cloud Run", "Automated KPI recalculation and Power BI refresh on each intake"] }], technologies: ["Python", "SQL", "Typeform", "Cloud Run", "Power BI"] }],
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
      format: "article",
    },
    {
      id: "etis-fpga-internship-report",
      title: "VHDL/CNN FPGA inference — ETIS Lab report",
      excerpt:
        "Full report on LeNet-5 deployment on Xilinx Zynq-7000: PyTorch/TensorFlow experimentation, VHDL/HLS porting and software vs FPGA benchmarks on MNIST.",
      readTime: "PDF",
      date: "2023-09-01",
      category: "Research",
      tags: ["VHDL", "FPGA", "CNN", "LeNet-5", "HLS", "Computer Vision"],
      url: "/reports/etis-lab-fpga-cnn-inference-report.pdf",
      format: "pdf",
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
      eyebrow: "Selected work",
      title: "Data & AI systems measured by what they change.",
      introduction:
        "Selected production work spanning AI products, semantic search, agentic interfaces and cloud data platforms.",
      labsTitle: "Labs and earlier explorations",
      timelineLabel: "Timeline",
      detailsLabel: "Read case study",
      hideDetailsLabel: "Hide case study",
      contextLabel: "Context",
      challengeLabel: "Challenge",
      roleLabel: "My role",
      overviewLabel: "Overview",
      builtLabel: "What I built",
      scopeLabel: "Scope",
      impactLabel: "Impact",
      technologiesLabel: "Technologies",
    },
    experience: {
      eyebrow: "Experience",
      title: "From hands-on engineering to roadmap ownership.",
      introduction:
        "A chronological record of the systems, products and teams I have helped move forward.",
      detailsLabel: "More details",
      hideDetailsLabel: "Hide details",
      highlightsLabel: "Key outcomes",
      viewWorkLabel: "View selected work",
      timelineLabel: "Timeline",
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
      downloadLabel: "Download report (PDF)",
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
