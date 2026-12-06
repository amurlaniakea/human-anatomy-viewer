<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
<!-- Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com> -->

# Human Anatomy Viewer (`human-anatomy-viewer`)

**Live Demo (GitHub Pages):** [https://amurlaniakea.github.io/human-anatomy-viewer/](https://amurlaniakea.github.io/human-anatomy-viewer/)  
**Repository:** [https://github.com/amurlaniakea/human-anatomy-viewer](https://github.com/amurlaniakea/human-anatomy-viewer)

**ES** · **EN** · **FR**

> *«Tecnósfera al servicio de la Biósfera.» — «La Paz Es El Camino.»*  
> **MagoPredator + SPAIN** · Pedro Sordo Martínez (`amurlaniakea@gmail.com`) · License **AGPL-3.0-or-later**

---

## Español (ES)

Visor educativo y clínico de anatomía humana en **2D Multi-Canvas** (*zero-dependencies*, HTML5/CSS3/Vanilla JS) diseñado para docencia universitaria, medicina y enfermería.

### Demo en vivo
- **Aplicación desplegada:** [https://amurlaniakea.github.io/human-anatomy-viewer/](https://amurlaniakea.github.io/human-anatomy-viewer/)

### Arquitectura técnica clave
- **7 capas anatómicas superpuestas** en `<canvas>` independientes (epidermis/dermis y dermatomas, muscular superficial, muscular profundo, cardiovascular, sistema nervioso, endocrino/órganos viscerales y sistema óseo) con control de visibilidad, opacidad y modo *Solo*.
- **Color Picking en buffer oculto** (`#000001`–`#000024`) para identificación instantánea de 36 estructuras con nomenclatura *Terminologia Anatomica* (TA), perlas clínicas y de enfermería, modo disección con enfoque suave y quiz práctico.
- **Trilingüe (ES / EN / FR)** con modo oscuro por defecto y modo claro (`data-theme`).

### Referencias científicas y nomenclatura
- *Federative International Programme on Anatomical Terminology (FIPAT)*. *Terminologia Anatomica (TA)*. [https://fipat.riebel.org/](https://fipat.riebel.org/)
- *Standring, S. (Ed.)*. *Gray's Anatomy: The Anatomical Basis of Clinical Practice*. Elsevier. DOI: `10.1016/C2017-0-02321-2`
- *Moore, K. L., Dalley, A. F., & Agur, A. M. R.* *Clinically Oriented Anatomy*. Wolters Kluwer. DOI: `10.1097/00004724-199911000-00039`

### Pruebas y despliegue
- Tests nativos en Node.js: `node --test tests/*.test.js`
- Despliegue estático en GitHub Pages mediante `.github/workflows/pages.yml`.

### Ejecutar en local

[#ejecutar-en-local](#ejecutar-en-local)

La aplicación usa módulos ES (`js/app.js`), que los navegadores no cargan desde `file://`. Sirve la carpeta con cualquier servidor estático: `python3 -m http.server 8000` y abre `http://localhost:8000/`.

### Estructura

[#estructura](#estructura)

`index.html` (marcado) · `css/styles.css` (estilos) · `js/app.js` (estado, cámara, interacción, inspector y quiz) · `js/data/` (capas y 36 estructuras con su contenido trilingüe) · `js/i18n.js` (interfaz ES/EN/FR) · `tests/` (integridad de datos, i18n y dibujo).

### Cómo citar

[#cómo-citar](#cómo-citar)

Consulta `CITATION.cff` (GitHub muestra el botón «Cite this repository»). El DOI de Zenodo se añadirá al publicar la primera release.

---

## English (EN)

Educational and clinical **2D Multi-Canvas** human anatomy viewer (*zero-dependencies*, HTML5/CSS3/Vanilla JS) built for university teaching, medicine, and nursing.

### Live Demo
- **Deployed app:** [https://amurlaniakea.github.io/human-anatomy-viewer/](https://amurlaniakea.github.io/human-anatomy-viewer/)

### Key technical architecture
- **7 stacked anatomical `<canvas>` layers** (integumentary/dermatomes, superficial muscular, deep muscular, cardiovascular, nervous, endocrine/visceral organs, and skeletal) with visibility, opacity, and *Solo* controls.
- **Offscreen Color Picking buffer** (`#000001`–`#000024`) for instant hit-testing across 36 structures with *Terminologia Anatomica* (TA) terms, clinical/nursing pearls, smooth dissection isolation, and practical quiz mode.
- **Trilingual (ES / EN / FR)** with high-contrast dark mode by default and light mode (`data-theme`).

### Scientific & nomenclature references
- *Federative International Programme on Anatomical Terminology (FIPAT)*. *Terminologia Anatomica (TA)*. [https://fipat.riebel.org/](https://fipat.riebel.org/)
- *Standring, S. (Ed.)*. *Gray's Anatomy: The Anatomical Basis of Clinical Practice*. Elsevier. DOI: `10.1016/C2017-0-02321-2`
- *Moore, K. L., Dalley, A. F., & Agur, A. M. R.* *Clinically Oriented Anatomy*. Wolters Kluwer. DOI: `10.1097/00004724-199911000-00039`


### Run locally

The app uses ES modules (`js/app.js`), which browsers will not load from `file://`. Serve the folder with any static server: `python3 -m http.server 8000`, then open `http://localhost:8000/`.

### How to cite

See `CITATION.cff` (GitHub shows a "Cite this repository" button). The Zenodo DOI will be added with the first release.

---

## Français (FR)

Visionneuse éducative et clinique d'anatomie humaine en **2D Multi-Canvas** (*zero-dependencies*, HTML5/CSS3/Vanilla JS) conçue pour l'enseignement universitaire, la médecine et les soins infirmiers.

### Démo en direct
- **Application déployée :** [https://amurlaniakea.github.io/human-anatomy-viewer/](https://amurlaniakea.github.io/human-anatomy-viewer/)

### Architecture technique clé
- **7 couches anatomiques superposées** sur `<canvas>` distincts (tégument/dermatomes, musculaire superficiel, musculaire profond, cardiovasculaire, système nerveux, endocrinien/viscères et squelette) avec gestion d'opacité, visibilité et mode *Solo*.
- **Color Picking sur tampon hors écran** (`#000001`–`#000024`) pour l'identification rapide de 36 structures avec *Terminologia Anatomica* (TA), perles cliniques/soins, dissection ciblée et quiz pratique.
- **Trilingue (ES / EN / FR)** avec thème sombre par défaut et thème clair (`data-theme`).

### Références scientifiques et nomenclature
- *Federative International Programme on Anatomical Terminology (FIPAT)*. *Terminologia Anatomica (TA)*. [https://fipat.riebel.org/](https://fipat.riebel.org/)
- *Standring, S. (Éd.)*. *Gray's Anatomy: The Anatomical Basis of Clinical Practice*. Elsevier. DOI : `10.1016/C2017-0-02321-2`
- *Moore, K. L., Dalley, A. F., & Agur, A. M. R.* *Clinically Oriented Anatomy*. Wolters Kluwer. DOI : `10.1097/00004724-199911000-00039`

### Exécution locale

L'application utilise des modules ES (`js/app.js`) que les navigateurs ne chargent pas depuis `file://`. Servez le dossier avec un serveur statique : `python3 -m http.server 8000`, puis ouvrez `http://localhost:8000/`.

### Comment citer

Voir `CITATION.cff` (GitHub affiche le bouton « Cite this repository »). Le DOI Zenodo sera ajouté lors de la première release.

## 📧 Contacto

- **Autor**: Pedro Sordo Martínez
- **e-mail**: amurlaniakea@gmail.com
- **Hugging Face**: [MagoPredator](https://huggingface.co/MagoPredator)

## Licencia

AGPL-3.0-or-later. Texto completo en `LICENSE`.

© 2026 Pedro Sordo Martínez