# Master plan — CV, navigation, sound and gaps

- Run slug: `cv-nav-sound` (archive folder `icm/_archive/runs/2026-12-25-cv-nav-sound/`)
- Spec: `icm/specs/01-spec/output/spec.md`
- Status: auto-approved 2026-12-25 (auto-proceed)

## Goal

Implement requirements R1 to R14 of the spec on branch `polish-cv-nav-sound`.

## Inputs read

- `src/CONTEXT.md`, `icm/_rules/02`, `03`, `04`, `07`, `08`, `10`, `11`
- Every file named below, `/home/faycal/Downloads/faycal-rafa-cv.html`, and GhostDesk's
  `tr_panel_runtime.c` and `cli_qr.c`

## Before every slice

Node 24 must be on the path. Each verification block starts with this line:

```bash
export PATH=$HOME/.nvm/versions/node/v24.24.0/bin:$PATH ASTRO_TELEMETRY_DISABLED=1
```

Copy text in the code blocks exactly, Arabic and French included. Do not commit.

## Slice checklist

- [x] Slice 1 — CV text, look and PDFs
- [x] Slice 2 — Navbar, sidebar, WhatsApp, footer
- [x] Slice 3 — Home photo and free-roaming ghost
- [x] Slice 4 — Rain and thunder sound
- [x] Slice 5 — GhostDesk panel and terminal captures
- [x] Slice 6 — Docs, version and share images

## Slice 1 — CV text, look and PDFs

**Files and symbols**

| Path | Action | Symbols touched |
|---|---|---|
| `package.json`, `package-lock.json` | edit by npm | two font packages |
| `src/data/skills.ts` | create | `SKILL_LEVELS` |
| `src/locales/en/cv.ts`, `src/locales/fr/cv.ts`, `src/locales/ar/cv.ts` | edit | `cv`, `jobs` |
| `src/components/ui/Portrait.tsx` | create | `Portrait` |
| `src/views/Cv.tsx` | rewrite | `Cv` |
| `src/styles/cv.css` | rewrite | all |
| `src/styles/global.css` | edit | add `.teardrop` in `@layer components` |
| `src/pages/[...lang]/cv.astro` | edit | font imports |
| `tests/fixtures/cv-source.json` | create by command | source text |
| `tests/site.test.mjs` | edit | two tests |
| `public/Faycal_Rafa_CV_2026.pdf`, `_FR.pdf`, `_AR.pdf` | regenerate | — |

**Edit instructions**

1. Run `npm i @fontsource-variable/plus-jakarta-sans @fontsource-variable/source-sans-3`. In
   `cv.astro`, add `import '@fontsource-variable/plus-jakarta-sans';` and
   `import '@fontsource-variable/source-sans-3';` above the `cv.css` import.
2. Create the fixture with this command:

   ```bash
   mkdir -p tests/fixtures && python3 -I - <<'E'
   import html, json, re
   s = open('/home/faycal/Downloads/faycal-rafa-cv.html').read()
   m = re.sub(r'(?s)<svg.*?</svg>', '', s[s.index('<main'):s.index('</main>')])
   t = lambda x: ' '.join(html.unescape(re.sub(r'<[^>]+>', '', x)).split())
   data = {
     'summary': t(re.search(r'(?s)<p class="summary-text">(.*?)</p>', m)[1]),
     'skills': [[t(a), int(b)] for a, b in re.findall(r'(?s)skill-label">(.*?)</span>.*?aria-label="(\d) out', m)],
     'roles': [t(x) for x in re.findall(r'(?s)role-title-line">(.*?)</div>', m)],
     'dates': [t(x) for x in re.findall(r'(?s)role-date">(.*?)</span>', m)],
     'points': [t(x) for x in re.findall(r'(?s)<li>(.*?)</li>', m)],
   }
   json.dump(data, open('tests/fixtures/cv-source.json', 'w'), ensure_ascii=False, indent=1)
   print({k: len(v) for k, v in data.items()})
   E
   ```

   It must print 10 skills, 7 roles, 7 dates and 15 points.
3. Create `src/data/skills.ts`:

   ```ts
   /** Faycal's own ratings out of 5, in the order of `cv.skills` in every language. */
   export const SKILL_LEVELS = [5, 5, 4, 5, 5, 5, 4, 5, 4, 5] as const;
   ```
