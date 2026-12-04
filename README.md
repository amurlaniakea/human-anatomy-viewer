<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
<!-- Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com> -->

# Human Anatomy Viewer (`human-anatomy-viewer`)

**ES** · **EN** · **FR**

> *«Tecnósfera al servicio de la Biósfera.» — «La Paz Es El Camino.»*  
> **MagoPredator + SPAIN** · Pedro Sordo Martínez (`amurlaniakea@gmail.com`) · Licencia **AGPL-3.0-or-later**

---

## Español (ES)

Visor educativo y clínico de anatomía humana en **2D Multi-Canvas** (*zero-dependencies*, HTML5/CSS3/Vanilla JS) pensado para docencia universitaria, medicina y enfermería.

### Arquitectura técnica clave
- **7 capas anatómicas superpuestas** en `<canvas>` independientes (epidermis/dermis y dermatomas, muscular superficial, muscular profundo, cardiovascular, sistema nervioso, endocrino/órganos viscerales y sistema óseo) con control de visibilidad, opacidad y modo *Solo*.
- **Color Picking en buffer oculto** (`#000001`–`#000024`) para identificación instantánea de 36 estructuras con nomenclatura *Terminologia Anatomica* (TA), perlas clínicas/enfermería, modo disección con enfoque suave y quiz práctico.
- **Trilingüe (ES / EN / FR)** con modo oscuro por defecto y modo claro (`data-theme`).

### Referencias científicas y nomenclatura
- *Federative International Programme on Anatomical Terminology (FIPAT)*. *Terminologia Anatomica (TA)*. [https://fipat.riebel.org/](https://fipat.riebel.org/)
- *Standring, S. (Ed.)*. *Gray's Anatomy: The Anatomical Basis of Clinical Practice*. Elsevier. DOI: `10.1016/C2017-0-02321-2`
- *Moore, K. L., Dalley, A. F., & Agur, A. M. R.* *Clinically Oriented Anatomy*. Wolters Kluwer. DOI: `10.1097/00004724-199911000-00039`

### Pruebas y despliegue
- Tests nativos en Node.js 22+: `node --test tests/*.test.js`
- Despliegue estático en GitHub Pages mediante `.github/workflows/pages.yml`.

---

## English (EN)

Educational and clinical **2D Multi-Canvas** human anatomy viewer (*zero-dependencies*, HTML5/CSS3/Vanilla JS) for university teaching, medicine, and nursing.

### Key technical architecture
- **7 stacked anatomical `<canvas>` layers** (integumentary/dermatomes, superficial muscular, deep muscular, cardiovascular, nervous, endocrine/visceral organs, and skeletal) with visibility, opacity, and *Solo* controls.
- **Offscreen Color Picking buffer** (`#000001`–`#000024`) for instant hit-testing across 36 structures with *Terminologia Anatomica* (TA) terms, clinical/nursing pearls, smooth dissection isolation, and practical quiz mode.
- **Trilingual (ES / EN / FR)** with high-contrast dark mode by default and light mode (`data-theme`).

### Scientific & nomenclature references
- *Federative International Programme on Anatomical Terminology (FIPAT)*. *Terminologia Anatomica (TA)*. [https://fipat.riebel.org/](https://fipat.riebel.org/)
- *Standring, S. (Ed.)*. *Gray's Anatomy: The Anatomical Basis of Clinical Practice*. Elsevier. DOI: `10.1016/C2017-0-02321-2`
- *Moore, K. L., Dalley, A. F., & Agur, A. M. R.* *Clinically Oriented Anatomy*. Wolters Kluwer. DOI: `10.1097/00004724-199911000-00039`

---

## Français (FR)

Visionneuse éducative et clinique d'anatomie humaine en **2D Multi-Canvas** (*zero-dependencies*, HTML5/CSS3/Vanilla JS) conçue pour l'enseignement universitaire, la médecine et les soins infirmiers.

### Architecture technique clé
- **7 couches anatomiques superposées** sur `<canvas>` distincts (tégument/dermatomes, musculaire superficiel, musculaire profond, cardiovasculaire, système nerveux, endocrinien/viscères et squelette) avec gestion d'opacité, visibilité et mode *Solo*.
- **Color Picking sur tampon hors écran** (`#000001`–`#000024`) pour l'identification rapide de 36 structures avec *Terminologia Anatomica* (TA), perles cliniques/soins, dissection ciblée et quiz pratique.
- **Trilingue (ES / EN / FR)** avec thème sombre par défaut et thème clair (`data-theme`).

### Références scientifiques et nomenclature
- *Federative International Programme on Anatomical Terminology (FIPAT)*. *Terminologia Anatomica (TA)*. [https://fipat.riebel.org/](https://fipat.riebel.org/)
- *Standring, S. (Éd.)*. *Gray's Anatomy: The Anatomical Basis of Clinical Practice*. Elsevier. DOI : `10.1016/C2017-0-02321-2`
- *Moore, K. L., Dalley, A. F., & Agur, A. M. R.* *Clinically Oriented Anatomy*. Wolters Kluwer. DOI : `10.1097/00004724-199911000-00039`