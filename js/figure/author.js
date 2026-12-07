// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Constructores de formas del atlas. Una forma es un path SVG (`d`) con un
 * tono y un tipo: `fill` (superficie cerrada) o `line` (trazo: vasos, nervios,
 * costillas…). Las formas `detail` son decoración sin picking. `view` limita la
 * forma a la vista "front" o "back" (sin él, aparece en ambas).
 */
import { spline, tube, ellipse, sx, halfClosed } from "./geom.js";

export const fill = (d, tone, o = {}) => ({ kind: "fill", d, tone, ...o });
export const line = (d, tone, w = 1.6, o = {}) => ({ kind: "line", d, tone, w, ...o });
export const detail = (d, tone, w = 0.7, o = {}) => ({ kind: "line", d, tone, w, detail: true, ...o });
export const holeFill = (d, o = {}) => ({ kind: "fill", d, tone: "cavity", detail: true, shade: false, ...o });

export const blob = (pts, tone, o = {}) => fill(spline(pts, { closed: true }), tone, o);
export const path = (pts, tone, w, o = {}) => line(spline(pts), tone, w, o);
export const trace = (pts, tone, w = 0.7, o = {}) => detail(spline(pts), tone, w, o);
export const bar = (axis, widths, tone, o = {}) => fill(tube(axis, widths), tone, o);
export const disc = (cx, cy, rx, ry, tone, o = {}) => fill(ellipse(cx, cy, rx, ry, o.rot || 0), tone, o);
export const symBlob = (rightHalf, tone, o = {}) => fill(spline(halfClosed(rightHalf), { closed: true }), tone, o);

/** Aplica `make(s)` a ambos lados (s = +1 derecha de la imagen, −1 izquierda). */
export const both = (make) => [...make(1), ...make(-1)];
export { sx, ellipse, tube, spline, halfClosed };
