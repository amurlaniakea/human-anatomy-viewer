// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Piel: tres zonas de dermatomas obtenidas recortando la silueta corporal con
 * semiplanos, de modo que siempre coinciden exactamente con el contorno.
 */
import { flattenPath, clipHalfPlane, polyToPath, chordsAtY } from "./geom.js";
import { BODY_D } from "./backdrop.js";
import { fill, trace, path } from "./author.js";

const body = flattenPath(BODY_D)[0].pts;
const ARM_X = 42.5;

const rightArm = clipHalfPlane(body, "x", ARM_X, true);
const leftArm = clipHalfPlane(body, "x", -ARM_X, false);
const core = clipHalfPlane(clipHalfPlane(body, "x", ARM_X, false), "x", -ARM_X, true);
const upper = clipHalfPlane(clipHalfPlane(core, "y", -165, true), "y", -112, false);
const trunk = clipHalfPlane(clipHalfPlane(core, "y", -112, true), "y", -22, false);
const lower = clipHalfPlane(core, "y", -22, true);

function bands(poly, ys) {
  const out = [];
  for (const y of ys) for (const [a, b] of chordsAtY(poly, y)) if (b - a > 4) out.push(trace([[a + 1.2, y], [b - 1.2, y]], "skinT", 0.7));
  return out;
}

const armStripes = [-5, 0, 5].flatMap((o) => [
  path([[50 + o, -122], [55 + o, -100], [59 + o, -70], [64.5 + o, -30], [71.3 + o * 0.6, 2]].map(([x, y]) => [x, y]), "skinC", 0.7, { detail: true }),
  path([[-50 - o, -122], [-55 - o, -100], [-59 - o, -70], [-64.5 - o, -30], [-71.3 - o * 0.6, 2]].map(([x, y]) => [x, y]), "skinC", 0.7, { detail: true })
]);
const legStripes = [-8, 0, 8].flatMap((o) => [
  path([[21 + o, -12], [20.5 + o, 40], [20 + o, 100], [19.6 + o, 140], [19 + o * 0.7, 200]], "skinL", 0.7, { detail: true }),
  path([[-21 - o, -12], [-20.5 - o, 40], [-20 - o, 100], [-19.6 - o, 140], [-19 - o * 0.7, 200]], "skinL", 0.7, { detail: true })
]);

export const SKIN = {
  i_cervical_brachial_dermatome: {
    z: 1,
    shapes: [
      fill(polyToPath(rightArm), "skinC"), fill(polyToPath(leftArm), "skinC"), fill(polyToPath(upper), "skinC"),
      ...bands(upper, [-158, -151, -144, -137, -130, -123, -116]), ...armStripes
    ]
  },
  i_thoracoabdominal_dermatome: {
    z: 1,
    shapes: [fill(polyToPath(trunk), "skinT"), ...bands(trunk, [-106, -99, -92, -85, -78, -71, -64, -57, -50, -43, -36, -29])]
  },
  i_lumbosacral_dermatome: {
    z: 1,
    shapes: [fill(polyToPath(lower), "skinL"), ...legStripes, ...bands(lower, [-16, -9])]
  }
};
