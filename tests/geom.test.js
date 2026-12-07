// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  spline, ellipse, tube, halfClosed, mirror, flattenPath, bboxOf, polygonArea, polygonCentroid,
  pointInSubpaths, distToSubpaths, clipHalfPlane, chordsAtY
} from "../js/figure/geom.js";

describe("Geometría 2D", () => {
  it("la elipse aplanada tiene el área de πab (±0,5 %)", () => {
    const [sub] = flattenPath(ellipse(3, -4, 10, 5));
    assert.ok(Math.abs(polygonArea(sub.pts) - Math.PI * 50) / (Math.PI * 50) < 0.005);
    const c = polygonCentroid(sub.pts);
    assert.ok(Math.abs(c[0] - 3) < 0.05 && Math.abs(c[1] + 4) < 0.05);
  });

  it("la elipse rotada conserva el área", () => {
    const [a] = flattenPath(ellipse(0, 0, 10, 4, 0));
    const [b] = flattenPath(ellipse(0, 0, 10, 4, 0.9));
    assert.ok(Math.abs(polygonArea(a.pts) - polygonArea(b.pts)) < 0.5);
  });

  it("spline abierta y cerrada producen paths válidos de solo comandos absolutos", () => {
    const open = spline([[0, 0], [5, 8], [10, 0]]);
    const closed = spline([[0, 0], [10, 0], [10, 10], [0, 10]], { closed: true });
    assert.match(open, /^M[-\d. C]+$/);
    assert.match(closed, /Z$/);
    assert.equal(flattenPath(open).length, 1);
    assert.equal(flattenPath(closed)[0].closed, true);
  });

  it("una esquina marcada ([x,y,1]) no suaviza el vértice", () => {
    const [sub] = flattenPath(spline([[0, 0], [10, 0], [10, 10, 1], [0, 10], [0, 0]], { closed: true }), 20);
    assert.ok(sub.pts.some(([x, y]) => Math.abs(x - 10) < 1e-9 && Math.abs(y - 10) < 1e-9));
  });

  it("el tubo contiene su eje y deja fuera los puntos lejanos", () => {
    const subs = flattenPath(tube([[0, 0], [10, 40], [12, 80]], [3, 6, 2]));
    assert.ok(pointInSubpaths(subs, 5, 20));
    assert.ok(pointInSubpaths(subs, 10, 40));
    assert.ok(!pointInSubpaths(subs, 30, 40));
    assert.ok(!pointInSubpaths(subs, 5, 120));
  });

  it("halfClosed produce un contorno simétrico respecto al eje", () => {
    const subs = flattenPath(spline(halfClosed([[0, -10], [8, -4], [9, 4], [0, 10]]), { closed: true }));
    const b = bboxOf(subs);
    assert.ok(Math.abs(b.x0 + b.x1) < 1e-6);
    assert.ok(pointInSubpaths(subs, 5, 0) && pointInSubpaths(subs, -5, 0));
  });

  it("mirror niega x y conserva la marca de esquina", () => {
    assert.deepEqual(mirror([[1, 2], [3, 4, 1]]), [[-1, 2], [-3, 4, 1]]);
  });

  it("distancia a subpaths y recorte por semiplano", () => {
    const subs = flattenPath("M0 0L10 0");
    assert.equal(distToSubpaths(subs, 5, 3), 3);
    const sq = [[0, 0], [10, 0], [10, 10], [0, 10]];
    assert.equal(polygonArea(clipHalfPlane(sq, "x", 4, true)), 60);
    assert.equal(polygonArea(clipHalfPlane(sq, "y", 5, false)), 50);
  });

  it("las cuerdas horizontales de un cuadrado cubren su anchura", () => {
    assert.deepEqual(chordsAtY([[0, 0], [10, 0], [10, 10], [0, 10]], 5), [[0, 10]]);
  });

  it("rechaza comandos no soportados (arcos, relativos)", () => {
    assert.throws(() => flattenPath("M0 0A5 5 0 0 1 10 0"));
  });
});
