// Skein palette engine: generates a full light + dark token set from a hue,
// nudging every colour until its text pairing passes WCAG AA.

export type SkeinTokenName =
  | 'bg' | 'surface' | 'sunk' | 'line' | 'ink' | 'mute'
  | 'pri' | 'pri-ink' | 'pri-soft' | 'gold' | 'sea' | 'rose';

export type SkeinTokens = Record<SkeinTokenName, string>;

export interface SkeinPalette {
  name: string;
  light: SkeinTokens;
  dark: SkeinTokens;
}

export function hsl(h: number, s: number, l: number): string {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return '#' + [f(0), f(8), f(4)].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('');
}

export function luminance(hex: string): number {
  const c = [1, 3, 5]
    .map((i) => parseInt(hex.substr(i, 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

/** WCAG contrast ratio between two hex colours. */
export function contrast(a: string, b: string): number {
  const x = luminance(a);
  const y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

function fit(h: number, s: number, bg: string, min: number, dir: number, l: number): string {
  let x = hsl(h, s, l);
  while (contrast(x, bg) < min && l > 4 && l < 97) {
    l += dir * 2;
    x = hsl(h, s, l);
  }
  return x;
}

const ADJ = ['Dusk', 'Tide', 'Moss', 'Ember', 'Frost', 'Plum', 'Saffron', 'Lagoon', 'Velvet', 'Meadow'];
const NOUN = ['Moth', 'Kite', 'Otter', 'Lantern', 'Finch', 'Harbor', 'Orchard', 'Heron', 'Quilt', 'Comet'];
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

/**
 * Build a palette around a primary hue. `jitter` sets the hues for
 * sea (federated), rose (danger) and gold (highlight).
 */
export function generatePalette(h: number, jitter: [number, number, number] = [162, 350, 40], name = 'Ultramarine'): SkeinPalette {
  const [sh, rh, gh] = jitter;
  const soft = hsl(h, 100, 93);
  const sunk = hsl(h, 28, 90);
  const db = hsl(h, 45, 9);
  const dk = hsl(h, 35, 19);
  const dsoft = hsl(h, 50, 25);
  return {
    name,
    light: {
      bg: hsl(h, 30, 95), surface: '#ffffff', sunk, line: hsl(h, 24, 84), ink: hsl(h, 45, 12),
      mute: fit(h, 18, sunk, 4.6, -1, 45), pri: fit(h, 80, soft, 4.6, -1, 58), 'pri-ink': '#ffffff', 'pri-soft': soft,
      gold: hsl(gh, 100, 60), sea: fit(sh, 80, '#ffffff', 5.2, -1, 40), rose: fit(rh, 80, '#ffffff', 4.8, -1, 55),
    },
    dark: {
      bg: db, surface: hsl(h, 35, 14), sunk: dk, line: hsl(h, 30, 27), ink: hsl(h, 60, 95),
      mute: fit(h, 25, dk, 4.6, 1, 60), pri: fit(h, 100, dsoft, 4.6, 1, 62), 'pri-ink': db, 'pri-soft': dsoft,
      gold: hsl(gh, 100, 60), sea: fit(sh, 70, dk, 4.6, 1, 50), rose: fit(rh, 90, dk, 4.6, 1, 62),
    },
  };
}

/** A random, contrast-safe palette with a whimsical name. */
export function randomPalette(): SkeinPalette {
  const h = Math.random() * 360;
  return generatePalette(
    h,
    [150 + Math.random() * 30, 342 + Math.random() * 16, 34 + Math.random() * 14],
    `${pick(ADJ)} ${pick(NOUN)}`,
  );
}

export const DEFAULT_PALETTE = generatePalette(242, [162, 350, 40], 'Ultramarine');

/**
 * The text/background pairs Skein checks, with the ratio each one needs.
 * A [light, dark] tuple means the foreground token differs per mode.
 */
export const CONTRAST_PAIRS: Array<[label: string, fg: SkeinTokenName | [SkeinTokenName, SkeinTokenName], bg: SkeinTokenName, min: number]> = [
  ['Body text on surface', 'ink', 'surface', 4.5],
  ['Body text on page', 'ink', 'bg', 4.5],
  ['Secondary text on surface', 'mute', 'surface', 4.5],
  ['Secondary text on wells and badges', 'mute', 'sunk', 4.5],
  ['Accent text and links', 'pri', 'surface', 4.5],
  ['Primary button label', 'pri-ink', 'pri', 4.5],
  ['Soft button and badge text', 'pri', 'pri-soft', 4.5],
  ['Danger button and count label', 'pri-ink', 'rose', 4.5],
  ['Rose text', 'rose', 'surface', 4.5],
  ['Federated text', 'sea', 'surface', 4.5],
  // Gold is a light fill in both modes, so text on it is always dark: ink in light, bg in dark.
  ['Text on highlight fill', ['ink', 'bg'], 'gold', 4.5],
  ['Input borders and switch track', 'mute', 'surface', 3],
  ['Focus ring and selected tab', 'pri', 'surface', 3],
];

export interface ContrastRow {
  label: string;
  min: number;
  light: number;
  dark: number;
}

export function auditPalette(p: SkeinPalette): { rows: ContrastRow[]; pass: number; total: number; lowest: number } {
  let pass = 0;
  let total = 0;
  let lowest = 99;
  const rows = CONTRAST_PAIRS.map(([label, fg, b, min]) => {
    const [la, da] = Array.isArray(fg) ? fg : [fg, fg];
    const light = contrast(p.light[la], p.light[b]);
    const dark = contrast(p.dark[da], p.dark[b]);
    for (const r of [light, dark]) {
      total++;
      if (r >= min) pass++;
      lowest = Math.min(lowest, r);
    }
    return { label, min, light, dark };
  });
  return { rows, pass, total, lowest };
}

export const TOKEN_ROLES: Record<SkeinTokenName, string> = {
  bg: 'Page background',
  surface: 'Cards, inputs',
  sunk: 'Wells, badges',
  line: 'Dividers, decoration',
  ink: 'Body text',
  mute: 'Secondary text, control borders',
  pri: 'Actions, links, selection',
  'pri-ink': 'Text on pri and rose fills',
  'pri-soft': 'Soft buttons, badges',
  gold: 'Highlights, never text',
  sea: 'Federated, verified',
  rose: 'Likes, danger',
};

export function tokensToStyle(t: SkeinTokens): Record<string, string> {
  return Object.fromEntries(Object.entries(t).map(([k, v]) => [`--${k}`, v]));
}
