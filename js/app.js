// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Atlas Clínico de Anatomía Humana 2D Multi-Canvas (zero dependencias).
 * Punto de entrada: estado, DOM, cámara, interacción, inspector y quiz.
 */
import { LAYERS_CONFIG } from "./data/layers.js";
import { ANATOMY_STRUCTURES } from "./data/structures.js";
import { I18N } from "./i18n.js";
import { drawStructureVector } from "./draw-legacy.js";

/* -----------------------------------------------------------------------
   ESTADO CENTRAL
   ----------------------------------------------------------------------- */
const state = {
  lang: "es",
  theme: "dark",
  activeTab: "inspector", // "inspector" | "quiz"
  selectedId: "c_heart_coronaries",
  hoveredId: null,
  isolatedId: null,
  pinsVisible: true,
  searchQuery: "",
  viewport: {
    scale: 1.0,
    offsetX: 0,
    offsetY: 0,
    targetScale: null,
    targetOffsetX: null,
    targetOffsetY: null
  },
  layers: LAYERS_CONFIG.reduce((acc, cfg) => {
    acc[cfg.id] = {
      visible: cfg.defaultVisible,
      opacity: cfg.defaultOpacity
    };
    return acc;
  }, {}),
  quiz: {
    targetId: "c_heart_coronaries",
    answeredId: null,
    isCorrect: null,
    score: 0,
    streak: 0,
    total: 0
  }
};

/* -----------------------------------------------------------------------
   REFERENCIAS DEL DOM Y CONTEXTOS CANVAS
   ----------------------------------------------------------------------- */
const viewportContainer = document.getElementById("viewport-container");
const gridCanvas = document.getElementById("canvas-grid");
const interactionCanvas = document.getElementById("canvas-interaction");
const pickingCanvas = document.getElementById("canvas-picking");
const pickingCtx = pickingCanvas.getContext("2d", { willReadFrequently: true });
const pinsOverlay = document.getElementById("pins-overlay");

const layerContexts = {};
for (const cfg of LAYERS_CONFIG) {
  const el = document.getElementById(cfg.canvasId);
  layerContexts[cfg.id] = { canvas: el, ctx: el.getContext("2d") };
}

const hudZoomVal = document.getElementById("hud-zoom-val");
const hudCoordVal = document.getElementById("hud-coord-val");
const hudModeVal = document.getElementById("hud-mode-val");
const hudAnchorVal = document.getElementById("hud-anchor-val");
const hoverReadout = document.getElementById("hover-readout");
const inspectorBody = document.getElementById("inspector-body");
const quizScoreBadge = document.getElementById("quiz-score-badge");

const MIN_SCALE = 0.5;
const MAX_SCALE = 4.5;
const WORLD_BOUND_X = 240;
const WORLD_BOUND_Y = 260;

let canvasWidth = 800;
let canvasHeight = 600;
let dpr = 1;
let lastWheelTime = 0;

/* -----------------------------------------------------------------------
   GEODÉSICAS DE REFERENCIA CON BRILLO NEÓN (shadowBlur) Y PAN/ZOOM
   ----------------------------------------------------------------------- */
function worldToScreen(wx, wy) {
  return {
    x: canvasWidth / 2 + state.viewport.offsetX + wx * state.viewport.scale,
    y: canvasHeight / 2 + state.viewport.offsetY + wy * state.viewport.scale
  };
}

function screenToWorld(sx, sy) {
  return {
    x: (sx - canvasWidth / 2 - state.viewport.offsetX) / state.viewport.scale,
    y: (sy - canvasHeight / 2 - state.viewport.offsetY) / state.viewport.scale
  };
}

