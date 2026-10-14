export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  cvUrl?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface HeroContent {
  eyebrow: string;
  headline: string;
  supporting: string;
  primaryCta: string;
  secondaryCta: string;
  cvCta: string;
  availability: {
    status: string;
    location: string;
    focus: string;
    timezone: string;
  };
  specCard: {
    systemTag: string;
    systemTitle: string;
    principlesHeader: string;
    principles: string[];
    coreStackHeader: string;
    coreStack: string[];
    pipelineHeader: string;
    pipelineSteps: { num: string; label: string; desc: string }[];
    architectureBadge: string;
  };
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectArchitectureHighlight {
  title: string;
  description: string;
}

export interface CaseStudyDetails {
  challenge: string;
  solution: string;
  architectureHighlights: ProjectArchitectureHighlight[];
  keyDecisions: string[];
  techStackDetailed: { category: string; items: string[] }[];
  takeaways: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: string;
  featured: boolean;
  problem: string;
  solutionSummary: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  badge?: string;
  caseStudy: CaseStudyDetails;
}

export interface EngineeringApproachPillar {
  number: string;
  title: string;
  focus: string;
  summary: string;
  principles: string[];
  techSnippet: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  scope: string;
  valueProposition: string;
  deliverables: string[];
  badge: string;
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  leadParagraph: string;
  bodyParagraphs: string[];
  coreValues: { title: string; description: string }[];
  toolkit: { category: string; items: string[] }[];
}

export interface ContactFormState {
  name: string;
  email: string;
  inquiryType: string;
  message: string;
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  directChannelsTitle: string;
  directChannelsHint: string;
  emailLabel: string;
  linkedinLabel: string;
  githubLabel: string;
  cvLabel: string;
  form: {
    title: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    typeLabel: string;
    types: { value: string; label: string }[];
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    submittingButton: string;
    successMessage: string;
    errorMessage: string;
    mailtoPrompt: string;
  };
}

export interface FooterContent {
  tagline: string;
  copyright: string;
  statusText: string;
  designedWith: string;
  backToTop: string;
}

export interface PortfolioData {
  lang: Language;
  dir: 'ltr' | 'rtl';
  name: string;
  monogram: string;
  role: string;
  nav: NavItem[];
  hero: HeroContent;
  workHeader: {
    eyebrow: string;
    title: string;
    description: string;
    viewCaseStudy: string;
    closeCaseStudy: string;
    featuredTag: string;
    sourceCodeTag: string;
    liveDemoTag: string;
    configuredNotice: string;
  };
  projects: Project[];
  expertiseHeader: {
    eyebrow: string;
    title: string;
    description: string;
  };
  approachPillars: EngineeringApproachPillar[];
  servicesHeader: {
    eyebrow: string;
    title: string;
    description: string;
    targetAudienceNote: string;
  };
  services: ServiceItem[];
  about: AboutContent;
  contact: ContactContent;
  footer: FooterContent;
}