4. In all three `cv.ts` files delete `projectsTitle` and `ownProjects`. Add `firstName`, `lastName`,
   `languagesLabel` and `outOf`; delete `languagesTitle`. Keep `metaTitle`, `location`, `download`,
   `summaryTitle`, `experienceTitle`, `skillsTitle` (in English set these last three to `Summary`,
   `Work experience`, `Skills`; CSS makes them uppercase). Keep `company` and `place` unchanged,
   except English `company` for `consultant`, which stays `InstaClean & Kabri Auto`. English
   `role` of every job is unchanged. Set:

   English: `firstName: 'Faycal'`, `lastName: 'Rafa'`, `role: 'IT Project Manager & Technical Lead'`,
   `languagesLabel: 'Languages:'`, `outOf: 'out of 5'`, languages `Arabic` / `Native`, `English` /
   `Fluent / Professional`, `French` / `Fluent / Professional`. `summary`, `skills` (names only, a
   `string[]`) and every `points` array are the fixture strings, character for character with
   straight apostrophes. The 15 points belong to the jobs in fixture order: 3 to `sabil-pm`, then 2
   each to `autoqual`, `sabil`, `finnetude`, `consultant`, `piassa`, `bfln`.

   French: `firstName: 'Faycal'`, `lastName: 'Rafa'`, `role: 'Chef de projet IT et responsable technique'`,
   `languagesLabel: 'Langues :'`, `outOf: 'sur 5'`, languages `Arabe` / `Langue maternelle`,
   `Anglais` / `Courant, professionnel`, `Français` / `Courant, professionnel`, and:

   ```ts
   summary: 'Chef de projet technique et ingénieur logiciel, avec plus de 7 ans d’expérience dans le développement de logiciels, la gestion d’infrastructures informatiques et la mise à jour de systèmes anciens pour des entreprises de la finance et de l’automobile à Alger. Je travaille en étroite collaboration avec la direction et les équipes techniques pour planifier les versions, assurer le bon fonctionnement des systèmes et livrer les projets à temps. Je parle couramment l’arabe, l’anglais et le français.',
   skills: [
     'Go (Golang), TypeScript et Node.js', 'Mobile (Flutter, Kotlin et Android)', 'Linux, Bash et administration de serveurs', 'Docker, CI/CD et DevOps', 'Gestion de projets et d’équipes IT',
     'Bases SQL (PostgreSQL et MySQL)', 'NoSQL et cache (MongoDB et Redis)', 'Microservices, REST et WebSockets', 'PHP / Laravel et Python', 'Svelte, React et Next.js',
   ],
   // sabil-pm
   ['De retour pour piloter la livraison des projets, la planification des versions et la mise à jour de l’infrastructure de la plateforme financière de SABIL.',
    'Principal interlocuteur technique de la direction, je coordonne les maintenances planifiées, les prestataires externes et les problèmes d’exploitation du quotidien.',
    'Je travaille en étroite collaboration avec les développeurs, la QA et les opérations pour garder la plateforme fiable, conforme et dans les délais.'],
   // autoqual
   ['Direction des opérations techniques et mise en place des logiciels de diagnostic automobile, de suivi des services et de stock de pièces sur plusieurs sites.',
    'Organisation des bases PostgreSQL, création d’API claires et mise en place de déploiements automatisés, pour des mises à jour sans accroc dans tous les centres de service régionaux.'],
   // sabil
   ['Création de services backend fiables en Go, avec MongoDB et Docker, pour traiter les transactions financières en sécurité et garder des journaux d’audit clairs et traçables.',
    'Développement des fonctions principales de l’application mobile Flutter et intégration de pages web Svelte rapides et légères, pour mettre à jour chaque service immédiatement sans attendre une nouvelle version sur les stores.'],
   // finnetude
   ['Direction d’une équipe de 6 développeurs sur des plateformes financières réglementées par la COSOB (InvestMarket, ALFA+), avec des WebSockets pour afficher les prix du marché et les mises à jour en direct, sans recharger la page.',
    'Découpage d’anciennes applications monolithiques en petits services indépendants, ce qui a rendu le système bien plus stable et plus facile à réparer en cas de problème.'],
   // consultant
   ['Création de l’application mobile Flutter d’InstaClean pour les clients, qui permet de réserver et de commander facilement un lavage auto depuis son téléphone.',
    'Création d’un système de synchronisation de stock sous Docker entre plusieurs entrepôts et d’un index de recherche rapide pour plus de 10 000 pièces auto, pour aider le personnel et les acheteurs aux Émirats à trouver vite la pièce d’origine exacte et à vérifier le stock en direct (Kabri Auto).'],
   // piassa
   ['Création d’API reliées directement aux logiciels de caisse et d’accueil des distributeurs, pour amener en temps réel leurs prix et disponibilités de pièces dans notre catalogue central.',
    'Automatisation des devis fournisseurs, des bons de commande et des alertes de stock bas, avec 65 % de temps de traitement manuel en moins.'],
   // bfln
   ['Déploiement et gestion de serveurs Linux pour un système de suivi de commandes et de téléphonie de centre d’appels, qui dirige chaque appel vers le bon agent avec l’historique des commandes du client.',
    'Création de tableaux de bord en direct pour les opérateurs du centre d’appels et automatisation des tâches d’expédition, avec une forte baisse du temps de traitement manuel.'],
   ```

   Arabic: `firstName: 'فيصل'`, `lastName: 'رافة'`, `role: 'مدير مشاريع تقنية ومسؤول تقني'`,
   `languagesLabel: 'اللغات:'`, `outOf: 'من 5'`, languages `العربية` / `اللغة الأم`, `الإنجليزية` /
   `طلاقة مهنية`, `الفرنسية` / `طلاقة مهنية`, and:

   ```ts
   summary: 'مدير مشاريع تقنية ومهندس برمجيات بخبرة تزيد على 7 سنوات في بناء البرمجيات وإدارة البنية التحتية لتقنية المعلومات وتحديث الأنظمة القديمة لشركات المال والسيارات في الجزائر العاصمة. أعمل عن قرب مع الإدارة والفرق الهندسية لتخطيط الإصدارات والحفاظ على سير الأنظمة بسلاسة وتسليم المشاريع في موعدها. أتقن العربية والإنجليزية والفرنسية.',
   skills: [
     'Go (Golang) وTypeScript وNode.js', 'تطبيقات الهاتف (Flutter وKotlin وAndroid)', 'لينكس وBash وإدارة الخوادم', 'Docker وCI/CD وDevOps', 'إدارة المشاريع والفرق التقنية',
     'قواعد بيانات SQL (PostgreSQL وMySQL)', 'NoSQL والتخزين المؤقت (MongoDB وRedis)', 'الخدمات المصغرة وREST وWebSockets', 'PHP / Laravel وPython', 'Svelte وReact وNext.js',
   ],
   // sabil-pm
   ['عدت لقيادة تسليم المشاريع وتخطيط الإصدارات وتحديث البنية التحتية لمنصة SABIL المالية.',
    'نقطة الاتصال التقنية الرئيسية مع الإدارة، مع تنسيق الصيانة المجدولة والموردين الخارجيين والمشكلات التشغيلية اليومية.',
    'أعمل عن قرب مع المطورين وفريق الجودة وفرق العمليات لتبقى المنصة موثوقة ومطابقة للقواعد وفي موعدها.'],
   // autoqual
   ['قيادة العمليات التقنية وإعداد برمجيات فحص المركبات وتتبع الخدمات ومخزون القطع في عدة مواقع.',
    'تنظيم قواعد بيانات PostgreSQL وبناء واجهات برمجية واضحة وإعداد نشر آلي، لتصل تحديثات البرمجيات بسلاسة إلى كل مراكز الخدمة الجهوية.'],
   // sabil
   ['بناء خدمات خلفية موثوقة بلغة Go مع MongoDB وDocker لمعالجة المعاملات المالية بأمان والاحتفاظ بسجلات تدقيق واضحة يمكن تتبعها.',
    'تطوير المزايا الأساسية لتطبيق الهاتف المبني بـFlutter ودمج صفحات ويب سريعة وخفيفة بـSvelte داخله، لتحديث كل خدمة فورًا دون انتظار إصدار كامل في متاجر التطبيقات.'],
   // finnetude
   ['قيادة فريق من 6 مطورين لبناء منصات مالية خاضعة لرقابة COSOB (InvestMarket وALFA+)، باستخدام WebSockets ليرى المستخدمون أسعار السوق والتحديثات مباشرة دون تحديث الصفحة.',
    'تقسيم التطبيقات القديمة ذات الكتلة الواحدة إلى خدمات أصغر مستقلة، ما جعل النظام أكثر استقرارًا وأسهل إصلاحًا عند ظهور المشكلات.'],
   // consultant
   ['بناء تطبيق الهاتف لزبائن InstaClean بـFlutter، ليحجزوا غسيل السيارات ويطلبوه بسهولة من هواتفهم.',
    'بناء نظام مزامنة للمخزون بين عدة مستودعات باستخدام Docker وفهرس بحث سريع لأكثر من 10,000 قطعة غيار، يساعد الموظفين والمشترين في الإمارات على إيجاد القطعة الأصلية المطابقة بسرعة ومعرفة المخزون المباشر (Kabri Auto).'],
   // piassa
   ['بناء واجهات برمجية تتصل مباشرة ببرامج البيع والاستقبال لدى الموزعين، وتجلب أسعار القطع وتوفرها إلى كتالوجنا المركزي في الوقت الحقيقي.',
    'أتمتة عروض أسعار الموردين وأوامر الشراء وتنبيهات انخفاض المخزون، ما خفّض وقت المعالجة اليدوية بنسبة 65%.'],
   // bfln
   ['تركيب وإدارة خوادم لينكس لنظام تتبع الطلبات وهاتف مركز الاتصال، وتوجيه مكالمات الزبائن إلى الموظف المناسب مع سجل طلباتهم.',
    'بناء لوحات متابعة مباشرة لموظفي مركز الاتصال وأتمتة مهام الإرسال، ما خفّض وقت العمل اليدوي كثيرًا.'],
   ```