function renderGridCanvas() {
  const ctx = gridCanvas.getContext("2d");
  const isDark = state.theme === "dark";
  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  const originX = canvasWidth / 2 + state.viewport.offsetX;
  const originY = canvasHeight / 2 + state.viewport.offsetY;
  const step = 50 * state.viewport.scale;

  if (step > 14) {
    ctx.strokeStyle = isDark ? "rgba(56, 189, 248, 0.06)" : "rgba(2, 132, 199, 0.07)";
    ctx.lineWidth = 1;
    const startX = ((originX % step) + step) % step;
    const startY = ((originY % step) + step) % step;
    for (let x = startX; x < canvasWidth; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvasHeight);
      ctx.stroke();
    }
    for (let y = startY; y < canvasHeight; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvasWidth, y);
      ctx.stroke();
    }
  }

  // Geodésicas anatómicas (plano sagital medio, coronal y anillos) con glow
  ctx.shadowColor = isDark ? "#38bdf8" : "#0284c7";
  ctx.shadowBlur = isDark ? 14 : 7;
  ctx.strokeStyle = isDark ? "rgba(56, 189, 248, 0.48)" : "rgba(2, 132, 199, 0.42)";
  ctx.lineWidth = 1.3;

  ctx.beginPath();
  ctx.moveTo(originX, 0);
  ctx.lineTo(originX, canvasHeight);
  ctx.stroke();

  ctx.shadowColor = isDark ? "#2dd4bf" : "#0d9488";
  ctx.strokeStyle = isDark ? "rgba(45, 212, 191, 0.36)" : "rgba(13, 148, 136, 0.34)";
  ctx.beginPath();
  ctx.moveTo(0, originY);
  ctx.lineTo(canvasWidth, originY);
  ctx.stroke();

  for (const r of [110, 210]) {
    ctx.beginPath();
    ctx.arc(originX, originY, r * state.viewport.scale, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

function renderAllLayersAndPickingBuffer() {
  const isDark = state.theme === "dark";

  pickingCtx.save();
  pickingCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  pickingCtx.clearRect(0, 0, canvasWidth, canvasHeight);
  pickingCtx.translate(canvasWidth / 2 + state.viewport.offsetX, canvasHeight / 2 + state.viewport.offsetY);
  pickingCtx.scale(state.viewport.scale, state.viewport.scale);

  for (const cfg of LAYERS_CONFIG) {
    const entry = layerContexts[cfg.id];
    const ctx = entry.ctx;
    const layerState = state.layers[cfg.id];

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    if (!layerState.visible || layerState.opacity <= 0) {
      ctx.restore();
      continue;
    }

    ctx.translate(canvasWidth / 2 + state.viewport.offsetX, canvasHeight / 2 + state.viewport.offsetY);
    ctx.scale(state.viewport.scale, state.viewport.scale);

    const itemsInLayer = ANATOMY_STRUCTURES.filter((s) => s.layer === cfg.id);
    for (const item of itemsInLayer) {
      let alpha = layerState.opacity;
      if (state.isolatedId) {
        alpha = state.isolatedId === item.id ? layerState.opacity : layerState.opacity * 0.10;
      }
      ctx.globalAlpha = Math.max(0.03, Math.min(1, alpha));
      drawStructureVector(ctx, item.id, false, isDark);

      if (alpha > 0.08) {
        drawStructureVector(pickingCtx, item.id, true, isDark);
      }
    }

    ctx.restore();
  }

  pickingCtx.restore();
  renderOverlayHighlightAndPins();
}

function renderOverlayHighlightAndPins() {
  const ctx = interactionCanvas.getContext("2d");
  const isDark = state.theme === "dark";

  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.translate(canvasWidth / 2 + state.viewport.offsetX, canvasHeight / 2 + state.viewport.offsetY);
  ctx.scale(state.viewport.scale, state.viewport.scale);

  const highlightId = state.hoveredId || state.selectedId;
  if (highlightId) {
    ctx.save();
    ctx.shadowColor = isDark ? "#2dd4bf" : "#0284c7";
    ctx.shadowBlur = 16;
    ctx.globalAlpha = 0.42;
    drawStructureVector(ctx, highlightId, false, isDark);
    ctx.restore();
  }

  ctx.restore();

  pinsOverlay.classList.toggle("hidden-pins", !state.pinsVisible);
  const pinButtons = pinsOverlay.querySelectorAll(".pin-marker");
  pinButtons.forEach((btn) => {
    const id = btn.dataset.structureId;
    const item = ANATOMY_STRUCTURES.find((s) => s.id === id);
    if (!item) return;
    const scr = worldToScreen(item.focus.x, item.focus.y);
    btn.style.left = `${scr.x}px`;
    btn.style.top = `${scr.y}px`;
    const isQuizTarget = state.activeTab === "quiz" && state.quiz.targetId === id;
    const isSelected = state.selectedId === id;
    btn.style.borderColor = isQuizTarget
      ? "var(--accent-rose)"
      : isSelected
      ? "var(--accent-teal)"
      : "var(--accent-amber)";
    btn.style.color = isQuizTarget
      ? "var(--accent-rose)"
      : isSelected
      ? "var(--accent-teal)"
      : "var(--accent-amber)";
  });

  hudZoomVal.textContent = `${Math.round(state.viewport.scale * 100)}%`;
  const t = I18N[state.lang];
  hudModeVal.textContent = state.isolatedId ? t.modeDissection : t.modeExplore;
  const activeAnchorItem =
    ANATOMY_STRUCTURES.find((s) => s.id === (state.isolatedId || state.selectedId)) ||
    ANATOMY_STRUCTURES[0];
  hudAnchorVal.textContent = `${activeAnchorItem.focus.x}, ${activeAnchorItem.focus.y}`;
  document.getElementById("i18n-dissection-btn").textContent =
    state.isolatedId ? t.dissectionOn : t.dissectionOff;
  document.getElementById("btn-dissection-toolbar").classList.toggle("active", Boolean(state.isolatedId));
}

/* -----------------------------------------------------------------------
   COLOR PICKING (0 ms), CAMARA DETERMINISTA Y MODO DISECCION
   ----------------------------------------------------------------------- */
function pickStructureAtScreenPoint(sx, sy) {
  const px = Math.floor(sx * dpr);
  const py = Math.floor(sy * dpr);
  if (px < 0 || py < 0 || px >= pickingCanvas.width || py >= pickingCanvas.height) {
    return null;
  }
  const rgba = pickingCtx.getImageData(px, py, 1, 1).data;
  const hex = `#${[rgba[0], rgba[1], rgba[2]]
    .map((v) => v.toString(16).padStart(2, "0"))
    .join("")}`.toLowerCase();
  if (hex === "#000000") return null;
  return ANATOMY_STRUCTURES.find((s) => s.colorId.toLowerCase() === hex) || null;
}

function clampViewportOffsets(scale, offsetX, offsetY) {
  // Mantiene el ancla anatómica dentro de un margen seguro respecto al centro del lienzo
  const maxOffsetX = Math.max(90, WORLD_BOUND_X * scale + canvasWidth * 0.25);
  const maxOffsetY = Math.max(110, WORLD_BOUND_Y * scale + canvasHeight * 0.25);
  return {
    x: Math.max(-maxOffsetX, Math.min(maxOffsetX, offsetX)),
    y: Math.max(-maxOffsetY, Math.min(maxOffsetY, offsetY))
  };
}

function cancelCameraAnimation() {
  const vp = state.viewport;
  vp.targetScale = null;
  vp.targetOffsetX = null;
  vp.targetOffsetY = null;
}

function setCameraTargetForStructure(item, desiredScale) {
  const vp = state.viewport;
  const clampedScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, desiredScale));
  // Centramos en el ancla anatómica del mundo (focusX, focusY) sin depender de píxeles del cursor
  const rawOffsetX = -item.focus.x * clampedScale;
  const rawOffsetY = -item.focus.y * clampedScale;
  const clampedOffset = clampViewportOffsets(clampedScale, rawOffsetX, rawOffsetY);

  vp.targetScale = clampedScale;
  vp.targetOffsetX = clampedOffset.x;
  vp.targetOffsetY = clampedOffset.y;
}

