// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Registro de la figura: reúne las formas de todas las capas, las prepara para
 * dibujar y para el picking (aplanado, caja, área) y expone consultas por vista.
 */
import { flattenPath, bboxOf, polygonArea, polygonCentroid, pathLength, midpointAlong } from "./geom.js";
import { BODY_D } from "./backdrop.js";
import { SKELETON } from "./skeleton.js";
import { MUSCLES } from "./muscles.js";
import { VESSELS_NERVES } from "./vessels.js";
import { ORGANS } from "./organs.js";
import { SKIN } from "./skin.js";

export const VIEWS = ["front", "back"];
export { BODY_D };

const DEFS = { ...SKELETON, ...ORGANS, ...VESSELS_NERVES, ...MUSCLES, ...SKIN };

function prepare(shape) {
  const subs = flattenPath(shape.d);
  const hittable = !shape.detail && !shape.nohit;
  let area = 0;
  if (shape.kind === "fill") for (const s of subs) area += polygonArea(s.pts);
  return { ...shape, subs, bbox: bboxOf(subs), area, length: pathLength(subs), hittable, p2d: null };
}

/** id → { z, shapes (preparadas) } */
export const FIGURE = new Map(
  Object.entries(DEFS).map(([id, def]) => [id, { id, z: def.z ?? 0, shapes: def.shapes.map(prepare) }])
);

const inView = (shape, view) => !shape.view || shape.view === view;

export function shapesFor(id, view) {
  const f = FIGURE.get(id);
  return f ? f.shapes.filter((s) => inView(s, view)) : [];
}

export function viewsOf(id) {
  return VIEWS.filter((v) => shapesFor(id, v).some((s) => s.hittable));
}

/** Estructuras visibles en una vista, ordenadas de atrás hacia delante dentro de la capa. */
export function structuresInView(view) {
  return [...FIGURE.values()].filter((f) => f.shapes.some((s) => inView(s, view) && s.hittable)).sort((a, b) => a.z - b.z);
}

/** Vista donde la estructura tiene más formas; `front` ante empate. */
export function primaryView(id) {
  const n = (v) => shapesFor(id, v).filter((s) => s.hittable).length;
  return n("front") >= n("back") ? "front" : "back";
}

const cxOf = (s) => (s.bbox.x0 + s.bbox.x1) / 2;

const sizeOf = (s) => (s.kind === "fill" ? s.area : s.length);

/**
 * ¿Es una estructura par (derecha e izquierda comparables, sin una forma
 * dominante en la línea media)? Así el corazón, con orejuelas a ambos lados y
 * un cuerpo central, no cuenta como bilateral.
 */
export function isBilateral(id, view) {
  const sh = shapesFor(id, view).filter((s) => s.hittable);
  const max = (list) => Math.max(0, ...list.map(sizeOf));
  const maxR = max(sh.filter((s) => cxOf(s) > 6));
  const maxL = max(sh.filter((s) => cxOf(s) < -6));
  const maxMid = max(sh.filter((s) => Math.abs(cxOf(s)) <= 6));
  const lo = Math.min(maxR, maxL);
  return lo > 0 && lo / Math.max(maxR, maxL) >= 0.8 && maxMid < 0.5 * lo;
}

/**
 * Punto de anclaje: centroide del mayor relleno o punto medio del trazo más
 * largo. `side` (+1 / −1) restringe a las formas de ese lado (estructuras bilaterales).
 */
export function anchorOf(id, view, side = 0) {
  let shapes = shapesFor(id, view).filter((s) => s.hittable);
  if (side) {
    const part = shapes.filter((s) => cxOf(s) * side > 0);
    if (part.length) shapes = part;
  }
  const fills = shapes.filter((s) => s.kind === "fill");
  if (fills.length) {
    const big = fills.reduce((a, b) => (b.area > a.area + 1e-6 ? b : a));
    const sub = big.subs.reduce((a, b) => (polygonArea(b.pts) > polygonArea(a.pts) ? b : a));
    return polygonCentroid(sub.pts);
  }
  const lines = shapes.filter((s) => s.kind === "line");
  if (!lines.length) return [0, 0];
  const longest = lines.reduce((a, b) => (b.length > a.length ? b : a));
  return midpointAlong(longest.subs);
}

/** Encuadre de cámara: centro de la caja (mitad derecha + eje) y zoom relativo al ajuste. */
export function focusOf(id) {
  const view = primaryView(id);
  let shapes = shapesFor(id, view).filter((s) => s.hittable);
  const cx = (s) => (s.bbox.x0 + s.bbox.x1) / 2;
  if (shapes.some((s) => cx(s) < -6) && shapes.some((s) => cx(s) > 6)) shapes = shapes.filter((s) => cx(s) > -6);
  const b = shapes.reduce(
    (acc, s) => ({ x0: Math.min(acc.x0, s.bbox.x0), y0: Math.min(acc.y0, s.bbox.y0), x1: Math.max(acc.x1, s.bbox.x1), y1: Math.max(acc.y1, s.bbox.y1) }),
    { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }
  );
  const span = Math.max(b.x1 - b.x0, b.y1 - b.y0, 24);
  const scale = Math.max(1.5, Math.min(5, (0.5 * 440) / span));
  return { x: Math.round((b.x0 + b.x1) / 2), y: Math.round((b.y0 + b.y1) / 2), scale: Math.round(scale * 100) / 100 };
}
