/** Faycal's photo in the teardrop shape of the CV. */
export const Portrait = ({ alt, className = '' }: { alt: string; className?: string }) => (
  <img src="/img/faycal.webp" alt={alt} width="360" height="360" fetchPriority="high" className={`teardrop shrink-0 ${className}`} data-clear />
);