5. In `global.css`, inside `@layer components`, add
   `.teardrop { border-radius: 50% 50% 16% 50%; object-fit: cover; }` and
   `[dir='rtl'] .teardrop { border-radius: 50% 50% 50% 16%; }`. Create `Portrait.tsx`:

   ```tsx
   /** Faycal's photo in the teardrop shape of the CV. */
   export const Portrait = ({ alt, className = '' }: { alt: string; className?: string }) => (
     <img src="/img/faycal.webp" alt={alt} width="360" height="360" fetchPriority="high" className={`teardrop shrink-0 ${className}`} data-clear />
   );
   ```

   Replace `src/views/Cv.tsx` with:

   ```tsx
   import { Download, Mail, MapPin, Smartphone } from 'lucide-react';
   import { LinkedinMark, WhatsappMark } from '@/components/ui/brand';
   import { Portrait } from '@/components/ui/Portrait';
   import { JOBS, jobPeriod } from '@/data/jobs';
   import { CONTACT, CV_PDF } from '@/data/site';
   import { SKILL_LEVELS } from '@/data/skills';
   import { getDict, type Lang } from '@/lib/i18n';

   const Dots = ({ level, label }: { level: number; label: string }) => (
     <span className="cv-dots" role="img" aria-label={`${level} ${label}`}>
       {[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= level ? 'on' : ''} />)}
     </span>
   );

   /** The same sections, in the same order, as the CV Faycal wrote. */
   export function Cv({ lang }: { lang: Lang }) {
     const { common, cv: t } = getDict(lang);
     return (
       <div className="wrap !max-w-[960px] pt-10 md:pt-16" data-say="cv">
         <div className="no-print mb-5 flex justify-end">
           <a className="btn btn-primary" href={CV_PDF[lang]} download><Download size={16} />{t.download}</a>
         </div>
         <article className="cv">
           <header className="cv-head">
             <Portrait alt={common.name} className="cv-photo" />
             <div><h1><span>{t.firstName}</span> <span className="cv-last">{t.lastName}</span></h1><p className="cv-role">{t.role}</p></div>
           </header>
           <ul className="cv-contact">
             <li><Mail aria-hidden="true" /><a className="ltr" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
             <li><Smartphone aria-hidden="true" /><a href={CONTACT.whatsapp} aria-label="WhatsApp"><WhatsappMark size={14} /></a><a className="ltr" href={CONTACT.tel}>{CONTACT.phone}</a></li>
             <li><MapPin aria-hidden="true" />{t.location}</li>
             <li><LinkedinMark size={14} /><a className="ltr" href={CONTACT.linkedin}>linkedin.com/in/faycal-rafa-89a366249</a></li>
           </ul>

           <section><h2>{t.summaryTitle}</h2><p data-read>{t.summary}</p></section>

           <section>
             <h2>{t.skillsTitle}</h2>
             <ul className="cv-skills">{t.skills.map((s, i) => <li key={s}><span>{s}</span><Dots level={SKILL_LEVELS[i]} label={t.outOf} /></li>)}</ul>
             <p className="cv-languages"><b>{t.languagesLabel}</b> {t.languages.map((l, i) => <span key={l.name}>{i > 0 && ' · '}<strong>{l.name}</strong> ({l.level})</span>)}</p>
           </section>

           <section>
             <h2>{t.experienceTitle}</h2>
             {JOBS.map((job) => {
               const copy = t.jobs[job.id];
               return (
                 <article className="cv-job" key={job.id}>
                   <h3>{copy.role} — <span>{copy.company}{lang === 'ar' ? '، ' : ', '}{copy.place}</span></h3>
                   <time>{jobPeriod(job, lang, common.present)}</time>
                   <ul>{copy.points.map((p) => <li key={p}>{p}</li>)}</ul>
                 </article>
               );
             })}
           </section>
         </article>
       </div>
     );
   }
   ```

   Replace `src/styles/cv.css` with:

   ```css
   /* One sheet, two lives: a dark card on screen, Faycal's white and blue page on paper. */
   .cv {
     --cv-accent: #8fb2f2; --cv-primary: #b9cdf6; --cv-text: var(--color-ink); --cv-soft: var(--color-muted);
     --cv-line: rgb(255 255 255 / 0.28); --cv-thin: var(--color-line); --cv-dot: rgb(255 255 255 / 0.3);
     --cv-name: 'Plus Jakarta Sans Variable', system-ui, sans-serif;
     background: var(--color-surface); border: 1px solid var(--color-line); border-radius: var(--radius-card);
     padding: clamp(22px, 5vw, 56px); color: var(--cv-text);
     font-family: 'Source Sans 3 Variable', system-ui, sans-serif; font-size: 16.5px; line-height: 1.5;
     display: flex; flex-direction: column; gap: 24px;
   }
   html[lang='ar'] .cv { --cv-name: 'Cairo Variable', sans-serif; font-family: 'Cairo Variable', sans-serif; font-size: 15.5px; line-height: 1.8; }
   .cv-head { display: flex; align-items: center; gap: 22px; }
   .cv-photo { width: 112px; height: 112px; }
   .cv h1 { font-family: var(--cv-name); font-size: clamp(34px, 6vw, 50px); font-weight: 600; line-height: 1.1; }
   .cv .cv-last { font-weight: 800; color: var(--cv-accent); }
   .cv-role { margin-top: 6px; font-weight: 600; font-size: 15px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--cv-soft); }
   .cv-contact { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px 26px; padding-block: 11px; border-block: 1px solid var(--cv-line); font-size: 15.5px; }
   .cv-contact li { display: inline-flex; align-items: center; gap: 7px; white-space: nowrap; }
   .cv-contact svg { width: 15px; height: 15px; color: var(--cv-accent); flex-shrink: 0; }
   .cv-contact a:hover { color: var(--color-bright); }
   .cv h2 { font-size: 17px; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; color: var(--cv-primary); margin-bottom: 9px; }
   html[lang='ar'] :is(.cv h2, .cv-role) { letter-spacing: 0; }
   .cv-skills { display: grid; gap: 6px 40px; }
   .cv-skills li { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
   .cv-dots { display: inline-flex; gap: 5px; flex-shrink: 0; }
   .cv-dots i { width: 10px; height: 10px; border-radius: 50%; border: 1px solid var(--cv-dot); }
   .cv-dots .on { background: var(--cv-accent); border-color: var(--cv-accent); }
   .cv-languages { margin-top: 12px; padding-top: 11px; border-top: 1px solid var(--cv-thin); }
   .cv-languages b { color: var(--cv-primary); }
   .cv-job { display: grid; grid-template-columns: 1fr auto; gap: 3px 18px; margin-top: 17px; }
   .cv h2 + .cv-job { margin-top: 0; }
   .cv-job h3 { font-size: 17px; font-weight: 700; letter-spacing: 0; line-height: 1.35; }
   .cv-job h3 span { font-weight: 600; color: var(--cv-soft); }
   .cv-job time { font-size: 15px; font-weight: 600; color: var(--cv-primary); white-space: nowrap; }
   .cv-job ul { grid-column: 1 / -1; list-style: disc; padding-inline-start: 20px; }
   .cv-job li { margin-top: 3px; }
   @media (min-width: 720px) { .cv-skills { grid-template-columns: 1fr 1fr; grid-template-rows: repeat(5, auto); grid-auto-flow: column; } }
   @media (max-width: 560px) {
     .cv-job { grid-template-columns: 1fr; }
     .cv-photo { width: 84px; height: 84px; }
     .cv-contact { justify-content: flex-start; }
     .cv-contact li { white-space: normal; }
   }

   @media print {
     @page { size: A4; margin: 0; }
     body { display: block !important; min-height: 0 !important; }
     html, body { background: #fff !important; color-scheme: light !important; print-color-adjust: exact; }
     #rain, .no-print { display: none !important; }
     main, .wrap { padding: 0 !important; margin: 0 !important; max-width: none !important; }
     .cv {
       --cv-accent: #1b4f9c; --cv-primary: #0f2d52; --cv-text: #1a1c1e; --cv-soft: #43474e;
       --cv-line: #1a1c1e; --cv-thin: #e3e2e6; --cv-dot: #c4c6cf;
       background: #fff; border: 0; border-radius: 0; padding: 11mm 14mm 0; gap: 12px; font-size: 12.2px; line-height: 1.4;
     }
     html[lang='fr'] .cv { font-size: 11.6px; line-height: 1.34; gap: 10px; }
     html[lang='ar'] .cv { font-size: 11.2px; line-height: 1.55; gap: 9px; }
     .cv h1, .cv h3 { color: var(--cv-text); }
     .cv .cv-last { color: var(--cv-accent); }
     .cv-head { gap: 18px; }
     .cv-photo { width: 86px; height: 86px; }
     .cv h1 { font-size: 34px; }
     .cv-role { font-size: 12px; margin-top: 4px; }
     .cv-contact { padding-block: 6px; gap: 4px 20px; font-size: 11.6px; flex-wrap: nowrap; justify-content: center; }
     .cv-contact svg { width: 13px; height: 13px; }
     .cv h2 { font-size: 13.5px; margin-bottom: 5px; }
     .cv-skills { grid-template-columns: 1fr 1fr; grid-template-rows: repeat(5, auto); grid-auto-flow: column; gap: 3px 28px; }
     .cv-dots { gap: 4px; }
     .cv-dots i { width: 9px; height: 9px; }
     .cv-languages { margin-top: 7px; padding-top: 6px; }
     .cv-job { grid-template-columns: 1fr auto; margin-top: 8px; gap: 2px 12px; break-inside: avoid; }
     .cv-job h3 { font-size: 12.6px; }
     .cv-job time { font-size: 11.5px; }
     .cv-job ul { padding-inline-start: 16px; }
     .cv-job li { margin-top: 1px; }
   }
   ```
