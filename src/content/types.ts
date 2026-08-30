export type Locale = "en" | "fr"

export type NavigationItem = {
  label: string
  href: string
}

export type NavigationContent = {
  primaryLabel: string
  skipToContentLabel: string
  openMenuLabel: string
  closeMenuLabel: string
  themeLabels: {
    useLight: string
    useDark: string
  }
  homeLabel: string
  items: NavigationItem[]
}

export type ProfileLink = {
  label: string
  href: string
}

export type Profile = {
  name: string
  role: string
  hero: string
  introduction: string
  location: string
  availability: string
  email: string
  phone: string
  portrait: string
  portraitAlt: string
  permanentCta: string
  freelanceCta: string
  cvLabel: string
  cvPath: string
  links: ProfileLink[]
}

export type Metric = {
  id: string
  value: string
  label: string
  detail: string
}

export type CaseStudyHighlight = {
  category: string
  items: string[]
}

export type ProofPoint = {
  value: string
  label: string
  detail?: string
}

export type CaseStudy = {
  id: string
  contextId: string
  title: string
  types: string[]
  positionTitle: string
  periodLabel: string
  context: string
  challenge: string
  role: string
  solution: string
  highlights: CaseStudyHighlight[]
  impactSummary?: string
  impactReach?: {
    label: string
    value: string
  }
  report?: ContentReport
  proofPoints: ProofPoint[]
  technologies: string[]
  featured: boolean
}

export type Testimonial = {
  id: string
  quote: string
  quoteLabel: string
  author: string
  position: string
  source: string
}

export type DetailGroup = {
  title: string
  items: string[]
}

export type ContextImage = {
  src: string
  alt: string
  caption?: string
  fit?: "cover" | "contain"
  aspect?: "video" | "square" | "wide"
  /** product = UI screenshot; photo = place/context; brand = mark only (not full-bleed) */
  variant?: "product" | "photo" | "brand"
}

export type BrandMark = {
  src: string
  alt: string
  shape: "square" | "wordmark"
}

export type ExperienceRole = {
  id: string
  title: string
  period: string
  startDate: string
  endDate?: string
  description: string
  summary: string
  proofPoints: ProofPoint[]
  achievements: string[]
  details: DetailGroup[]
  technologies: string[]
}

export type ClientEngagement = {
  id: string
  client: string
  location: string
  logo?: BrandMark
  summary: string
  proofPoints: ProofPoint[]
  achievements: string[]
  technologies: string[]
}

export type ExperienceGroup = {
  id: string
  organisation: string
  organisationDetail?: string
  location: string
  logo?: BrandMark
  image?: ContextImage
  gallery?: ContextImage[]
  report?: ContentReport
  kind: "organisation" | "freelance"
  roles: ExperienceRole[]
  engagements: ClientEngagement[]
}

export type CareerRole = ExperienceRole & {
  organisation: string
  organisationDetail?: string
  location: string
  organisationImage?: ContextImage
}

export type ProfessionalContext = {
  id: string
  name: string
  detail?: string
  period: string
  summary: string
  logo?: BrandMark
  image?: ContextImage
  gallery?: ContextImage[]
  report?: ContentReport
  caseStudyIds: string[]
  compact: boolean
}

export type Capability = {
  id: string
  title: string
  summary: string
  skills: string[]
}

export type Education = {
  id: string
  degree: string
  institution: string
  period: string
  summary: string
  coursework: string[]
  logo?: BrandMark
}

export type Certification = {
  id: string
  name: string
  category: string
  issuer: string
  date: string
  credentialId?: string
  credentialUrl?: string
  logo?: BrandMark
}

export type ContentReport = {
  href: string
  label: string
}

export type Article = {
  id: string
  title: string
  excerpt: string
  readTime: string
  date: string
  category: string
  tags: string[]
  url: string
  format?: "article" | "pdf"
}

export type LabProject = {
  id: string
  title: string
  description: string
  technologies: string[]
  url: string
}

export type Language = {
  name: string
  level: string
}

export type PageCopy = {
  eyebrow: string
  title: string
  introduction: string
}

export type HomePageCopy = PageCopy & {
  evidenceTitle: string
  impactTitle: string
  impactLinkLabel: string
  testimonialsTitle: string
  careerTitle: string
  careerLinkLabel: string
  capabilitiesTitle: string
  writingTitle: string
  writingLinkLabel: string
  finalTitle: string
  finalIntroduction: string
  roleLabel: string
  outcomeLabel: string
  systemMap: {
    platform: string
    products: string
    impact: string
    summary: string
  }
}

export type ContactIntent = "permanent" | "freelance"

export type ContactContent = PageCopy & {
  intentLegend: string
  intents: Record<ContactIntent, string>
  fields: {
    name: string
    email: string
    organisation: string
    message: string
    submit: string
    submitting: string
  }
  messages: {
    success: string
    configuration: string
    network: string
    provider: string
  }
  directTitle: string
  directIntroduction: string
}

export type PortfolioContent = {
  meta: {
    title: string
    description: string
  }
  navigation: NavigationContent
  profile: Profile
  metrics: Metric[]
  caseStudies: CaseStudy[]
  testimonials: Testimonial[]
  capabilities: Capability[]
  experience: ExperienceGroup[]
  professionalContexts: ProfessionalContext[]
  education: Education[]
  certifications: Certification[]
  articles: Article[]
  labs: LabProject[]
  languages: Language[]
  pages: {
    home: HomePageCopy
    work: PageCopy & {
      labsTitle: string
      timelineLabel: string
      detailsLabel: string
      hideDetailsLabel: string
      contextLabel: string
      challengeLabel: string
      roleLabel: string
      overviewLabel: string
      builtLabel: string
      scopeLabel: string
      impactLabel: string
      technologiesLabel: string
    }
    experience: PageCopy & {
      detailsLabel: string
      hideDetailsLabel: string
      highlightsLabel: string
      viewWorkLabel: string
      timelineLabel: string
    }
    about: PageCopy & {
      approachTitle: string
      educationTitle: string
      certificationsTitle: string
      languagesTitle: string
      courseworkLabel: string
      approach: string[]
    }
    writing: PageCopy & { readLabel: string; downloadLabel: string }
  }
  contact: ContactContent
}
