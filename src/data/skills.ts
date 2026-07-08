import { CircuitBoard, ClipboardList, Code2, Wrench } from 'lucide-react';
import type { SkillCategory } from '@/types';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Engineering',
    icon: CircuitBoard,
    accent: 'from-accent to-accent-light',
    skills: [
      { name: 'Instrumentation', level: 92 },
      { name: 'Electronics', level: 90 },
      { name: 'Control Systems', level: 85 },
      { name: 'Water Technologies', level: 88 },
      { name: 'Desalination', level: 80 },
    ],
  },
  {
    title: 'Project Management',
    icon: ClipboardList,
    accent: 'from-violet-500 to-indigo-400',
    skills: [
      { name: 'Planning', level: 90 },
      { name: 'Scheduling', level: 88 },
      { name: 'Risk Management', level: 85 },
      { name: 'Stakeholder Management', level: 87 },
      { name: 'Project Coordination', level: 90 },
    ],
  },
  {
    title: 'Software Development',
    icon: Code2,
    accent: 'from-cyan-500 to-blue-400',
    skills: [
      { name: 'Python', level: 88 },
      { name: 'JavaScript', level: 85 },
      { name: 'TypeScript', level: 82 },
      { name: 'React', level: 86 },
      { name: 'React Native', level: 80 },
      { name: 'Django', level: 84 },
      { name: 'SQL', level: 83 },
      { name: 'REST APIs', level: 85 },
    ],
  },
  {
    title: 'Tools',
    icon: Wrench,
    accent: 'from-success to-emerald-400',
    skills: [
      { name: 'Git', level: 88 },
      { name: 'GitHub', level: 88 },
      { name: 'Docker', level: 78 },
      { name: 'Postman', level: 85 },
      { name: 'VS Code', level: 92 },
      { name: 'Figma', level: 75 },
    ],
  },
];
