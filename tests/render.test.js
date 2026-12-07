// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { describe, it, before } from "node:test";
import assert from "node:assert/strict";
import { ANATOMY_STRUCTURES } from "../js/data/structures.js";

// Node no tiene Path2D: un doble mínimo basta para el humo del dibujo
before(() => {
  globalThis.Path2D = class Path2D { constructor(d) { this.d = d; } };
});

function fakeCtx() {
  const calls = { fill: 0, stroke: 0 };
  const target = {};
  const grad = { addColorStop() {} };
  return {
    calls,
    ctx: new Proxy(target, {
      get(t, p) {
        if (p in t) return t[p];
        if (p === "fill") return () => { calls.fill++; };
        if (p === "stroke") return () => { calls.stroke++; };
        if (p === "createLinearGradient") return () => grad;
        return () => {};
      },
      set(t, p, v) { t[p] = v; return true; }
    })
  };
}

describe("Dibujo de la figura (humo con contexto simulado)", () => {
  it("dibuja cada estructura en cada vista y tema donde existe", async () => {
    const { drawStructure, drawHighlight, drawBackdrop } = await import("../js/render.js");
    const { viewsOf } = await import("../js/figure/index.js");
    for (const s of ANATOMY_STRUCTURES) {
      for (const view of viewsOf(s.id)) for (const dark of [true, false]) {
        const { ctx, calls } = fakeCtx();
        drawStructure(ctx, s.id, view, { dark, alpha: 0.5 });
        assert.ok(calls.fill + calls.stroke > 0, `${s.id}/${view}: no pinta`);
        const h = fakeCtx();
        drawHighlight(h.ctx, s.id, view, { dark, scale: 2 });
        assert.ok(h.calls.fill + h.calls.stroke > 0, `${s.id}/${view}: sin resalte`);
      }
    }
    const b = fakeCtx();
    drawBackdrop(b.ctx, true);
    assert.ok(b.calls.fill > 0 && b.calls.stroke > 0);
  });

  it("una estructura ausente en la vista no dibuja nada", async () => {
    const { drawStructure } = await import("../js/render.js");
    const { ctx, calls } = fakeCtx();
    drawStructure(ctx, "c_heart_coronaries", "back");
    assert.equal(calls.fill + calls.stroke, 0);
  });
});
