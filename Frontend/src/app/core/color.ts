export function hslToHex(h: number, s: number, l: number) {
  h = ((h % 360) + 360) % 360;
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const to = (x: number) =>
    Math.round(x * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${to(f(0))}${to(f(8))}${to(f(4))}`;
}

export function hexToRgb(hex: string): [number, number, number] {
  const v = hex.replace('#', '');
  const n = parseInt(v.length === 3 ? v.replace(/./g, (c) => c + c) : v, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function luminance(hex: string) {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const x = c / 255;
    return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

/** Texto legible (negro o blanco) sobre un color. */
export function readableOn(hex: string) {
  const dark = contrast(hex, '#111111');
  const light = contrast(hex, '#ffffff');
  if (Math.max(dark, light) >= 4.5) return dark > light ? '#111111' : '#ffffff';
  // Tonos medios (como el arcilla #d4502a): solo el negro puro llega a 4.5:1
  return contrast(hex, '#000000') > light ? '#000000' : '#ffffff';
}

export type Harmony = 'analoga' | 'complementaria' | 'triada' | 'monocroma';

const rand = (min: number, max: number) => min + Math.random() * (max - min);

/** Genera 5 colores ordenados de oscuro a claro según la armonía. */
export function generatePalette(mode: Harmony): string[] {
  const h = rand(0, 360);
  const hues: Record<Harmony, number[]> = {
    analoga: [h - 32, h - 16, h, h + 16, h + 32],
    complementaria: [h, h, h + 180, h + 180, h + 10],
    triada: [h, h + 120, h, h + 240, h + 120],
    monocroma: [h, h, h, h, h],
  };
  const light = [16, 34, 52, 72, 92].map((l) => l + rand(-4, 4));
  const sat = mode === 'monocroma' ? [40, 50, 58, 50, 36] : [42, 62, 70, 58, 40];
  return hues[mode].map((hue, i) => hslToHex(hue, sat[i] + rand(-8, 8), light[i]));
}
