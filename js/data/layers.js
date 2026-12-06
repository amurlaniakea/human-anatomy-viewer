// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

/** Las 7 capas anatómicas del atlas, en orden de interfaz (superficial → profunda). */
export const LAYERS_CONFIG = [
  {
    id: "integumentary",
    canvasId: "layer-integumentary",
    color: "#e2b08e",
    defaultOpacity: 0.25,
    defaultVisible: true,
    label: {
      es: "1. Epidermis / Dermis (Dermatomas)",
      en: "1. Epidermis / Dermis (Dermatomes)",
      fr: "1. Épiderme / Derme (Dermatomes)"
    }
  },
  {
    id: "superficial-muscle",
    canvasId: "layer-superficial-muscle",
    color: "#ef4444",
    defaultOpacity: 0.72,
    defaultVisible: true,
    label: {
      es: "2. Muscular Superficial",
      en: "2. Superficial Muscular",
      fr: "2. Musculaire Superficiel"
    }
  },
  {
    id: "deep-muscle",
    canvasId: "layer-deep-muscle",
    color: "#991b1b",
    defaultOpacity: 0.80,
    defaultVisible: true,
    label: {
      es: "3. Muscular Profundo",
      en: "3. Deep Muscular",
      fr: "3. Musculaire Profond"
    }
  },
  {
    id: "cardiovascular",
    canvasId: "layer-cardiovascular",
    color: "#f43f5e",
    defaultOpacity: 0.92,
    defaultVisible: true,
    label: {
      es: "4. Cardiovascular (Art. y Venas)",
      en: "4. Cardiovascular (Art. & Veins)",
      fr: "4. Cardiovasculaire (Art. & Veines)"
    }
  },
  {
    id: "nervous",
    canvasId: "layer-nervous",
    color: "#facc15",
    defaultOpacity: 0.90,
    defaultVisible: true,
    label: {
      es: "5. Sistema Nervioso (SNC / Plexos)",
      en: "5. Nervous System (CNS / Plexuses)",
      fr: "5. Système Nerveux (SNC / Plexus)"
    }
  },
  {
    id: "endocrine",
    canvasId: "layer-endocrine",
    color: "#14b8a6",
    defaultOpacity: 0.92,
    defaultVisible: true,
    label: {
      es: "6. Endocrino y Órganos Viscerales",
      en: "6. Endocrine & Visceral Organs",
      fr: "6. Endocrinien et Organes Viscéraux"
    }
  },
  {
    id: "bone",
    canvasId: "layer-bone",
    color: "#e2e8f0",
    defaultOpacity: 0.95,
    defaultVisible: true,
    label: {
      es: "7. Sistema Óseo y Articulaciones",
      en: "7. Skeletal System & Joints",
      fr: "7. Système Squelettique et Articulations"
    }
  }
];
