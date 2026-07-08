import { GraduationCap, Gauge, Droplets, ShieldCheck, ClipboardList, Code2 } from 'lucide-react';
import type { TimelineItem } from '@/types';

export const ABOUT_BIO: string[] = [
  'Most engineers pick a lane. I built a bridge. I work where electronics, water infrastructure, and software meet — the messy, high-stakes middle where a sensor reading has to become a decision, and a field problem has to become working code.',
  'It started with an Electronics & Communications Engineering degree and a hands-on path through instrumentation, desalination and water operations, and occupational safety. Living inside critical infrastructure taught me what most software never learns: how real systems fail, why safety is non-negotiable, and how a project actually gets scoped, delivered, and kept running.',
  'Then I trained as a full-stack software engineer at Tuwaiq Academy and started closing the loop — turning that field-earned understanding into digital products. Add project management across all of it, and I can move an idea from instrumentation on the ground to a shipped platform, speaking every language along the way.',
  'The result is rare: one person who can sit with a plant operator, a project sponsor, and a codebase in the same afternoon — and translate cleanly between them. That is the value I create: engineering rigor and software fluency, driving real digital transformation.',
];

export const ABOUT_TIMELINE: TimelineItem[] = [
  {
    title: 'Electronics & Communications Engineering',
    organization: 'University of Business and Technology',
    period: 'Bachelor’s Degree',
    description:
      'Built a strong foundation in electronics, communications, and control systems — graduating with a mine-detection robot as a capstone project.',
    icon: GraduationCap,
  },
  {
    title: 'Instrumentation Engineering',
    organization: 'Industrial & Water Facilities',
    period: 'Engineering Practice',
    description:
      'Specialized in instrumentation systems, laboratory development, and equipment upgrades for critical operational environments.',
    icon: Gauge,
  },
  {
    title: 'Water Sector Experience',
    organization: 'Water & Desalination Operations',
    period: 'Industry Experience',
    description:
      'Worked within the water sector on technologies spanning desalination, monitoring, and process instrumentation.',
    icon: Droplets,
  },
  {
    title: 'Occupational Safety & Health',
    organization: 'OSH Specialist Role',
    period: 'HSE Practice',
    description:
      'Led risk assessment, safety compliance, emergency planning, and incident investigation to protect people and assets.',
    icon: ShieldCheck,
  },
  {
    title: 'Project Management',
    organization: 'Cross-functional Delivery',
    period: 'Management Practice',
    description:
      'Coordinated planning, scheduling, stakeholders, and risk across multidisciplinary engineering initiatives.',
    icon: ClipboardList,
  },
  {
    title: 'Software Engineering',
    organization: 'Tuwaiq Academy',
    period: 'Professional Training',
    description:
      'Completed an intensive full-stack program — now building web and mobile products with React, Django, and modern tooling.',
    icon: Code2,
  },
];
