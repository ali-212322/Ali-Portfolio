import { Github, Linkedin, Mail } from 'lucide-react';
import type { SocialLink } from '@/types';

export const PERSONAL = {
  name: 'Ali Almaghrabi',
  firstName: 'Ali',

  titles: [
    'Electronics Engineer',
    'Project Manager',
    'Software Engineer',
    'Technology Innovator',
  ],

  tagline:
    'Turning Complex Engineering Challenges into Smart Digital Solutions. Combining engineering expertise, project leadership, and software development to build scalable solutions that create real-world impact.',

  email: 'alimalmaghrabi@gmail.com',

  location: 'Riyadh, Saudi Arabia',

  cvPath: '/Ali-Almaghrabi-CV.pdf',

  linkedin: 'https://www.linkedin.com/in/ali-almaghrabi',

  github: 'https://github.com/ali-212322',

} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'LinkedIn',
    href: PERSONAL.linkedin,
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    href: PERSONAL.github,
    icon: Github,
  },
  {
    label: 'Email',
    href: `mailto:${PERSONAL.email}`,
    icon: Mail,
  },
];