6. In `tests/site.test.mjs` add two tests. `the English CV is the text Faycal wrote`: read
   `tests/fixtures/cv-source.json`; take `text(page('cv'))`, decode `&amp;`, `&#x27;`, `&#39;` and
   `&quot;`, and collapse whitespace; assert that the summary, each skill name, each role line, each
   date and each point occurs in it. `skill ratings are equal in every language`: for `cv`, `fr/cv`
   and `ar/cv`, read the digits of every `class="cv-dots" role="img" aria-label="(\d)` and assert
   deep equality with the fixture ratings; also assert `GhostDesk` is absent from the text between
   `<main` and `</main>` of `cv`.

**Do not touch**

- `src/data/jobs.ts`, `scripts/cv-pdf.mjs`, `src/views/Home.tsx`, any other locale file.

**Verification**

```bash
export PATH=$HOME/.nvm/versions/node/v24.24.0/bin:$PATH ASTRO_TELEMETRY_DISABLED=1
npm run build && npm run cv:pdf && npm test
for f in "" _FR _AR; do pdfinfo "public/Faycal_Rafa_CV_2026$f.pdf" 2>/dev/null | grep Pages; done
```

Pass when: build shows 0 errors, tests show `fail 0`, and the loop prints `Pages:           1` three
times. If a PDF has 2 pages, lower only that language's print `font-size` in steps of `0.2px`, not
below `10.4px`, and rebuild.

**Line cap and boundaries**

- Every file stays under 160 lines. `src/data/skills.ts` imports nothing.

**Context Sync and rollback**

- Sync: Slice 6. Rollback: `git checkout -- src public tests package.json package-lock.json`.

## Slice 2 — Navbar, sidebar, WhatsApp, footer

**Files and symbols**

| Path | Action | Symbols touched |
|---|---|---|
| `src/components/site/Header.tsx` | rewrite | `Header` |
| `src/components/site/Sidebar.tsx` | create | `Sidebar` |
| `src/components/site/Footer.tsx` | edit | `Footer` |
| `src/components/ghost/presence.ts` | delete | — |
| `src/components/ghost/Ghost.tsx` | edit | default export `Ghost`, imports |
| `src/views/Home.tsx` | edit | `id="build"` on the first `Section` |
| `src/locales/{en,fr,ar}/common.ts` | edit | `nav`, `ghostHide`, `ghostShow`, `footer` |
| `src/styles/global.css` | edit | `.sidebar`, smooth scrolling |
| `tests/site.test.mjs` | edit | three tests |

**Edit instructions**

1. In each `common.ts`: delete `ghostHide`, `ghostShow` and `footer`. Add `build` to `nav`:
   English `What I build`, French `Ce que je construis`, Arabic `ما أبنيه`. Add `whatsapp` to `nav`:
   English `Chat on WhatsApp`, French `Discuter sur WhatsApp`, Arabic `تحدث معي على واتساب`.
2. In `Footer.tsx`: delete `REPO`, the paragraph, the source link and the `t` prop. The footer shows
   only the GitHub and LinkedIn links, centred: `className="wrap flex justify-center gap-6 py-8 pb-24
   text-sm text-muted md:pb-8"`. In `src/layouts/Base.astro` change `<Footer t={t.common} />` to
   `<Footer />` (this one line of that file is in scope).
3. Delete `presence.ts`. In `Ghost.tsx` remove its import and replace the body of `Ghost` with a
   `mounted` state set to `true` in an effect that also runs `localStorage.removeItem('ghost')`;
   return `<LiveGhost … />` when mounted, otherwise `null`.
4. In `Home.tsx` add `id="build"` to the `Section` whose title is `t.own.title`. In `global.css`
   `@layer base` add
   `@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }`, and in
   `@layer components` add:

   ```css
   .sidebar {
     position: fixed; inset-block: 0; inset-inline: 0 auto; margin: 0; height: 100dvh; max-height: none;
     width: min(320px, 84vw); max-width: none; padding: 0; border: 0; border-inline-end: 1px solid var(--color-line-strong);
     background: var(--color-chrome); color: var(--color-ink); transform: translateX(-100%);
     transition: transform 0.28s cubic-bezier(0.2, 0.8, 0.2, 1), overlay 0.28s allow-discrete, display 0.28s allow-discrete;
   }
   [dir='rtl'] .sidebar { transform: translateX(100%); }
   .sidebar[open] { transform: none; }
   @starting-style { .sidebar[open] { transform: translateX(-100%); } [dir='rtl'] .sidebar[open] { transform: translateX(100%); } }
   .sidebar::backdrop { background: rgb(0 0 0 / 0.6); opacity: 0; transition: opacity 0.28s, overlay 0.28s allow-discrete, display 0.28s allow-discrete; }
   .sidebar[open]::backdrop { opacity: 1; }
   @starting-style { .sidebar[open]::backdrop { opacity: 0; } }
   ```
5. Create `Sidebar.tsx`:

   ```tsx
   import { Mail, X } from 'lucide-react';
   import type { ReactNode, RefObject } from 'react';
   import { WhatsappMark } from '@/components/ui/brand';
   import { CONTACT } from '@/data/site';
   import type { Dict } from '@/lib/i18n';

   export interface NavLink { name: string; url: string; current: boolean }
   interface Props { ref: RefObject<HTMLDialogElement | null>; t: Dict['common']; links: NavLink[]; languages: ReactNode }

   /** Slides in from the side the burger is on. The dialog element keeps focus inside and closes on Escape. */
   export function Sidebar({ ref, t, links, languages }: Props) {
     const close = () => ref.current?.close();
     return (
       <dialog ref={ref} id="site-menu" className="sidebar" aria-label={t.nav.menu} onClick={(e) => e.target === ref.current && close()}>
         <div className="flex h-full flex-col p-5">
           <div className="flex items-center justify-between">
             <span className="font-semibold text-bright">{t.name}</span>
             <button type="button" onClick={close} aria-label={t.nav.close} className="grid size-10 cursor-pointer place-items-center rounded-btn hover:bg-active"><X size={20} /></button>
           </div>
           <nav className="mt-6 flex flex-col gap-1" aria-label={t.nav.menu}>
             {links.map((l) => <a key={l.url} href={l.url} onClick={close} aria-current={l.current ? 'page' : undefined} className="rounded-btn px-3 py-3 text-lg text-ink hover:bg-active aria-[current]:bg-active aria-[current]:text-bright">{l.name}</a>)}
           </nav>
           <div className="mt-auto flex flex-col gap-3">
             <a className="btn btn-primary" href={CONTACT.whatsapp} target="_blank" rel="noreferrer"><WhatsappMark />{t.nav.whatsapp}</a>
             <a className="btn" href={`mailto:${CONTACT.email}`}><Mail size={16} /><span className="ltr">{CONTACT.email}</span></a>
             <div className="mt-2 flex gap-1" role="group" aria-label={t.language}>{languages}</div>
           </div>
         </div>
       </dialog>
     );
   }
   ```
