// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ANATOMY_STRUCTURES } from "../js/data/structures.js";
import { drawStructureVector } from "../js/draw-legacy.js";

/** Contexto 2D falso: registra los estilos asignados y las llamadas de pintado. */
function fakeCtx() {
  const log = { styles: [], paints: 0 };
  const grad = { addColorStop() {} };
  const target = { };
  return {
    log,
    ctx: new Proxy(target, {
      get(t, p) {
        if (p in t) return t[p];
        if (p === "fill" || p === "stroke") return () => { log.paints++; };
        if (p === "createLinearGradient" || p === "createRadialGradient") return () => grad;
        return () => {};
      },
      set(t, p, v) {
        if (p === "fillStyle" || p === "strokeStyle") log.styles.push(v);
        t[p] = v;
        return true;
      }
    })
  };
}

describe("Dibujo heredado (hasta el parche 0002)", () => {
  for (const s of ANATOMY_STRUCTURES) {
    it(`${s.id}: pasada normal dibuja algo en ambos temas`, () => {
      for (const dark of [true, false]) {
        const { ctx, log } = fakeCtx();
        drawStructureVector(ctx, s.id, false, dark);
        assert.ok(log.paints > 0, `${s.id} no pinta nada (dark=${dark})`);
      }
    });

    it(`${s.id}: la pasada de picking usa SOLO su colorId y pinta`, () => {
      const { ctx, log } = fakeCtx();
      drawStructureVector(ctx, s.id, true, true);
      assert.ok(log.paints > 0, `${s.id} no pinta en picking`);
      for (const st of log.styles) assert.equal(String(st).toLowerCase(), s.colorId.toLowerCase(), `${s.id} usa color ${st} en picking`);
    });
  }
});
