// SPDX-License-Identifier: AGPL-3.0-or-later
// Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com>

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd());

describe("Human Anatomy Viewer repository integrity", () => {
  it("contains required root files and SPDX headers", () => {
    const readmePath = path.join(ROOT, "README.md");
    const licensePath = path.join(ROOT, "LICENSE");
    const indexPath = path.join(ROOT, "index.html");
    const workflowPath = path.join(ROOT, ".github", "workflows", "pages.yml");

    assert.equal(fs.existsSync(readmePath), true);
    assert.equal(fs.existsSync(licensePath), true);
    assert.equal(fs.existsSync(indexPath), true);
    assert.equal(fs.existsSync(workflowPath), true);

    const licenseText = fs.readFileSync(licensePath, "utf8");
    assert.match(licenseText, /SPDX-License-Identifier:\s*AGPL-3\.0-or-later/);
    assert.match(licenseText, /Pedro Sordo Martínez/);
  });

  it("includes ES, EN, and FR sections in README and index.html", () => {
    const readmeText = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
    assert.match(readmeText, /## Español \(ES\)/);
    assert.match(readmeText, /## English \(EN\)/);
    assert.match(readmeText, /## Français \(FR\)/);

    const htmlText = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    assert.match(htmlText, /data-lang="es"/);
    assert.match(htmlText, /data-lang="en"/);
    assert.match(htmlText, /data-lang="fr"/);
    assert.match(htmlText, /data-theme="dark"/);
    assert.match(htmlText, /https:\/\/github\.com\/amurlaniakea\/human-anatomy-viewer/);
  });

  it("defines all 36 color-picking IDs and 7 anatomical layers", () => {
    const htmlText = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const hexMatches = htmlText.match(/#0000[0-9a-f]{2}/gi) || [];
    const uniqueHex = new Set(hexMatches.map((h) => h.toLowerCase()));
    assert.strictEqual(uniqueHex.size, 37);

    const layerIds = [
      "integumentary",
      "superficial-muscle",
      "deep-muscle",
      "cardiovascular",
      "nervous",
      "endocrine",
      "bone"
    ];
    for (const lid of layerIds) {
      assert.equal(htmlText.includes(`"${lid}"`), true, `Missing layer ${lid}`);
    }
  });
});