6. In `Header.tsx`: remove the ghost button, `GhostIcon`, the presence import, the `menu` state, the
   Escape handling and the drop-down. Add `const sidebar = useRef<HTMLDialogElement>(null)`. `links`
   become `[{ name: t.nav.build, url: href(lang, '/') + '#build', current: false }, { name:
   t.nav.work, url: href(lang, '/projects/'), current: path === '/projects/' }, { name: t.nav.cv,
   url: href(lang, '/cv/'), current: path === '/cv/' }]`. For the sidebar append
   `{ name: t.nav.contact, url: href(lang, '/') + '#contact', current: false }`. Row order:
   burger (`md:hidden`, `aria-haspopup="dialog"`, `aria-controls="site-menu"`, label `t.nav.menu`,
   opens with `sidebar.current?.showModal()`), site name with `me-auto`, desktop nav in which the
   first link ends with `<ArrowDown size={14} aria-hidden="true" />` (link class gains
   `inline-flex items-center gap-1.5`), divider, search button, WhatsApp link, languages
   (`hidden md:flex`). The WhatsApp link is
   `<a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" aria-label={t.nav.whatsapp} data-whatsapp className="btn btn-primary !min-h-9 !px-2.5 lg:!px-3.5"><WhatsappMark size={17} /><span className="hidden lg:inline">WhatsApp</span></a>`.
   Render `<Sidebar>` after the row, always.
7. Tests: `the footer has no project trivia` (no page contains `Rain borrowed`, `Pluie empruntée`,
   `المطر مستعار`, or a link to `github.com/faycalrafa/faycalrafa.github.io`);
   `WhatsApp is one tap away on every page` (every content page has an `<a` with `data-whatsapp` and
   `wa.me/213540980238` inside `<header`); `navigation leads to what I build` (every content page's
   header links to `/#build`, `/fr/#build` or `/ar/#build` for its language, contains
   `<dialog` with `id="site-menu"`, and has no `href` to `/projects/ghostdesk/` inside `<nav`).

**Do not touch**

- `Palette.tsx`, `pages.ts`, `brain.ts`, `GhostSvg.tsx`, `src/views/Cv.tsx`.

**Verification**

```bash
export PATH=$HOME/.nvm/versions/node/v24.24.0/bin:$PATH ASTRO_TELEMETRY_DISABLED=1
npm run build && npm test && ! grep -rn "presence\|ghostHide\|ghostShow" src
```

Pass when: 0 errors, `fail 0`, and the grep finds nothing.

**Line cap and boundaries**

- `Header.tsx` about 80 lines, `Sidebar.tsx` about 40. Components import `@/lib/lang` for values and
  only types from `@/lib/i18n`.

**Context Sync and rollback**

- Sync: Slice 6. Rollback: `git checkout -- src tests` restores Slice 1's committed base; ask first.

## Slice 3 — Home photo and free-roaming ghost

**Files and symbols**

| Path | Action | Symbols touched |
|---|---|---|
| `src/views/Home.tsx` | edit | first `<p>` of the hero |
| `src/components/ghost/space.ts` | create | `Box`, `overlaps`, `around`, `firstFree` |
| `src/components/ghost/brain.ts` | edit | `goal`, `think`, `open`, `finish`, `placeBubble`, new `obstacles`, `settle` |
| `tests/load.mjs` | create | `load` |
| `tests/ghost.test.mjs` | create | four tests |
| `tests/site.test.mjs` | edit | one test |

**Edit instructions**

1. In `Home.tsx` replace the status paragraph with:

   ```tsx
   <div className="flex items-center gap-4 md:gap-5">
     <Portrait alt={dict.common.name} className="size-[72px] md:size-24" />
     <div>
       <p className="text-lg font-semibold leading-tight text-bright md:text-xl">{dict.common.name}</p>
       <p className="mt-1 flex items-center gap-2.5 text-sm text-muted md:text-[15px]"><span className="size-2 shrink-0 rounded-full bg-ok" aria-hidden="true" />{t.status}</p>
     </div>
   </div>
   ```

   and import `Portrait` from `@/components/ui/Portrait`.
2. Create `space.ts` with no imports:

   ```ts
   /** Pure geometry for finding room on the page. All values are viewport pixels. */
   export interface Box { left: number; top: number; right: number; bottom: number }
   export interface Spot { x: number; y: number }

   export const around = ({ x, y }: Spot, halfW: number, halfH = halfW): Box => ({ left: x - halfW, top: y - halfH, right: x + halfW, bottom: y + halfH });
   export const overlaps = (a: Box, b: Box) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

   /** The first spot whose surroundings touch no obstacle, or null. */
   export const firstFree = (spots: Spot[], obstacles: Box[], half: number): Spot | null =>
     spots.find((s) => !obstacles.some((o) => overlaps(around(s, half), o))) ?? null;
   ```
