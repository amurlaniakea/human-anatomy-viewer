// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Paleta de tonos del atlas. Cada tono define relleno (`fill`), luz (`hi`, para
 * el degradado) y contorno (`stroke`). Convención de color de atlas clínico:
 * arterias rojas, venas azules, nervios amarillos, huesos marfil.
 */
export const TONES = {
  skinC: { fill: "#e8b68c", hi: "#f6d6b8", stroke: "#a9744d" },
  skinT: { fill: "#dc9f76", hi: "#efc3a1", stroke: "#a06a45" },
  skinL: { fill: "#cd8d65", hi: "#e3b08c", stroke: "#94603d" },
  bone: { fill: "#e6dbc0", hi: "#fbf6e8", stroke: "#85764f" },
  boneShade: { fill: "#c9bd9c", hi: "#e2d8bc", stroke: "#7a6b47" },
  cartilage: { fill: "#a8d2de", hi: "#d4eef5", stroke: "#5b8d9e" },
  cavity: { fill: "#0c111b", hi: "#18202e", stroke: "#0c111b" },
  muscle: { fill: "#c4554e", hi: "#e58a82", stroke: "#762626" },
  muscleDeep: { fill: "#98303f", hi: "#c25a68", stroke: "#541825" },
  tendon: { fill: "#eadfc6", hi: "#faf3e2", stroke: "#a39370" },
  fascia: { fill: "#e9cdb8", hi: "#f6e5d6", stroke: "#b48d75" },
  artery: { fill: "#e0403f", hi: "#f77b7a", stroke: "#8a1b1e" },
  vein: { fill: "#4272dc", hi: "#78a0f2", stroke: "#1f3f8c" },
  nerve: { fill: "#f4d04c", hi: "#fce890", stroke: "#a58318" },
  brain: { fill: "#e8b9c3", hi: "#f7dde2", stroke: "#a9707d" },
  brainstem: { fill: "#d6a0ae", hi: "#ecc6d0", stroke: "#97606f" },
  cord: { fill: "#f1e3a8", hi: "#fbf3cf", stroke: "#a38f3a" },
  heart: { fill: "#c23049", hi: "#e56e82", stroke: "#74172a" },
  lung: { fill: "#eaa9b6", hi: "#f8d3da", stroke: "#b06a79" },
  airway: { fill: "#9cc7d6", hi: "#cce6ee", stroke: "#4f8296" },
  liver: { fill: "#92502f", hi: "#bb7a55", stroke: "#57290f" },
  gallbladder: { fill: "#5f9a42", hi: "#8fc472", stroke: "#365f20" },
  stomach: { fill: "#dd8f70", hi: "#f0b79d", stroke: "#a0553a" },
  pancreas: { fill: "#e8c474", hi: "#f6e1a8", stroke: "#a98234" },
  kidney: { fill: "#a74c43", hi: "#cf7a70", stroke: "#68241f" },
  adrenal: { fill: "#e0a63e", hi: "#f3cd7d", stroke: "#98691a" },
  gut: { fill: "#e5ab91", hi: "#f4cdb9", stroke: "#a86c52" },
  colon: { fill: "#c98a6a", hi: "#e3b196", stroke: "#8a5035" },
  bladder: { fill: "#e7cf72", hi: "#f6e7a9", stroke: "#a68b2a" },
  thyroid: { fill: "#d98a4a", hi: "#efb27c", stroke: "#8f5120" },
  gland: { fill: "#f0c24b", hi: "#f9e08f", stroke: "#a6801a" }
};

/** Colores de la silueta de fondo (no interactiva) según tema. */
export const BACKDROP = {
  dark: { fill: "rgba(148,163,184,0.10)", stroke: "rgba(148,163,184,0.55)" },
  light: { fill: "rgba(100,116,139,0.10)", stroke: "rgba(71,85,105,0.60)" }
};
