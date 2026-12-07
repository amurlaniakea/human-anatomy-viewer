// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ANATOMY_STRUCTURES } from "../js/data/structures.js";
import { LAYERS_CONFIG } from "../js/data/layers.js";
import { TONES } from "../js/figure/palette.js";
import { flattenPath, pointInSubpaths, distToSubpaths, polygonArea, clipHalfPlane } from "../js/figure/geom.js";
import {
  FIGURE, VIEWS, BODY_D, shapesFor, viewsOf, structuresInView, primaryView, anchorOf, focusOf, isBilateral
} from "../js/figure/index.js";

const ids = ANATOMY_STRUCTURES.map((s) => s.id);
const body = flattenPath(BODY_D);

describe("Figura: cobertura y consistencia con los datos", () => {
  it("cada estructura de los datos tiene figura y viceversa", () => {
    assert.deepEqual([...FIGURE.keys()].sort(), [...ids].sort());
  });

  it("cada estructura es seleccionable en al menos una vista", () => {
    for (const id of ids) assert.ok(viewsOf(id).length >= 1, `${id} no aparece en ninguna vista`);
  });

  it("toda forma usa un tono existente y un path que se aplana a coordenadas finitas", () => {
    for (const f of FIGURE.values()) for (const s of f.shapes) {
      assert.ok(TONES[s.tone], `${f.id}: tono desconocido ${s.tone}`);
      assert.ok(["fill", "line"].includes(s.kind));
      assert.ok(s.subs.length >= 1, `${f.id}: path vacío`);
      for (const sub of s.subs) for (const [x, y] of sub.pts) assert.ok(Number.isFinite(x) && Number.isFinite(y), `${f.id}: coordenada no finita`);
      if (s.kind === "line") assert.ok(s.w > 0, `${f.id}: trazo sin grosor`);
      if (s.kind === "fill") assert.ok(s.area > 0.5, `${f.id}: relleno degenerado`);
    }
  });

  it("todas las formas caen dentro de los límites del mundo", () => {
    for (const f of FIGURE.values()) for (const s of f.shapes) {
      assert.ok(s.bbox.x0 >= -96 && s.bbox.x1 <= 96, `${f.id}: x fuera de rango`);
      assert.ok(s.bbox.y0 >= -224 && s.bbox.y1 <= 226, `${f.id}: y fuera de rango`);
    }
  });

  it("las estructuras internas quedan dentro de la silueta corporal (tolerancia 2 u)", () => {
    for (const f of FIGURE.values()) {
      if (f.id.startsWith("i_")) continue;
      for (const s of f.shapes) for (const sub of s.subs) for (let i = 0; i < sub.pts.length; i += 3) {
        const [x, y] = sub.pts[i];
        if (!pointInSubpaths(body, x, y)) {
          assert.ok(distToSubpaths(body, x, y) <= 2, `${f.id}: punto (${x.toFixed(1)}, ${y.toFixed(1)}) fuera de la silueta`);
        }
      }
    }
  });

  it("las estructuras posteriores aparecen solo en la vista posterior", () => {
    for (const id of ["dm_infraspinatus_teres", "sm_gastrocnemius", "n_sciatic_nerve"]) assert.deepEqual(viewsOf(id), ["back"], id);
    for (const id of ["c_heart_coronaries", "sm_rectus_abdominis", "e_liver_gallbladder", "sm_pectoralis_biceps"]) assert.deepEqual(viewsOf(id), ["front"], id);
    for (const id of ["b_cranium_facial", "b_spine_ribs", "e_kidneys_adrenals", "sm_deltoid"]) assert.deepEqual(viewsOf(id), ["front", "back"], id);
  });

  it("structuresInView devuelve cada estructura una vez y ordenada por z", () => {
    for (const v of VIEWS) {
      const list = structuresInView(v);
      assert.equal(new Set(list.map((f) => f.id)).size, list.length);
      for (let i = 1; i < list.length; i++) assert.ok(list[i].z >= list[i - 1].z);
    }
  });

  it("las zonas de dermatomas teselan la silueta bajo el cuello sin solaparse", () => {
    const areaOf = (id) => shapesFor(id, "front").filter((s) => s.kind === "fill").reduce((a, s) => a + s.area, 0);
    const sum = areaOf("i_cervical_brachial_dermatome") + areaOf("i_thoracoabdominal_dermatome") + areaOf("i_lumbosacral_dermatome");
    const below = polygonArea(clipHalfPlane(body[0].pts, "y", -165, true));
    assert.ok(Math.abs(sum - below) / below < 0.02, `suma ${sum.toFixed(0)} vs silueta ${below.toFixed(0)}`);
  });

  it("anclajes y encuadres son finitos y están dentro de la figura", () => {
    for (const id of ids) {
      const v = primaryView(id);
      const [ax, ay] = anchorOf(id, v);
      assert.ok(Math.abs(ax) <= 96 && ay >= -224 && ay <= 226, `${id}: ancla fuera`);
      const f = focusOf(id);
      assert.ok(Number.isFinite(f.x) && Number.isFinite(f.y));
      assert.ok(f.scale >= 1.5 && f.scale <= 5, `${id}: zoom ${f.scale}`);
    }
  });

  it("las estructuras bilaterales ofrecen anclaje en cada lado", () => {
    assert.ok(isBilateral("sm_deltoid", "front"));
    assert.ok(!isBilateral("c_heart_coronaries", "front"));
    assert.ok(anchorOf("sm_deltoid", "front", 1)[0] > 0 && anchorOf("sm_deltoid", "front", -1)[0] < 0);
  });

  it("la paleta cubre todas las capas y los tres tonos de piel", () => {
    assert.equal(LAYERS_CONFIG.length, 7);
    for (const t of ["skinC", "skinT", "skinL", "artery", "vein", "nerve", "bone"]) assert.ok(TONES[t]);
  });
});
