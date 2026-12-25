import type { ReactNode } from 'react';

interface Props { title: string; lead?: string; say?: string; id?: string; children: ReactNode; className?: string }

export function Section({ title, lead, say, id, children, className = '' }: Props) {
  return (
    <section id={id} data-say={say} className={`wrap pt-24 md:pt-32 ${className}`}>
      <h2 className="text-[26px] md:text-[34px]">{title}</h2>
      {lead && <p className="mt-3 max-w-[60ch] text-base text-muted md:text-[17px]" data-read>{lead}</p>}
      <div className="mt-9 md:mt-11">{children}</div>
    </section>
  );
}

export const Phone = ({ src, alt, w = 540, h = 1200, className = '', eager = false }: { src: string; alt: string; w?: number; h?: number; className?: string; eager?: boolean }) => (
  <div className={`phone ${className}`}><img src={src} alt={alt} width={w} height={h} loading={eager ? 'eager' : 'lazy'} decoding="async" /></div>
);