3. In `brain.ts` add `private obstacles(): Box[]`: rectangles of all
   `a, button, input, textarea, h1, [data-clear]` that are not inside `.ghost-layer`, have a width,
   and intersect the viewport. Add `private spot: { dy: number; x: number } | null = null` (phone
   reading place, `dy` relative to the text's top) and `private nextLook = 0`.
4. Phone reading place, set at the end of `open()` when `innerWidth < 768`: with `box` the text
   rectangle, `edge` = `innerWidth - 30` and `other` = `30` (swapped in RTL), test in this order with
   `firstFree(…, this.obstacles(), 26)`: (edge, box.bottom + 28), (edge, box.top - 30),
   (other, box.bottom + 28), (other, box.top - 30). A result gives `spot = { x, dy: y - box.top }`,
   otherwise `spot = null`. `drop()` sets `spot = null`. In `goal()`, the `w < 768` branch becomes: if
   reading and `spot`, return `x: spot.x` and `y: clamp(box.top + spot.dy, 96, h - 40)`; otherwise
   return `{ x: clamp(this.rest.x * w, 30, w - 30), y: clamp(this.rest.y * h, 96, h - 40) }`.
5. Resting place on every width: add `private settle()`, called in `tick` when `!this.held`, not
   asleep, `plan === 'rest'` and `t > nextLook` (then `nextLook = t + 0.5`). Take the current resting
   goal. If `firstFree([goal], obstacles, 28)` is null, try these spots, with
   `m = w < 768 ? 30 : 48`: both edges (`w - m` first, `m` first in RTL) at heights 0.86, 0.7, 0.54,
   0.38, 0.24 of `h`; store the first free one in `rest` as fractions of `w` and `h`. If none is free
   keep the current one. In the constructor's phone case start with `rest = { x: rtl ? 0.08 : 0.92,
   y: 0.86 }`. In `think()`, replace the two random resting lines so phones choose
   `x: Math.random() < 0.5 ? 0.08 : 0.92` and `y: 0.3 + Math.random() * 0.55`.
6. In `placeBubble`, compute the x position as today, then try three tops in order: above
   (`this.y - 44 - bh - this.headroom`), below (`this.y + 42`), and `innerHeight - bh - 12`. Use the
   first that is at least 72, ends above `innerHeight - 8`, and whose box does not overlap the `h1`
   rectangle (query `main h1` once per call) or any `[data-clear]` rectangle. If none fits use the last.
7. Tests. `tests/load.mjs`:

   ```js
   // Loads a TypeScript module from src/ in Node, with the project's `@/` alias.
   import { fileURLToPath } from 'node:url';
   import { createServer } from 'vite';

   export async function load(path) {
     const root = fileURLToPath(new URL('..', import.meta.url));
     const server = await createServer({ root, configFile: false, appType: 'custom', logLevel: 'error', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true }, resolve: { alias: { '@': `${root}src` } } });
     try {
       return await server.ssrLoadModule(path);
     } finally {
       await server.close();
     }
   }
   ```

   `tests/ghost.test.mjs` loads `/src/components/ghost/space.ts` and checks: touching edges do not
   count as overlap; `firstFree` skips a spot on a button and returns the next; it returns null when
   all are blocked; `around` uses half sizes. `tests/site.test.mjs`, `the home page opens with the
   photo`: in `''`, `fr` and `ar`, the first `<img` after `<main` has `/img/faycal.webp`, the class
   `teardrop`, and alt `Faycal Rafa` (`فيصل رافة` in Arabic), and it comes before `<h1`.

**Do not touch**

- `Ghost.tsx`, `GhostSvg.tsx`, `ghost.css`, the reduced-motion path (`still`), wide-screen reading
  positions in `goal()`.

**Verification**

```bash
export PATH=$HOME/.nvm/versions/node/v24.24.0/bin:$PATH ASTRO_TELEMETRY_DISABLED=1
npm run build && npm test
```

Pass when: 0 errors and `fail 0`.

**Line cap and boundaries**

- `brain.ts` about 340 lines. If it passes 400, move `placeBubble` to `src/components/ghost/bubble.ts`
  (that file is then in scope). `space.ts` imports nothing.

**Context Sync and rollback**

- Sync: Slice 6. Rollback: restore the listed files.

## Slice 4 — Rain and thunder sound

**Files and symbols**

| Path | Action | Symbols touched |
|---|---|---|
| `src/components/rain/sound.ts` | create | `RainSound` |
| `src/components/rain/soundSwitch.ts` | create | `soundWanted`, `setSound`, `onSoundSwitch`, `isPlaying`, `setPlaying`, `onPlaying`, `duck`, `onDuck` |
| `src/components/rain/scene.ts` | edit | `onStrike`, `thunder` |
| `src/components/rain/Rain.tsx` | edit | effect |
| `src/components/site/SoundButton.tsx` | create | `SoundButton` |
| `src/components/site/Header.tsx` | edit | one button after the search button |
| `src/components/bookreader/Demo.tsx` | edit | one effect |
| `src/locales/{en,fr,ar}/common.ts` | edit | `soundOn`, `soundOff` |
| `tests/sound.test.mjs` | create | six tests |

**Edit instructions**

1. Create `soundSwitch.ts` with no imports. Module state `let playing = false`. Key `sound` in
   `localStorage`. `soundWanted()` returns `localStorage.getItem('sound') !== 'off'`. `setSound(on)`
   stores `on` or `off` and dispatches a window `CustomEvent('sound:switch', { detail: on })`.
   `isPlaying()` returns `playing`; `setPlaying(on)` stores it and dispatches `sound:playing`.
   `duck(on)` dispatches `sound:duck`. `onSoundSwitch`, `onPlaying` and `onDuck` take
   `(on: boolean) => void`, subscribe, and return a function that unsubscribes.
2. Create `sound.ts`:

   ```ts
   /** Rain and thunder made from noise in the browser: no audio files. */
   const RAIN = 0.3;
   const WHISPER = 0.04;
   const LOOP_SECONDS = 8;

   const white = () => Math.random() * 2 - 1;

   /** Pink noise with tiny drops in it. The end is blended into the start, so the loop has no seam. */
   function rainChannel(rate: number) {
     const n = Math.floor(rate * LOOP_SECONDS);
     const seam = Math.floor(rate * 0.5);
     const raw = new Float32Array(n + seam);
     let a = 0, b = 0, c = 0, drop = 0, decay = 0;
     for (let i = 0; i < raw.length; i++) {
       const w = white();
       a = 0.99765 * a + w * 0.099046;
       b = 0.963 * b + w * 0.2965164;
       c = 0.57 * c + w * 1.0526913;
       if (Math.random() < 45 / rate) {
         drop = Math.random() ** 3 * 0.5;
         decay = Math.exp(-1 / (rate * (0.001 + Math.random() * 0.004)));
       }
       drop *= decay;
       raw[i] = (a + b + c + w * 0.1848) * 0.12 + drop * white();
     }
     const out = raw.slice(0, n);
     for (let i = 0; i < seam; i++) {
       const f = i / seam;
       out[i] = raw[i] * Math.sqrt(f) + raw[n + i] * Math.sqrt(1 - f);
     }
     return out;
   }

   function rumbleChannel(rate: number) {
     const out = new Float32Array(rate * 7);
     let last = 0;
     for (let i = 0; i < out.length; i++) {
       last = (last + 0.02 * white()) / 1.02;
       out[i] = last * 3.5;
     }
     return out;
   }

   export class RainSound {
     onPlaying: (on: boolean) => void = () => {};
     private create: () => AudioContext;
     private ctx: AudioContext | null = null;
     private bus: GainNode | null = null;
     private rain: GainNode | null = null;
     private rumble: AudioBuffer | null = null;
     private wanted = false;
     private playing = false;
     private ducked = false;

     constructor(create: () => AudioContext) {
       this.create = create;
     }

     /** Safe to call again. Until the browser allows sound the context stays suspended and nothing is reported. */
     start() {
       this.wanted = true;
       if (!this.ctx) this.build();
       if (this.ctx!.state === 'running') this.arrive();
       else void this.ctx!.resume().catch(() => {});
     }

     stop() {
       this.wanted = false;
       if (!this.playing) return;
       this.playing = false;
       this.fade(this.bus!, 0, 0.4);
       setTimeout(() => { if (!this.wanted) void this.ctx?.suspend(); }, 450);
       this.onPlaying(false);
     }

     hide() {
       if (this.playing) void this.ctx!.suspend();
     }

     show() {
       if (this.playing) void this.ctx!.resume().catch(() => {});
     }

     duck(on: boolean) {
       this.ducked = on;
       if (this.rain) this.fade(this.rain, on ? WHISPER : RAIN, 0.6);
     }

     /** Two pulses, 0.38 s apart like the flash, then a long low tail. `pan` is -1 (left) to 1 (right). */
     thunder(pan: number) {
       const ctx = this.ctx;
       if (!ctx || !this.playing || this.ducked || ctx.state !== 'running') return false;
       const now = ctx.currentTime;
       const source = ctx.createBufferSource();
       const filter = ctx.createBiquadFilter();
       const gain = ctx.createGain();
       const side = ctx.createStereoPanner();
       source.buffer = this.rumble;
       source.playbackRate.value = 0.8 + Math.random() * 0.3;
       filter.type = 'lowpass';
       filter.frequency.setValueAtTime(480, now);
       filter.frequency.exponentialRampToValueAtTime(70, now + 4.5);
       gain.gain.setValueAtTime(0.0001, now);
       gain.gain.linearRampToValueAtTime(0.55, now + 0.05);
       gain.gain.exponentialRampToValueAtTime(0.2, now + 0.36);
       gain.gain.linearRampToValueAtTime(0.5, now + 0.46);
       gain.gain.exponentialRampToValueAtTime(0.0001, now + 5.4);
       side.pan.value = Math.max(-1, Math.min(1, pan)) * 0.6;
       source.connect(filter).connect(gain).connect(side).connect(this.bus!);
       source.start(now);
       source.stop(now + 5.5);
       source.onended = () => side.disconnect();
       return true;
     }

     private build() {
       const ctx = (this.ctx = this.create());
       this.bus = ctx.createGain();
       this.bus.gain.value = 0;
       this.bus.connect(ctx.destination);
       this.rain = ctx.createGain();
       this.rain.gain.value = this.ducked ? WHISPER : RAIN;
       this.rain.connect(this.bus);

       const loop = ctx.createBuffer(2, Math.floor(ctx.sampleRate * LOOP_SECONDS), ctx.sampleRate);
       for (const side of [0, 1]) loop.getChannelData(side).set(rainChannel(ctx.sampleRate));
       this.rumble = ctx.createBuffer(1, ctx.sampleRate * 7, ctx.sampleRate);
       this.rumble.getChannelData(0).set(rumbleChannel(ctx.sampleRate));

       const source = ctx.createBufferSource();
       source.buffer = loop;
       source.loop = true;
       const high = ctx.createBiquadFilter();
       high.type = 'highpass';
       high.frequency.value = 250;
       const low = ctx.createBiquadFilter();
       low.type = 'lowpass';
       low.frequency.value = 5200;
       source.connect(high).connect(low).connect(this.rain);
       source.start();
       ctx.onstatechange = () => { if (ctx.state === 'running') this.arrive(); };
     }

     private arrive() {
       if (!this.wanted || this.playing) return;
       this.playing = true;
       this.fade(this.bus!, 1, 3.5);
       this.onPlaying(true);
     }

     private fade(node: GainNode, to: number, seconds: number) {
       const now = this.ctx!.currentTime;
       node.gain.cancelScheduledValues(now);
       node.gain.setValueAtTime(node.gain.value, now);
       node.gain.linearRampToValueAtTime(to, now + seconds);
     }
   }
   ```
3. In `scene.ts` add the public field `onStrike: ((pan: number) => void) | null = null;` and, as the
   last line of `thunder()`, `this.onStrike?.((this.strikeX / w) * 2 - 1);`. The flash begins at the
   same clock value, so sound and picture start in the same frame.
4. In `Rain.tsx`, inside the effect after `scene` is created: `const sound = 'AudioContext' in window
   ? new RainSound(() => new AudioContext()) : null;`. When it exists: `sound.onPlaying = setPlaying`;
   `scene.onStrike = (pan) => { sound.thunder(pan); }`. A `wake` listener on window `click` and
   `keydown` (both `{ capture: true }`) returns early if `isPlaying()`, `!soundWanted()`,
   `calm.matches`, or the event target is an `Element` with `closest('[data-sound]')`; otherwise it
   calls `sound.start()`. `onSoundSwitch((on) => (on ? sound.start() : sound.stop()))` and
   `onDuck((on) => sound.duck(on))`. In the visibility handler call `sound.hide()` when
   `document.hidden`, else `sound.show()`, then `run()`. Undo all of it in the cleanup, which also
   calls `sound?.stop()`.
5. Labels: English `soundOn: 'Turn the rain sound on'`, `soundOff: 'Turn the rain sound off'`; French
   `Activer le son de la pluie`, `Couper le son de la pluie`; Arabic `شغّل صوت المطر`,
   `أوقف صوت المطر`. `SoundButton.tsx` takes `t: Pick<Dict['common'], 'soundOn' | 'soundOff'>`, keeps
   `ready` (false until an effect finds `'AudioContext' in window`) and `playing` (from `isPlaying()`
   and `onPlaying`). Not ready: render an empty `<span className="size-9" />`. Ready: a button with
   `data-sound`, `aria-label` and `title` equal to the action (`playing ? t.soundOff : t.soundOn`),
   `aria-pressed={playing}`, the icon `Volume2` when playing and `VolumeX` when not (size 17), the
   class of the search button, and `onClick={() => setSound(!playing)}`. In `Header.tsx` render it
   right after the search button.
6. In `Demo.tsx` add `useEffect(() => { if (!playing) return; duck(true); return () => duck(false); }, [playing]);`
   and import `duck` from `@/components/rain/soundSwitch`.
7. `tests/sound.test.mjs`: load modules with `load` from `./load.mjs`. Build a fake `AudioContext`
   (state `suspended`, `sampleRate` 800, `currentTime` 0; `resume()` returns a promise and changes
   state only when `allowed` is true, then calls `onstatechange`; nodes whose `connect` returns the
   target; params that record calls). Tests: nothing is reported while the browser blocks sound; once
   allowed `onPlaying(true)` fires exactly once even if `start()` is called twice; `thunder` returns
   false before playing and when ducked, true when playing, and its source starts at `currentTime`;
   pan 1 becomes 0.6 and pan 5 also 0.6; `stop()` reports false and fades the bus to 0; and
   `lightning and thunder start in the same frame`: with stubbed `document.createElement` (canvas
   whose 2D context is a `Proxy` returning no-op functions, with `createImageData` returning
   `{ data: new Uint8ClampedArray(w * h * 4) }`) and a stub `Path2D`, call
   `scene.thunder(12, 1000, 800, 750)` and assert `onStrike` was called once, synchronously, with 0.5.

**Do not touch**

- `bolt.ts`, `math.ts`, `sprites.ts`, the drawing code in `scene.ts`, the ghost.

**Verification**

```bash
export PATH=$HOME/.nvm/versions/node/v24.24.0/bin:$PATH ASTRO_TELEMETRY_DISABLED=1
npm run build && npm test
```

Pass when: 0 errors and `fail 0`.

**Line cap and boundaries**

- `sound.ts` about 170 lines, `soundSwitch.ts` about 35. Neither imports anything.

**Context Sync and rollback**

- Sync: Slice 6. Rollback: delete the four new files and restore the edited ones.

## Slice 5 — GhostDesk panel and terminal captures

**Files and symbols**

| Path | Action | Symbols touched |
|---|---|---|
| `scripts/ghostdesk-captures.sh` | create | — |
| `public/img/ghostdesk/panel.webp`, `public/img/ghostdesk/terminal.webp` | create by script | — |
| `src/locales/{en,fr,ar}/ghostdesk.ts` | edit | new key `host` after `modes` |
| `src/views/GhostDesk.tsx` | edit | new `Section` after the modes section |
| `tests/site.test.mjs` | edit | one test |

**Edit instructions**

1. Create `scripts/ghostdesk-captures.sh` (executable). Comment header: name, summary, params,
   effects, example. Params: `$1` GhostDesk checkout (default `../ghostdesk`), `$2` output folder
   (default `public/img/ghostdesk`). `set -euo pipefail`, a `mktemp -d` folder removed on exit. On a
   missing tool or folder print `{"error": "…"}` and exit 1. Steps:
   - Panel: `env -u WAYLAND_DISPLAY -u DISPLAY ghostdesk panel --render-preview "$tmp/panel.png"`.
     This is GhostDesk's own preview mode, which draws the real panel with built-in sample names.
   - Terminal: write `$tmp/qr.c` that includes `cli_qr.h`, defines
     `int tr_tailscale_local_ipv4s(char (*o)[64], int c) { (void)o; (void)c; return 0; }` and calls
     `gd_cli_print_terminal_qr("HTTP://192.168.1.42:7444/T/A3K9M7", "http://192.168.1.42:7444/T/A3K9M7", "A3K9M7")`.
     Compile with `gcc -I"$gd/linux/src" -I"$gd/shared" "$tmp/qr.c" "$gd/linux/src/cli_qr.c"
     "$gd/shared/MiniQr.c" "$gd/linux/src/tr_json.c" -lm -o "$tmp/qr"`. Put its output in an HTML
     page: background `#111113`, text `#E4E4E7`, `font: 22px/1 "JetBrains Mono", "Noto Sans Mono",
     monospace`, padding 48px, a first line `$ ghostdesk qr` in `#8FB2F2`; the lines made only of
     spaces and `█▀▄` are wrapped in a `span` with black text on `#F4F4F5` so the code scans.
     Capture with `google-chrome --headless=new --disable-gpu --hide-scrollbars
     --user-data-dir="$tmp/chrome" --window-size=920,980 --screenshot="$tmp/terminal.png"`.
   - Convert both with `ffmpeg -y -loglevel error -i in.png -c:v libwebp -quality 88 out.webp`.
   - Print `{"panel": "WxH", "terminal": "WxH"}` using `ffprobe`.
