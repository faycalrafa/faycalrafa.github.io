import type { JobId } from '@/data/jobs';

export interface JobCopy { role: string; company: string; place: string; points: string[] }

const jobs: Record<JobId, JobCopy> = {
  'sabil-pm': {
    role: 'Project Manager', company: 'SABIL Company', place: 'Algiers',
    points: [
      "Returned to lead project delivery, release planning, and infrastructure updates for SABIL's financial platform.",
      'Serve as the main technical point of contact for leadership, coordinating scheduled maintenance, third-party vendors, and day-to-day operational issues.',
      'Work closely with developers, QA, and operations teams to keep the platform reliable, compliant, and on schedule.',
    ],
  },
  autoqual: {
    role: 'Technical Lead & Senior Software Engineer', company: 'AUTOQUAL', place: 'Algiers',
    points: [
      'Led the technical operations and software setup for vehicle diagnostics, service tracking, and parts inventory across multiple locations.',
      'Organized PostgreSQL databases, built clean APIs, and set up automated deployment pipelines so software updates rolled out smoothly across all regional service centers.',
    ],
  },
  sabil: {
    role: 'Senior Software Engineer', company: 'SABIL Company', place: 'Bab Ezzouar, Algiers',
    points: [
      'Built reliable Go backend services using MongoDB and Docker to handle financial transactions safely and keep clear, traceable audit logs.',
      'Developed core features for the Flutter mobile app and embedded fast, lightweight Svelte web pages inside it, allowing individual services to be updated instantly without waiting for full app store releases.',
    ],
  },
  finnetude: {
    role: 'Technical Lead', company: 'Finnetude', place: 'Hydra, Algiers',
    points: [
      'Led a team of 6 developers building COSOB-regulated financial platforms (InvestMarket, ALFA+), using WebSockets so users could see live market prices and updates instantly without refreshing.',
      'Broke down older, single-block applications into smaller independent services, making the system much more stable and easier to fix when issues came up.',
    ],
  },
  consultant: {
    role: 'Full-stack & Mobile Consultant', company: 'InstaClean & Kabri Auto', place: 'Algiers',
    points: [
      'Built the customer-facing Flutter mobile app for InstaClean, allowing users to easily book and order car washes from their phones.',
      'Built a Docker-based inventory sync system across multiple warehouses and a fast search index for over 10,000 car parts, helping staff and buyers in the UAE quickly find exact OEM parts and check live stock (Kabri Auto).',
    ],
  },
  piassa: {
    role: 'Full-stack Developer', company: 'PIASSA DZ', place: 'Oued Romane, Algiers',
    points: [
      "Built APIs that connected directly to distributors' existing POS and front-desk software, pulling their live parts prices and availability straight into our central catalog in real time.",
      'Automated supplier quotes, purchase orders, and low-stock alerts, cutting down manual processing time by 65%.',
    ],
  },
  bfln: {
    role: 'Full-stack Developer', company: 'SARL BFLN Technologies', place: 'Oued Fayet, Algiers',
    points: [
      'Rolled out and managed Linux servers for an order tracking and call center phone system, routing incoming customer calls to the right agents alongside their order history.',
      'Built live dashboards for call center operators and automated dispatch tasks, cutting manual handling time greatly.',
    ],
  },
};

export const cv = {
  metaTitle: 'CV of Faycal Rafa',
  firstName: 'Faycal',
  lastName: 'Rafa',
  role: 'IT Project Manager & Technical Lead',
  location: 'Algiers, Algeria',
  download: 'Download PDF',
  outOf: 'out of 5',
  summaryTitle: 'Summary',
  summary: 'Technical Project Manager and Software Engineer with over 7 years of experience building software, managing IT infrastructure, and updating older systems for finance and automotive companies in Algiers. I work closely with leadership and engineering teams to plan releases, keep systems running smoothly, and deliver projects on time. Fluent in Arabic, English, and French.',
  experienceTitle: 'Work experience',
  skillsTitle: 'Skills',
  skills: [
    'Go (Golang), TypeScript & Node.js', 'Mobile Dev (Flutter, Kotlin & Android)', 'Linux, Bash & Server Administration', 'Docker, CI/CD & DevOps', 'IT Project & Team Management',
    'SQL Databases (PostgreSQL & MySQL)', 'NoSQL & Caching (MongoDB & Redis)', 'Microservices, REST & WebSockets', 'PHP / Laravel & Python', 'Svelte, React & Next.js',
  ],
  languagesLabel: 'Languages:',
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Fluent / Professional' },
    { name: 'French', level: 'Fluent / Professional' },
  ],
  jobs,
};