function resetCameraImmediateOrSmooth(smooth = true) {
  const vp = state.viewport;
  if (!smooth) {
    cancelCameraAnimation();
    vp.scale = 1.0;
    vp.offsetX = 0;
    vp.offsetY = 0;
    renderGridCanvas();
    renderAllLayersAndPickingBuffer();
    return;
  }
  vp.targetScale = 1.0;
  vp.targetOffsetX = 0;
  vp.targetOffsetY = 0;
}

function toggleIsolation(structureId) {
  const targetId = structureId || state.selectedId;
  const item = ANATOMY_STRUCTURES.find((s) => s.id === targetId);
  if (!item) return;

  if (state.isolatedId === item.id) {
    state.isolatedId = null;
    resetCameraImmediateOrSmooth(true);
  } else {
    state.isolatedId = item.id;
    state.selectedId = item.id;
    state.layers[item.layer].visible = true;
    if (state.layers[item.layer].opacity < 0.55) {
      state.layers[item.layer].opacity = 0.92;
    }
    setCameraTargetForStructure(item, item.focus.scale);
  }

  renderSearchResults();
  renderLayerControls();
  renderAllLayersAndPickingBuffer();
  renderInspector();
}

function stepSmoothCamera() {
  const vp = state.viewport;
  let moved = false;
  if (vp.targetScale !== null && vp.targetOffsetX !== null && vp.targetOffsetY !== null) {
    const dS = vp.targetScale - vp.scale;
    const dX = vp.targetOffsetX - vp.offsetX;
    const dY = vp.targetOffsetY - vp.offsetY;
    if (Math.abs(dS) < 0.002 && Math.abs(dX) < 0.25 && Math.abs(dY) < 0.25) {
      vp.scale = vp.targetScale;
      const clamped = clampViewportOffsets(vp.scale, vp.targetOffsetX, vp.targetOffsetY);
      vp.offsetX = clamped.x;
      vp.offsetY = clamped.y;
      cancelCameraAnimation();
      moved = true;
    } else {
      const alpha = 0.16;
      const nextScale = vp.scale + dS * alpha;
      const rawNextX = vp.offsetX + dX * alpha;
      const rawNextY = vp.offsetY + dY * alpha;
      const clamped = clampViewportOffsets(nextScale, rawNextX, rawNextY);
      vp.scale = nextScale;
      vp.offsetX = clamped.x;
      vp.offsetY = clamped.y;
      moved = true;
    }
  }

  if (moved) {
    renderGridCanvas();
    renderAllLayersAndPickingBuffer();
  }
  requestAnimationFrame(stepSmoothCamera);
}

function zoomAroundPoint(factor, sx, sy) {
  cancelCameraAnimation();
  const vp = state.viewport;
  const nextScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, vp.scale * factor));
  const actualFactor = nextScale / vp.scale;
  if (actualFactor === 1) return;

  const cx = canvasWidth / 2 + vp.offsetX;
  const cy = canvasHeight / 2 + vp.offsetY;
  const rawOffsetX = sx - (sx - cx) * actualFactor - canvasWidth / 2;
  const rawOffsetY = sy - (sy - cy) * actualFactor - canvasHeight / 2;
  const clamped = clampViewportOffsets(nextScale, rawOffsetX, rawOffsetY);

  vp.scale = nextScale;
  vp.offsetX = clamped.x;
  vp.offsetY = clamped.y;
  renderGridCanvas();
  renderAllLayersAndPickingBuffer();
}

