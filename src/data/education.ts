import { GraduationCap, Code2 } from 'lucide-react';
import type { EducationItem } from '@/types';

export const EDUCATION: EducationItem[] = [
  {
    institution: 'University of Business and Technology',
    credential: 'Bachelor’s Degree',
    field: 'Electronics & Communications Engineering',
    period: 'Undergraduate',
    icon: GraduationCap,
    highlights: [
      'Electronics & Communications foundation',
      'Control systems and instrumentation',
      'Capstone: Mine Detection Robot',
    ],
  },
  {
    institution: 'Tuwaiq Academy',
    credential: 'Professional Program',
    field: 'Software Engineering',
    period: 'Intensive Bootcamp',
    icon: Code2,
    highlights: [
      'Full-stack web development',
      'React, Python & Django',
      'Modern engineering practices',
    ],
  },
];
