export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  phone?: string;
  cvUrl?: string;
  certificatesUrl?: string;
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
  availability: {
    status: string;
    location: string;
    note: string;
  };
  editorialCard: {
    title: string;
    statement: string;
    focusAreas: string[];
    caption: string;
  };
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

export interface WorkExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  remote: boolean;
  bullets: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location?: string;
  graduationProject?: string;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  url?: string;
  period?: string;
}

export interface EngineeringApproachPillar {
  number: string;
  title: string;
  summary: string;
  principles: string[];
  technologies: string[];
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  leadParagraph: string;
  bodyParagraphs: string[];
  coreValues: { title: string; description: string }[];
  toolkit: { category: string; items: string[] }[];
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  directChannelsTitle: string;
  directChannelsHint: string;
  emailLabel: string;
  phoneLabel: string;
  linkedinLabel: string;
  githubLabel: string;
  cvLabel: string;
  certificatesLabel: string;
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
  backToTop: string;
}

export interface PortfolioData {
  lang: Language;
  dir: 'ltr' | 'rtl';
  name: string;
  fullName: string;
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
  };
  projects: Project[];
  experienceHeader: {
    eyebrow: string;
    title: string;
    description: string;
  };
  experience: WorkExperienceItem[];
  educationHeader: {
    eyebrow: string;
    title: string;
  };
  education: EducationItem[];
  certificatesHeader: {
    eyebrow: string;
    title: string;
  };
  certificates: CertificateItem[];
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
  };
  services: ServiceItem[];
  about: AboutContent;
  contact: ContactContent;
  footer: FooterContent;
}
