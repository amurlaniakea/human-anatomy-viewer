// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Silueta corporal de referencia (canon de 8 cabezas, 440 unidades de alto,
 * origen en el centro del cuerpo). La usan la vista de fondo y las zonas de
 * dermatomas. Mitad derecha de la imagen, del vértice al periné.
 */
import { spline, halfClosed } from "./geom.js";

export const BODY_RIGHT = [
  [0, -220], [8.5, -218.6], [14.6, -213], [18, -205], [19, -195], [18.4, -186], [16.8, -179], [13.6, -173.5],
  [12.2, -170.5], [12.9, -165], [14.2, -159.5],
  // trapecio y hombro
  [20, -155.2], [31, -150.6], [43, -146.4], [51, -143.4], [56.5, -138], [59, -129],
  // brazo, codo, antebrazo
  [61.8, -116], [64.8, -100], [66.6, -84], [69, -68], [70.2, -57], [72.8, -40], [75.5, -22], [77.8, -4], [78.4, 6],
  // mano (con pulgar lateral)
  [80.5, 13], [84, 20.5], [88.4, 27.5], [89.8, 33], [87.6, 37.2], [84.8, 35.8], [83.6, 40], [83.8, 47], [82.2, 55],
  [78.6, 60.5], [74.6, 62.4], [70.2, 61.8], [66.4, 58.6], [64.9, 50], [64.5, 38], [64, 22], [63.8, 11], [64.2, 6],
  // cara interna del antebrazo y brazo hasta la axila
  [59, -12], [55, -32], [52, -48], [50.5, -58], [49, -72], [46.5, -88], [44.5, -104], [42.4, -118], [41.4, -124.5, 1],
  // tronco y cadera
  [39.6, -112], [38.2, -98], [36.9, -84], [34.8, -70], [33.4, -58], [33.9, -45], [36, -32], [39, -18], [40.6, -6],
  // muslo, rodilla, pierna
  [39.9, 6], [38.2, 22], [36.5, 40], [34.4, 60], [31.6, 78], [28.6, 90], [27.6, 98], [28.4, 106], [30.8, 122],
  [33, 138], [32.6, 152], [30.8, 170], [29.2, 188], [27.9, 200], [27.7, 206],
  // pie
  [30.8, 211.5], [32, 217], [29.5, 221], [23, 222.8], [16, 222.4], [9.6, 220.4], [8.6, 215.5], [9.4, 210.5], [10.3, 205.5],
  // cara interna de la pierna y muslo hasta el periné
  [10.1, 196], [9.6, 188], [7.8, 165], [6, 145], [5.4, 130], [6.6, 112], [6.4, 100], [5.6, 84], [4.2, 64], [3.2, 44],
  [2.4, 26], [1.6, 17], [0, 12, 1]
];

export const BODY_D = spline(halfClosed(BODY_RIGHT), { closed: true });
