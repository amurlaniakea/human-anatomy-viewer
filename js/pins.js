// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Disposición de los pins: etiquetas en dos columnas laterales fuera del cuerpo,
 * ordenadas por altura y separadas, unidas a su estructura por una línea guía.
 * Evita que 36 etiquetas se amontonen encima de la figura.
 */
export const PIN_COLUMN_X = 112;
export const PIN_GAP = 18;
const Y_MIN = -214;
const Y_MAX = 214;

/**
 * @param {{id: string, ax: number, ay: number, alt?: {ax: number, ay: number}}[]} items
 *   anclajes en coordenadas del mundo; `alt` es el anclaje en el lado opuesto de
 *   una estructura bilateral (permite equilibrar las dos columnas).
 * @returns {Map<string, {side: "L"|"R", ax: number, ay: number, lx: number, ly: number}>}
 */
export function layoutPins(items, { gap = PIN_GAP, columnX = PIN_COLUMN_X } = {}) {
  const left = [], right = [], mid = [];
  for (const it of items) (it.ax < -5 ? left : it.ax > 5 ? right : mid).push(it);
  mid.sort((a, b) => a.ay - b.ay);
  for (const it of mid) (left.length <= right.length ? left : right).push(it);

  // Equilibrio: las estructuras bilaterales del lado más cargado pasan al otro lado
  const flip = (from, to) => {
    const cand = from.filter((it) => it.alt).sort((a, b) => Math.abs(a.ax) - Math.abs(b.ax));
    if (!cand.length) return false;
    const it = cand[0];
    from.splice(from.indexOf(it), 1);
    to.push({ id: it.id, ax: it.alt.ax, ay: it.alt.ay });
    return true;
  };
  while (right.length - left.length > 1 && flip(right, left));
  while (left.length - right.length > 1 && flip(left, right));

  const out = new Map();
  const place = (list, side) => {
    list.sort((a, b) => a.ay - b.ay || a.id.localeCompare(b.id));
    const ys = list.map((it) => Math.max(Y_MIN, Math.min(Y_MAX, it.ay)));
    for (let i = 1; i < ys.length; i++) ys[i] = Math.max(ys[i], ys[i - 1] + gap);
    if (ys.length && ys[ys.length - 1] > Y_MAX) {
      ys[ys.length - 1] = Y_MAX;
      for (let i = ys.length - 2; i >= 0; i--) ys[i] = Math.min(ys[i], ys[i + 1] - gap);
    }
    list.forEach((it, i) => out.set(it.id, { side, ax: it.ax, ay: it.ay, lx: side === "L" ? -columnX : columnX, ly: ys[i] }));
  };
  place(left, "L");
  place(right, "R");
  return out;
}
