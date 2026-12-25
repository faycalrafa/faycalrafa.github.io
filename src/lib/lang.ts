/** Language helpers without the texts, so interactive components do not ship every translation. */
export const LANGS = ['en', 'fr', 'ar'] as const;
export type Lang = (typeof LANGS)[number];

export const LANG_NAMES: Record<Lang, string> = { en: 'English', fr: 'Français', ar: 'العربية' };
export const dirOf = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr');

/** `/cv/` in English, `/fr/cv/` in French. */
export const href = (lang: Lang, path: string) => (lang === 'en' ? path : `/${lang}${path}`);

/** The same page without its language prefix. */
export const barePath = (pathname: string) => {
  const bare = pathname.replace(/^\/(fr|ar)(?=\/|$)/, '') || '/';
  return bare.endsWith('/') ? bare : `${bare}/`;
};
