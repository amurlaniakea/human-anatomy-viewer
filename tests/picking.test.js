// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { pickAt } from "../js/picking.js";
import { layoutPins, PIN_GAP, PIN_COLUMN_X } from "../js/pins.js";
import { structuresInView, anchorOf, isBilateral } from "../js/figure/index.js";

describe("Picking geométrico", () => {
  it("devuelve la estructura esperada en puntos conocidos (vista anterior)", () => {
    assert.equal(pickAt(8, -96, "front"), "c_heart_coronaries");
    assert.equal(pickAt(34, 20, "front"), "sm_quadriceps_femoris");
    assert.equal(pickAt(20, 150, "front"), "dm_tibialis_anterior");
    assert.equal(pickAt(-60, -110, "front"), "i_cervical_brachial_dermatome");
  });

  it("devuelve la estructura esperada en la vista posterior", () => {
    assert.equal(pickAt(40, -124, "back"), "dm_infraspinatus_teres");
    assert.equal(pickAt(21, 40, "back"), "n_sciatic_nerve");
    assert.equal(pickAt(0, -205, "back"), "b_cranium_facial");
  });

  it("fuera del cuerpo no hay nada", () => {
    assert.equal(pickAt(150, 0, "front"), null);
    assert.equal(pickAt(70, -80, "front"), null);
  });

  it("el filtro excluye estructuras (capas ocultas o atenuadas)", () => {
    assert.notEqual(pickAt(8, -96, "front", { filter: (id) => id !== "c_heart_coronaries" }), "c_heart_coronaries");
    assert.equal(pickAt(8, -96, "front", { filter: () => false }), null);
  });

  it("un trazo fino se selecciona dentro de la tolerancia y no fuera", () => {
    // arteria braquial: eje en (53, -92) aprox.; la tolerancia crece con el zoom bajo
    assert.equal(pickAt(53, -92, "front", { tol: 0.5, filter: (id) => id === "c_brachial_radial" }), "c_brachial_radial");
    assert.equal(pickAt(53 + 6, -92, "front", { tol: 0.5, filter: (id) => id === "c_brachial_radial" }), null);
    assert.equal(pickAt(53 + 6, -92, "front", { tol: 8, filter: (id) => id === "c_brachial_radial" }), "c_brachial_radial");
  });

  it("todas las estructuras son alcanzables en cada vista donde aparecen", () => {
    for (const view of ["front", "back"]) {
      const reached = new Set();
      for (let x = -95; x <= 95; x += 1.5) for (let y = -222; y <= 224; y += 1.5) {
        const id = pickAt(x, y, view);
        if (id) reached.add(id);
      }
      const missing = structuresInView(view).map((f) => f.id).filter((id) => !reached.has(id));
      assert.deepEqual(missing, [], `inalcanzables en ${view}`);
    }
  });
});

describe("Disposición de pins", () => {
  for (const view of ["front", "back"]) {
    it(`columnas sin solapes, dentro de límites y equilibradas (${view})`, () => {
      const items = structuresInView(view).map((f) => {
        if (isBilateral(f.id, view)) {
          const [ax, ay] = anchorOf(f.id, view, 1), [bx, by] = anchorOf(f.id, view, -1);
          return { id: f.id, ax, ay, alt: { ax: bx, ay: by } };
        }
        const [ax, ay] = anchorOf(f.id, view);
        return { id: f.id, ax, ay };
      });
      const lay = layoutPins(items);
      assert.equal(lay.size, items.length);
      const cols = { L: [], R: [] };
      for (const p of lay.values()) cols[p.side].push(p);
      for (const side of ["L", "R"]) {
        const ys = cols[side].map((p) => p.ly).sort((a, b) => a - b);
        for (let i = 1; i < ys.length; i++) assert.ok(ys[i] - ys[i - 1] >= PIN_GAP - 1e-6, `solape en columna ${side}`);
        for (const p of cols[side]) {
          assert.equal(Math.abs(p.lx), PIN_COLUMN_X);
          assert.ok(p.ly >= -214 - 1e-6 && p.ly <= 214 + 1e-6);
        }
      }
      assert.ok(Math.abs(cols.L.length - cols.R.length) <= 2, `desequilibrio ${cols.L.length}/${cols.R.length}`);
    });
  }

  it("es determinista", () => {
    const items = [{ id: "b", ax: 10, ay: 0 }, { id: "a", ax: -10, ay: 0 }, { id: "c", ax: 0, ay: 5 }];
    assert.deepEqual([...layoutPins(items)], [...layoutPins(items.map((x) => ({ ...x })))]);
  });
});
