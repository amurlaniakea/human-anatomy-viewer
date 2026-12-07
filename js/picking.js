// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Picking geométrico exacto: se prueba el punto del mundo contra los polígonos
 * (rellenos) y las distancias a los trazos (vasos, nervios, costillas…) de cada
 * estructura de la vista activa. Sustituye al antiguo buffer de colores ocultos:
 * no depende de antialiasing, tiene tolerancia en píxeles y se prueba en Node.
 *
 * Con varias estructuras bajo el cursor gana la más específica: un trazo cercano
 * supera a cualquier relleno, y entre rellenos gana el de menor área.
 */
import { structuresInView, shapesFor } from "./figure/index.js";
import { pointInSubpaths, distToSubpaths } from "./figure/geom.js";

/**
 * @param {number} wx  X del mundo
 * @param {number} wy  Y del mundo
 * @param {"front"|"back"} view
 * @param {{tol?: number, filter?: (id: string) => boolean}} [opts]  tol en unidades del mundo
 * @returns {string|null} id de la estructura
 */
export function pickAt(wx, wy, view, { tol = 2.5, filter = () => true } = {}) {
  let bestId = null;
  let bestScore = Infinity;
  for (const f of structuresInView(view)) {
    if (!filter(f.id)) continue;
    let score = Infinity;
    for (const s of shapesFor(f.id, view)) {
      if (!s.hittable) continue;
      const b = s.bbox;
      const reach = s.w / 2 + tol * (s.hitTol ?? 1);
      const m = s.kind === "line" ? reach : 0;
      if (wx < b.x0 - m || wx > b.x1 + m || wy < b.y0 - m || wy > b.y1 + m) continue;
      if (s.kind === "fill") {
        if (pointInSubpaths(s.subs, wx, wy)) score = Math.min(score, 1 + s.area);
      } else {
        const d = distToSubpaths(s.subs, wx, wy);
        if (d <= reach) score = Math.min(score, d);
      }
    }
    if (score < bestScore) {
      bestScore = score;
      bestId = f.id;
    }
  }
  return bestId;
}
