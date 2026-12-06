// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

// Dibujo imperativo heredado (parche 0001: extracción mecánica, sin cambios de comportamiento).
// Se sustituirá por formas Path2D en el parche 0002.
import { ANATOMY_STRUCTURES } from "./data/structures.js";

export function drawStructureVector(ctx, structureId, isPickingPass, isDark) {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const item = ANATOMY_STRUCTURES.find((s) => s.id === structureId);
  if (!item) {
    ctx.restore();
    return;
  }

  const pickColor = item.colorId;
  const setStyle = (fillHex, strokeHex, lineW = 2) => {
    ctx.fillStyle = isPickingPass ? pickColor : fillHex;
    ctx.strokeStyle = isPickingPass ? pickColor : strokeHex;
    ctx.lineWidth = isPickingPass ? Math.max(lineW, 6) : lineW;
  };

  switch (structureId) {
    // --- ÓSEO ---
    case "b_cranium_facial": {
      setStyle(isDark ? "#e2e8f0" : "#475569", isDark ? "#94a3b8" : "#1e293b", 2.2);
      ctx.beginPath();
      ctx.ellipse(0, -186, 35, 42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (!isPickingPass) {
        // Órbitas y sutura coronal esquemática
        ctx.strokeStyle = isDark ? "#475569" : "#cbd5e1";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(-13, -182, 8, 0, Math.PI * 2);
        ctx.arc(13, -182, 8, 0, Math.PI * 2);
        ctx.moveTo(-28, -196);
        ctx.quadraticCurveTo(0, -214, 28, -196);
        ctx.stroke();
      }
      // Mandíbula
      setStyle(isDark ? "#cbd5e1" : "#64748b", isDark ? "#94a3b8" : "#1e293b", 6.5);
      ctx.beginPath();
      ctx.moveTo(-22, -158);
      ctx.quadraticCurveTo(0, -135, 22, -158);
      ctx.stroke();
      break;
    }
    case "b_spine_ribs": {
      setStyle(isDark ? "#e2e8f0" : "#475569", isDark ? "#94a3b8" : "#1e293b", 4);
      // Columna cervical, torácica y lumbar
      ctx.beginPath();
      ctx.moveTo(0, -144);
      ctx.lineTo(0, 56);
      ctx.stroke();
      // Vértebras segmentadas
      ctx.lineWidth = isPickingPass ? 9 : 5;
      for (let y = -134; y <= 46; y += 15) {
        ctx.beginPath();
        ctx.moveTo(-8, y);
        ctx.lineTo(8, y);
        ctx.stroke();
      }
      // Esternón y 8 pares costales visibles
      ctx.lineWidth = isPickingPass ? 8 : 3.4;
      ctx.beginPath();
      ctx.moveTo(0, -108);
      ctx.lineTo(0, -48);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const ry = -104 + i * 7.5;
        const rx = 24 + Math.sin((i / 7) * Math.PI) * 26;
        ctx.beginPath();
        ctx.moveTo(-3, ry);
        ctx.quadraticCurveTo(-rx, ry + 3, -rx + 5, ry + 14);
        ctx.moveTo(3, ry);
        ctx.quadraticCurveTo(rx, ry + 3, rx - 5, ry + 14);
        ctx.stroke();
      }
      break;
    }
    case "b_clavicle_scapula": {
      setStyle(isDark ? "#f1f5f9" : "#334155", isDark ? "#94a3b8" : "#0f172a", 6);
      // Clavículas en S suave
      ctx.beginPath();
      ctx.moveTo(-4, -114);
      ctx.quadraticCurveTo(-36, -122, -68, -110);
      ctx.moveTo(4, -114);
      ctx.quadraticCurveTo(36, -122, 68, -110);
      ctx.stroke();
      // Contorno escapular posterior proyectado
      setStyle(isDark ? "rgba(226,232,240,0.45)" : "rgba(71,85,105,0.35)", isDark ? "#cbd5e1" : "#334155", 2);
      ctx.beginPath();
      ctx.moveTo(-66, -106);
      ctx.lineTo(-34, -104);
      ctx.lineTo(-48, -62);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(66, -106);
      ctx.lineTo(34, -104);
      ctx.lineTo(48, -62);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case "b_humerus_forearm": {
      setStyle(isDark ? "#e2e8f0" : "#475569", isDark ? "#94a3b8" : "#1e293b", 8.5);
      // Húmero izquierdo y derecho
      ctx.beginPath();
      ctx.moveTo(-70, -104);
      ctx.lineTo(-84, -22);
      ctx.moveTo(70, -104);
      ctx.lineTo(84, -22);
      ctx.stroke();
      // Radio y ulna antebrazo izquierdo y derecho
      ctx.lineWidth = isPickingPass ? 9 : 4.5;
      ctx.beginPath();
      ctx.moveTo(-86, -18);
      ctx.lineTo(-98, 56);
      ctx.moveTo(-80, -18);
      ctx.lineTo(-90, 56);
      ctx.moveTo(86, -18);
      ctx.lineTo(98, 56);
      ctx.moveTo(80, -18);
      ctx.lineTo(90, 56);
      ctx.stroke();
      break;
    }
    case "b_pelvis_sacrum": {
      setStyle(isDark ? "#e2e8f0" : "#475569", isDark ? "#94a3b8" : "#1e293b", 2.2);
      // Alas ilíacas y anillo pélvico
      ctx.beginPath();
      ctx.ellipse(-34, 76, 22, 18, -0.35, 0, Math.PI * 2);
      ctx.ellipse(34, 76, 22, 18, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Sacro y arco púbico
      ctx.beginPath();
      ctx.moveTo(-12, 60);
      ctx.lineTo(12, 60);
      ctx.lineTo(0, 92);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.lineWidth = isPickingPass ? 8 : 5;
      ctx.beginPath();
      ctx.moveTo(-36, 92);
      ctx.quadraticCurveTo(0, 108, 36, 92);
      ctx.stroke();
      break;
    }
    case "b_femur_tibia_fibula": {
      setStyle(isDark ? "#e2e8f0" : "#475569", isDark ? "#94a3b8" : "#1e293b", 10);
      // Fémures
      ctx.beginPath();
      ctx.moveTo(-38, 98);
      ctx.lineTo(-42, 154);
      ctx.moveTo(38, 98);
      ctx.lineTo(42, 154);
      ctx.stroke();
      // Tibia y fíbula
      ctx.lineWidth = isPickingPass ? 10 : 6.5;
      ctx.beginPath();
      ctx.moveTo(-42, 160);
      ctx.lineTo(-46, 224);
      ctx.moveTo(42, 160);
      ctx.lineTo(46, 224);
      ctx.stroke();
      ctx.lineWidth = isPickingPass ? 7 : 3;
      ctx.beginPath();
      ctx.moveTo(-34, 164);
      ctx.lineTo(-36, 222);
      ctx.moveTo(34, 164);
      ctx.lineTo(36, 222);
      ctx.stroke();
      break;
    }

    // --- ENDOCRINO Y ÓRGANOS ---
    case "e_pituitary_thyroid": {
      setStyle("#2dd4bf", "#0f766e", 2);
      // Tiroides en mariposa cervical
      ctx.beginPath();
      ctx.ellipse(-10, -130, 9, 13, -0.2, 0, Math.PI * 2);
      ctx.ellipse(10, -130, 9, 13, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Marcador hipofisario en base craneal
      ctx.beginPath();
      ctx.arc(0, -162, isPickingPass ? 7 : 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "e_lungs_trachea": {
      setStyle("#0d9488", "#134e4a", 2);
      // Tráquea
      ctx.lineWidth = isPickingPass ? 10 : 6;
      ctx.strokeStyle = isPickingPass ? pickColor : "#5eead4";
      ctx.beginPath();
      ctx.moveTo(0, -124);
      ctx.lineTo(0, -90);
      ctx.stroke();
      // Pulmón izquierdo y derecho
      setStyle("rgba(20, 184, 166, 0.68)", "#0f766e", 2);
      ctx.beginPath();
      ctx.ellipse(-28, -72, 18, 28, 0.14, 0, Math.PI * 2);
      ctx.ellipse(28, -72, 18, 28, -0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case "e_liver_gallbladder": {
      setStyle("#0f766e", "#042f2e", 2);
      // Hígado (lado izquierdo de pantalla = hipocondrio derecho anatómico)
      ctx.beginPath();
      ctx.moveTo(-48, -42);
      ctx.quadraticCurveTo(8, -50, 24, -30);
      ctx.quadraticCurveTo(14, -6, -42, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Vesícula biliar
      setStyle("#10b981", "#064e3b", 1.8);
      ctx.beginPath();
      ctx.ellipse(-16, -12, 7, 11, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case "e_stomach_pancreas": {
      setStyle("#14b8a6", "#115e59", 2);
      // Estómago en J
      ctx.beginPath();
      ctx.moveTo(8, -32);
      ctx.quadraticCurveTo(34, -26, 26, -2);
      ctx.quadraticCurveTo(12, 12, 2, -6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Páncreas horizontal profundo
      setStyle("#2dd4bf", "#0f766e", 1.8);
      ctx.beginPath();
      ctx.roundRect(-14, 6, 36, 10, 5);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case "e_kidneys_adrenals": {
      setStyle("#0d9488", "#134e4a", 2);
      // Riñones bilaterales en fosa lumbar
      ctx.beginPath();
      ctx.ellipse(-20, 24, 9, 15, 0.12, 0, Math.PI * 2);
      ctx.ellipse(20, 24, 9, 15, -0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Glándulas suprarrenales
      setStyle("#fbbf24", "#92400e", 1.5);
      ctx.beginPath();
      ctx.moveTo(-27, 10);
      ctx.lineTo(-14, 10);
      ctx.lineTo(-20, 4);
      ctx.closePath();
      ctx.moveTo(14, 10);
      ctx.lineTo(27, 10);
      ctx.lineTo(20, 4);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "e_intestines_pelvic": {
      setStyle("rgba(45, 212, 191, 0.55)", "#0f766e", 2);
      // Marco cólico + asas intestinales + vejiga
      ctx.beginPath();
      ctx.roundRect(-34, 34, 68, 36, 10);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 76, isPickingPass ? 10 : 7, 0, Math.PI * 2);
      ctx.fillStyle = isPickingPass ? pickColor : "#38bdf8";
      ctx.fill();
      break;
    }

    // --- SISTEMA NERVIOSO ---
    case "n_brain_stem": {
      setStyle("#facc15", "#a16207", 2.2);
      ctx.beginPath();
      ctx.ellipse(0, -186, 22, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.lineWidth = isPickingPass ? 9 : 4;
      ctx.beginPath();
      ctx.moveTo(0, -166);
      ctx.lineTo(0, -148);
      ctx.stroke();
      break;
    }
    case "n_spinal_cord": {
      ctx.strokeStyle = isPickingPass ? pickColor : "#facc15";
      ctx.lineWidth = isPickingPass ? 9 : 3.8;
      ctx.beginPath();
      ctx.moveTo(0, -148);
      ctx.lineTo(0, 56);
      ctx.stroke();
      // Cola de caballo
      ctx.lineWidth = isPickingPass ? 8 : 2;
      for (const dx of [-6, -2, 2, 6]) {
        ctx.beginPath();
        ctx.moveTo(0, 56);
        ctx.lineTo(dx, 86);
        ctx.stroke();
      }
      break;
    }
    case "n_brachial_plexus": {
      ctx.strokeStyle = isPickingPass ? pickColor : "#fde047";
      ctx.lineWidth = isPickingPass ? 9 : 2.6;
      for (const side of [-1, 1]) {
        for (const dy of [-124, -118, -112]) {
          ctx.beginPath();
          ctx.moveTo(side * 4, dy);
          ctx.lineTo(side * 46, -104);
          ctx.stroke();
        }
      }
      break;
    }
    case "n_median_radial": {
      ctx.strokeStyle = isPickingPass ? pickColor : "#facc15";
      ctx.lineWidth = isPickingPass ? 8 : 2.4;
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(side * 46, -104);
        ctx.lineTo(side * 78, -22);
        ctx.lineTo(side * 90, 48);
        ctx.stroke();
      }
      break;
    }
    case "n_sciatic_nerve": {
      ctx.strokeStyle = isPickingPass ? pickColor : "#eab308";
      ctx.lineWidth = isPickingPass ? 9 : 3.6;
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(side * 14, 78);
        ctx.lineTo(side * 38, 158);
        ctx.lineTo(side * 42, 214);
        ctx.stroke();
      }
      break;
    }
    case "n_femoral_nerve": {
      ctx.strokeStyle = isPickingPass ? pickColor : "#fef08a";
      ctx.lineWidth = isPickingPass ? 8 : 2.5;
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(side * 18, 66);
        ctx.lineTo(side * 34, 156);
        ctx.lineTo(side * 32, 214);
        ctx.stroke();
      }
      break;
    }

    // --- CARDIOVASCULAR ---
    case "c_heart_coronaries": {
      setStyle("#e11d48", "#881337", 2.2);
      ctx.beginPath();
      ctx.moveTo(6, -78);
      ctx.bezierCurveTo(36, -86, 40, -52, 10, -34);
      ctx.bezierCurveTo(-12, -50, -14, -74, 6, -78);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      if (!isPickingPass) {
        ctx.strokeStyle = "#fda4af";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(10, -68);
        ctx.quadraticCurveTo(18, -54, 14, -40);
        ctx.stroke();
      }
      break;
    }
    case "c_aorta_branches": {
      ctx.strokeStyle = isPickingPass ? pickColor : "#ef4444";
      ctx.lineWidth = isPickingPass ? 9 : 5.2;
      ctx.beginPath();
      ctx.moveTo(4, -78);
      ctx.quadraticCurveTo(16, -104, -8, -96);
      ctx.quadraticCurveTo(-16, -90, -10, -56);
      ctx.lineTo(-8, 72);
      ctx.stroke();
      break;
    }
    case "c_carotid_subclavian": {
      ctx.strokeStyle = isPickingPass ? pickColor : "#f43f5e";
      ctx.lineWidth = isPickingPass ? 8 : 3.2;
      // Carótidas
      ctx.beginPath();
      ctx.moveTo(-12, -102);
      ctx.lineTo(-14, -158);
      ctx.moveTo(12, -102);
      ctx.lineTo(14, -158);
      // Subclavias
      ctx.moveTo(-12, -104);
      ctx.lineTo(-64, -108);
      ctx.moveTo(12, -104);
      ctx.lineTo(64, -108);
      ctx.stroke();
      break;
    }
    case "c_brachial_radial": {
      ctx.strokeStyle = isPickingPass ? pickColor : "#fb7185";
      ctx.lineWidth = isPickingPass ? 8 : 2.6;
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(side * 64, -108);
        ctx.lineTo(side * 76, -24);
        ctx.lineTo(side * 86, 48);
        ctx.stroke();
      }
      break;
    }
    case "c_vena_cava_jugular": {
      ctx.strokeStyle = isPickingPass ? pickColor : "#3b82f6";
      ctx.lineWidth = isPickingPass ? 9 : 4.2;
      // VCS y yugulares internas
      ctx.beginPath();
      ctx.moveTo(-20, -76);
      ctx.lineTo(-20, -40);
      ctx.moveTo(-22, -104);
      ctx.lineTo(-22, -156);
      ctx.moveTo(22, -104);
      ctx.lineTo(22, -156);
      ctx.stroke();
      break;
    }
    case "c_femoral_saphenous": {
      ctx.strokeStyle = isPickingPass ? pickColor : "#2563eb";
      ctx.lineWidth = isPickingPass ? 8 : 3;
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(side * 24, 86);
        ctx.lineTo(side * 36, 156);
        ctx.lineTo(side * 34, 218);
        ctx.stroke();
      }
      break;
    }

    // --- MUSCULAR PROFUNDO ---
    case "dm_infraspinatus_teres": {
      setStyle("#991b1b", "#450a0a", 1.8);
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(side * 36, -98);
        ctx.lineTo(side * 66, -94);
        ctx.lineTo(side * 54, -74);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      break;
    }
    case "dm_iliopsoas": {
      setStyle("#7f1d1d", "#450a0a", 1.8);
      ctx.beginPath();
      ctx.moveTo(-12, 16);
      ctx.lineTo(-34, 92);
      ctx.lineTo(-20, 96);
      ctx.lineTo(-4, 24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(12, 16);
      ctx.lineTo(34, 92);
      ctx.lineTo(20, 96);
      ctx.lineTo(4, 24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case "dm_pronator_forearm": {
      setStyle("#991b1b", "#450a0a", 1.8);
      ctx.beginPath();
      ctx.roundRect(-94, -14, 18, 62, 6);
      ctx.roundRect(76, -14, 18, 62, 6);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case "dm_tibialis_anterior": {
      setStyle("#7f1d1d", "#450a0a", 1.8);
      ctx.beginPath();
      ctx.roundRect(-52, 162, 12, 56, 5);
      ctx.roundRect(40, 162, 12, 56, 5);
      ctx.fill();
      ctx.stroke();
      break;
    }

    // --- MUSCULAR SUPERFICIAL ---
    case "sm_deltoid": {
      setStyle("#ef4444", "#7f1d1d", 2);
      ctx.beginPath();
      ctx.moveTo(-42, -116);
      ctx.quadraticCurveTo(-94, -108, -92, -48);
      ctx.lineTo(-68, -44);
      ctx.quadraticCurveTo(-56, -78, -42, -116);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(42, -116);
      ctx.quadraticCurveTo(94, -108, 92, -48);
      ctx.lineTo(68, -44);
      ctx.quadraticCurveTo(56, -78, 42, -116);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case "sm_pectoralis_biceps": {
      setStyle("#dc2626", "#7f1d1d", 2);
      // Pectoral mayor
      ctx.beginPath();
      ctx.roundRect(-42, -104, 38, 34, 8);
      ctx.roundRect(4, -104, 38, 34, 8);
      ctx.fill();
      ctx.stroke();
      // Bíceps braquial
      ctx.beginPath();
      ctx.roundRect(-84, -68, 16, 40, 8);
      ctx.roundRect(68, -68, 16, 40, 8);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case "sm_rectus_abdominis": {
      setStyle("#b91c1c", "#450a0a", 2);
      ctx.beginPath();
      ctx.roundRect(-30, -24, 60, 88, 9);
      ctx.fill();
      ctx.stroke();
      if (!isPickingPass) {
        ctx.strokeStyle = "rgba(255,255,255,0.25)";
        ctx.lineWidth = 1.4;
        for (const yL of [-4, 18, 40]) {
          ctx.beginPath();
          ctx.moveTo(-28, yL);
          ctx.lineTo(28, yL);
          ctx.stroke();
        }
      }
      break;
    }
    case "sm_quadriceps_femoris": {
      setStyle("#dc2626", "#7f1d1d", 2);
      ctx.beginPath();
      ctx.roundRect(-56, 106, 28, 82, 11);
      ctx.roundRect(28, 106, 28, 82, 11);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case "sm_gastrocnemius": {
      setStyle("#b91c1c", "#450a0a", 2);
      ctx.beginPath();
      ctx.ellipse(-44, 184, 11, 24, 0, 0, Math.PI * 2);
      ctx.ellipse(44, 184, 11, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    // --- EPIDERMIS / DERMIS / DERMATOMAS ---
    case "i_cervical_brachial_dermatome": {
      setStyle(
        isDark ? "rgba(226, 176, 142, 0.20)" : "rgba(180, 83, 9, 0.14)",
        isDark ? "rgba(251, 191, 36, 0.45)" : "rgba(146, 64, 14, 0.45)",
        1.6
      );
      ctx.beginPath();
      ctx.moveTo(-18, -142);
      ctx.lineTo(-76, -118);
      ctx.lineTo(-98, -35);
      ctx.lineTo(-78, -28);
      ctx.lineTo(-56, -88);
      ctx.lineTo(-42, -52);
      ctx.lineTo(42, -52);
      ctx.lineTo(56, -88);
      ctx.lineTo(78, -28);
      ctx.lineTo(98, -35);
      ctx.lineTo(76, -118);
      ctx.lineTo(18, -142);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case "i_thoracoabdominal_dermatome": {
      setStyle(
        isDark ? "rgba(226, 176, 142, 0.24)" : "rgba(180, 83, 9, 0.16)",
        isDark ? "rgba(56, 189, 248, 0.5)" : "rgba(2, 132, 199, 0.45)",
        1.6
      );
      ctx.beginPath();
      ctx.roundRect(-48, -52, 96, 128, 12);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case "i_lumbosacral_dermatome": {
      setStyle(
        isDark ? "rgba(226, 176, 142, 0.20)" : "rgba(180, 83, 9, 0.14)",
        isDark ? "rgba(45, 212, 191, 0.48)" : "rgba(13, 148, 136, 0.45)",
        1.6
      );
      ctx.beginPath();
      ctx.roundRect(-62, 102, 40, 114, 12);
      ctx.roundRect(22, 102, 40, 114, 12);
      ctx.fill();
      ctx.stroke();
      break;
    }
  }

  ctx.restore();
}
