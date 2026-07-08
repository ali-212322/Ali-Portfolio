import { Gauge, ShieldCheck, ClipboardList, Code2 } from 'lucide-react';
import type { ExperienceItem } from '@/types';

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Instrument Engineer',
    domain: 'Instrumentation & Water Sector',
    period: 'Engineering',
    summary:
      'Kept critical instrumentation reliable and audit-ready — commissioning upgrades, standing up laboratory capability, and leaving behind documentation teams could actually operate from.',
    responsibilities: [
      'Instrumentation Systems',
      'Laboratory Development',
      'Technical Documentation',
      'Equipment Upgrades',
      'Vendor Coordination',
    ],
    icon: Gauge,
    accent: 'from-accent to-accent-light',
  },
  {
    role: 'Occupational Safety & Health Specialist',
    domain: 'Health, Safety & Environment',
    period: 'HSE',
    summary:
      'Protected people and operations by turning risk into structured, compliant process — from proactive assessments to emergency readiness and root-cause incident investigation.',
    responsibilities: [
      'Risk Assessment',
      'Safety Compliance',
      'Emergency Planning',
      'Incident Investigation',
    ],
    icon: ShieldCheck,
    accent: 'from-success to-emerald-400',
  },
  {
    role: 'Project Management',
    domain: 'Cross-functional Delivery',
    period: 'Management',
    summary:
      'Turned multidisciplinary chaos into predictable delivery — aligning stakeholders, schedules, and risk so engineering work shipped on plan.',
    responsibilities: [
      'Planning',
      'Scheduling',
      'Stakeholder Management',
      'Risk Management',
      'Team Coordination',
    ],
    icon: ClipboardList,
    accent: 'from-violet-500 to-indigo-400',
  },
  {
    role: 'Software Engineering',
    domain: 'Full-Stack Web & Mobile',
    period: 'Technology',
    summary:
      'Shipped products end to end — designing the data model and APIs, then building the responsive web and mobile interfaces on top of them.',
    responsibilities: [
      'Full Stack Development',
      'React',
      'Python',
      'APIs',
      'Databases',
      'Mobile Applications',
    ],
    icon: Code2,
    accent: 'from-cyan-500 to-blue-400',
  },
];
