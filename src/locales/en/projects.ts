import type { ProjectId } from '@/data/projects';

export interface ProjectCopy { line: string; body: string[]; did: string[] }

const items: Record<ProjectId, ProjectCopy> = {
  textmorph: {
    line: 'An AI assistant for Android that runs on the phone itself.',
    body: [
      'TextMorph sits on top of other Android apps. Select some text and it rewrites, translates or explains it, using a language model that runs on the phone.',
      'It can also act: ask it to open an app and look something up, and it taps through the steps. Models such as Gemma load from your Downloads folder.',
    ],
    did: ['A floating button that works over any app', 'Chat and agent modes with local models, through LiteRT-LM and llama.cpp', 'Your own prompts and slash commands, usable in any text field', 'Offline wake word, and a local server other apps can call'],
  },
  storesdz: {
    line: 'Online stores for Algerian merchants.',
    body: [
      'StoresDZ lets a merchant open an online store, pick a theme and start taking orders, with cash on delivery, as most people in Algeria pay.',
      'I worked on both sides of it: the storefronts customers see, and the services behind them.',
    ],
    did: ['Connected the storefronts to the shared store services', 'Built reusable themes, from fashion to computer parts', 'Order tracking and delivery costs for Algeria'],
  },
  sabil: {
    line: 'An Algerian app for payments, bills and top-ups.',
    body: [
      'SABIL puts everyday payments in one app: sending money, paying bills, topping up a phone or buying a game subscription.',
      'I worked there as a senior engineer from April 2025 to February 2026, and came back in November 2026 as project manager.',
    ],
    did: ['Now: project delivery, release planning and infrastructure updates', 'Before: Go services with MongoDB and Docker for financial transactions, with a clear audit trail', 'Flutter app features, and Svelte pages inside the app that update without a store release'],
  },
  investmarket: {
    line: 'Stock trading and portfolio platform for the Algerian market.',
    body: [
      'InvestMarket lets investors follow the Algiers market, place orders and see how their portfolio is doing. It works under the rules of COSOB, the Algerian market regulator.',
      'I led the team of six developers at Finnetude who built it, together with ALFA+.',
    ],
    did: ['Live prices over WebSockets, with no page refresh', 'Split an older application into smaller services, which made it more stable and easier to repair', 'Led a team of six'],
  },
  alfa: {
    line: 'A trading simulator for people learning the markets.',
    body: [
      'ALFA+ is where students and professionals practise trading with no real money at stake. They watch prices move, place orders and learn from the result.',
      'It was built at Finnetude by the same team as InvestMarket.',
    ],
    did: ['Technical lead for the team', 'Live market screens over WebSockets'],
  },
  'kabri-auto': {
    line: 'Car parts catalogue and stock for buyers in the UAE.',
    body: ['Kabri Auto sells car parts from several warehouses. Finding the exact manufacturer part, and knowing whether it is in stock, is most of the job.'],
    did: ['Stock sync across several warehouses, running in Docker', 'Fast search over more than 10,000 parts'],
  },
  instaclean: {
    line: 'Book a car wash from your phone.',
    body: ['InstaClean brings the car wash to the customer. I built the Flutter app people use to pick a service, a place and a time.'],
    did: ['The whole customer app, in Flutter'],
  },
  piassa: {
    line: 'Car parts marketplace connected to distributors’ own software.',
    body: ['PIASSA brings the stock of many car parts distributors into one catalogue. The hard part was that each distributor already had its own software.'],
    did: ['APIs that read prices and stock straight from distributors’ point-of-sale software', 'Automated quotes, purchase orders and low-stock alerts, which cut manual processing time by 65%'],
  },
  tassouik: {
    line: 'Call centre and order tracking, my first big system.',
    body: ['Tassouik is the back office I worked on at BFLN Technologies: orders, deliveries, and a call centre phone system that shows agents a customer’s order history when they pick up.'],
    did: ['Installed and looked after the Linux servers', 'Call routing linked to order history', 'Live dashboards for operators'],
  },
};

export const projects = {
  title: 'Projects',
  lead: 'My own apps, and products I helped build at work.',
  filters: { all: 'All', own: 'My own', work: 'At work' },
  filterLabel: 'Filter projects',
  what: 'What I did',
  features: 'What it does',
  builtWith: 'Built with',
  ghostdeskLine: 'Your computer, from any browser or an Android phone.',
  bookreaderLine: 'Novels and books, read aloud on Android.',
  privateCode: 'Company project, so the code is private.',
  items,
};
