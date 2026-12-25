import type { JobId } from '@/data/jobs';

export interface JobCopy { role: string; company: string; place: string; points: string[] }

const jobs: Record<JobId, JobCopy> = {
  'sabil-pm': {
    role: 'Project Manager', company: 'SABIL Company', place: 'Algiers',
    points: [
      'Returned to lead project delivery, release planning and infrastructure updates for SABIL’s financial platform.',
      'Main technical point of contact for leadership, coordinating scheduled maintenance, outside vendors and day-to-day operational issues.',
      'Work with developers, QA and operations to keep the platform reliable, compliant and on schedule.',
    ],
  },
  autoqual: {
    role: 'Technical Lead & Senior Software Engineer', company: 'AUTOQUAL', place: 'Algiers',
    points: [
      'Led technical operations and software setup for vehicle diagnostics, service tracking and parts inventory across several locations.',
      'Organized PostgreSQL databases, built clean APIs, and set up automated deployment so updates rolled out smoothly to all regional service centers.',
    ],
  },
  sabil: {
    role: 'Senior Software Engineer', company: 'SABIL Company', place: 'Bab Ezzouar, Algiers',
    points: [
      'Built Go backend services with MongoDB and Docker that handle financial transactions safely and keep clear, traceable audit logs.',
      'Developed core features of the Flutter app and embedded light Svelte pages inside it, so single services could be updated without a full app store release.',
    ],
  },
  finnetude: {
    role: 'Technical Lead', company: 'Finnetude', place: 'Hydra, Algiers',
    points: [
      'Led a team of 6 developers building COSOB-regulated financial platforms (InvestMarket, ALFA+), using WebSockets so users see live market prices without refreshing.',
      'Broke older single-block applications into smaller independent services, making the system more stable and easier to fix.',
    ],
  },
  consultant: {
    role: 'Full-stack & Mobile Consultant', company: 'InstaClean & Kabri Auto', place: 'Algiers',
    points: [
      'Built the customer Flutter app for InstaClean, used to book and order car washes.',
      'Built a Docker-based inventory sync across several warehouses and a fast search index for over 10,000 car parts, helping staff and buyers in the UAE find exact OEM parts and check live stock (Kabri Auto).',
    ],
  },
  piassa: {
    role: 'Full-stack Developer', company: 'PIASSA DZ', place: 'Oued Romane, Algiers',
    points: [
      'Built APIs that connected to distributors’ existing POS and front-desk software, bringing live parts prices and availability into one central catalog.',
      'Automated supplier quotes, purchase orders and low-stock alerts, cutting manual processing time by 65%.',
    ],
  },
  bfln: {
    role: 'Full-stack Developer', company: 'SARL BFLN Technologies', place: 'Oued Fayet, Algiers',
    points: [
      'Rolled out and managed Linux servers for an order tracking and call center phone system, routing calls to the right agents alongside the customer’s order history.',
      'Built live dashboards for call center operators and automated dispatch tasks, greatly reducing manual handling time.',
    ],
  },
};

export const cv = {
  metaTitle: 'CV of Faycal Rafa',
  role: 'IT Project Manager & Technical Lead',
  location: 'Algiers, Algeria',
  download: 'Download PDF',
  summaryTitle: 'Summary',
  summary: 'Technical project manager and software engineer with over 7 years of experience building software, managing IT infrastructure and updating older systems for finance and automotive companies in Algiers. I work closely with leadership and engineering teams to plan releases, keep systems running smoothly and deliver projects on time.',
  experienceTitle: 'Work experience',
  skillsTitle: 'Skills',
  skills: [
    'Go, TypeScript and Node.js', 'Mobile: Flutter, Kotlin, Android', 'Linux, Bash and server administration', 'Docker, CI/CD and DevOps', 'IT project and team management',
    'PostgreSQL and MySQL', 'MongoDB and Redis', 'Microservices, REST and WebSockets', 'PHP / Laravel and Python', 'Svelte, React and Next.js',
  ],
  languagesTitle: 'Languages',
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Fluent, professional' },
    { name: 'French', level: 'Fluent, professional' },
  ],
  projectsTitle: 'Personal projects',
  ownProjects: [
    { name: 'GhostDesk', body: 'Remote desktop for Linux and Windows, viewed in a browser or on Android. Written in C.' },
    { name: 'BookReader', body: 'Android app that reads books and web pages aloud. Written in Kotlin.' },
  ],
  jobs,
};
