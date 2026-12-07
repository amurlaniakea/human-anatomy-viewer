// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

/** Capa ósea (6 estructuras). Vista anterior ("front") y posterior ("back"). */
import { fill, line, detail, holeFill, blob, path, trace, bar, disc, symBlob, both, ellipse, spline, sx } from "./author.js";

const front = { view: "front" };
const back = { view: "back" };

/* ---------------------------- O1 · cráneo ---------------------------- */
const skull = [
  // Vista anterior: neurocráneo + macizo facial, mandíbula, órbitas, apertura nasal
  symBlob([[0, -220], [8, -219.2], [14, -215], [17.8, -208], [18.8, -199], [17.8, -191.5], [16.8, -186],
    [15, -181.5], [12.6, -177.6], [8, -175.8], [0, -175.2]], "bone", front),
  symBlob([[0, -164.2], [5.5, -165.2], [10.8, -168.4], [14.4, -173.8], [15.4, -179.8], [13.4, -180.2],
    [11, -176.8], [7, -174.5], [0, -174]], "boneShade", front),
  ...both((s) => [fill(ellipse(s * 8.3, -191, 5.3, 4.5), "cavity", { ...front, detail: true, shade: false })]),
  fill(spline([[0, -187.4], [2.1, -183], [2.8, -179.4], [0, -177.8], [-2.8, -179.4], [-2.1, -183]], { closed: true }),
    "cavity", { ...front, detail: true, shade: false }),
  trace([[-17, -203], [-9, -210.6], [0, -212.5], [9, -210.6], [17, -203]], "bone", 0.7, front),
  trace([[-9, -176.4], [0, -175.6], [9, -176.4]], "bone", 1.1, front),
  // Vista posterior: calota y occipital
  symBlob([[0, -220], [8.5, -219], [14.8, -214.5], [18.4, -206], [19, -197], [18, -188], [15.6, -181.5],
    [12, -178.5], [0, -177.4]], "bone", back),
  trace([[-15.5, -201], [-8, -208.6], [0, -211.2], [8, -208.6], [15.5, -201]], "bone", 0.8, back),
  trace([[0, -219], [0, -211.2]], "bone", 0.8, back),
  trace([[0, -211.2], [0, -190]], "bone", 0.6, back)
];

/* ------------------- O2 · columna vertebral y parrilla costal ------------------- */
const rr = (cx, cy, hw, hh) =>
  spline([[cx - hw + 1, cy - hh], [cx + hw - 1, cy - hh], [cx + hw, cy - hh + 1], [cx + hw, cy + hh - 1],
    [cx + hw - 1, cy + hh], [cx - hw + 1, cy + hh], [cx - hw, cy + hh - 1], [cx - hw, cy - hh + 1]],
  { closed: true, tension: 0.2 });

export const VERTEBRAE = [];
for (let i = 0; i < 7; i++) VERTEBRAE.push({ y: -174 + i * 3.95, hw: i === 0 ? 7.2 : 5.2 + 0.35 * i, hh: 1.55, tp: 3 + i * 0.2 });
for (let i = 0; i < 12; i++) VERTEBRAE.push({ y: -146.5 + 5.7 * i, hw: 5.4 + 0.25 * i, hh: 2.3, tp: 5 });
for (let i = 0; i < 5; i++) VERTEBRAE.push({ y: -78 + 8.2 * i, hw: 9.6 + 0.35 * i, hh: 3.4, tp: 6.5 });

const spine = [];
for (const v of VERTEBRAE) {
  spine.push(...both((s) => [line(spline([[s * v.hw, v.y], [s * (v.hw + v.tp), v.y - 0.8]]), "bone", 1.5, { nohit: false, casing: false })]));
  spine.push(fill(rr(0, v.y, v.hw, v.hh), "bone"));
  spine.push(bar([[0, v.y - v.hh], [0, v.y + v.hh + 0.6]], [0.9, 0.9], "boneShade", { ...back, detail: true }));
}

