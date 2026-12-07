// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Dibujo de la figura sobre Canvas 2D. Las formas son datos (js/figure/*):
 * aquí solo se traducen a trazos y rellenos con la paleta del atlas.
 */
import { TONES, BACKDROP } from "./figure/palette.js";
import { BODY_D, shapesFor } from "./figure/index.js";

let bodyPath = null;

function pathOf(shape) {
  if (!shape.p2d) shape.p2d = new Path2D(shape.d);
  return shape.p2d;
}

/** Silueta corporal de referencia (no interactiva). */
export function drawBackdrop(ctx, dark) {
  if (!bodyPath) bodyPath = new Path2D(BODY_D);
  const c = dark ? BACKDROP.dark : BACKDROP.light;
  ctx.save();
  ctx.fillStyle = c.fill;
  ctx.strokeStyle = c.stroke;
  ctx.lineWidth = 1.1;
  ctx.lineJoin = "round";
  ctx.fill(bodyPath);
  ctx.stroke(bodyPath);
  ctx.restore();
}

/** Dibuja todas las formas de una estructura en la vista indicada. */
export function drawStructure(ctx, id, view, { dark = true, alpha = 1 } = {}) {
  for (const shape of shapesFor(id, view)) {
    const tone = TONES[shape.tone] || TONES.bone;
    const p = pathOf(shape);
    ctx.save();
    ctx.globalAlpha *= alpha * (shape.alpha ?? 1);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    if (shape.kind === "fill") {
      if (shape.detail) {
        ctx.fillStyle = tone.fill;
        ctx.fill(p);
      } else {
        const b = shape.bbox;
        if (shape.shade !== false && b.x1 - b.x0 > 1 && b.y1 - b.y0 > 1) {
          const g = ctx.createLinearGradient(b.x0, b.y0, b.x1, b.y1);
          g.addColorStop(0, tone.hi);
          g.addColorStop(1, tone.fill);
          ctx.fillStyle = g;
        } else {
          ctx.fillStyle = tone.fill;
        }
        ctx.fill(p);
        ctx.strokeStyle = tone.stroke;
        ctx.lineWidth = 0.7;
        ctx.stroke(p);
      }
    } else if (shape.detail) {
      ctx.strokeStyle = tone.stroke;
      ctx.globalAlpha *= 0.7;
      ctx.lineWidth = shape.w;
      ctx.stroke(p);
    } else {
      const w = shape.w;
      if (shape.casing !== false || !dark) {
        ctx.strokeStyle = tone.stroke;
        ctx.lineWidth = w + 1.1;
        ctx.stroke(p);
      }
      ctx.strokeStyle = tone.fill;
      ctx.lineWidth = w;
      ctx.stroke(p);
    }
    ctx.restore();
  }
}

/** Resalte de una estructura (hover / selección) con halo teal. */
export function drawHighlight(ctx, id, view, { dark = true, scale = 1 } = {}) {
  const halo = dark ? "#2dd4bf" : "#0284c7";
  for (const shape of shapesFor(id, view)) {
    if (!shape.hittable) continue;
    const p = pathOf(shape);
    ctx.save();
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.shadowColor = halo;
    ctx.shadowBlur = 10;
    ctx.strokeStyle = halo;
    if (shape.kind === "fill") {
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = halo;
      ctx.fill(p);
      ctx.globalAlpha = 0.95;
      ctx.lineWidth = 1.6 / scale;
      ctx.stroke(p);
    } else {
      ctx.globalAlpha = 0.9;
      ctx.lineWidth = shape.w + 2.2 / scale;
      ctx.stroke(p);
    }
    ctx.restore();
  }
}
