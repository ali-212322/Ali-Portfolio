import { LayoutDashboard, Smartphone, Building2, Bot } from 'lucide-react';
import type { Project } from '@/types';

export const PROJECTS: Project[] = [
  {
    title: 'Hayyak Platform',
    category: 'Full-Stack Web Platform',
    description:
      'A smart neighborhood services platform that connects residents, service providers, and administrators inside a single digital ecosystem.',
    problem:
      'Neighborhood services were fragmented across phone calls and informal channels, with no reliable way to book, pay, or track providers.',
    role:
      'Led full-stack delivery — data modeling, Django REST APIs, the React front end, containerized deployment, and payment integration.',
    impact:
      'Unified three distinct portals and a payment flow into one product, turning a manual, offline process into a trackable digital service.',
    technologies: ['React', 'Django', 'PostgreSQL', 'Docker', 'GitHub', 'Render', 'Moyasar'],
    features: [
      'Resident Portal',
      'Provider Portal',
      'Admin Dashboard',
      'Booking System',
      'Online Payments',
      'Reviews & Ratings',
    ],
    icon: LayoutDashboard,
    featured: true,
  },
  {
    title: 'Hayyak Mobile App',
    category: 'Cross-Platform Mobile',
    description:
      'A companion mobile application that brings the Hayyak neighborhood experience to residents on the go.',
    problem:
      'Residents needed the core Hayyak experience in their pocket — requesting and tracking services without a desktop.',
    role:
      'Built the cross-platform app end to end with React Native and Expo, wiring it to the shared platform API.',
    impact:
      'Extended the platform to native mobile, giving residents real-time request tracking from a single, consistent codebase.',
    technologies: ['React Native', 'Expo', 'TypeScript'],
    features: ['Authentication', 'Service Requests', 'Order Tracking', 'Mobile Experience'],
    icon: Smartphone,
    featured: true,
  },
  {
    title: 'Smart Real Estate Supply Chain Platform',
    category: 'Data-Driven Platform',
    description:
      'A digital platform designed to optimize real estate supply chain management through data-driven processes and smart automation.',
    problem:
      'Real estate supply chains relied on manual coordination, creating delays and limited visibility into the process.',
    role:
      'Designed the data-driven workflows and automation logic that model and streamline supply chain operations.',
    impact:
      'Replaced manual coordination with smart, data-backed workflows — improving visibility and reducing process friction.',
    technologies: ['Data Analytics', 'Process Automation', 'Smart Workflows'],
    features: ['Supply Chain Optimization', 'Data-Driven Insights', 'Smart Process Automation'],
    icon: Building2,
  },
  {
    title: 'Mine Detection Robot',
    category: 'Robotics & Embedded Systems',
    description:
      'Graduation project: an autonomous rover that detects landmines using electronics, sensors, GPS, and wireless telemetry for safer terrain mapping.',
    problem:
      'Manual landmine detection puts people directly in harm’s way across large, unmapped terrain.',
    role:
      'Engineered the electronics, sensor integration, and wireless telemetry as the capstone of my engineering degree.',
    impact:
      'Demonstrated a solar-powered, remotely monitored approach to detection that keeps operators at a safe distance.',
    technologies: ['Arduino', 'GPS', 'Solar Energy', 'Wireless Communication'],
    features: ['Sensor-Based Detection', 'GPS Positioning', 'Solar Powered', 'Wireless Telemetry'],
    icon: Bot,
  },
];