const RIB_XL = [17, 25, 28.5, 31, 32.4, 33, 32.6, 31.6, 30, 28, 24, 19];
const ribs = [];
const ribAnt = [];
for (let i = 1; i <= 12; i++) {
  const yv = -146.5 + 5.7 * (i - 1);
  const xl = RIB_XL[i - 1];
  const yl = yv + 5 + 1.0 * i;
  const ya = yv + 14 + 1.5 * i;
  const xa = i >= 11 ? xl * 0.92 : xl * 0.72;
  ribAnt[i] = [xa, ya];
  const bone = i === 1
    ? [[9, -147.5], [15, -146], [18.5, -141.5], [15.5, -137.5]]
    : [[7 + (i > 9 ? 1 : 0), yv + 0.5], [xl * 0.55, yv + 1.8 + i * 0.25], [xl, yl], [(xl + xa) / 2 + 1.5, (yl + ya) / 2 + 0.8], [xa, ya]];
  ribs.push(...both((s) => [line(spline(bone.map(([x, y]) => [x * s, y])), "bone", i === 1 ? 2.8 : 2.3, { casing: false, hitTol: 0.15 })]));
}
const sternAttach = { 1: [4.5, -141], 2: [4.6, -131], 3: [4.4, -124], 4: [4.3, -117], 5: [4.2, -111], 6: [4.2, -106], 7: [4.2, -101] };
const cartilages = [];
for (let i = 2; i <= 7; i++) {
  const a = ribAnt[i], t = sternAttach[i];
  cartilages.push(...both((s) => [line(spline([[a[0] * s, a[1]], [((a[0] + t[0]) / 2) * s, (a[1] + t[1]) / 2 - 3], [t[0] * s, t[1]]]), "cartilage", 2, { ...front, casing: false, hitTol: 0.15 })]));
}
for (let i = 8; i <= 10; i++) {
  const a = ribAnt[i], p = ribAnt[i - 1];
  cartilages.push(...both((s) => [line(spline([[a[0] * s, a[1]], [((a[0] + p[0]) / 2 - 2) * s, (a[1] + p[1]) / 2 - 2.5], [(p[0] * 0.8) * s, p[1] + 1.5]]), "cartilage", 2, { ...front, casing: false, hitTol: 0.15 })]));
}
const sternum = symBlob([[0, -145.6], [5, -146.6], [8.6, -145], [9.2, -140], [7.2, -132], [5.8, -131], [5, -125],
  [5, -110], [4.2, -103], [2, -96], [0, -93.5]], "bone", front);

/* ------------------- O3 · cintura escapular ------------------- */
const clavicle = both((s) => [
  bar([[6, -145], [15, -147.4], [26, -145.2], [36, -141.8], [44, -141], [50.5, -140.5]].map(([x, y]) => [x * s, y]),
    [2.7, 1.8, 1.7, 1.6, 1.7, 2.3], "bone", front)
]);
const scapulaFront = both((s) => [
  blob([[52, -141.5], [56, -137], [54.5, -130], [50, -125], [44, -118], [40, -108], [36, -106], [35.5, -118], [38, -130], [44, -138]]
    .map(([x, y]) => [x * s, y]), "boneShade", front),
  fill(ellipse(s * 47.5, -127, 3.6, 5.2), "bone", { ...front, shade: false })
]);
const scapulaBack = both((s) => [
  blob(sx([[11, -139.5], [22, -138], [34, -137.2], [44, -141], [52, -140.5], [54, -136], [48, -130.5], [44.5, -126],
    [43, -118], [34, -108], [24, -103.5], [16, -103], [11.5, -108], [10.2, -120], [9.8, -132]], s), "bone", back),
  line(spline(sx([[10.5, -131.5], [26, -135.5], [40, -139.5], [51.5, -140]], s)), "boneShade", 1.8, back),
  fill(ellipse(s * 46.5, -127, 3.4, 5), "boneShade", { ...back, shade: false })
]);

/* ------------------- O4 · húmero, radio y ulna ------------------- */
const arm = both((s) => {
  const S = (pts) => pts.map(([x, y]) => [x * s, y]);
  const digits = [
    [[74.5, 14], [79.5, 20.5], [84.4, 27], [86.6, 32.5]],
    [[76, 17], [78.4, 27], [79.4, 40], [79.6, 55]],
    [[73, 18], [74.6, 29], [75.2, 42], [75.4, 59]],
    [[70.2, 18], [70.8, 29], [71, 42], [71, 56]],
    [[67.6, 17], [67.2, 28], [67.2, 40], [67.4, 50]]
  ];
  return [
    bar(S([[51.5, -118], [55, -100], [58.5, -75], [60.2, -58]]), [4.6, 3.9, 4.1, 6.4], "bone"),
    fill(ellipse(s * 50, -126, 8, 8.2), "bone"),
    fill(ellipse(s * 60.4, -52, 8.4, 4.2), "bone"),
    bar(S([[58.2, -50], [61.8, -30], [67.9, 5]]), [3.2, 2.6, 2.8], "bone"),
    bar(S([[63.8, -49], [68, -30], [75.3, 4]]), [2.6, 2.4, 3.9], "bone"),
    fill(ellipse(s * 71.8, 12, 6.6, 4.8), "boneShade"),
    ...digits.map((d, k) => line(spline(S(d)), "bone", k === 0 ? 2.2 : 2.0, { casing: false }))
  ];
});

