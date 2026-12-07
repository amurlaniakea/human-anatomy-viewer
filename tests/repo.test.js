// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd());
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8");

function walk(dir, exts, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, exts, out);
    else if (exts.includes(path.extname(e.name))) out.push(full);
  }
  return out;
}

describe("Estructura del repositorio", () => {
  it("contiene los ficheros obligatorios del estándar", () => {
    for (const f of ["README.md", "LICENSE", "index.html", "CITATION.cff", ".gitignore", ".nojekyll",
      "css/styles.css", "js/app.js", "js/render.js", "js/picking.js", "js/pins.js", "js/figure/index.js", "js/figure/geom.js", ".github/workflows/ci.yml", ".github/workflows/pages.yml"]) {
      assert.ok(fs.existsSync(path.join(ROOT, f)), `Falta ${f}`);
    }
  });

  it("LICENSE es el texto oficial de la AGPL-3.0", () => {
    const t = read("LICENSE");
    assert.match(t, /GNU AFFERO GENERAL PUBLIC LICENSE/);
    assert.match(t, /Version 3/);
    assert.match(t, /Free Software Foundation/);
  });

  it("cada fichero js/ y css/ lleva cabecera SPDX con el autor", () => {
    for (const f of walk(path.join(ROOT, "js"), [".js"]).concat(walk(path.join(ROOT, "css"), [".css"]))) {
      const head = fs.readFileSync(f, "utf8").slice(0, 400);
      assert.match(head, /SPDX-License-Identifier: AGPL-3\.0-or-later/, `${f} sin SPDX`);
      assert.match(head, /Pedro Sordo Martínez/, `${f} sin autor`);
    }
  });

  it("index.html carga los módulos y mantiene ES/EN/FR, tema oscuro y firma", () => {
    const html = read("index.html");
    assert.match(html, /<link rel="stylesheet" href="css\/styles\.css"/);
    assert.match(html, /<script type="module" src="js\/app\.js"/);
    for (const l of ["es", "en", "fr"]) assert.match(html, new RegExp(`data-lang="${l}"`));
    assert.match(html, /data-theme="dark"/);
    assert.match(html, /MagoPredator/);
    assert.match(html, /github\.com\/amurlaniakea\/human-anatomy-viewer/);
  });

  it("README contiene las tres lenguas y «Cómo citar»", () => {
    const r = read("README.md");
    assert.match(r, /## Español \(ES\)/);
    assert.match(r, /## English \(EN\)/);
    assert.match(r, /## Français \(FR\)/);
    assert.match(r, /Cómo citar/);
  });

  it("todo import relativo de js/ apunta a un fichero existente", () => {
    for (const f of walk(path.join(ROOT, "js"), [".js"])) {
      const src = fs.readFileSync(f, "utf8");
      for (const m of src.matchAll(/from\s+"(\.[^"]+)"/g)) {
        assert.ok(fs.existsSync(path.resolve(path.dirname(f), m[1])), `${f}: import roto ${m[1]}`);
      }
    }
  });
});