function normalizeSearchText(text) {
  return String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function renderSearchResults() {
  const container = document.getElementById("search-results");
  if (!container) return;

  const q = normalizeSearchText(state.searchQuery);
  const matches = ANATOMY_STRUCTURES.filter((item) => {
    if (!q) return true;
    const fields = [
      item.id,
      item.pinCode,
      item.colorId,
      item.layer,
      item.latin,
      item.name && item.name[state.lang],
      item.name && item.name.es,
      item.name && item.name.en,
      item.name && item.name.fr,
      item.region && item.region[state.lang],
      item.overview && item.overview[state.lang],
      item.relations && item.relations[state.lang],
      item.neurovascular && item.neurovascular[state.lang],
      item.action && item.action[state.lang],
      item.clinicalPearl && item.clinicalPearl[state.lang]
    ];
    const hay = normalizeSearchText(fields.join(" "));
    return hay.includes(q);
  });

  if (matches.length === 0) {
    const emptyMsg = {
      es: "Sin coincidencias para la búsqueda.",
      en: "No matching anatomical structures.",
      fr: "Aucune structure anatomique trouvée."
    };
    container.innerHTML = `<div class="status-banner">${emptyMsg[state.lang] || emptyMsg.es}</div>`;
    return;
  }

  const visibleMatches = q ? matches : matches.slice(0, 6);

  container.innerHTML = visibleMatches
    .map((m) => {
      const activeCls = m.id === state.selectedId ? "selected" : "";
      const titleText = (m.name && (m.name[state.lang] || m.name.es)) || m.latin;
      return `<button type="button" class="search-hit-btn ${activeCls}" data-hit-id="${m.id}">
        <span><strong>${m.pinCode}</strong> ${titleText}</span>
        <span class="badge">${m.colorId.toUpperCase()}</span>
      </button>`;
    })
    .join("");

  container.querySelectorAll(".search-hit-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.hitId;
      state.selectedId = id;
      const found = ANATOMY_STRUCTURES.find((s) => s.id === id);
      if (found) {
        state.layers[found.layer].visible = true;
        if (state.layers[found.layer].opacity < 0.5) state.layers[found.layer].opacity = 0.9;
      }
      renderSearchResults();
      renderLayerControls();
      renderAllLayersAndPickingBuffer();
      renderInspector();
    });
  });
}

function renderLayerControls() {
  const container = document.getElementById("layers-list");
  const t = I18N[state.lang];
  container.innerHTML = "";

  for (const cfg of LAYERS_CONFIG) {
    const lState = state.layers[cfg.id];
    const row = document.createElement("div");
    row.className = "layer-item";

    const top = document.createElement("div");
    top.className = "layer-top";

    const label = document.createElement("label");
    label.className = "layer-toggle-label";

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = lState.visible;
    cb.addEventListener("change", () => {
      lState.visible = cb.checked;
      renderAllLayersAndPickingBuffer();
    });

    const swatch = document.createElement("span");
    swatch.className = "layer-swatch";
    swatch.style.backgroundColor = cfg.color;

    const spanText = document.createElement("span");
    spanText.textContent = cfg.label[state.lang];

    label.appendChild(cb);
    label.appendChild(swatch);
    label.appendChild(spanText);

    const actions = document.createElement("div");
    actions.className = "layer-actions-mini";

    const soloBtn = document.createElement("button");
    soloBtn.type = "button";
    soloBtn.className = "mini-pill-btn";
    soloBtn.textContent = t.soloBtn;
    soloBtn.addEventListener("click", () => {
      for (const c of LAYERS_CONFIG) {
        state.layers[c.id].visible = c.id === cfg.id;
      }
      renderLayerControls();
      renderAllLayersAndPickingBuffer();
    });

    const pct = document.createElement("span");
    pct.className = "layer-opacity-val";
    pct.textContent = `${Math.round(lState.opacity * 100)}%`;

    actions.appendChild(soloBtn);
    actions.appendChild(pct);

    top.appendChild(label);
    top.appendChild(actions);

    const slider = document.createElement("input");
    slider.type = "range";
    slider.className = "layer-slider";
    slider.min = "0";
    slider.max = "100";
    slider.value = String(Math.round(lState.opacity * 100));
    slider.addEventListener("input", () => {
      lState.opacity = Number(slider.value) / 100;
      pct.textContent = `${slider.value}%`;
      renderAllLayersAndPickingBuffer();
    });

    row.appendChild(top);
    row.appendChild(slider);
    container.appendChild(row);
  }
}

function renderPins() {
  pinsOverlay.innerHTML = "";
  for (const item of ANATOMY_STRUCTURES) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pin-marker";
    btn.dataset.structureId = item.id;
    btn.textContent = item.pinCode;
    btn.title = `${item.pinCode} · ${item.name[state.lang]}`;
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (state.activeTab === "quiz") {
        evaluateQuizAnswer(item.id);
      } else {
        state.selectedId = item.id;
        renderSearchResults();
        renderAllLayersAndPickingBuffer();
        renderInspector();
      }
    });
    pinsOverlay.appendChild(btn);
  }
  renderOverlayHighlightAndPins();
}

