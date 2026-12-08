import { Easing, interpolate } from "remotion";

export const CLAMP = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

export const EASE = Easing.bezier(0.2, 0.7, 0.2, 1);

/** 0 → 1 entre los fotogramas a y b */
export const ramp = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { ...CLAMP, easing: EASE });

/** Aparece en `from` y desaparece al llegar a `to` (fundidos de d fotogramas) */
export const ventana = (f: number, from: number, to: number, d = 10) => {
  const entra = ramp(f, from, from + d);
  const sale = to === Infinity ? 1 : 1 - ramp(f, to - d, to);
  return Math.min(entra, sale);
};

/** Curva suave (Catmull-Rom) que pasa por todos los puntos */
export const curvaSuave = (pts: [number, number][]) => {
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2[0]} ${p2[1]}`;
  }
  return d;
};
