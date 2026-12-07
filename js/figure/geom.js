// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Geometría 2D sin dependencias: construcción de paths SVG (splines, tubos,
 * elipses), aplanado de paths y pruebas de pertenencia usadas por el picking.
 * Todo es puro (sin DOM ni canvas), por lo que se prueba directamente en Node.
 */

const r2 = (v) => Math.round(v * 100) / 100;
const num = (p) => `${r2(p[0])} ${r2(p[1])}`;

/* ------------------------------------------------------------------ */
/* Construcción de paths                                               */
/* ------------------------------------------------------------------ */

/**
 * Spline Catmull-Rom → path SVG de curvas cúbicas (solo comandos absolutos).
 * Un punto con tercer elemento truthy ([x, y, 1]) es una esquina viva.
 */
export function spline(pts, { closed = false, tension = 0.5 } = {}) {
  const n = pts.length;
  if (n < 2) throw new Error("spline: se necesitan al menos 2 puntos");
  const k = tension / 3;
  const P = (i) => (closed ? pts[((i % n) + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${num(pts[0])}`;
  const segs = closed ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const c1 = p1[2] ? p1 : [p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k];
    const c2 = p2[2] ? p2 : [p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k];
    d += `C${num(c1)} ${num(c2)} ${num(p2)}`;
  }
  return closed ? `${d}Z` : d;
}

/** Muestrea una spline abierta: devuelve `per` puntos por tramo (más el último). */
export function sampleSpline(pts, per = 6) {
  const n = pts.length;
  const k = 0.5 / 3;
  const P = (i) => pts[Math.max(0, Math.min(n - 1, i))];
  const out = [];
  for (let i = 0; i < n - 1; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const c1 = [p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k];
    const c2 = [p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k];
    for (let s = 0; s < per; s++) {
      const t = s / per, u = 1 - t;
      out.push({
        x: u * u * u * p1[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p2[0],
        y: u * u * u * p1[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p2[1],
        seg: i,
        t
      });
    }
  }
  const last = pts[n - 1];
  out.push({ x: last[0], y: last[1], seg: n - 2, t: 1 });
  return out;
}

/** Elipse (con rotación opcional, en radianes) como 4 cúbicas. */
export function ellipse(cx, cy, rx, ry, rot = 0) {
  const k = 0.5522847498;
  const c = Math.cos(rot), s = Math.sin(rot);
  const T = (x, y) => [cx + x * c - y * s, cy + x * s + y * c];
  const seg = (a, b, e) => `C${num(T(...a))} ${num(T(...b))} ${num(T(...e))}`;
  return (
    `M${num(T(rx, 0))}` +
    seg([rx, k * ry], [k * rx, ry], [0, ry]) +
    seg([-k * rx, ry], [-rx, k * ry], [-rx, 0]) +
    seg([-rx, -k * ry], [-k * rx, -ry], [0, -ry]) +
    seg([k * rx, -ry], [rx, -k * ry], [rx, 0]) +
    "Z"
  );
}

/**
 * Contorno cerrado de un "tubo": eje [[x,y],…] con semianchura `widths[i]` en
 * cada punto (interpolación suave). Sirve para huesos largos, músculos
 * fusiformes, vasos y nervios gruesos.
 */
export function tube(axis, widths, { cap = 0.85, per = 5 } = {}) {
  const w = Array.isArray(widths) ? widths : axis.map(() => widths);
  const S = sampleSpline(axis, per);
  const half = S.map((s) => {
    const a = w[s.seg], b = w[Math.min(s.seg + 1, w.length - 1)];
    const e = s.t * s.t * (3 - 2 * s.t);
    return a + (b - a) * e;
  });
  const left = [], right = [];
  for (let i = 0; i < S.length; i++) {
    const a = S[Math.max(0, i - 1)], b = S[Math.min(S.length - 1, i + 1)];
    let tx = b.x - a.x, ty = b.y - a.y;
    const len = Math.hypot(tx, ty) || 1;
    tx /= len; ty /= len;
    left.push([S[i].x - ty * half[i], S[i].y + tx * half[i]]);
    right.push([S[i].x + ty * half[i], S[i].y - tx * half[i]]);
  }
  const first = S[0], last = S[S.length - 1];
  const tf = (a, b) => {
    const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1;
    return [dx / l, dy / l];
  };
  const [ex, ey] = tf(S[S.length - 2], last);
  const [sx, sy] = tf(S[1], first);
  const pts = [
    ...left,
    [last.x + ex * half[half.length - 1] * cap, last.y + ey * half[half.length - 1] * cap],
    ...right.reverse(),
    [first.x + sx * half[0] * cap, first.y + sy * half[0] * cap]
  ];
  return spline(pts, { closed: true });
}

export const mirror = (pts) => pts.map((p) => (p.length > 2 ? [-p[0], p[1], p[2]] : [-p[0], p[1]]));
export const sx = (pts, s) => (s === 1 ? pts : mirror(pts));

/**
 * Contorno cerrado simétrico a partir de su mitad derecha, que debe ir del eje
 * (primer punto, x≈0) al eje (último punto, x≈0).
 */
export function halfClosed(right) {
  return right.concat(mirror(right.slice(1, -1)).reverse());
}

/* ------------------------------------------------------------------ */
/* Aplanado y consultas                                                */
/* ------------------------------------------------------------------ */

/** Aplana un path de comandos absolutos M L H V C Q Z en subpaths de puntos. */
export function flattenPath(d, steps = 10) {
  const tokens = d.match(/-?\d*\.?\d+(?:e[-+]?\d+)?|[A-Za-z]/g) || [];
  const subs = [];
  let cur = null, cmd = null, x = 0, y = 0, sx0 = 0, sy0 = 0, i = 0;
  const nx = () => parseFloat(tokens[i++]);
  const start = (px, py) => {
    cur = { pts: [[px, py]], closed: false };
    subs.push(cur);
    sx0 = px; sy0 = py;
  };
  while (i < tokens.length) {
    if (/^[A-Za-z]$/.test(tokens[i])) {
      cmd = tokens[i++];
      if (!"MLHVCQZ".includes(cmd)) throw new Error(`flattenPath: comando no soportado ${cmd}`);
    } else if (cmd === "M") cmd = "L";
    if (cmd === "Z") {
      if (cur) { cur.closed = true; x = sx0; y = sy0; }
      continue;
    }
    if (cmd === "M") { x = nx(); y = nx(); start(x, y); }
    else if (cmd === "L") { x = nx(); y = nx(); cur.pts.push([x, y]); }
    else if (cmd === "H") { x = nx(); cur.pts.push([x, y]); }
    else if (cmd === "V") { y = nx(); cur.pts.push([x, y]); }
    else if (cmd === "C") {
      const a = [nx(), nx()], b = [nx(), nx()], e = [nx(), nx()];
      for (let s = 1; s <= steps; s++) {
        const t = s / steps, u = 1 - t;
        cur.pts.push([
          u * u * u * x + 3 * u * u * t * a[0] + 3 * u * t * t * b[0] + t * t * t * e[0],
          u * u * u * y + 3 * u * u * t * a[1] + 3 * u * t * t * b[1] + t * t * t * e[1]
        ]);
      }
      x = e[0]; y = e[1];
    } else if (cmd === "Q") {
      const a = [nx(), nx()], e = [nx(), nx()];
      for (let s = 1; s <= steps; s++) {
        const t = s / steps, u = 1 - t;
        cur.pts.push([u * u * x + 2 * u * t * a[0] + t * t * e[0], u * u * y + 2 * u * t * a[1] + t * t * e[1]]);
      }
      x = e[0]; y = e[1];
    } else {
      throw new Error(`flattenPath: comando no soportado ${cmd}`);
    }
  }
  return subs;
}

export function bboxOf(subs) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const s of subs) for (const [x, y] of s.pts) {
    if (x < x0) x0 = x; if (x > x1) x1 = x;
    if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  return { x0, y0, x1, y1 };
}

export function polygonArea(pts) {
  let a = 0;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) a += pts[j][0] * pts[i][1] - pts[i][0] * pts[j][1];
  return Math.abs(a / 2);
}

export function polygonCentroid(pts) {
  let a = 0, cx = 0, cy = 0;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const f = pts[j][0] * pts[i][1] - pts[i][0] * pts[j][1];
    a += f; cx += (pts[j][0] + pts[i][0]) * f; cy += (pts[j][1] + pts[i][1]) * f;
  }
  a /= 2;
  return Math.abs(a) < 1e-9 ? pts[0] : [cx / (6 * a), cy / (6 * a)];
}

/** Regla par-impar sobre todos los subpaths a la vez (agujeros incluidos). */
export function pointInSubpaths(subs, px, py) {
  let inside = false;
  for (const s of subs) {
    const p = s.pts;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      const [xi, yi] = p[i], [xj, yj] = p[j];
      if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside;
    }
  }
  return inside;
}

export function distToSegment(px, py, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const l2 = dx * dx + dy * dy;
  let t = l2 ? ((px - a[0]) * dx + (py - a[1]) * dy) / l2 : 0;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (a[0] + t * dx), py - (a[1] + t * dy));
}

export function distToSubpaths(subs, px, py) {
  let best = Infinity;
  for (const s of subs) {
    for (let i = 1; i < s.pts.length; i++) best = Math.min(best, distToSegment(px, py, s.pts[i - 1], s.pts[i]));
    if (s.closed && s.pts.length > 2) best = Math.min(best, distToSegment(px, py, s.pts[s.pts.length - 1], s.pts[0]));
  }
  return best;
}

export function pathLength(subs) {
  let l = 0;
  for (const s of subs) for (let i = 1; i < s.pts.length; i++) l += Math.hypot(s.pts[i][0] - s.pts[i - 1][0], s.pts[i][1] - s.pts[i - 1][1]);
  return l;
}

/** Punto situado a la mitad de la longitud del primer subpath. */
export function midpointAlong(subs) {
  const pts = subs[0].pts;
  let total = 0;
  for (let i = 1; i < pts.length; i++) total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (acc + l >= total / 2) {
      const t = l ? (total / 2 - acc) / l : 0;
      return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t];
    }
    acc += l;
  }
  return pts[0];
}

/** Recorta un polígono con un semiplano (Sutherland–Hodgman). axis "x"|"y". */
export function clipHalfPlane(poly, axis, value, keepGreater) {
  const ix = axis === "x" ? 0 : 1;
  const inside = (p) => (keepGreater ? p[ix] >= value : p[ix] <= value);
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const ia = inside(a), ib = inside(b);
    if (ia) out.push(a);
    if (ia !== ib) {
      const t = (value - a[ix]) / (b[ix] - a[ix]);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return out;
}

export const polyToPath = (pts) => `M${pts.map(num).join("L")}Z`;

/** Cuerdas horizontales de un polígono a la altura y (pares de intersecciones). */
export function chordsAtY(poly, y) {
  const xs = [];
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y) xs.push(xi + ((y - yi) * (xj - xi)) / (yj - yi));
  }
  xs.sort((a, b) => a - b);
  const out = [];
  for (let i = 0; i + 1 < xs.length; i += 2) out.push([xs[i], xs[i + 1]]);
  return out;
}