function renderInspector() {
  const t = I18N[state.lang];
  quizScoreBadge.textContent = `${state.quiz.score} / ${state.quiz.total}`;

  if (state.activeTab === "inspector") {
    const item =
      ANATOMY_STRUCTURES.find((s) => s.id === state.selectedId) || ANATOMY_STRUCTURES[0];
    const layerCfg = LAYERS_CONFIG.find((l) => l.id === item.layer);

    inspectorBody.innerHTML = `
      <div class="status-banner ${state.isolatedId ? "dissection-active" : ""}">
        ${state.isolatedId ? t.dissectionBanner : t.exploreBanner}
      </div>
      <div class="anatomy-card">
        <div class="anatomy-name">${item.name[state.lang]}</div>
        <div class="latin-tag">${item.latin}</div>
        <div class="anatomy-meta-row">
          <span class="badge">${item.pinCode} · ${item.colorId.toUpperCase()}</span>
          <span class="badge">${layerCfg ? layerCfg.label[state.lang] : item.layer}</span>
          <span class="badge">${item.region[state.lang]}</span>
        </div>
        <div class="field-block">
          <div class="field-label">${t.overviewLabel}</div>
          <div class="field-value">${item.overview[state.lang]}</div>
        </div>
        <div class="field-block">
          <div class="field-label">${t.relationsLabel}</div>
          <div class="field-value">${item.relations[state.lang]}</div>
        </div>
        <div class="field-block">
          <div class="field-label">${t.neurovascularLabel}</div>
          <div class="field-value">${item.neurovascular[state.lang]}</div>
        </div>
        <div class="field-block">
          <div class="field-label">${t.actionLabel}</div>
          <div class="field-value">${item.action[state.lang]}</div>
        </div>
        <div class="field-block clinical-pearl">
          <div class="field-label">${t.pearlLabel}</div>
          <div class="field-value">${item.clinicalPearl[state.lang]}</div>
        </div>
        <button type="button" id="btn-isolate-current" class="btn-control ${state.isolatedId === item.id ? "active" : ""}" style="justify-content:center;padding:0.52rem;">
          ${state.isolatedId === item.id ? t.unisolateBtn : t.isolateBtn}
        </button>
      </div>
    `;

    const isoBtn = document.getElementById("btn-isolate-current");
    if (isoBtn) isoBtn.addEventListener("click", () => toggleIsolation(item.id));
  } else {
    const target =
      ANATOMY_STRUCTURES.find((s) => s.id === state.quiz.targetId) || ANATOMY_STRUCTURES[0];
    const accuracy =
      state.quiz.total > 0 ? Math.round((state.quiz.score / state.quiz.total) * 100) : 0;

    const others = ANATOMY_STRUCTURES.filter((s) => s.id !== target.id);
    const idx = ANATOMY_STRUCTURES.findIndex((s) => s.id === target.id);
    const choices = [
      target,
      others[idx % others.length],
      others[(idx + 5) % others.length],
      others[(idx + 11) % others.length]
    ];

    const optionsHtml = choices
      .map((opt) => {
        let cls = "quiz-option-btn";
        if (state.quiz.answeredId) {
          if (opt.id === target.id) cls += " correct";
          else if (opt.id === state.quiz.answeredId) cls += " wrong";
        }
        return `<button type="button" class="${cls}" data-opt-id="${opt.id}">
          <strong>${opt.pinCode}</strong> · ${opt.name[state.lang]}
        </button>`;
      })
      .join("");

    const feedbackHtml = state.quiz.answeredId
      ? `<div class="status-banner ${state.quiz.isCorrect ? "dissection-active" : ""}">
           ${state.quiz.isCorrect ? t.quizCorrectMsg : t.quizWrongMsg}
         </div>
         <div class="field-block clinical-pearl">
           <div class="field-label">${t.pearlLabel}</div>
           <div class="field-value">${target.clinicalPearl[state.lang]}</div>
         </div>`
      : "";

    inspectorBody.innerHTML = `
      <div class="quiz-stats-grid">
        <div class="quiz-stat-box"><span>${t.statScore}</span><strong>${state.quiz.score}/${state.quiz.total}</strong></div>
        <div class="quiz-stat-box"><span>${t.statStreak}</span><strong>${state.quiz.streak}</strong></div>
        <div class="quiz-stat-box"><span>${t.statAccuracy}</span><strong>${accuracy}%</strong></div>
      </div>
      <div class="status-banner">
        ${t.quizTargetPrefix}: <strong>${target.pinCode}</strong> · <em>${target.latin}</em>
      </div>
      <div class="field-block">
        <div class="field-value">${t.quizPrompt}</div>
      </div>
      <div class="quiz-options">${optionsHtml}</div>
      ${feedbackHtml}
      <button type="button" id="btn-quiz-next" class="btn-control active" style="justify-content:center;padding:0.5rem;">
        ${t.quizNextBtn}
      </button>
    `;

    document.querySelectorAll(".quiz-option-btn").forEach((b) => {
      b.addEventListener("click", () => evaluateQuizAnswer(b.dataset.optId));
    });
    const nextBtn = document.getElementById("btn-quiz-next");
    if (nextBtn) nextBtn.addEventListener("click", nextQuizQuestion);
  }
}

