export interface Shot { src: string; w: number; h: number }
interface ProjectBase {
  id: string; name: string; logo: string; kind: 'own' | 'work'; years: string;
  stack: readonly string[]; site?: string; repo?: string; download?: string; shots: readonly Shot[];
}
const shot = (src: string, w: number, h: number): Shot => ({ src: `/img/${src}.webp`, w, h });

/** Projects with a standard page. GhostDesk and BookReader have their own landing pages. */
export const PROJECTS = [
  {
    id: 'textmorph', name: 'TextMorph', logo: 'textmorph', kind: 'own', years: '2026',
    stack: ['Kotlin', 'Jetpack Compose', 'LiteRT-LM', 'llama.cpp', 'Sherpa-ONNX'],
    repo: 'https://github.com/faycalrafa/TextMorph', download: 'https://github.com/faycalrafa/TextMorph/releases/latest',
    shots: ['chat', 'agent', 'models', 'prompts', 'server'].map((s) => shot(`textmorph/${s}`, 472, 1024)),
  },
  {
    id: 'sabil', name: 'SABIL', logo: 'sabil', kind: 'work', years: '2025 – 2026',
    stack: ['Go', 'MongoDB', 'Docker', 'Flutter', 'Svelte'], site: 'https://sabil.dz/getapp/',
    shots: [1, 2, 3, 4].map((n) => shot(`sabil/${n}`, 800, 1422)),
  },
  {
    id: 'storesdz', name: 'StoresDZ', logo: 'storesdz', kind: 'work', years: '2024',
    stack: ['TypeScript', 'React', 'Go', 'Redis', 'Liquid', 'Docker'], site: 'https://app.storesdz.com/',
    shots: [shot('storesdz/site', 1440, 1163), ...['default', 'couture', 'forge', 'nature', 'heritage', 'circuit'].map((s) => shot(`storesdz/${s}`, 1200, 833))],
  },
  {
    id: 'investmarket', name: 'InvestMarket', logo: 'investmarket', kind: 'work', years: '2024 – 2025',
    stack: ['TypeScript', 'NestJS', 'WebSockets', 'Docker'], site: 'https://investmarket-dz.com/',
    shots: [shot('investmarket/1', 1600, 1138)],
  },
  {
    id: 'alfa', name: 'ALFA+', logo: 'finnetude', kind: 'work', years: '2024 – 2025',
    stack: ['TypeScript', 'NestJS', 'WebSockets'], site: 'https://finnetude.dz/',
    shots: [shot('alfa/1', 1600, 1003)],
  },
  { id: 'kabri-auto', name: 'Kabri Auto', logo: 'kabri', kind: 'work', years: '2024', stack: ['PHP / Laravel', 'TypeScript', 'Docker'], shots: [] },
  { id: 'instaclean', name: 'InstaClean', logo: 'instaclean', kind: 'work', years: '2024', stack: ['Flutter', 'Dart'], shots: [] },
  {
    id: 'piassa', name: 'PIASSA', logo: 'piassa', kind: 'work', years: '2022 – 2023',
    stack: ['PHP / Laravel', 'Flutter', 'MySQL'], shots: [shot('piassa/1', 422, 913)],
  },
  { id: 'tassouik', name: 'Tassouik', logo: 'tassouik', kind: 'work', years: '2019 – 2022', stack: ['PHP', 'MySQL', 'Linux'], shots: [] },
] as const satisfies readonly ProjectBase[];

export type ProjectId = (typeof PROJECTS)[number]['id'];
export type Project = ProjectBase & { id: ProjectId };
export const projectList: readonly Project[] = PROJECTS;