2. Run it. Open both images with the Read tool. They must show only `192.168.1.x` addresses, the code
   `A3K9M7` and the sample device names; a version of 1.7.x or later is fine. Anything else is
   `fail: deviation`. If the terminal text is cut, change only `--window-size`.
3. Add to each `ghostdesk.ts`:

   ```ts
   // en
   host: {
     title: 'On the computer you leave behind',
     lead: 'A small panel looks after sharing. If you prefer the command line, everything works from there too.',
     panel: { name: 'The panel', body: 'See who is connected, copy the link, let a phone scan the code, and accept files from nearby devices.' },
     terminal: { name: 'The terminal', body: 'One command prints the code to scan. It works over SSH, so a server without a screen can do it too.' },
     note: 'Drawn by the real program with sample devices, addresses and codes.',
   },
   // fr
   host: {
     title: 'Sur l’ordinateur que vous quittez',
     lead: 'Un petit panneau s’occupe du partage. Si vous préférez la ligne de commande, tout marche aussi de là.',
     panel: { name: 'Le panneau', body: 'Voyez qui est connecté, copiez le lien, faites scanner le code par un téléphone et acceptez les fichiers des appareils proches.' },
     terminal: { name: 'Le terminal', body: 'Une commande affiche le code à scanner. Elle marche par SSH, donc même un serveur sans écran peut le faire.' },
     note: 'Images produites par le vrai programme, avec des appareils, adresses et codes d’exemple.',
   },
   // ar
   host: {
     title: 'على الحاسوب الذي تتركه',
     lead: 'لوحة صغيرة تهتم بالمشاركة. وإن كنت تفضل سطر الأوامر فكل شيء يعمل منه أيضًا.',
     panel: { name: 'اللوحة', body: 'اعرف من المتصل، وانسخ الرابط، ودع الهاتف يمسح الرمز، واقبل الملفات من الأجهزة القريبة.' },
     terminal: { name: 'الطرفية', body: 'أمر واحد يعرض الرمز لمسحه. يعمل عبر SSH، فيستطيع ذلك حتى خادم بلا شاشة.' },
     note: 'رسمها البرنامج الحقيقي بأجهزة وعناوين ورموز للعرض فقط.',
   },
   ```
