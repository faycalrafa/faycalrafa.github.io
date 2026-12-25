import { ChevronRight } from 'lucide-react';

interface Props { name: string; logo: string; line: string; years: string; url: string }

export const ProjectRow = ({ name, logo, line, years, url }: Props) => (
  <a href={url} className="group flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-active md:px-5">
    <img src={logo} alt="" width="32" height="32" loading="lazy" className="size-8 shrink-0 rounded-[7px] bg-chrome object-contain" />
    <span className="min-w-0 flex-1 md:flex md:items-baseline md:gap-4">
      <span className="block shrink-0 font-medium text-bright md:w-32">{name}</span>
      <span className="block text-sm text-muted md:text-[15px]">{line}</span>
    </span>
    <span className="ltr hidden shrink-0 text-sm text-label sm:block">{years}</span>
    <ChevronRight size={16} className="flip shrink-0 text-label group-hover:text-ink" />
  </a>
);
