/** Pure geometry for finding room on the page. All values are viewport pixels. */
export interface Box { left: number; top: number; right: number; bottom: number }
export interface Spot { x: number; y: number }

export const around = ({ x, y }: Spot, halfW: number, halfH = halfW): Box => ({ left: x - halfW, top: y - halfH, right: x + halfW, bottom: y + halfH });
export const overlaps = (a: Box, b: Box) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

/** The first spot whose surroundings touch no obstacle, or null. */
export const firstFree = (spots: Spot[], obstacles: Box[], half: number): Spot | null =>
  spots.find((s) => !obstacles.some((o) => overlaps(around(s, half), o))) ?? null;