4. In `GhostDesk.tsx` add after the modes `Section`:
   `<Section title={t.host.title} lead={t.host.lead}>` holding a two-column grid of
   two `card` articles built like the phone cards (title, body, then the image with
   `className="mx-auto mt-8 h-auto w-full max-w-[400px] rounded-card border border-line"`, card
   padding `p-6 md:p-8`), then `<p className="mt-4 text-sm text-label">{t.host.note}</p>`. Set each
   image's `width` and `height` to the numbers the script printed, `alt` to the item's name,
   `loading="lazy"`.
5. Test `GhostDesk shows the panel and the terminal`: `projects/ghostdesk`, `fr/…` and `ar/…` contain
   both image paths.

**Do not touch**

- Anything in the GhostDesk repository. The running `ghostdesk` processes: never stop or restart them.

**Verification**

```bash
export PATH=$HOME/.nvm/versions/node/v24.24.0/bin:$PATH ASTRO_TELEMETRY_DISABLED=1
npm run build && npm test && ls -la public/img/ghostdesk/panel.webp public/img/ghostdesk/terminal.webp
```

Pass when: 0 errors, `fail 0`, and both files exist and are under 200 KB each.

**Line cap and boundaries**

- `ghostdesk-captures.sh` about 60 lines, `GhostDesk.tsx` about 75.

**Context Sync and rollback**

- Sync: Slice 6. Rollback: delete the script and two images, restore the edited files.

## Slice 6 — Docs, version and share images

**Files and symbols**

| Path | Action | Symbols / sections touched |
|---|---|---|
| `package.json`, `package-lock.json` | edit by npm | version |
| `README.md` | edit | `## The rain and the ghost`, `## Run it` |
| `src/CONTEXT.md` | edit | interfaces, data, gotchas |
| `icm/_rules/11-stack-adapters.md` | edit | commands, forbidden UI patterns |
| `icm/_rules/10-i18n-and-accessibility.md` | edit | project specifics |
| `icm/docs/features.md` | edit | table and details |
| `icm/docs/history.md` | edit | one row |
| `public/img/og/{home,ghostdesk,bookreader}.png` | regenerate | — |

**Edit instructions**

1. `npm version 2.1.0 --no-git-tag-version`.
2. `README.md`: replace the sentences about the ghost button ("The ghost button in the header sends it
   away, and the site remembers.") with nothing, and add after the rain paragraph: "Click anywhere and
   you hear it too. The rain and thunder are made from noise in the browser, and each rumble starts
   with its flash. The speaker button turns the sound off." In the command table add
   `scripts/ghostdesk-captures.sh`, "Redraws the GhostDesk panel and terminal images. Needs GhostDesk,
   its source, gcc, ffmpeg and Chrome".
3. `src/CONTEXT.md`: next to `ghost:thunder` add the events `sound:switch`, `sound:playing`,
   `sound:duck`; add that `data-clear` marks things the ghost keeps off; storage keys become `sound`
   (`off` when muted) and `ghost-met`; add that `RainSound` starts only after a click or key press
   because browsers require it, and that the English CV must equal `tests/fixtures/cv-source.json`.
   Keep the file under 80 lines.
4. Rule 11: in `Forbidden UI patterns` append "Exception: the family name, headings and dots of the CV
   use its accent". Add a command row for the capture script. Rule 10: add "The sidebar opens from the
   left, and from the right in Arabic, always on the side of its button."
5. `features.md`: remove "header switch" from the ghost row and the switch sentence from its limits;
   say that on small screens it moves along the free edges and beside the text; add rows for Rain
   sound (`src/components/rain/sound.ts`), Sidebar (`src/components/site/Sidebar.tsx`), WhatsApp
   button (`src/components/site/Header.tsx`) and Home photo (`src/components/ui/Portrait.tsx`).
   `history.md`: add
   `| 2026-12-25 | v2.1.0: original CV text and look, sidebar, WhatsApp button, rain and thunder sound, home photo, GhostDesk panel captures | src/, scripts/, tests/ |`
   above the older row.
6. Share images: `npm run build`, start `npx astro preview --port 4331` in the background, and for
   `/`, `/projects/ghostdesk/`, `/projects/bookreader/` capture 1200×630 with
   `google-chrome --headless=new --disable-gpu --hide-scrollbars --force-prefers-reduced-motion
   --virtual-time-budget=9000 --user-data-dir=<new mktemp folder> --window-size=1200,630
   --screenshot=<public/img/og file>`. Reduced motion places the ghost at rest in the corner. Stop
   only the preview you started. Look at the three images with the Read tool: header, headline and
   ghost visible.

**Do not touch**

- `icm/_archive/`, `icm/docs/github/`, source files.

**Verification**

```bash
export PATH=$HOME/.nvm/versions/node/v24.24.0/bin:$PATH ASTRO_TELEMETRY_DISABLED=1
npm run build && npm test
python3 -I icm/_tools/links.py && python3 -I icm/_tools/check_caps.py --ext .astro && python3 -I icm/_tools/check_icm.py
```

Pass when: 0 errors, `fail 0`, and the three ICM scripts exit 0.

**Line cap and boundaries**

- `src/CONTEXT.md` under 80 lines, `_rules` files under 200.

**Context Sync and rollback**

- This slice is the Context Sync. Rollback: restore the listed files.

## Final gated step (irreversible — fresh explicit approval required)

- [ ] Merge `polish-cv-nav-sound` into `main` and push. The push publishes the site
  (`icm/_rules/11-stack-adapters.md`, Push policy), so Faycal confirms it first.

## Risks

- Longer French text may push the PDF to two pages; Slice 1 names the only allowed adjustment.
- Sound taste cannot be tested; the volume constants are `RAIN` and the two peaks in `thunder()`.
- Older browsers without `@starting-style` open the sidebar without the slide, still usable.