function evaluateQuizAnswer(chosenId) {
  if (state.quiz.answeredId) return;
  state.quiz.answeredId = chosenId;
  state.quiz.total += 1;
  const ok = chosenId === state.quiz.targetId;
  state.quiz.isCorrect = ok;
  if (ok) {
    state.quiz.score += 1;
    state.quiz.streak += 1;
  } else {
    state.quiz.streak = 0;
  }
  state.selectedId = state.quiz.targetId;
  renderAllLayersAndPickingBuffer();
  renderInspector();
}

function nextQuizQuestion() {
  const idx = ANATOMY_STRUCTURES.findIndex((s) => s.id === state.quiz.targetId);
  const nextItem = ANATOMY_STRUCTURES[(idx + 3) % ANATOMY_STRUCTURES.length];
  state.quiz.targetId = nextItem.id;
  state.quiz.answeredId = null;
  state.quiz.isCorrect = null;
  renderOverlayHighlightAndPins();
  renderInspector();
}

function setActiveTab(tab) {
  state.activeTab = tab;
  document.getElementById("tab-inspector").classList.toggle("active", tab === "inspector");
  document.getElementById("tab-quiz").classList.toggle("active", tab === "quiz");
  document.getElementById("btn-quiz-toolbar").classList.toggle("active", tab === "quiz");
  document.getElementById("i18n-quiz-btn").textContent =
    tab === "quiz" ? I18N[state.lang].quizOn : I18N[state.lang].quizOff;
  renderOverlayHighlightAndPins();
  renderInspector();
}

function applyTranslations() {
  const t = I18N[state.lang];
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  document.documentElement.lang = state.lang;
  setText("i18n-app-title", t.appTitle);
  setText("i18n-app-subtitle", t.appSubtitle);
  setText("i18n-theme-btn", state.theme === "dark" ? t.lightMode : t.darkMode);
  setText("i18n-pins-btn", state.pinsVisible ? t.pinsOn : t.pinsOff);
  setText("i18n-quiz-btn", state.activeTab === "quiz" ? t.quizOn : t.quizOff);
  setText("i18n-reset-view", t.resetView);
  setText("i18n-layers-title", t.layersTitle);
  const searchInput = document.getElementById("anatomy-search");
  if (searchInput) searchInput.placeholder = t.searchPlaceholder;
  setText("i18n-show-all", t.showAll);
  setText("i18n-clear-dissection", t.clearDissection);
  setText("i18n-zoom-label", t.zoomLabel);
  setText("i18n-coord-label", t.coordLabel);
  setText("i18n-mode-label", t.modeLabel);
  setText("i18n-anchor-label", t.anchorLabel);
  setText("i18n-hover-prompt", t.hoverPrompt);
  setText("i18n-inspector-title", t.inspectorTitle);
  setText("i18n-tab-inspector", t.tabInspector);
  setText("i18n-tab-quiz", t.tabQuiz);

  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === state.lang);
  });

  renderSearchGuide();
  renderSearchResults();
  renderLayerControls();
  renderPins();
  renderInspector();
}

function renderSearchGuide() {
  const guideEl = document.getElementById("search-guide-bar");
  if (!guideEl) return;

  const copy = {
    es: {
      info: "Busca por nombre, latín (TA), pin (C1, N5, O2), ID hex (#000013), región o clínica/enfermería. Ejemplos:",
      examples: ["Corazón", "C5–T1", "McBurney", "#000013"],
      clear: "Limpiar"
    },
    en: {
      info: "Searches name, Latin (TA), pin (C1, N5, O2), hex ID (#000013), region, or clinical/nursing notes. Examples:",
      examples: ["Heart", "C5–T1", "McBurney", "#000013"],
      clear: "Clear"
    },
    fr: {
      info: "Recherche nom, latin (TA), repère (C1, N5, O2), ID hex (#000013), région ou clinique/soins. Exemples :",
      examples: ["Cœur", "C5–T1", "McBurney", "#000013"],
      clear: "Effacer"
    }
  }[state.lang];

  const chipsHtml = copy.examples
    .map(
      (ex) =>
        `<button type="button" class="mini-pill-btn search-example-chip" data-example="${ex}">${ex}</button>`
    )
    .join(" ");

  guideEl.innerHTML = `
    <div>${copy.info}</div>
    <div style="display:flex;flex-wrap:wrap;gap:0.28rem;margin-top:0.32rem;align-items:center;">
      ${chipsHtml}
      <button type="button" id="btn-clear-search" class="mini-pill-btn">${copy.clear}</button>
    </div>
  `;

  guideEl.querySelectorAll(".search-example-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const val = chip.dataset.example || "";
      state.searchQuery = val;
      const inputEl = document.getElementById("anatomy-search");
      if (inputEl) inputEl.value = val;
      renderSearchResults();
    });
  });

  const clearBtn = document.getElementById("btn-clear-search");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      state.searchQuery = "";
      const inputEl = document.getElementById("anatomy-search");
      if (inputEl) inputEl.value = "";
      renderSearchResults();
    });
  }
}

