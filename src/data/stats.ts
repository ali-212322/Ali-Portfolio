import { Briefcase, CalendarClock, Cpu, Building2 } from 'lucide-react';
import type { Stat } from '@/types';

export const STATS: Stat[] = [
  { label: 'Projects Completed', value: 12, suffix: '+', icon: Briefcase },
  { label: 'Years of Experience', value: 5, suffix: '+', icon: CalendarClock },
  { label: 'Technical Skills', value: 25, suffix: '+', icon: Cpu },
  { label: 'Industries Served', value: 4, icon: Building2 },
];
