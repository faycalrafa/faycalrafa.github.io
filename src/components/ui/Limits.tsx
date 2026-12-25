export const Limits = ({ t }: { t: { title: string; items: string[] } }) => (
  <section className="wrap pt-24 md:pt-32" data-say="limits">
    <div className="grid gap-x-16 gap-y-6 md:grid-cols-[1fr_2fr]">
      <h2 className="text-[26px] md:text-[30px]">{t.title}</h2>
      <ul className="divide-y divide-line border-y border-line">{t.items.map((i) => <li key={i} className="py-4 text-muted">{i}</li>)}</ul>
    </div>
  </section>
);
