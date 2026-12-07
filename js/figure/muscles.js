// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

/** Capas musculares: superficial (5 estructuras) y profunda (4). */
import { blob, bar, trace, disc, both, sx } from "./author.js";

const front = { view: "front" };
const back = { view: "back" };

/* ----------------------- MS1 · deltoides (ambas vistas) ----------------------- */
const deltoid = both((s) => {
  const S = (p) => sx(p, s);
  return [
    blob(S([[37, -141], [48, -143.5], [55.8, -137], [58.4, -125], [59, -113], [57.6, -103], [55, -97], [52.2, -103],
      [48.8, -113], [44, -124], [38, -133]]), "muscle"),
    trace(S([[40, -138], [46, -123], [52, -107], [55, -98]]), "muscle", 0.8, front),
    trace(S([[47, -141], [53, -125], [55.5, -108]]), "muscle", 0.8, front),
    trace(S([[53, -139], [57, -125], [56.4, -108]]), "muscle", 0.8, front),
    trace(S([[41, -139], [47, -128], [52.4, -112], [55, -99]]), "muscle", 0.8, back),
    trace(S([[48, -142], [54, -130], [56.6, -114]]), "muscle", 0.8, back)
  ];
});

/* ------------------ MS2 · pectoral mayor y bíceps braquial ------------------ */
const pecBiceps = both((s) => {
  const S = (p) => sx(p, s);
  return [
    blob(S([[7, -142], [16, -144.5], [26, -141.5], [36, -135.5], [43.5, -128], [47.4, -122.5], [45, -117.5], [40, -114.5],
      [34, -109.5], [27, -104.5], [18, -100.5], [9, -99.5], [4, -102.5], [3, -120], [3.6, -137]]), "muscle", front),
    trace(S([[8, -141], [26, -139.4], [44, -126]]), "muscle", 0.8, front),
    trace(S([[4, -134], [22, -131], [40, -124], [46.5, -122]]), "muscle", 0.8, front),
    trace(S([[4, -122], [20, -120], [36, -118], [44, -118.5]]), "muscle", 0.8, front),
    trace(S([[4, -111], [16, -109], [30, -109], [40, -114]]), "muscle", 0.8, front),
    bar(S([[48, -112], [53, -93], [58, -72], [60, -58]]), [1.8, 6.4, 5, 2], "muscle", front),
    trace(S([[50, -105], [54.6, -88], [58.4, -68]]), "muscle", 0.8, front),
    bar(S([[59.6, -60], [60.8, -54]]), [1.6, 1.2], "tendon", front)
  ];
});

/* ------------------- MS3 · recto del abdomen y su vaina ------------------- */
const edges = [-103, -89.5, -75, -60.5, -45, -8];
const rectus = both((s) => {
  const S = (p) => sx(p, s);
  const out = [blob(S([[2, -103], [14.5, -101], [26, -92], [30.5, -76], [30, -56], [27.5, -36], [20, -18], [9, -9], [2, -7]]), "fascia", front)];
  const outer = [14.4, 15.4, 15.6, 15.2, 12.2];
  for (let k = 0; k < 5; k++) {
    const y0 = edges[k] + 0.7, y1 = edges[k + 1] - 0.7, ym = (y0 + y1) / 2, xo = outer[k];
    out.push(blob(S([[2.6, y0 + 0.6], [8, y0 - 0.4], [xo, y0 + 1.4], [xo + 0.8, ym], [xo, y1 - 1.4], [8, y1 + 0.4], [2.6, y1 - 0.6]]), "muscle", front));
  }
  return out;
});
const rectusDetail = [
  trace([[0, -104], [0, -7]], "tendon", 1.1, front),
  disc(0, -44, 1.3, 2, "cavity", { ...front, detail: true, shade: false })
];

/* ---------------------- MS4 · cuádriceps femoral ---------------------- */
const quadriceps = both((s) => {
  const S = (p) => sx(p, s);
  return [
    blob(S([[28, -4], [34, 12], [35.4, 36], [33.4, 62], [29.4, 82], [25, 91], [24.4, 70], [25, 40], [25.6, 12]]), "muscle", front),
    blob(S([[16, 40], [19.5, 52], [22, 70], [22.4, 88], [17, 95], [12.6, 88], [12, 72], [13.4, 54]]), "muscle", front),
    bar(S([[27.5, -30], [24, -8], [21.6, 40], [20.6, 78], [20.4, 87]]), [2.4, 5.2, 6.4, 4.8, 2.2], "muscle", front),
    trace(S([[25.2, -14], [22.8, 30], [21.2, 78]]), "muscle", 0.8, front),
    trace(S([[31, 4], [33, 36], [28.6, 80]]), "muscle", 0.8, front),
    trace(S([[17, 52], [19, 72], [19, 90]]), "muscle", 0.8, front),
    bar(S([[20.4, 86], [20.4, 92]]), [3, 2.6], "tendon", front),
    bar(S([[20.2, 97], [19.6, 106]]), [2.4, 2], "tendon", front)
  ];
});