/* -----------------------------------------------------------------------
   RESIZE, PAN/ZOOM, TECLADO Y EVENTOS
   ----------------------------------------------------------------------- */
function resizeCanvases() {
  const rect = viewportContainer.getBoundingClientRect();
  canvasWidth = Math.max(280, Math.floor(rect.width));
  canvasHeight = Math.max(380, Math.floor(rect.height));
  dpr = Math.min(window.devicePixelRatio || 1, 2);

  const all = [
    gridCanvas,
    interactionCanvas,
    pickingCanvas,
    ...LAYERS_CONFIG.map((c) => layerContexts[c.id].canvas)
  ];
  for (const c of all) {
    c.width = Math.floor(canvasWidth * dpr);
    c.height = Math.floor(canvasHeight * dpr);
  }

  renderGridCanvas();
  renderAllLayersAndPickingBuffer();
}

function bindEvents() {
  window.addEventListener("resize", resizeCanvases);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      applyTranslations();
    });
  });

  document.getElementById("btn-theme-toggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    applyTranslations();
    renderGridCanvas();
    renderAllLayersAndPickingBuffer();
  });

  document.getElementById("btn-dissection-toolbar").addEventListener("click", () => {
    toggleIsolation(state.selectedId);
  });

  document.getElementById("btn-toggle-pins").addEventListener("click", (ev) => {
    state.pinsVisible = !state.pinsVisible;
    ev.currentTarget.classList.toggle("active", state.pinsVisible);
    applyTranslations();
  });

  document.getElementById("btn-quiz-toolbar").addEventListener("click", () => {
    setActiveTab(state.activeTab === "quiz" ? "inspector" : "quiz");
  });

  document.getElementById("btn-reset-view").addEventListener("click", () => {
    state.isolatedId = null;
    resetCameraImmediateOrSmooth(true);
    renderInspector();
  });

  document.getElementById("btn-hud-reset").addEventListener("click", () => {
    state.isolatedId = null;
    resetCameraImmediateOrSmooth(true);
    renderInspector();
  });

  document.getElementById("btn-all-layers").addEventListener("click", () => {
    for (const cfg of LAYERS_CONFIG) {
      state.layers[cfg.id].visible = true;
      state.layers[cfg.id].opacity = cfg.defaultOpacity;
    }
    renderLayerControls();
    renderAllLayersAndPickingBuffer();
  });

  document.getElementById("btn-clear-dissection").addEventListener("click", () => {
    state.isolatedId = null;
    resetCameraImmediateOrSmooth(true);
    renderAllLayersAndPickingBuffer();
    renderInspector();
  });

  document.getElementById("anatomy-search").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderSearchResults();
  });

  document.getElementById("tab-inspector").addEventListener("click", () => setActiveTab("inspector"));
  document.getElementById("tab-quiz").addEventListener("click", () => setActiveTab("quiz"));

  document.getElementById("btn-zoom-in").addEventListener("click", () => {
    zoomAroundPoint(1.22, canvasWidth / 2, canvasHeight / 2);
  });
  document.getElementById("btn-zoom-out").addEventListener("click", () => {
    zoomAroundPoint(0.82, canvasWidth / 2, canvasHeight / 2);
  });
  document.getElementById("btn-center-target").addEventListener("click", () => {
    const item = ANATOMY_STRUCTURES.find((s) => s.id === state.selectedId);
    if (!item) return;
    const targetScale = Math.max(state.viewport.scale, Math.min(2.1, item.focus.scale));
    setCameraTargetForStructure(item, targetScale);
  });

  // Flechas de teclado para desplazamiento suave y acotado del lienzo
  window.addEventListener("keydown", (e) => {
    if (document.activeElement && document.activeElement.tagName === "INPUT") return;
    cancelCameraAnimation();
    const step = 28;
    let nx = state.viewport.offsetX;
    let ny = state.viewport.offsetY;
    if (e.key === "ArrowLeft") nx += step;
    else if (e.key === "ArrowRight") nx -= step;
    else if (e.key === "ArrowUp") ny += step;
    else if (e.key === "ArrowDown") ny -= step;
    else return;

    e.preventDefault();
    const clamped = clampViewportOffsets(state.viewport.scale, nx, ny);
    state.viewport.offsetX = clamped.x;
    state.viewport.offsetY = clamped.y;
    renderGridCanvas();
    renderAllLayersAndPickingBuffer();
  });

  let isDragging = false;
  let dragMoved = false;
  let pointerDownTime = 0;
  let lastX = 0;
  let lastY = 0;

  interactionCanvas.addEventListener("mousedown", (e) => {
    if (e.button !== 0 && e.button !== 2) return;
    cancelCameraAnimation();
    isDragging = true;
    dragMoved = false;
    pointerDownTime = performance.now();
    lastX = e.clientX;
    lastY = e.clientY;
    interactionCanvas.classList.add("grabbing");
  });

  window.addEventListener("mousemove", (e) => {
    const rect = interactionCanvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    if (sx >= 0 && sy >= 0 && sx <= rect.width && sy <= rect.height) {
      const wp = screenToWorld(sx, sy);
      hudCoordVal.textContent = `${Math.round(wp.x)}, ${Math.round(wp.y)}`;

      if (!isDragging) {
        const hit = pickStructureAtScreenPoint(sx, sy);
        const nextHover = hit ? hit.id : null;
        if (nextHover !== state.hoveredId) {
          state.hoveredId = nextHover;
          renderOverlayHighlightAndPins();
        }
        if (hit) {
          hoverReadout.innerHTML = `<span class="hex-tag">${hit.colorId.toUpperCase()}</span> · <strong>${hit.name[state.lang]}</strong> <em>(${hit.latin})</em>`;
        } else {
          hoverReadout.textContent = I18N[state.lang].hoverPrompt;
        }
      }
    }

    if (isDragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragMoved = true;
      const clamped = clampViewportOffsets(
        state.viewport.scale,
        state.viewport.offsetX + dx,
        state.viewport.offsetY + dy
      );
      state.viewport.offsetX = clamped.x;
      state.viewport.offsetY = clamped.y;
      lastX = e.clientX;
      lastY = e.clientY;
      renderGridCanvas();
      renderAllLayersAndPickingBuffer();
    }
  });

  window.addEventListener("mouseup", () => {
    if (isDragging) {
      isDragging = false;
      interactionCanvas.classList.remove("grabbing");
    }
  });

  interactionCanvas.addEventListener("click", (e) => {
    // Ignora clics sintéticos tras un arrastre real o dentro de la ventana de doble clic
    const elapsedSinceDown = performance.now() - pointerDownTime;
    if (dragMoved || elapsedSinceDown > 650) return;
    if (e.detail > 1) return;

    const hit = pickStructureAtScreenPoint(e.offsetX, e.offsetY);
    if (!hit) return;

    if (state.activeTab === "quiz") {
      evaluateQuizAnswer(hit.id);
    } else {
      state.selectedId = hit.id;
      renderSearchResults();
      renderAllLayersAndPickingBuffer();
      renderInspector();
    }
  });

  interactionCanvas.addEventListener("dblclick", (e) => {
    e.preventDefault();
    cancelCameraAnimation();
    const hit = pickStructureAtScreenPoint(e.offsetX, e.offsetY);
    if (hit) {
      toggleIsolation(hit.id);
    } else if (state.selectedId) {
      const fallback = ANATOMY_STRUCTURES.find((s) => s.id === state.selectedId);
      if (fallback) setCameraTargetForStructure(fallback, Math.max(state.viewport.scale, 1.8));
    }
  });

  interactionCanvas.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    if (dragMoved) return;
    cancelCameraAnimation();
    const hit = pickStructureAtScreenPoint(e.offsetX, e.offsetY);
    if (hit) toggleIsolation(hit.id);
  });

  interactionCanvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      cancelCameraAnimation();
      const now = performance.now();
      if (now - lastWheelTime < 12) return;
      lastWheelTime = now;
      const factor = e.deltaY < 0 ? 1.14 : 0.88;
      zoomAroundPoint(factor, e.offsetX, e.offsetY);
    },
    { passive: false }
  );

  let touchLastX = 0;
  let touchLastY = 0;
  let touchPan = false;

  interactionCanvas.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 1) {
        cancelCameraAnimation();
        touchLastX = e.touches[0].clientX;
        touchLastY = e.touches[0].clientY;
        touchPan = true;
      }
    },
    { passive: true }
  );

  interactionCanvas.addEventListener(
    "touchmove",
    (e) => {
      if (!touchPan || e.touches.length !== 1) return;
      e.preventDefault();
      const tx = e.touches[0].clientX;
      const ty = e.touches[0].clientY;
      const clamped = clampViewportOffsets(
        state.viewport.scale,
        state.viewport.offsetX + (tx - touchLastX),
        state.viewport.offsetY + (ty - touchLastY)
      );
      state.viewport.offsetX = clamped.x;
      state.viewport.offsetY = clamped.y;
      touchLastX = tx;
      touchLastY = ty;
      renderGridCanvas();
      renderAllLayersAndPickingBuffer();
    },
    { passive: false }
  );

  interactionCanvas.addEventListener("touchend", () => {
    touchPan = false;
  });
}

/* -----------------------------------------------------------------------
   INICIALIZACIÓN
   ----------------------------------------------------------------------- */
function bootAtlasApp() {
  bindEvents();
  applyTranslations();
  resizeCanvases();
  requestAnimationFrame(stepSmoothCamera);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootAtlasApp, { once: true });
} else {
  bootAtlasApp();
}
