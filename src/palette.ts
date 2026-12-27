import { distance, parseHex, type Rgb } from './color.ts';
import { type ColorName, COLORS } from './names.ts';

const NAMES = Object.keys(COLORS) as ColorName[];

/** Whether the palette has a color of this name. */
export const isColorName = (text: string): text is ColorName => Object.hasOwn(COLORS, text);

/** The color of this name as `#rrggbb`, or null when the palette has none. */
export function hexOf(name: string): string | null {
  return isColorName(name) ? COLORS[name] : null;
}

/** The names of the families, such as `blue`, in the order of the table. */
export function families(): string[] {
  return [...new Set(NAMES.map((name) => name.slice(0, name.lastIndexOf('-'))))];
}

/** The names of one family from the lightest to the darkest; empty when there is no such family. */
export function shades(family: string): ColorName[] {
  return NAMES.filter((name) => name.slice(0, name.lastIndexOf('-')) === family);
}

/** The palette's color that looks most like this one. When two are as close, the one that comes first in the table. */
export function nearest(color: Rgb): ColorName {
  let best = NAMES[0];
  let least = Number.POSITIVE_INFINITY;
  for (const name of NAMES) {
    const away = distance(color, parseHex(COLORS[name]));
    if (away < least) [best, least] = [name, away];
  }
  return best;
}
