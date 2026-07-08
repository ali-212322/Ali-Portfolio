import { Code2, ShieldCheck, ClipboardList, Cpu } from 'lucide-react';
import type { Certification } from '@/types';

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'Software Engineering Program',
    issuer: 'Tuwaiq Academy',
    year: '2024',
    status: 'completed',
    icon: Code2,
  },
  {
    title: 'Occupational Safety & Health',
    issuer: 'Professional Development',
    year: '2023',
    status: 'completed',
    icon: ShieldCheck,
  },
  {
    title: 'Project Management Fundamentals',
    issuer: 'Continuing Education',
    year: '2024',
    status: 'completed',
    icon: ClipboardList,
  },
  {
    title: 'Instrumentation & Control',
    issuer: 'Industry Training',
    year: '2022',
    status: 'completed',
    icon: Cpu,
  },
];
