// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { LAYERS_CONFIG } from "../js/data/layers.js";
import { ANATOMY_STRUCTURES } from "../js/data/structures.js";
import { I18N } from "../js/i18n.js";

const LANGS = ["es", "en", "fr"];
const TEXT_FIELDS = ["name", "region", "overview", "relations", "neurovascular", "action", "clinicalPearl"];

describe("Datos anatómicos", () => {
  it("hay 7 capas con id y canvasId únicos y etiquetas trilingües", () => {
    assert.equal(LAYERS_CONFIG.length, 7);
    assert.equal(new Set(LAYERS_CONFIG.map((l) => l.id)).size, 7);
    assert.equal(new Set(LAYERS_CONFIG.map((l) => l.canvasId)).size, 7);
    for (const l of LAYERS_CONFIG) for (const g of LANGS) assert.ok(l.label[g]?.trim(), `${l.id} sin label ${g}`);
  });

  it("hay 36 estructuras con id, colorId (#000001–#000024) y pinCode únicos", () => {
    assert.equal(ANATOMY_STRUCTURES.length, 36);
    assert.equal(new Set(ANATOMY_STRUCTURES.map((s) => s.id)).size, 36);
    assert.equal(new Set(ANATOMY_STRUCTURES.map((s) => s.pinCode)).size, 36);
    const ids = ANATOMY_STRUCTURES.map((s) => s.colorId.toLowerCase()).sort();
    assert.equal(new Set(ids).size, 36);
    ids.forEach((h, i) => assert.equal(h, "#" + (i + 1).toString(16).padStart(6, "0")));
  });

  it("cada estructura pertenece a una capa existente y todas las capas tienen contenido", () => {
    const layerIds = new Set(LAYERS_CONFIG.map((l) => l.id));
    for (const s of ANATOMY_STRUCTURES) assert.ok(layerIds.has(s.layer), `${s.id}: capa ${s.layer}`);
    for (const id of layerIds) assert.ok(ANATOMY_STRUCTURES.some((s) => s.layer === id), `capa vacía ${id}`);
  });

  it("todos los textos existen en ES/EN/FR y no están vacíos", () => {
    for (const s of ANATOMY_STRUCTURES) {
      assert.ok(s.latin?.trim(), `${s.id} sin latín (TA)`);
      for (const f of TEXT_FIELDS) for (const g of LANGS) {
        assert.ok(typeof s[f]?.[g] === "string" && s[f][g].trim().length > 3, `${s.id}.${f}.${g} vacío`);
      }
    }
  });

  it("focus es numérico y razonable", () => {
    for (const s of ANATOMY_STRUCTURES) {
      const { x, y, scale } = s.focus;
      for (const v of [x, y, scale]) assert.ok(Number.isFinite(v), `${s.id} focus no numérico`);
      assert.ok(scale >= 0.5 && scale <= 4.5, `${s.id} scale fuera de rango`);
    }
  });

  it("I18N tiene exactamente las mismas claves en ES/EN/FR y ninguna vacía", () => {
    const base = Object.keys(I18N.es).sort();
    for (const g of LANGS) {
      assert.deepEqual(Object.keys(I18N[g]).sort(), base, `claves distintas en ${g}`);
      for (const k of base) assert.ok(String(I18N[g][k]).trim(), `I18N.${g}.${k} vacío`);
    }
  });
});