/* ------------------- O5 · cintura pélvica ------------------- */
const hipBone = [[8, -49], [16, -54], [24.5, -52.5], [30.5, -47], [31.2, -42], [28.5, -38], [28, -31], [30, -24], [29.6, -17],
  [27.8, -9], [23.5, -1.5], [19.5, 5.5], [14.5, 3.5], [10.5, -1], [7, -4.5], [2.4, -5], [2.2, -9.5], [7.5, -12.5], [12.5, -14],
  [13.2, -21], [13, -31], [11.5, -41], [8, -47]];
const pelvis = [
  ...both((s) => [
    blob(sx(hipBone, s), "bone"),
    fill(ellipse(s * 21, -18, 9.2, 9.2), "boneShade", { shade: false }),
    fill(ellipse(s * 16.5, -3, 4.4, 5.3, s * 0.4), "cavity", { detail: true, shade: false }),
    trace(sx([[10, -48], [14, -38], [13.5, -27]], s), "bone", 0.8)
  ]),
  symBlob([[0, -42], [7, -42], [11, -39], [13, -36], [10, -28], [7, -20], [4, -14], [1.8, -11], [0, -10]], "boneShade"),
  bar([[0, -12], [0, -4]], [1.8, 1.2], "boneShade"),
  ...both((s) => [
    fill(ellipse(s * 3.8, -33, 1.1, 1.4), "cavity", { detail: true, shade: false }),
    fill(ellipse(s * 3.3, -27.5, 1, 1.3), "cavity", { detail: true, shade: false }),
    fill(ellipse(s * 2.8, -22, 0.9, 1.1), "cavity", { detail: true, shade: false })
  ]),
  fill(ellipse(0, -5.5, 2.8, 2.2), "cartilage", { ...front, detail: true })
];

/* ------------------- O6 · fémur, rótula, tibia y peroné ------------------- */
const leg = both((s) => {
  const S = (pts) => pts.map(([x, y]) => [x * s, y]);
  const toes = [
    [[17.4, 208], [14.6, 214.5], [13, 220.2]], [[18.6, 209], [18.4, 216], [18.2, 221.6]],
    [[19.8, 209], [21.8, 216], [22.4, 221]], [[21, 208.6], [25, 215], [26, 219.5]], [[22.2, 208], [27.4, 213.5], [29.2, 217.6]]
  ];
  return [
    fill(ellipse(s * 21, -18, 8.2, 8.2), "bone"),
    bar(S([[23, -16], [30, -11], [35.8, -8.5]]), [4.6, 4.2, 5], "bone"),
    bar(S([[30.5, -6], [27, 30], [23, 64], [20.6, 86]]), [4.8, 4.4, 4.6, 6.4], "bone"),
    fill(ellipse(s * 26.5, 3.5, 2.4, 3), "boneShade"),
    fill(ellipse(s * 20.4, 92, 9.3, 5), "bone"),
    fill(ellipse(s * 19.6, 102, 10, 2.6), "boneShade"),
    bar(S([[19.4, 104], [18.6, 135], [17.8, 175], [17.4, 198]]), [5.2, 4.2, 4.2, 5.2], "bone"),
    fill(ellipse(s * 13.8, 201.5, 3, 4), "bone"),
    bar(S([[26.6, 106], [26.4, 140], [25.2, 185], [24.2, 200]]), [2.4, 1.9, 1.9, 2.4], "bone"),
    fill(ellipse(s * 24.2, 203, 3, 4.4), "bone"),
    fill(ellipse(s * 20.4, 91, 5.2, 6), "boneShade", front),
    fill(ellipse(s * 18.8, 205, 6.2, 3.4), "boneShade"),
    ...toes.map((t) => line(spline(S(t)), "bone", 2, { casing: false }))
  ];
});

export const SKELETON = {
  b_cranium_facial: { z: 3, shapes: skull },
  b_spine_ribs: { z: 2, shapes: [...ribs, ...cartilages, ...spine, sternum] },
  b_clavicle_scapula: { z: 1, shapes: [...scapulaFront, ...scapulaBack, ...clavicle] },
  b_humerus_forearm: { z: 2, shapes: arm },
  b_pelvis_sacrum: { z: 1, shapes: pelvis },
  b_femur_tibia_fibula: { z: 2, shapes: leg }
};
export { detail, holeFill, path };
