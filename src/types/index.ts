import type { LucideIcon } from 'lucide-react';

export type Theme = 'light' | 'dark';

export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  icon: LucideIcon;
}

export interface TimelineItem {
  title: string;
  organization: string;
  period: string;
  description: string;
  icon: LucideIcon;
}

export interface ExperienceItem {
  role: string;
  domain: string;
  period: string;
  summary: string;
  responsibilities: string[];
  icon: LucideIcon;
  accent: string;
}

export interface Project {
  title: string;
  category: string;
  description: string;
  /** The core challenge the project set out to solve. */
  problem?: string;
  /** What I personally owned and delivered. */
  role?: string;
  /** The tangible outcome or value created. */
  impact?: string;
  technologies: string[];
  features?: string[];
  icon: LucideIcon;
  featured?: boolean;
  links?: {
    demo?: string;
    repo?: string;
  };
}

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  accent: string;
  skills: { name: string; level: number }[];
}

export interface EducationItem {
  institution: string;
  credential: string;
  field: string;
  period: string;
  icon: LucideIcon;
  highlights: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  status: 'completed' | 'in-progress' | 'planned';
  icon: LucideIcon;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}
