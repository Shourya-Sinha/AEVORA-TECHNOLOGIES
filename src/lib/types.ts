export interface StatItem {
  value: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category:
    | "Software"
    | "Mobile"
    | "Enterprise"
    | "AI & Data"
    | "Cloud"
    | "Security"
    | "Design & Growth"
    | "Managed IT";
  description: string;
  features: string[];
  price: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Web & Portals" | "Mobile Apps" | "ERP & CRM" | "AI & Cloud";
  badge: string;
  metric: string;
  description: string;
  stack: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  solutions: string[];
}

export interface CareerItem {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  author: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  role: string;
  company: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BrandInfo {
  name: string;
  tagline: string;
  parentCompany: string;
  parentUrl: string;
  email: string;
  parentEmail: string;
  location: string;
  phone: string;
  accentColor: string;
}

export interface HeroInfo {
  badge: string;
  titleStart: string;
  titleHighlight: string;
  titleEnd: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  points: string[];
}

export interface AboutInfo {
  eyebrow: string;
  heading: string;
  paragraph1: string;
  paragraph2: string;
  highlights: { tag: string; title: string; desc: string }[];
}

export interface SiteContent {
  brand: BrandInfo;
  hero: HeroInfo;
  stats: StatItem[];
  about: AboutInfo;
  services: ServiceItem[];
  projects: ProjectItem[];
  industries: IndustryItem[];
  careers: CareerItem[];
  blog: BlogPost[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  updatedAt: string;
}

export interface EnquiryItem {
  id: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service: string;
  message: string;
  status: "new" | "reviewed" | "contacted";
  createdAt: string;
}

export interface PolicyDoc {
  docId: string;
  title: string;
  version: string;
  effectiveDate: string;
  reviewDate: string;
  owner: string;
  approver: string;
  locations: string;
  status: string;
  classification: string;
  lastUpdated: string;
  reviewFrequency: string;
  contact: string;
}
