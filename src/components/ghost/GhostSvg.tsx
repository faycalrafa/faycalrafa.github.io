import type { Ref } from 'react';

export interface GhostParts { body: SVGPathElement | null; clip: SVGPathElement | null; pupils: SVGGElement | null }

/** The GhostDesk icon outline, with a hem that can ripple. `t` in seconds, `wave` in icon units. */
export function bodyPath(t: number, wave: number) {
  const y = (x: number, base: number) => (base + Math.sin(t * 4.2 + x * 0.2) * wave).toFixed(2);
  return (
    `M32 5C18.75 5 8 15.75 8 29V${y(8, 54.2)}C8 ${y(8, 57.05)} 11.12 ${y(11, 58.8)} 13.55 ${y(13.5, 57.32)}` +
    `L19.1 ${y(19, 53.92)}C20.88 ${y(21, 52.83)} 23.12 ${y(23, 52.83)} 24.9 ${y(25, 53.92)}` +
    `L29.1 ${y(29, 56.5)}C30.88 ${y(31, 57.59)} 33.12 ${y(33, 57.59)} 34.9 ${y(35, 56.5)}` +
    `L39.1 ${y(39, 53.92)}C40.88 ${y(41, 52.83)} 43.12 ${y(43, 52.83)} 44.9 ${y(45, 53.92)}` +
    `L50.45 ${y(50.5, 57.32)}C52.88 ${y(53, 58.8)} 56 ${y(56, 57.05)} 56 ${y(56, 54.2)}V29C56 15.75 45.25 5 32 5Z`
  );
}

interface Props { bodyRef: Ref<SVGPathElement>; pupilsRef: Ref<SVGGElement> }

/** Every face is drawn once; `data-mood` on the parent decides which parts show (see ghost.css). */
export function GhostSvg({ bodyRef, pupilsRef }: Props) {
  return (
    <svg viewBox="0 0 64 64" className="ghost-svg" aria-hidden="true">
      <defs>
        <linearGradient id="gc-main" x1="8" y1="6" x2="54" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#38BDF8" /><stop offset="0.55" stopColor="#0284C7" /><stop offset="1" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="gc-facet" x1="20" y1="6" x2="56" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7DD3FC" /><stop offset="1" stopColor="#2563EB" />
        </linearGradient>
        <clipPath id="gc-clip"><path ref={bodyRef} d={bodyPath(0, 0)} /></clipPath>
      </defs>

      <g className="g-umbrella">
        <path d="M36 -20V8" stroke="#E4E4E7" strokeWidth="2" strokeLinecap="round" />
        <path d="M4 -8C6 -25 22 -31 36 -31S66 -25 68 -8C63 -12 57 -12 52 -8C47 -12 41 -12 36 -8C31 -12 25 -12 20 -8C15 -12 9 -12 4 -8Z" fill="#F4F4F5" />
        <path d="M20 -8C22 -20 28 -28 36 -31C44 -28 50 -20 52 -8" fill="none" stroke="#111113" strokeOpacity="0.25" strokeWidth="1.2" />
      </g>

      <g className="g-arm g-arm-l"><ellipse cx="6.5" cy="36" rx="5" ry="3.6" fill="#1E8FD0" /></g>
      <g className="g-arm g-arm-r"><ellipse cx="57.5" cy="36" rx="5" ry="3.6" fill="#2563EB" /></g>

      <g clipPath="url(#gc-clip)">
        <rect width="64" height="64" fill="url(#gc-main)" />
        <polygon points="12,0 64,0 64,52" fill="url(#gc-facet)" opacity="0.58" />
        <polygon points="0,34 40,64 0,64" fill="#1E3A8A" opacity="0.34" />
      </g>

      <g className="g-cheeks" fill="#F9A8D4"><ellipse cx="16" cy="41" rx="3.6" ry="2" /><ellipse cx="48" cy="41" rx="3.6" ry="2" /></g>

      <g className="g-eyes">
        <rect x="17" y="23.5" width="11" height="15" rx="5.5" fill="#0F1626" />
        <rect x="36" y="23.5" width="11" height="15" rx="5.5" fill="#0F1626" />
        <g ref={pupilsRef} fill="#fff"><circle cx="22.5" cy="31" r="2.3" /><circle cx="41.5" cy="31" r="2.3" /></g>
      </g>
      <g className="g-happy" fill="none" stroke="#0F1626" strokeWidth="3" strokeLinecap="round">
        <path d="M17.5 33C19 28 26 28 27.5 33" /><path d="M36.5 33C38 28 45 28 46.5 33" />
      </g>
      <g className="g-closed" fill="none" stroke="#0F1626" strokeWidth="2.6" strokeLinecap="round">
        <path d="M17.5 32C20 35 25 35 27.5 32" /><path d="M36.5 32C39 35 44 35 46.5 32" />
      </g>
      <g className="g-glasses" fill="rgb(255 255 255 / 0.12)" stroke="#F4F4F5" strokeWidth="1.8">
        <circle cx="22.5" cy="31" r="9" /><circle cx="41.5" cy="31" r="9" /><path d="M31 30.5C31.6 29.6 32.4 29.6 33 30.5" fill="none" />
      </g>
      <path className="g-smile" d="M29.5 41.5C30.5 43.6 33.5 43.6 34.5 41.5" fill="none" stroke="#0F1626" strokeWidth="2" strokeLinecap="round" />
      <ellipse className="g-mouth" cx="32" cy="45" rx="4.6" ry="5.6" fill="#0F1626" />

      <g className="g-zzz" fill="#E4E4E7" fontFamily="var(--font-mono)" fontWeight="700">
        <text x="50" y="8" fontSize="11">z</text><text x="58" y="-2" fontSize="9">z</text>
      </g>
      <g className="g-puffs" fill="#93C5FD">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <circle key={a} cx="32" cy="32" r="4" style={{ ['--a' as string]: `${a}deg` }} />
        ))}
      </g>
    </svg>
  );
}
