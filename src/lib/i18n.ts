import { ar } from '@/locales/ar';
import { en, type Dict } from '@/locales/en';
import { fr } from '@/locales/fr';
import { LANGS, type Lang } from './lang';

export * from './lang';
export type { Dict };

const dicts: Record<Lang, Dict> = { en, fr, ar };
export const getDict = (lang: Lang): Dict => dicts[lang];

export const langPaths = () =>
  LANGS.map((lang) => ({ params: { lang: lang === 'en' ? undefined : lang }, props: { lang } }));