/* ---------------------- MS5 · gastrocnemio (posterior) ---------------------- */
const gastro = both((s) => {
  const S = (p) => sx(p, s);
  return [
    bar(S([[16, 100], [14.4, 118], [15.6, 144], [18.4, 170]]), [4, 8.2, 7, 2], "muscle", back),
    bar(S([[22.6, 100], [23.4, 118], [23, 142], [20.6, 170]]), [3.4, 6.6, 5.6, 2], "muscle", back),
    bar(S([[19.4, 168], [19.2, 190], [19, 203]]), [3.4, 3, 3.4], "tendon", back),
    trace(S([[15.4, 108], [14.8, 130], [17.6, 160]]), "muscle", 0.8, back),
    trace(S([[23.2, 108], [23.6, 128], [21, 160]]), "muscle", 0.8, back)
  ];
});

/* ----------------- MP1 · infraespinoso y redondo menor (posterior) ----------------- */
const rotator = both((s) => {
  const S = (p) => sx(p, s);
  return [
    blob(S([[12.5, -130.5], [24, -133], [36, -131], [45.5, -126.5], [44, -120], [38, -117.5], [28, -113.5], [17, -111], [12, -117]]), "muscleDeep", back),
    trace(S([[14, -126], [30, -126], [43, -124]]), "muscleDeep", 0.8, back),
    trace(S([[14, -118], [30, -119.5], [42, -121.5]]), "muscleDeep", 0.8, back),
    bar(S([[31, -114.5], [40, -118.5], [48, -122]]), [2.5, 2.8, 2], "muscleDeep", back)
  ];
});

/* ----------------------- MP2 · iliopsoas (anterior) ----------------------- */
const psoas = both((s) => {
  const S = (p) => sx(p, s);
  return [
    blob(S([[30, -50], [23.5, -53], [16, -51], [14, -40], [15, -28], [20, -20], [26, -14], [29, -26], [29.5, -40]]), "muscleDeep", front),
    bar(S([[9.5, -78], [12.5, -56], [17.5, -33], [24, -14], [27.2, 3]]), [3, 4.6, 6, 5.2, 2.6], "muscleDeep", front),
    trace(S([[10.5, -72], [14, -50], [20, -26], [25, -8]]), "muscleDeep", 0.8, front)
  ];
});

/* --------------- MP3 · pronador redondo y flexores profundos --------------- */
const forearm = both((s) => {
  const S = (p) => sx(p, s);
  return [
    bar(S([[57.2, -48], [60.5, -26], [66, -4], [68.6, 4]]), [3, 4.6, 3.6, 1.8], "muscleDeep", front),
    bar(S([[58.5, -52], [63.8, -39], [69.8, -24]]), [2.4, 3.2, 1.8], "muscleDeep", front),
    blob(S([[64.5, -1], [71, -3], [75.6, 0.5], [75, 5], [68, 6.5], [64, 4.5]]), "muscleDeep", front),
    trace(S([[59, -44], [62.6, -24], [67, -4]]), "muscleDeep", 0.8, front)
  ];
});

/* --------------------- MP4 · tibial anterior --------------------- */
const tibialis = both((s) => {
  const S = (p) => sx(p, s);
  return [
    bar(S([[23.6, 106], [23.6, 128], [22, 160], [18.2, 194], [15, 210]]), [3.4, 5.6, 4.2, 1.8, 1.4], "muscleDeep", front),
    trace(S([[23.4, 112], [22.6, 140], [20, 172]]), "muscleDeep", 0.8, front)
  ];
});

export const MUSCLES = {
  sm_deltoid: { z: 1, shapes: deltoid },
  sm_pectoralis_biceps: { z: 2, shapes: pecBiceps },
  sm_rectus_abdominis: { z: 2, shapes: [...rectus, ...rectusDetail] },
  sm_quadriceps_femoris: { z: 2, shapes: quadriceps },
  sm_gastrocnemius: { z: 2, shapes: gastro },
  dm_infraspinatus_teres: { z: 1, shapes: rotator },
  dm_iliopsoas: { z: 1, shapes: psoas },
  dm_pronator_forearm: { z: 1, shapes: forearm },
  dm_tibialis_anterior: { z: 1, shapes: tibialis }
};
