export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';
export type ExperienceKind = 'freelance' | 'employment' | 'training';

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  cvUrl: string;
  cvFilename: string;
  certificatesUrl?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  fragment?: string;
}

export interface AvailabilityChip {
  label: string;
  icon: 'pulse' | 'location' | 'globe' | 'language';
  highlight?: boolean;
}

export interface HeroContent {
  greeting: string;
  name: string;
  taglineParts: string[];
  pitch: string;
  stackNote: string;
  availabilityChips: AvailabilityChip[];
  downloadCvLabel: string;
  emailCtaLabel: string;
  caseStudiesCtaLabel: string;
  trustLine: string;
  trustHighlight: string;
  avatarBadge: string;
  avatarSub: string;
}

export interface ImpactMetric {
  value: string;
  label: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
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
  results: string[];
  takeaways: string;
  independentNote?: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  filterGroup: 'dotnet' | 'ai-automation' | 'erp-systems';
  icon: 'furnimind' | 'finance' | 'whatsapp' | 'agents' | 'odoo' | 'nfc';
  featured: boolean;
  summary: string;
  myContribution: string[];
  metrics?: ProjectMetric[];
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  caseStudy: CaseStudyDetails;
}

export interface WorkExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  kind: ExperienceKind;
  badgeLabel: string;
  monogram: string;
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
  note?: string;
}

export interface LanguageItem {
  name: string;
  proficiency: string;
}

export interface SkillItem {
  name: string;
  iconClass: string;
  color?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  iconClass: string;
  iconColor: string;
  items: SkillItem[];
}

export interface ServiceItem {
  index: string;
  icon: 'api' | 'ai' | 'whatsapp' | 'database';
  title: string;
  description: string;
  deliverables: string[];
}

export interface HowIWorkItem {
  icon: 'architecture' | 'testing' | 'debug' | 'integration';
  title: string;
  description: string;
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  leadParagraph: string;
  bodyParagraphs: string[];
  highlights: { icon: 'backend' | 'ai' | 'whatsapp' | 'erp'; text: string }[];
  quote: string;
  coreValues: { title: string; description: string }[];
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  ctaHeading: string;
  subtitle: string;
  directChannelsTitle: string;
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
  impactMetrics: ImpactMetric[];
  about: AboutContent;
  servicesHeader: {
    eyebrow: string;
    title: string;
    description: string;
  };
  services: ServiceItem[];
  workHeader: {
    eyebrow: string;
    title: string;
    description: string;
    challengeLabel: string;
    contributionLabel: string;
    resultsLabel: string;
    viewCaseStudy: string;
    quickPreview: string;
    closeCaseStudy: string;
    backToProjects: string;
  };
  moreProjectsHeader: {
    title: string;
    description: string;
  };
  projects: Project[];
  experienceHeader: {
    eyebrow: string;
    title: string;
    description: string;
    employmentGroupLabel: string;
    trainingGroupLabel: string;
  };
  experience: WorkExperienceItem[];
  skillsHeader: {
    eyebrow: string;
    title: string;
    description: string;
  };
  skillCategories: SkillCategory[];
  howIWorkHeader: {
    eyebrow: string;
    title: string;
    description: string;
  };
  howIWork: HowIWorkItem[];
  educationHeader: {
    eyebrow: string;
    title: string;
    credentialsSubtitle: string;
    languagesLabel: string;
  };
  education: EducationItem[];
  certificates: CertificateItem[];
  languages: LanguageItem[];
  contact: ContactContent;
  footer: FooterContent;
}
