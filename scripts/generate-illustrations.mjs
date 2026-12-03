#!/usr/bin/env node
/**
 * HUMANITY 2046 — génère les illustrations SVG originales du musée.
 *
 * Une illustration par entrée de src/lib/image-assets.ts, écrite dans
 * public/images/illustrations/<id en minuscules>.svg.
 * Elles servent de visuels par défaut tant qu'aucune photo .webp
 * n'est déposée dans public/images/ (voir docs/IMAGE-ASSET-REQUEST.md).
 *
 * Charte : Deep Space #101827, Museum Gold #D9B66F, Future Cyan #8EDCE8.
 * Aucun texte dans les images (les légendes sont portées par la page).
 *
 * Usage : node scripts/generate-illustrations.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "public", "images", "illustrations");

const W = 1600;
const H = 1000;
const FLOOR = 820;
const NAVY = "#101827";
const SLATE = "#27364B";
const GOLD = "#D9B66F";
const CYAN = "#8EDCE8";
const IVORY = "#F3F0E8";

/* ---------- utilitaires ---------- */

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function hash(str) {
  let h = 2166136261;
  for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

const r1 = (n) => Math.round(n * 10) / 10;

function stars(seed, count, maxY = 600, color = IVORY) {
  const rand = rng(seed);
  let out = "";
  for (let i = 0; i < count; i++) {
    const x = r1(rand() * W);
    const y = r1(rand() * maxY);
    const r = r1(0.8 + rand() * 1.8);
    const o = r1(0.25 + rand() * 0.6);
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${o}"/>`;
  }
  return out;
}

function arches(color, cx = 800, base = FLOOR) {
  let out = "";
  [180, 300, 430, 570].forEach((rad, i) => {
    const op = [0.28, 0.2, 0.14, 0.09][i];
    out += `<path d="M${cx - rad} ${base} V${base - rad * 0.9} A${rad} ${rad} 0 0 1 ${cx + rad} ${base - rad * 0.9} V${base}" fill="none" stroke="${color}" stroke-opacity="${op}" stroke-width="2"/>`;
  });
  return out;
}

function floor(color) {
  let out = `<rect x="0" y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="${NAVY}" opacity="0.55"/>`;
  out += `<line x1="0" y1="${FLOOR}" x2="${W}" y2="${FLOOR}" stroke="${color}" stroke-opacity="0.45" stroke-width="2"/>`;
  for (let i = -8; i <= 8; i++) {
    out += `<line x1="${800 + i * 40}" y1="${FLOOR}" x2="${800 + i * 220}" y2="${H}" stroke="${color}" stroke-opacity="0.08" stroke-width="1.5"/>`;
  }
  return out;
}

function pedestal(cx, top, w, color) {
  const h = FLOOR - top;
  return (
    `<rect x="${cx - w / 2}" y="${top}" width="${w}" height="${h}" fill="${SLATE}" stroke="${color}" stroke-opacity="0.5" stroke-width="2"/>` +
    `<rect x="${cx - w / 2 - 14}" y="${top - 12}" width="${w + 28}" height="12" fill="${color}" opacity="0.85"/>`
  );
}

function vitrine(cx, top, w, h, color) {
  return (
    `<rect x="${cx - w / 2}" y="${top}" width="${w}" height="${h}" fill="${CYAN}" fill-opacity="0.04" stroke="${color}" stroke-opacity="0.55" stroke-width="2"/>` +
    `<line x1="${cx - w / 2 + 24}" y1="${top + 20}" x2="${cx - w / 2 + 24}" y2="${top + h - 20}" stroke="${IVORY}" stroke-opacity="0.18" stroke-width="6" stroke-linecap="round"/>`
  );
}

function sun(cx, cy, r, color = GOLD) {
  let out = `<circle cx="${cx}" cy="${cy}" r="${r * 2.4}" fill="url(#glow)" opacity="0.7"/>`;
  out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/>`;
  return out;
}

function turbine(x, base, h, color, angle = 0) {
  const hubY = base - h;
  const blade = h * 0.42;
  let out = `<path d="M${x - 6} ${base} L${x - 3} ${hubY} L${x + 3} ${hubY} L${x + 6} ${base} Z" fill="${IVORY}" opacity="0.85"/>`;
  for (let i = 0; i < 3; i++) {
    const a = ((angle + i * 120) * Math.PI) / 180;
    const ex = r1(x + Math.sin(a) * blade);
    const ey = r1(hubY - Math.cos(a) * blade);
    out += `<line x1="${x}" y1="${hubY}" x2="${ex}" y2="${ey}" stroke="${IVORY}" stroke-width="7" stroke-linecap="round" opacity="0.9"/>`;
  }
  out += `<circle cx="${x}" cy="${hubY}" r="9" fill="${color}"/>`;
  return out;
}

function solarPanel(x, y, w, h, color) {
  let out = `<path d="M${x} ${y + h} L${x + w * 0.18} ${y} L${x + w * 1.0} ${y} L${x + w * 0.82} ${y + h} Z" fill="${SLATE}" stroke="${color}" stroke-width="2"/>`;
  for (let i = 1; i < 4; i++) {
    const t = i / 4;
    out += `<line x1="${r1(x + w * 0.18 * (1 - t) + 0)}" y1="${r1(y + h * (1 - t))}" x2="${r1(x + w * 0.82 + w * 0.18 * t)}" y2="${r1(y + h * (1 - t))}" stroke="${color}" stroke-opacity="0.5"/>`;
    out += `<line x1="${r1(x + w * 0.82 * t)}" y1="${y + h}" x2="${r1(x + w * 0.18 + w * 0.82 * t)}" y2="${y}" stroke="${color}" stroke-opacity="0.5"/>`;
  }
  out += `<line x1="${x + w / 2}" y1="${y + h}" x2="${x + w / 2}" y2="${y + h + 40}" stroke="${IVORY}" stroke-opacity="0.5" stroke-width="4"/>`;
  return out;
}

function tree(x, base, s, color) {
  return (
    `<rect x="${x - s * 0.07}" y="${base - s * 0.55}" width="${s * 0.14}" height="${s * 0.55}" fill="#5B4632"/>` +
    `<circle cx="${x}" cy="${base - s * 0.75}" r="${s * 0.36}" fill="${color}" opacity="0.85"/>` +
    `<circle cx="${x - s * 0.22}" cy="${base - s * 0.58}" r="${s * 0.24}" fill="${color}" opacity="0.7"/>` +
    `<circle cx="${x + s * 0.22}" cy="${base - s * 0.6}" r="${s * 0.25}" fill="${color}" opacity="0.75"/>`
  );
}

function palm(x, base, s) {
  let out = `<path d="M${x} ${base} Q${x + s * 0.1} ${base - s * 0.5} ${x + s * 0.04} ${base - s}" stroke="#7A5A3A" stroke-width="${s * 0.07}" fill="none" stroke-linecap="round"/>`;
  const tx = x + s * 0.04;
  const ty = base - s;
  [-150, -110, -70, -30, 10, 50].forEach((deg) => {
    const a = (deg * Math.PI) / 180;
    const ex = r1(tx + Math.cos(a) * s * 0.5);
    const ey = r1(ty + Math.sin(a) * s * 0.35 + s * 0.12);
    const mx = r1(tx + Math.cos(a) * s * 0.25);
    const my = r1(ty + Math.sin(a) * s * 0.3 - s * 0.08);
    out += `<path d="M${tx} ${ty} Q${mx} ${my} ${ex} ${ey}" stroke="#3E7A5A" stroke-width="${s * 0.06}" fill="none" stroke-linecap="round"/>`;
  });
  return out;
}

function drop(cx, cy, s, color = CYAN, op = 0.9) {
  return `<path d="M${cx} ${cy - s} C${cx + s * 0.15} ${cy - s * 0.55} ${cx + s * 0.62} ${cy - s * 0.1} ${cx + s * 0.62} ${cy + s * 0.32} A${s * 0.62} ${s * 0.62} 0 0 1 ${cx - s * 0.62} ${cy + s * 0.32} C${cx - s * 0.62} ${cy - s * 0.1} ${cx - s * 0.15} ${cy - s * 0.55} ${cx} ${cy - s} Z" fill="${color}" opacity="${op}"/>`;
}

function dunes(y, color1, color2) {
  return (
    `<path d="M0 ${y} C300 ${y - 70} 520 ${y - 60} 760 ${y - 10} S1250 ${y - 90} ${W} ${y - 30} V${H} H0 Z" fill="${color1}"/>` +
    `<path d="M0 ${y + 70} C260 ${y + 20} 600 ${y + 40} 900 ${y + 80} S1400 ${y + 30} ${W} ${y + 60} V${H} H0 Z" fill="${color2}"/>`
  );
}

function person(x, base, s, color) {
  return (
    `<circle cx="${x}" cy="${base - s * 0.86}" r="${s * 0.13}" fill="${color}"/>` +
    `<path d="M${x - s * 0.2} ${base} L${x - s * 0.16} ${base - s * 0.55} Q${x} ${base - s * 0.72} ${x + s * 0.16} ${base - s * 0.55} L${x + s * 0.2} ${base} Z" fill="${color}"/>`
  );
}

function helix(cx, top, bottom, amp, color1, color2) {
  const n = 60;
  let a = "";
  let b = "";
  let rungs = "";
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const y = r1(top + (bottom - top) * t);
    const ph = t * Math.PI * 4;
    const x1 = r1(cx + Math.sin(ph) * amp);
    const x2 = r1(cx - Math.sin(ph) * amp);
    a += `${i ? "L" : "M"}${x1} ${y} `;
    b += `${i ? "L" : "M"}${x2} ${y} `;
    if (i % 4 === 2) {
      rungs += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${IVORY}" stroke-opacity="0.35" stroke-width="3"/>`;
    }
  }
  return (
    rungs +
    `<path d="${a}" fill="none" stroke="${color1}" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="${b}" fill="none" stroke="${color2}" stroke-width="8" stroke-linecap="round"/>`
  );
}

function network(seed, cx, cy, rx, ry, count, color) {
  const rand = rng(seed);
  const pts = [];
  for (let i = 0; i < count; i++) {
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand());
    pts.push([r1(cx + Math.cos(a) * rx * d), r1(cy + Math.sin(a) * ry * d)]);
  }
  let out = "";
  pts.forEach((p, i) => {
    const q = pts[(i * 7 + 3) % count];
    const q2 = pts[(i + 1) % count];
    out += `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${color}" stroke-opacity="0.3" stroke-width="1.5"/>`;
    out += `<line x1="${p[0]}" y1="${p[1]}" x2="${q2[0]}" y2="${q2[1]}" stroke="${color}" stroke-opacity="0.2" stroke-width="1.5"/>`;
  });
  pts.forEach((p, i) => {
    out += `<circle cx="${p[0]}" cy="${p[1]}" r="${i % 5 === 0 ? 7 : 4}" fill="${color}" opacity="${i % 5 === 0 ? 1 : 0.7}"/>`;
  });
  return out;
}

function globe(cx, cy, r, color) {
  let out = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${SLATE}" stroke="${color}" stroke-width="3"/>`;
  [0.35, 0.7].forEach((k) => {
    out += `<ellipse cx="${cx}" cy="${cy}" rx="${r * k}" ry="${r}" fill="none" stroke="${color}" stroke-opacity="0.45" stroke-width="2"/>`;
  });
  [-0.5, 0, 0.5].forEach((k) => {
    const y = cy + r * k;
    const half = Math.sqrt(1 - k * k) * r;
    out += `<line x1="${r1(cx - half)}" y1="${r1(y)}" x2="${r1(cx + half)}" y2="${r1(y)}" stroke="${color}" stroke-opacity="0.45" stroke-width="2"/>`;
  });
  return out;
}

function heartbeat(x, y, w, color) {
  const s = w / 10;
  return `<path d="M${x} ${y} H${x + s * 3} L${x + s * 3.6} ${y - s * 1.6} L${x + s * 4.4} ${y + s * 2} L${x + s * 5.2} ${y - s * 3} L${x + s * 5.9} ${y} H${x + w}" fill="none" stroke="${color}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`;
}

function dome(cx, base, r, color) {
  let out = `<path d="M${cx - r} ${base} A${r} ${r} 0 0 1 ${cx + r} ${base} Z" fill="${CYAN}" fill-opacity="0.1" stroke="${color}" stroke-width="3"/>`;
  [0.45, 0.8].forEach((k) => {
    out += `<path d="M${cx - r * k} ${base} A${r * k} ${r} 0 0 1 ${cx + r * k} ${base}" fill="none" stroke="${color}" stroke-opacity="0.4" stroke-width="2"/>`;
  });
  out += `<path d="M${cx - r} ${base - r * 0.45} Q${cx} ${base - r * 0.62} ${cx + r} ${base - r * 0.45}" fill="none" stroke="${color}" stroke-opacity="0.35" stroke-width="2"/>`;
  return out;
}

/* ---------- compositions ---------- */

const SCENES = {
  "HERO-01": ({ accent }) => {
    let s = stars(11, 70, 500);
    // colonnes
    [140, 330, 1270, 1460].forEach((x) => {
      s += `<rect x="${x - 34}" y="160" width="68" height="${FLOOR - 160}" fill="${SLATE}" stroke="${GOLD}" stroke-opacity="0.35" stroke-width="2"/>`;
      s += `<rect x="${x - 48}" y="140" width="96" height="22" fill="${GOLD}" opacity="0.5"/>`;
    });
    s += arches(GOLD, 800);
    // portail lumineux
    s += `<ellipse cx="1080" cy="560" rx="260" ry="320" fill="url(#glow2)" opacity="0.9"/>`;
    s += `<path d="M960 ${FLOOR} V520 A120 120 0 0 1 1200 520 V${FLOOR} Z" fill="${CYAN}" fill-opacity="0.16" stroke="${CYAN}" stroke-width="4"/>`;
    s += `<path d="M995 ${FLOOR} V530 A85 85 0 0 1 1165 530 V${FLOOR}" fill="none" stroke="${CYAN}" stroke-opacity="0.5" stroke-width="2"/>`;
    s += network(7, 1080, 600, 70, 150, 14, CYAN);
    s += person(700, FLOOR, 120, NAVY);
    s += `<ellipse cx="700" cy="${FLOOR + 4}" rx="40" ry="8" fill="${CYAN}" opacity="0.25"/>`;
    return s + floor(accent);
  },

  "ROOM-01": ({ accent }) => {
    let s = arches(accent) + network(21, 800, 300, 420, 170, 26, CYAN);
    s += pedestal(800, 640, 260, GOLD);
    s += `<rect x="690" y="470" width="220" height="150" rx="10" fill="${SLATE}" stroke="${CYAN}" stroke-width="4"/>`;
    s += `<rect x="740" y="505" width="120" height="80" rx="6" fill="${CYAN}" opacity="0.25" stroke="${CYAN}" stroke-width="2"/>`;
    for (let i = 0; i < 6; i++) {
      s += `<line x1="${712 + i * 35}" y1="470" x2="${712 + i * 35}" y2="448" stroke="${GOLD}" stroke-width="5"/>`;
      s += `<line x1="${712 + i * 35}" y1="620" x2="${712 + i * 35}" y2="640" stroke="${GOLD}" stroke-width="5"/>`;
    }
    s += `<line x1="800" y1="448" x2="800" y2="330" stroke="${CYAN}" stroke-opacity="0.6" stroke-width="2" stroke-dasharray="6 8"/>`;
    return s + floor(accent);
  },

  "ROOM-02": ({ accent }) => {
    let s = arches(accent);
    s += vitrine(800, 170, 360, 470, CYAN);
    s += helix(800, 210, 600, 95, CYAN, GOLD);
    s += pedestal(800, 652, 400, GOLD);
    return s + floor(accent);
  },

  "ROOM-03": () => {
    let s = stars(31, 160, 640);
    s += `<circle cx="1260" cy="230" r="110" fill="#8C5A3A" opacity="0.85"/><circle cx="1230" cy="210" r="110" fill="#4A3320" opacity="0.5"/>`;
    s += `<path d="M0 700 Q400 640 800 680 T${W} 660 V${H} H0 Z" fill="#6B4428"/>`;
    s += `<path d="M0 780 Q500 730 900 770 T${W} 750 V${H} H0 Z" fill="#4A3320"/>`;
    s += dome(700, 700, 190, GOLD);
    s += dome(1000, 712, 95, GOLD);
    s += `<rect x="870" y="682" width="40" height="22" fill="${SLATE}" stroke="${GOLD}" stroke-width="2"/>`;
    s += `<rect x="360" y="750" width="90" height="34" rx="6" fill="${SLATE}" stroke="${GOLD}" stroke-width="2"/><circle cx="378" cy="790" r="12" fill="${GOLD}"/><circle cx="432" cy="790" r="12" fill="${GOLD}"/>`;
    s += `<path d="M0 820 Q300 800 380 795" stroke="${GOLD}" stroke-opacity="0.3" stroke-width="3" fill="none" stroke-dasharray="10 10"/>`;
    return s;
  },

  "ROOM-04": () => {
    let s = sun(1180, 300, 70);
    s += `<path d="M0 640 L260 420 L470 600 L700 380 L960 620 L1180 470 L${W} 640 V${H} H0 Z" fill="#1F4A3A" opacity="0.9"/>`;
    s += `<path d="M0 740 Q400 660 800 720 T${W} 700 V${H} H0 Z" fill="#163A2D"/>`;
    [[380, 700, 260, 10], [620, 715, 320, 50], [880, 720, 230, 90]].forEach(([x, b, h, a]) => {
      s += turbine(x, b, h, CYAN, a);
    });
    for (let i = 0; i < 9; i++) s += tree(1040 + i * 60, 790 + (i % 2) * 14, 90 + (i % 3) * 18, "#3E8A5F");
    s += `<path d="M0 880 Q800 820 ${W} 880 V${H} H0 Z" fill="${NAVY}" opacity="0.6"/>`;
    return s;
  },

  "ROOM-05": () => {
    let s = sun(800, 260, 80);
    for (let i = 0; i < 5; i++) {
      const y = 600 + i * 50;
      s += `<path d="M0 ${y} Q800 ${y - 60 + i * 8} ${W} ${y}" fill="none" stroke="${GOLD}" stroke-opacity="${0.55 - i * 0.08}" stroke-width="3"/>`;
    }
    s += `<path d="M0 820 Q800 760 ${W} 820 V${H} H0 Z" fill="#4A4220"/>`;
    for (let i = 0; i < 9; i++) {
      const x = 520 + i * 70;
      const h = 260 + (i % 3) * 40;
      s += `<path d="M${x} 880 Q${x + 10} ${880 - h / 2} ${x + 4} ${880 - h}" stroke="${GOLD}" stroke-width="5" fill="none"/>`;
      for (let k = 0; k < 6; k++) {
        const y = 880 - h + 12 + k * 18;
        s += `<ellipse cx="${x - 9}" cy="${y}" rx="8" ry="15" transform="rotate(-25 ${x - 9} ${y})" fill="${GOLD}"/>`;
        s += `<ellipse cx="${x + 15}" cy="${y + 6}" rx="8" ry="15" transform="rotate(25 ${x + 15} ${y + 6})" fill="${GOLD}"/>`;
      }
    }
    s += drop(300, 560, 70, CYAN, 0.85);
    return s;
  },

  "ROOM-06": ({ accent }) => {
    let s = arches(accent) + stars(61, 50, 450);
    s += globe(800, 430, 170, GOLD);
    s += `<circle cx="800" cy="430" r="250" fill="none" stroke="${GOLD}" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="4 12"/>`;
    const colors = [GOLD, CYAN, IVORY, GOLD, CYAN, IVORY, GOLD];
    colors.forEach((c, i) => {
      const x = 440 + i * 120;
      s += person(x, FLOOR - (i === 3 ? 0 : 0), 190 - Math.abs(i - 3) * 14, c);
      if (i < colors.length - 1) {
        s += `<path d="M${x + 22} ${FLOOR - 105} Q${x + 60} ${FLOOR - 80} ${x + 98} ${FLOOR - 105}" stroke="${IVORY}" stroke-opacity="0.6" stroke-width="5" fill="none"/>`;
      }
    });
    return s + floor(accent);
  },

  "ROOM-MR": () => {
    let s = stars(71, 120, 420);
    s += sun(1250, 330, 60);
    s += dunes(700, "#8C6A3A", "#6B4E2A");
    // minaret de pierre
    s += `<rect x="660" y="360" width="110" height="360" fill="#9C7A52" stroke="${GOLD}" stroke-width="2"/>`;
    s += `<rect x="650" y="340" width="130" height="24" fill="#8A6A44"/>`;
    for (let i = 0; i < 5; i++) s += `<path d="M${652 + i * 26} 340 l13 -26 l13 26 Z" fill="#8A6A44"/>`;
    s += `<rect x="700" y="420" width="30" height="50" rx="15" fill="${NAVY}" opacity="0.7"/>`;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 4; c++) s += `<rect x="${672 + c * 24}" y="${500 + r * 40}" width="18" height="6" fill="#7A5A3A" opacity="0.6"/>`;
    }
    s += `<rect x="770" y="560" width="260" height="160" fill="#8A6A44"/>`;
    s += palm(1120, 760, 220) + palm(440, 770, 180);
    return s;
  },

  "ART-AQUA": () => {
    let s = stars(81, 60, 400) + dunes(760, "#2C4A3E", "#1F3A30");
    s += `<path d="M720 760 L760 240 L840 240 L880 760 Z" fill="${SLATE}" stroke="${CYAN}" stroke-width="3"/>`;
    for (let i = 0; i < 9; i++) {
      const y = 280 + i * 52;
      s += `<path d="M${748 - i * 2} ${y} H${852 + i * 2}" stroke="${CYAN}" stroke-opacity="0.55" stroke-width="3"/>`;
      s += `<path d="M${620 - i * 6} ${y - 30} Q690 ${y - 10} ${748 - i * 2} ${y}" stroke="${CYAN}" stroke-opacity="0.25" stroke-width="2" fill="none"/>`;
      s += `<path d="M${980 + i * 6} ${y - 30} Q910 ${y - 10} ${852 + i * 2} ${y}" stroke="${CYAN}" stroke-opacity="0.25" stroke-width="2" fill="none"/>`;
    }
    s += `<ellipse cx="800" cy="232" rx="70" ry="16" fill="${GOLD}"/>`;
    s += drop(800, 690, 34) + drop(800, 620, 22, CYAN, 0.6);
    s += `<ellipse cx="800" cy="790" rx="170" ry="26" fill="${CYAN}" opacity="0.35" stroke="${CYAN}" stroke-width="2"/>`;
    return s;
  },

  "ART-CHINGUETTI": ({ accent }) => {
    let s = arches(accent);
    s += pedestal(800, 690, 520, GOLD);
    s += `<path d="M800 660 L470 610 L470 380 L800 430 Z" fill="#E8DCC0" stroke="${GOLD}" stroke-width="3"/>`;
    s += `<path d="M800 660 L1130 610 L1130 380 L800 430 Z" fill="#F3EAD4" stroke="${GOLD}" stroke-width="3"/>`;
    const rand = rng(91);
    for (let i = 0; i < 8; i++) {
      const y = 440 + i * 22;
      for (const side of [-1, 1]) {
        let x = 800 + side * 40;
        let d = `M${x} ${y}`;
        for (let k = 0; k < 9; k++) {
          x += side * 30;
          d += ` q${side * 8} ${-6 - rand() * 6} ${side * 15} 0 t${side * 15} 0`;
        }
        s += `<path d="${d}" fill="none" stroke="#5B4632" stroke-opacity="0.65" stroke-width="2.5" transform="translate(0 ${-side * i * 2.2})"/>`;
      }
    }
    s += `<path d="M470 520 L1130 520" stroke="${CYAN}" stroke-width="4"/>`;
    s += `<path d="M470 520 L1130 520 L1130 380 L470 380 Z" fill="${CYAN}" opacity="0.08"/>`;
    s += network(92, 800, 230, 300, 80, 16, CYAN);
    return s + floor(accent);
  },

  "ART-SOLAR-COOKER": ({ accent }) => {
    let s = sun(300, 200, 60);
    s += `<path d="M560 330 Q800 700 1040 330" fill="${GOLD}" fill-opacity="0.25" stroke="${GOLD}" stroke-width="6"/>`;
    for (let i = 0; i < 7; i++) {
      const x = 590 + i * 70;
      const y = 330 + Math.pow((x - 800) / 240, 2) * -0 + (1 - Math.pow((x - 800) / 240, 2)) * 185;
      s += `<line x1="${x}" y1="${r1(y)}" x2="800" y2="420" stroke="${GOLD}" stroke-opacity="0.5" stroke-width="2"/>`;
      s += `<line x1="${x - 160}" y1="120" x2="${x}" y2="${r1(y)}" stroke="${GOLD}" stroke-opacity="0.25" stroke-width="2"/>`;
    }
    s += `<rect x="760" y="390" width="80" height="54" rx="8" fill="${NAVY}" stroke="${IVORY}" stroke-width="3"/>`;
    s += `<path d="M780 380 q8 -24 0 -44 M800 380 q8 -24 0 -44 M820 380 q8 -24 0 -44" stroke="${IVORY}" stroke-opacity="0.5" stroke-width="3" fill="none"/>`;
    s += `<line x1="800" y1="600" x2="800" y2="${FLOOR}" stroke="${GOLD}" stroke-width="8"/>`;
    s += `<line x1="680" y1="${FLOOR}" x2="800" y2="680" stroke="${GOLD}" stroke-width="6"/><line x1="920" y1="${FLOOR}" x2="800" y2="680" stroke="${GOLD}" stroke-width="6"/>`;
    return s + floor(accent);
  },

  "ART-TRANSLATOR": ({ accent }) => {
    let s = arches(accent);
    s += pedestal(800, 700, 280, GOLD);
    s += `<rect x="730" y="460" width="140" height="230" rx="26" fill="${SLATE}" stroke="${CYAN}" stroke-width="4"/>`;
    s += `<circle cx="800" cy="530" r="34" fill="${CYAN}" opacity="0.3" stroke="${CYAN}" stroke-width="3"/>`;
    for (let i = 1; i <= 3; i++) {
      s += `<path d="M${700 - i * 40} ${470 - i * 10} a${60 + i * 30} ${60 + i * 30} 0 0 0 0 ${120 + i * 20}" fill="none" stroke="${CYAN}" stroke-opacity="${0.6 - i * 0.15}" stroke-width="3"/>`;
      s += `<path d="M${900 + i * 40} ${470 - i * 10} a${60 + i * 30} ${60 + i * 30} 0 0 1 0 ${120 + i * 20}" fill="none" stroke="${GOLD}" stroke-opacity="${0.6 - i * 0.15}" stroke-width="3"/>`;
    }
    s += `<path d="M360 230 h300 a24 24 0 0 1 24 24 v90 a24 24 0 0 1 -24 24 h-200 l-50 46 v-46 h-50 a24 24 0 0 1 -24 -24 v-90 a24 24 0 0 1 24 -24 Z" fill="${CYAN}" fill-opacity="0.12" stroke="${CYAN}" stroke-width="3"/>`;
    s += `<path d="M940 230 h300 a24 24 0 0 1 24 24 v90 a24 24 0 0 1 -24 24 h-50 v46 l-50 -46 h-200 a24 24 0 0 1 -24 -24 v-90 a24 24 0 0 1 24 -24 Z" fill="${GOLD}" fill-opacity="0.12" stroke="${GOLD}" stroke-width="3"/>`;
    [0, 1, 2].forEach((k) => {
      s += `<line x1="400" y1="${275 + k * 28}" x2="${620 - k * 50}" y2="${275 + k * 28}" stroke="${CYAN}" stroke-opacity="0.6" stroke-width="8" stroke-linecap="round"/>`;
      s += `<line x1="980" y1="${275 + k * 28}" x2="${1200 - k * 40}" y2="${275 + k * 28}" stroke="${GOLD}" stroke-opacity="0.6" stroke-width="8" stroke-linecap="round"/>`;
    });
    return s + floor(accent);
  },

  "ART-LANGUAGES": ({ accent }) => {
    let s = "";
    const colors = [GOLD, "#B5654A", CYAN, "#7A8F5A", IVORY, "#C9944A"];
    const rand = rng(101);
    for (let row = 0; row < 4; row++) {
      const y = 260 + row * 140;
      s += `<rect x="260" y="${y + 120}" width="1080" height="12" fill="${GOLD}" opacity="0.7"/>`;
      let x = 280;
      while (x < 1320) {
        const w = 18 + rand() * 22;
        const h = 70 + rand() * 45;
        const c = colors[Math.floor(rand() * colors.length)];
        s += `<rect x="${r1(x)}" y="${r1(y + 120 - h)}" width="${r1(w)}" height="${r1(h)}" fill="${c}" opacity="${r1(0.55 + rand() * 0.4)}"/>`;
        x += w + 4;
      }
    }
    s += `<ellipse cx="800" cy="480" rx="230" ry="260" fill="url(#glow)" opacity="0.5"/>`;
    const r2 = rng(102);
    for (let i = 0; i < 26; i++) {
      const x = r1(560 + r2() * 480);
      const y = r1(170 + r2() * 260);
      const k = Math.floor(r2() * 3);
      if (k === 0) s += `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${CYAN}" stroke-width="3"/>`;
      if (k === 1) s += `<path d="M${x - 10} ${y + 8} L${x} ${y - 10} L${x + 10} ${y + 8}" fill="none" stroke="${GOLD}" stroke-width="3"/>`;
      if (k === 2) s += `<path d="M${x - 10} ${y} q10 -16 20 0" fill="none" stroke="${IVORY}" stroke-width="3"/>`;
    }
    return s + floor(accent);
  },

  "ART-FLOATING-GARDEN": () => {
    let s = stars(111, 60, 380) + sun(1300, 220, 46, IVORY);
    s += `<rect x="0" y="600" width="${W}" height="${H - 600}" fill="#163A44"/>`;
    for (let i = 0; i < 7; i++) {
      s += `<path d="M${100 + i * 30} ${650 + i * 50} Q800 ${620 + i * 50} ${1500 - i * 30} ${650 + i * 50}" fill="none" stroke="${CYAN}" stroke-opacity="${0.35 - i * 0.04}" stroke-width="2"/>`;
    }
    s += `<path d="M420 600 L1180 600 L1120 650 L480 650 Z" fill="${SLATE}" stroke="${CYAN}" stroke-width="3"/>`;
    s += `<path d="M560 600 V420 A240 240 0 0 1 1040 420 V600" fill="${CYAN}" fill-opacity="0.08" stroke="${CYAN}" stroke-opacity="0.6" stroke-width="2"/>`;
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 7; i++) {
        const x = 590 + i * 70;
        const y = 590 - row * 60;
        s += `<path d="M${x} ${y} q-20 -30 0 -50 q20 20 0 50" fill="${row === 1 ? "#5FAF7A" : "#3E8A5F"}"/>`;
      }
    }
    s += `<ellipse cx="800" cy="680" rx="400" ry="18" fill="${CYAN}" opacity="0.15"/>`;
    return s;
  },

  "ART-SOLAR-TREE": ({ accent }) => {
    let s = stars(121, 80, 500);
    s += `<ellipse cx="800" cy="${FLOOR}" rx="420" ry="80" fill="url(#glow)" opacity="0.6"/>`;
    s += `<path d="M780 ${FLOOR} L790 420 L810 420 L820 ${FLOOR} Z" fill="${IVORY}" opacity="0.8"/>`;
    const branches = [[-1, 470, 230, 330], [1, 470, 230, 330], [-1, 540, 300, 450], [1, 540, 300, 450], [0, 420, 0, 250]];
    branches.forEach(([dir, y0, dx, y1]) => {
      const x1 = 800 + dir * dx;
      s += `<path d="M800 ${y0} Q${800 + dir * dx * 0.4} ${y0 - 40} ${x1} ${y1}" stroke="${IVORY}" stroke-opacity="0.8" stroke-width="10" fill="none" stroke-linecap="round"/>`;
      s += `<ellipse cx="${x1}" cy="${y1 - 20}" rx="90" ry="40" transform="rotate(${dir * 15} ${x1} ${y1 - 20})" fill="${SLATE}" stroke="${CYAN}" stroke-width="3"/>`;
      s += `<line x1="${x1 - 70}" y1="${y1 - 20}" x2="${x1 + 70}" y2="${y1 - 20}" transform="rotate(${dir * 15} ${x1} ${y1 - 20})" stroke="${CYAN}" stroke-opacity="0.5" stroke-width="2"/>`;
      s += `<circle cx="${x1}" cy="${y1 + 30}" r="14" fill="${GOLD}"/>`;
      s += `<path d="M${x1 - 60} ${y1 + 230} L${x1} ${y1 + 40} L${x1 + 60} ${y1 + 230} Z" fill="${GOLD}" opacity="0.08"/>`;
    });
    s += person(560, FLOOR, 110, SLATE) + person(1060, FLOOR, 100, SLATE);
    return s + floor(accent);
  },

  "ART-SOLAR-RISE": () => {
    let s = sun(1200, 260, 80);
    s += `<path d="M0 560 Q800 500 ${W} 560 V${H} H0 Z" fill="#1F4A3A"/>`;
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 6 - row; i++) {
        const w = 220 - row * 50;
        const x = 140 + row * 70 + i * (w + 40);
        s += solarPanel(x, 600 + row * 110, w, 70 - row * 12, CYAN);
      }
    }
    [120, 170, 240, 320, 420].forEach((h, i) => {
      s += `<rect x="${200 + i * 70}" y="${480 - h}" width="44" height="${h}" fill="${GOLD}" opacity="${0.35 + i * 0.12}"/>`;
    });
    s += `<path d="M190 420 L270 380 L340 340 L410 270 L480 190 L560 120" fill="none" stroke="${CYAN}" stroke-width="4"/>`;
    s += `<path d="M560 120 l-30 2 l18 24 Z" fill="${CYAN}"/>`;
    return s;
  },

  "ART-SMART-RECYCLING": ({ accent }) => {
    let s = arches(accent);
    s += `<rect x="160" y="620" width="1280" height="44" rx="22" fill="${SLATE}" stroke="${IVORY}" stroke-opacity="0.4" stroke-width="2"/>`;
    for (let i = 0; i < 14; i++) s += `<circle cx="${200 + i * 92}" cy="642" r="12" fill="${NAVY}" stroke="${IVORY}" stroke-opacity="0.4"/>`;
    const items = [
      [300, `<rect x="270" y="540" width="60" height="80" rx="10" fill="${CYAN}" opacity="0.6"/>`],
      [520, `<path d="M490 620 L500 530 L560 530 L570 620 Z" fill="${IVORY}" opacity="0.6"/>`],
      [1000, `<rect x="960" y="560" width="90" height="60" fill="#B5916A"/>`],
      [1220, `<circle cx="1220" cy="585" r="34" fill="${GOLD}" opacity="0.7"/>`],
    ];
    items.forEach(([, svg]) => (s += svg));
    s += `<path d="M760 200 L660 620 L940 620 L840 200 Z" fill="${CYAN}" opacity="0.12"/>`;
    s += `<rect x="740" y="160" width="120" height="50" rx="8" fill="${SLATE}" stroke="${CYAN}" stroke-width="3"/>`;
    s += `<circle cx="800" cy="185" r="12" fill="${CYAN}"/>`;
    s += `<rect x="760" y="530" width="80" height="90" rx="8" fill="none" stroke="${CYAN}" stroke-width="3" stroke-dasharray="10 6"/>`;
    // flèches de recyclage
    const cx = 800;
    const cy = 380;
    for (let i = 0; i < 3; i++) {
      s += `<g transform="rotate(${i * 120} ${cx} ${cy})"><path d="M${cx - 60} ${cy + 40} A72 72 0 0 1 ${cx + 10} ${cy - 70}" fill="none" stroke="${GOLD}" stroke-width="12" stroke-linecap="round"/><path d="M${cx + 10} ${cy - 92} l26 22 l-32 14 Z" fill="${GOLD}"/></g>`;
    }
    return s + floor(accent);
  },

  "ART-DESALINATION": () => {
    let s = sun(260, 220, 60);
    s += `<rect x="0" y="620" width="680" height="${H - 620}" fill="#163A44"/>`;
    for (let i = 0; i < 5; i++) s += `<path d="M0 ${650 + i * 60} q85 -24 170 0 t170 0 t170 0 t170 0" fill="none" stroke="${CYAN}" stroke-opacity="0.4" stroke-width="3"/>`;
    s += `<path d="M680 620 Q1100 580 ${W} 610 V${H} H680 Z" fill="#8C6A3A"/>`;
    s += `<rect x="760" y="440" width="300" height="180" fill="${SLATE}" stroke="${CYAN}" stroke-width="3"/>`;
    [0, 1, 2].forEach((i) => (s += `<rect x="${790 + i * 90}" y="480" width="60" height="100" rx="30" fill="${CYAN}" opacity="0.2" stroke="${CYAN}" stroke-width="2"/>`));
    for (let i = 0; i < 3; i++) s += solarPanel(1100 + i * 150, 520, 130, 60, GOLD);
    s += `<path d="M600 690 H760" stroke="${IVORY}" stroke-opacity="0.6" stroke-width="12"/>`;
    s += `<path d="M1060 600 C1200 640 1250 720 1300 760" stroke="${CYAN}" stroke-width="12" fill="none"/>`;
    s += drop(1340, 790, 60);
    s += palm(1480, 820, 160);
    return s;
  },

  "ART-GREEN-CITY": () => {
    let s = sun(1260, 230, 60) + stars(131, 40, 300);
    const rand = rng(132);
    for (let i = 0; i < 11; i++) {
      const w = 80 + rand() * 50;
      const h = 220 + rand() * 360;
      const x = 160 + i * 115;
      s += `<rect x="${x}" y="${740 - h}" width="${r1(w)}" height="${r1(h)}" fill="${SLATE}" stroke="${CYAN}" stroke-opacity="0.5" stroke-width="2"/>`;
      for (let k = 0; k < h / 60 - 1; k++) {
        const y = 740 - h + 40 + k * 60;
        s += `<rect x="${x - 6}" y="${r1(y)}" width="${r1(w + 12)}" height="10" fill="#3E8A5F"/>`;
        s += `<circle cx="${r1(x + w * 0.3)}" cy="${r1(y - 6)}" r="12" fill="#5FAF7A" opacity="0.9"/>`;
        s += `<circle cx="${r1(x + w * 0.7)}" cy="${r1(y - 8)}" r="14" fill="#3E8A5F"/>`;
      }
      s += `<rect x="${x + 6}" y="${r1(740 - h - 14)}" width="${r1(w - 12)}" height="12" fill="${GOLD}" opacity="0.8"/>`;
    }
    s += dunes(760, "#8C6A3A", "#6B4E2A");
    return s;
  },

  "ART-GREAT-GREEN-WALL": () => {
    let s = sun(800, 280, 70);
    s += `<rect x="0" y="560" width="${W}" height="${H - 560}" fill="#8C6A3A"/>`;
    s += `<path d="M0 600 Q800 540 ${W} 600 V640 Q800 580 0 640 Z" fill="#6B4E2A"/>`;
    for (let i = 0; i < 40; i++) {
      const t = i / 39;
      const x = t * W;
      const depth = Math.abs(t - 0.5) * 2;
      const size = 140 - depth * 60;
      s += tree(r1(x), r1(700 + (1 - depth) * 90), r1(size), i % 3 === 0 ? "#5FAF7A" : "#3E8A5F");
    }
    s += `<path d="M0 900 Q800 840 ${W} 900 V${H} H0 Z" fill="#6B4E2A"/>`;
    return s;
  },

  "ART-DESERT-AGRI": () => {
    let s = sun(1300, 200, 54);
    s += `<rect x="0" y="420" width="${W}" height="${H - 420}" fill="#9C7A52"/>`;
    [[420, 640, 170], [860, 600, 140], [1240, 680, 190], [640, 860, 130]].forEach(([cx, cy, r]) => {
      s += `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.42}" fill="#3E8A5F" stroke="${GOLD}" stroke-width="2"/>`;
      s += `<ellipse cx="${cx}" cy="${cy}" rx="${r * 0.65}" ry="${r * 0.27}" fill="none" stroke="#5FAF7A" stroke-width="2"/>`;
      s += `<line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${IVORY}" stroke-width="5"/>`;
      s += `<circle cx="${cx}" cy="${cy}" r="8" fill="${IVORY}"/>`;
    });
    [[240, 520], [1060, 470], [980, 800]].forEach(([x, y]) => {
      s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y - 70}" stroke="${IVORY}" stroke-width="4"/>`;
      s += `<circle cx="${x}" cy="${y - 76}" r="10" fill="${CYAN}"/>`;
      s += `<path d="M${x - 24} ${y - 100} a34 34 0 0 1 48 0" fill="none" stroke="${CYAN}" stroke-opacity="0.6" stroke-width="3"/>`;
    });
    return s;
  },

  "ART-SMART-DOCTOR": ({ accent }) => {
    let s = arches(accent);
    s += `<rect x="460" y="300" width="680" height="380" rx="190" fill="${CYAN}" fill-opacity="0.08" stroke="${CYAN}" stroke-width="4"/>`;
    s += `<rect x="500" y="560" width="600" height="40" rx="20" fill="${SLATE}" stroke="${IVORY}" stroke-opacity="0.4"/>`;
    s += `<circle cx="600" cy="530" r="34" fill="${IVORY}" opacity="0.85"/>`;
    s += `<path d="M640 560 Q700 500 1040 540 L1040 560 Z" fill="${IVORY}" opacity="0.7"/>`;
    s += heartbeat(540, 400, 520, CYAN);
    s += `<line x1="800" y1="300" x2="800" y2="680" stroke="${GOLD}" stroke-opacity="0.6" stroke-width="3" stroke-dasharray="8 8"/>`;
    s += `<rect x="560" y="680" width="480" height="60" fill="${SLATE}" stroke="${GOLD}" stroke-opacity="0.6" stroke-width="2"/>`;
    return s + floor(accent);
  },

  "ART-MARS-HOME": () => {
    let s = stars(141, 140, 520);
    s += `<circle cx="300" cy="200" r="60" fill="#B5916A" opacity="0.6"/>`;
    s += `<path d="M0 640 L240 520 L420 600 L640 480 L900 590 L1160 500 L${W} 620 V${H} H0 Z" fill="#7A3F28" opacity="0.8"/>`;
    s += `<path d="M0 740 Q800 680 ${W} 740 V${H} H0 Z" fill="#A0522D"/>`;
    s += dome(560, 760, 170, GOLD) + dome(1040, 760, 140, GOLD);
    s += `<rect x="720" y="700" width="180" height="50" rx="25" fill="${SLATE}" stroke="${GOLD}" stroke-width="3"/>`;
    s += `<rect x="1200" y="690" width="160" height="70" fill="${SLATE}" stroke="${GOLD}" stroke-width="2"/>`;
    s += solarPanel(1200, 600, 170, 60, CYAN);
    s += `<circle cx="560" cy="700" r="40" fill="#5FAF7A" opacity="0.5"/><circle cx="1040" cy="710" r="34" fill="#5FAF7A" opacity="0.45"/>`;
    return s;
  },

  "EXPO-RENEWABLES": () => {
    let s = sun(1250, 240, 70);
    s += `<path d="M0 620 Q800 540 ${W} 620 V${H} H0 Z" fill="#1F4A3A"/>`;
    s += turbine(300, 640, 360, CYAN, 20) + turbine(520, 620, 300, CYAN, 70) + turbine(700, 610, 250, CYAN, 110);
    for (let i = 0; i < 4; i++) s += solarPanel(860 + i * 170, 700, 150, 70, GOLD);
    s += `<path d="M0 860 Q800 800 ${W} 860 V${H} H0 Z" fill="#163A2D"/>`;
    return s;
  },

  "EXPO-MEDICINE": ({ accent }) => {
    let s = arches(accent);
    s += helix(420, 220, 740, 70, CYAN, GOLD);
    s += network(151, 1150, 420, 180, 200, 16, CYAN);
    s += `<g transform="rotate(-30 800 470)"><rect x="680" y="420" width="240" height="100" rx="50" fill="${IVORY}" opacity="0.9"/><path d="M800 420 h70 a50 50 0 0 1 0 100 h-70 Z" fill="${GOLD}"/></g>`;
    s += heartbeat(560, 760, 480, CYAN);
    return s + floor(accent);
  },

  "EXPO-INTERNET": ({ accent }) => {
    let s = stars(161, 120, 900);
    s += globe(800, 500, 260, CYAN);
    const rand = rng(162);
    for (let i = 0; i < 9; i++) {
      const a1 = rand() * Math.PI * 2;
      const a2 = a1 + 0.8 + rand() * 1.6;
      const p1 = [r1(800 + Math.cos(a1) * 200), r1(500 + Math.sin(a1) * 200)];
      const p2 = [r1(800 + Math.cos(a2) * 200), r1(500 + Math.sin(a2) * 200)];
      const mx = r1((p1[0] + p2[0]) / 2 + (p1[0] + p2[0] - 1600) * 0.5);
      const my = r1((p1[1] + p2[1]) / 2 + (p1[1] + p2[1] - 1000) * 0.5);
      s += `<path d="M${p1[0]} ${p1[1]} Q${mx} ${my} ${p2[0]} ${p2[1]}" fill="none" stroke="${GOLD}" stroke-opacity="0.7" stroke-width="3"/>`;
      s += `<circle cx="${p1[0]}" cy="${p1[1]}" r="7" fill="${GOLD}"/><circle cx="${p2[0]}" cy="${p2[1]}" r="7" fill="${GOLD}"/>`;
    }
    s += `<ellipse cx="800" cy="500" rx="420" ry="110" fill="none" stroke="${accent}" stroke-opacity="0.3" stroke-width="2" transform="rotate(-18 800 500)"/>`;
    return s;
  },

  "EXPO-2046": () => {
    let s = stars(171, 220, 1000);
    s += `<ellipse cx="800" cy="500" rx="420" ry="420" fill="url(#glow2)"/>`;
    for (let i = 0; i < 6; i++) {
      s += `<circle cx="800" cy="500" r="${90 + i * 55}" fill="none" stroke="${i % 2 ? GOLD : CYAN}" stroke-opacity="${0.6 - i * 0.08}" stroke-width="2" stroke-dasharray="${i % 2 ? "4 14" : "none"}"/>`;
    }
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      s += `<line x1="${r1(800 + Math.cos(a) * 120)}" y1="${r1(500 + Math.sin(a) * 120)}" x2="${r1(800 + Math.cos(a) * 420)}" y2="${r1(500 + Math.sin(a) * 420)}" stroke="${CYAN}" stroke-opacity="0.15" stroke-width="2"/>`;
    }
    s += `<path d="M800 390 L826 474 L912 474 L842 526 L868 610 L800 558 L732 610 L758 526 L688 474 L774 474 Z" fill="${GOLD}"/>`;
    return s;
  },

  "EXPO-DESERT-WATER": () => {
    let s = stars(181, 100, 400) + sun(1250, 250, 50, IVORY);
    s += dunes(640, "#8C6A3A", "#6B4E2A");
    s += `<ellipse cx="800" cy="800" rx="360" ry="60" fill="#163A44" stroke="${CYAN}" stroke-width="3"/>`;
    s += `<ellipse cx="800" cy="800" rx="250" ry="38" fill="none" stroke="${CYAN}" stroke-opacity="0.4" stroke-width="2"/>`;
    s += palm(500, 790, 200) + palm(1110, 790, 230);
    s += drop(800, 470, 120, CYAN, 0.85);
    s += `<path d="M760 430 q-20 40 0 80" stroke="${IVORY}" stroke-opacity="0.6" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    return s;
  },

  /* ----- objets dédiés (2e vague) ----- */

  "ART-SMARTPHONE": ({ accent }) => {
    let s = arches(accent);
    for (let i = 1; i <= 3; i++) {
      s += `<path d="M${800 - 80 - i * 50} ${250 - i * 20} a${110 + i * 50} ${110 + i * 50} 0 0 1 ${160 + i * 100} 0" fill="none" stroke="${CYAN}" stroke-opacity="${0.6 - i * 0.15}" stroke-width="4"/>`;
    }
    s += pedestal(800, 700, 300, GOLD);
    s += `<rect x="700" y="300" width="200" height="390" rx="30" fill="${NAVY}" stroke="${IVORY}" stroke-opacity="0.8" stroke-width="5"/>`;
    s += `<rect x="716" y="340" width="168" height="300" rx="6" fill="${SLATE}"/>`;
    const cols = [GOLD, CYAN, IVORY, "#5FAF7A"];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 3; c++) {
        s += `<rect x="${730 + c * 52}" y="${356 + r * 54}" width="38" height="38" rx="9" fill="${cols[(r + c) % 4]}" opacity="0.8"/>`;
      }
    }
    s += `<circle cx="800" cy="664" r="11" fill="none" stroke="${IVORY}" stroke-opacity="0.6" stroke-width="3"/>`;
    return s + floor(accent);
  },

  "ART-GEN-AI": ({ accent }) => {
    let s = arches(accent);
    s += `<path d="M800 220 C640 200 560 300 590 400 C520 450 540 560 640 580 C670 660 780 660 800 600 C820 660 930 660 960 580 C1060 560 1080 450 1010 400 C1040 300 960 200 800 220 Z" fill="${CYAN}" fill-opacity="0.07" stroke="${CYAN}" stroke-width="3"/>`;
    s += `<line x1="800" y1="230" x2="800" y2="600" stroke="${CYAN}" stroke-opacity="0.3" stroke-width="2"/>`;
    s += network(201, 800, 420, 190, 160, 24, CYAN);
    [0, 1, 2, 3].forEach((k) => {
      s += `<line x1="1110" y1="${360 + k * 40}" x2="${1380 - k * 60}" y2="${360 + k * 40}" stroke="${GOLD}" stroke-opacity="${0.85 - k * 0.15}" stroke-width="12" stroke-linecap="round"/>`;
      s += `<line x1="${220 + k * 50}" y1="${360 + k * 40}" x2="490" y2="${360 + k * 40}" stroke="${IVORY}" stroke-opacity="${0.6 - k * 0.1}" stroke-width="12" stroke-linecap="round"/>`;
    });
    s += `<path d="M1040 290 l10 -26 l10 26 l26 10 l-26 10 l-10 26 l-10 -26 l-26 -10 Z" fill="${GOLD}"/>`;
    return s + floor(accent);
  },

  "ART-ROBOTS": ({ accent }) => {
    let s = arches(accent);
    s += `<rect x="440" y="740" width="200" height="80" fill="${SLATE}" stroke="${CYAN}" stroke-width="3"/>`;
    s += `<path d="M540 740 L600 520 L820 440" fill="none" stroke="${IVORY}" stroke-opacity="0.9" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<circle cx="600" cy="520" r="26" fill="${CYAN}"/><circle cx="540" cy="740" r="30" fill="${CYAN}"/>`;
    s += `<path d="M820 440 l50 -20 M820 440 l50 20" stroke="${IVORY}" stroke-width="14" stroke-linecap="round"/>`;
    s += `<rect x="868" y="400" width="54" height="70" rx="8" fill="${GOLD}"/>`;
    s += person(1060, FLOOR, 330, "#B8C0CC");
    s += `<path d="M1010 560 L930 450" stroke="#B8C0CC" stroke-width="22" stroke-linecap="round"/>`;
    s += `<path d="M700 360 q40 -40 80 0" fill="none" stroke="${CYAN}" stroke-opacity="0.6" stroke-width="3"/>`;
    return s + floor(accent);
  },

  "ART-TEACHER": ({ accent }) => {
    let s = arches(accent);
    s += globe(800, 330, 120, CYAN);
    s += `<path d="M680 500 L800 470 L920 500" fill="none" stroke="${CYAN}" stroke-opacity="0.4" stroke-width="2"/>`;
    s += `<path d="M640 600 L800 560 L960 600 L960 640 L800 600 L640 640 Z" fill="${IVORY}" opacity="0.9"/>`;
    s += `<line x1="800" y1="560" x2="800" y2="600" stroke="${GOLD}" stroke-width="3"/>`;
    s += `<path d="M700 470 L800 590 L900 470" fill="${CYAN}" opacity="0.08"/>`;
    [[420, 220, GOLD], [560, 190, CYAN], [1040, 200, IVORY], [1180, 230, GOLD]].forEach(([x, h, c]) => {
      s += person(x, FLOOR, h, c);
    });
    return s + floor(accent);
  },

  "ART-GENOME": ({ accent }) => {
    let s = arches(accent);
    s += pedestal(800, 700, 520, GOLD);
    s += `<rect x="560" y="470" width="480" height="220" rx="14" fill="${SLATE}" stroke="${CYAN}" stroke-width="4"/>`;
    s += `<rect x="600" y="510" width="200" height="60" rx="6" fill="${CYAN}" opacity="0.25"/>`;
    s += `<circle cx="960" cy="580" r="40" fill="none" stroke="${GOLD}" stroke-width="4"/>`;
    const cols = [GOLD, CYAN, "#5FAF7A", "#B5654A"];
    const rand = rng(211);
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 46; i++) {
        const x = 260 + i * 24;
        const c = cols[Math.floor(rand() * 4)];
        s += `<rect x="${x}" y="${250 + row * 56}" width="16" height="${r1(20 + rand() * 20)}" fill="${c}" opacity="${r1(0.45 + rand() * 0.5)}"/>`;
      }
    }
    s += `<path d="M800 400 V470" stroke="${CYAN}" stroke-width="3" stroke-dasharray="6 6"/>`;
    return s + floor(accent);
  },

  "ART-MRNA": ({ accent }) => {
    let s = arches(accent) + stars(221, 40, 500, CYAN);
    s += `<circle cx="800" cy="440" r="210" fill="${CYAN}" fill-opacity="0.06" stroke="${GOLD}" stroke-width="3"/>`;
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      s += `<circle cx="${r1(800 + Math.cos(a) * 210)}" cy="${r1(440 + Math.sin(a) * 210)}" r="13" fill="${GOLD}" opacity="0.85"/>`;
    }
    let d = "M640 440";
    for (let k = 0; k < 8; k++) d += ` q20 ${k % 2 ? 40 : -40} 40 0`;
    s += `<path d="${d}" fill="none" stroke="${CYAN}" stroke-width="10" stroke-linecap="round"/>`;
    for (let k = 0; k < 16; k++) s += `<line x1="${650 + k * 20}" y1="440" x2="${650 + k * 20}" y2="${k % 2 ? 470 : 410}" stroke="${IVORY}" stroke-opacity="0.45" stroke-width="4"/>`;
    // virus estompé, neutralisé
    s += `<g opacity="0.35"><circle cx="1260" cy="300" r="70" fill="none" stroke="#B5654A" stroke-width="4"/>`;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      s += `<line x1="${r1(1260 + Math.cos(a) * 70)}" y1="${r1(300 + Math.sin(a) * 70)}" x2="${r1(1260 + Math.cos(a) * 95)}" y2="${r1(300 + Math.sin(a) * 95)}" stroke="#B5654A" stroke-width="4"/>`;
    }
    s += `</g><path d="M1190 230 L1330 370" stroke="${CYAN}" stroke-width="6"/>`;
    return s + floor(accent);
  },

  "ART-CRISPR": ({ accent }) => {
    let s = arches(accent);
    s += `<g transform="rotate(90 800 450)">${helix(800, 0, 900, 90, CYAN, GOLD)}</g>`;
    s += `<rect x="740" y="300" width="120" height="300" fill="${NAVY}" opacity="0.85"/>`;
    s += `<line x1="740" y1="300" x2="740" y2="600" stroke="${IVORY}" stroke-width="3" stroke-dasharray="10 8"/>`;
    s += `<line x1="860" y1="300" x2="860" y2="600" stroke="${IVORY}" stroke-width="3" stroke-dasharray="10 8"/>`;
    // ciseaux moléculaires
    s += `<g transform="translate(800 220) rotate(90)"><circle cx="-60" cy="-30" r="30" fill="none" stroke="${GOLD}" stroke-width="10"/><circle cx="-60" cy="30" r="30" fill="none" stroke="${GOLD}" stroke-width="10"/><path d="M-32 -18 L80 22 M-32 18 L80 -22" stroke="${GOLD}" stroke-width="12" stroke-linecap="round"/></g>`;
    s += `<rect x="770" y="430" width="60" height="40" rx="8" fill="${GOLD}" opacity="0.9"/>`;
    return s + floor(accent);
  },

  "ART-ROCKETS": () => {
    let s = stars(231, 160, 640);
    s += `<path d="M260 140 Q700 60 780 520" fill="none" stroke="${GOLD}" stroke-opacity="0.45" stroke-width="4" stroke-dasharray="14 12"/>`;
    s += `<path d="M770 300 L800 220 L830 300 V600 H770 Z" fill="${IVORY}"/>`;
    s += `<rect x="770" y="330" width="60" height="16" fill="${NAVY}" opacity="0.7"/>`;
    s += `<path d="M770 560 L720 640 M830 560 L880 640" stroke="${IVORY}" stroke-width="10" stroke-linecap="round"/>`;
    s += `<path d="M782 600 Q800 720 818 600 Z" fill="${GOLD}"/><path d="M790 600 Q800 670 810 600 Z" fill="${IVORY}"/>`;
    s += `<ellipse cx="800" cy="780" rx="260" ry="40" fill="${SLATE}" stroke="${GOLD}" stroke-width="3"/>`;
    s += `<ellipse cx="800" cy="780" rx="120" ry="18" fill="none" stroke="${GOLD}" stroke-opacity="0.6" stroke-width="3"/>`;
    s += `<ellipse cx="800" cy="760" rx="200" ry="60" fill="url(#glow)" opacity="0.8"/>`;
    s += `<rect x="0" y="820" width="${W}" height="${H - 820}" fill="#163A44"/>`;
    for (let i = 0; i < 4; i++) s += `<path d="M0 ${850 + i * 40} q100 -16 200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0" fill="none" stroke="${CYAN}" stroke-opacity="0.3" stroke-width="2"/>`;
    return s;
  },

  "ART-JWST": () => {
    let s = stars(241, 260, 1000);
    s += `<path d="M380 760 L800 640 L1220 760 L800 880 Z" fill="#C9A0D0" fill-opacity="0.18" stroke="#C9A0D0" stroke-opacity="0.6" stroke-width="2"/>`;
    s += `<path d="M420 740 L800 635 L1180 740" fill="none" stroke="#C9A0D0" stroke-opacity="0.5" stroke-width="2"/>`;
    const hex = (cx, cy, r) => {
      let p = "";
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i + Math.PI / 6;
        p += `${i ? "L" : "M"}${r1(cx + Math.cos(a) * r)} ${r1(cy + Math.sin(a) * r)} `;
      }
      return `<path d="${p}Z" fill="${GOLD}" stroke="#8A6A1F" stroke-width="3"/>`;
    };
    const R = 52;
    const dx = R * Math.sqrt(3);
    const cells = [[0, 0], [1, 0], [-1, 0], [0.5, 1], [-0.5, 1], [0.5, -1], [-0.5, -1], [1.5, 1], [-1.5, 1], [1.5, -1], [-1.5, -1], [1, 2], [-1, 2], [0, 2], [1, -2], [-1, -2], [0, -2], [2, 0]];
    cells.slice(0, 18).forEach(([q, r]) => {
      if (q === 0 && r === 0) return;
      s += hex(r1(800 + q * dx), r1(400 + r * R * 1.5), R - 2);
    });
    s += `<line x1="800" y1="400" x2="800" y2="200" stroke="${IVORY}" stroke-width="4"/><circle cx="800" cy="196" r="14" fill="${IVORY}"/>`;
    s += `<line x1="800" y1="640" x2="800" y2="590" stroke="${IVORY}" stroke-width="6"/>`;
    return s;
  },

  "ART-GATEWAY": () => {
    let s = stars(251, 200, 1000);
    s += `<circle cx="1150" cy="760" r="420" fill="#8791A0" opacity="0.85"/>`;
    s += `<circle cx="1020" cy="640" r="60" fill="#6B7380"/><circle cx="1260" cy="560" r="40" fill="#6B7380"/><circle cx="1180" cy="820" r="80" fill="#6B7380"/>`;
    s += `<ellipse cx="900" cy="500" rx="560" ry="160" fill="none" stroke="${GOLD}" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="6 10" transform="rotate(-12 900 500)"/>`;
    s += `<g transform="translate(470 330) rotate(-12)"><rect x="-120" y="-30" width="240" height="60" rx="30" fill="${IVORY}"/><rect x="120" y="-22" width="90" height="44" rx="10" fill="${SLATE}" stroke="${GOLD}" stroke-width="3"/><circle cx="-150" cy="0" r="38" fill="${IVORY}"/><rect x="-60" y="-180" width="40" height="150" fill="${SLATE}" stroke="${CYAN}" stroke-width="3"/><rect x="-60" y="30" width="40" height="150" fill="${SLATE}" stroke="${CYAN}" stroke-width="3"/><rect x="20" y="-140" width="30" height="110" fill="${SLATE}" stroke="${CYAN}" stroke-width="3"/><rect x="20" y="30" width="30" height="110" fill="${SLATE}" stroke="${CYAN}" stroke-width="3"/></g>`;
    return s;
  },

  "ART-MICRO-IRRIGATION": () => {
    let s = sun(1260, 210, 64);
    s += `<rect x="0" y="480" width="${W}" height="${H - 480}" fill="#8C6A3A"/>`;
    s += solarPanel(220, 420, 260, 110, CYAN);
    s += `<rect x="520" y="500" width="90" height="80" rx="8" fill="${SLATE}" stroke="${GOLD}" stroke-width="3"/>`;
    s += `<path d="M350 570 H520" stroke="${IVORY}" stroke-opacity="0.6" stroke-width="5"/>`;
    for (let row = 0; row < 4; row++) {
      const y = 620 + row * 90;
      s += `<path d="M610 540 Q640 ${y - 20} 680 ${y} H${1500 - row * 20}" fill="none" stroke="${CYAN}" stroke-width="5"/>`;
      for (let i = 0; i < 10; i++) {
        const x = 720 + i * 78;
        s += drop(x, y + 18, 10, CYAN, 0.9);
        s += `<path d="M${x} ${y - 4} q-18 -26 0 -50 q18 24 0 50" fill="${i % 2 ? "#5FAF7A" : "#3E8A5F"}"/>`;
      }
    }
    return s;
  },

  "ART-PETASE": ({ accent }) => {
    let s = arches(accent);
    s += `<ellipse cx="760" cy="560" rx="380" ry="150" fill="${CYAN}" fill-opacity="0.08" stroke="${IVORY}" stroke-opacity="0.7" stroke-width="5"/>`;
    s += `<ellipse cx="760" cy="540" rx="340" ry="120" fill="#5FAF7A" fill-opacity="0.12"/>`;
    const rand = rng(261);
    for (let i = 0; i < 40; i++) {
      const x = r1(500 + rand() * 520);
      const y = r1(470 + rand() * 140);
      const a = Math.round(rand() * 180);
      s += `<rect x="${x}" y="${y}" width="34" height="13" rx="6.5" fill="#5FAF7A" opacity="0.85" transform="rotate(${a} ${x + 17} ${y + 6})"/>`;
    }
    // bouteille qui se désagrège
    s += `<path d="M1120 260 h50 v40 q40 20 40 70 v260 q0 20 -20 20 h-90 q-20 0 -20 -20 v-260 q0 -50 40 -70 Z" fill="${CYAN}" fill-opacity="0.12" stroke="${CYAN}" stroke-width="4" stroke-dasharray="26 10 8 10"/>`;
    for (let i = 0; i < 12; i++) s += `<rect x="${r1(1060 - rand() * 160)}" y="${r1(380 + rand() * 260)}" width="${r1(8 + rand() * 12)}" height="${r1(8 + rand() * 12)}" fill="${CYAN}" opacity="${r1(0.2 + rand() * 0.5)}"/>`;
    s += `<rect x="1110" y="232" width="70" height="30" rx="6" fill="${GOLD}"/>`;
    return s + floor(accent);
  },

  "ART-NUIT-INFO": () => {
    let s = stars(271, 220, 760);
    s += `<circle cx="300" cy="200" r="60" fill="${IVORY}" opacity="0.9"/><circle cx="326" cy="186" r="56" fill="#1B2A44"/>`;
    s += `<ellipse cx="1500" cy="760" rx="380" ry="200" fill="url(#glow)" opacity="0.9"/>`;
    s += `<path d="M0 760 H${W} V${H} H0 Z" fill="${NAVY}"/>`;
    for (let i = 0; i < 7; i++) {
      const x = 230 + i * 170;
      s += `<path d="M${x} 640 L${x + 20} 560 H${x + 120} L${x + 100} 640 Z" fill="${SLATE}" stroke="${CYAN}" stroke-width="3"/>`;
      s += `<path d="M${x + 30} 620 L${x + 42} 572 H${x + 108} L${x + 96} 620 Z" fill="${CYAN}" opacity="${r1(0.25 + (i % 3) * 0.12)}"/>`;
      s += `<rect x="${x - 10}" y="640" width="130" height="10" fill="${IVORY}" opacity="0.6"/>`;
      s += person(x + 60, 760, 150, i % 2 ? GOLD : "#B8C0CC");
    }
    s += `<rect x="160" y="650" width="1260" height="14" fill="${GOLD}" opacity="0.6"/>`;
    return s;
  },

  "ART-LEPINE": ({ accent }) => {
    let s = arches(accent);
    for (let i = 0; i < 5; i++) {
      s += `<path d="M${180 + i * 30} ${260 + i * 60} q160 -40 320 0 t320 0" fill="none" stroke="${IVORY}" stroke-opacity="${0.25 - i * 0.03}" stroke-width="18" stroke-linecap="round"/>`;
    }
    s += pedestal(800, 700, 300, GOLD);
    s += `<path d="M740 300 h120 v40 q40 30 40 80 v250 q0 20 -20 20 h-160 q-20 0 -20 -20 v-250 q0 -50 40 -80 Z" fill="${CYAN}" fill-opacity="0.15" stroke="${CYAN}" stroke-width="4"/>`;
    for (let r = 0; r < 6; r++) {
      s += `<line x1="725" y1="${420 + r * 40}" x2="875" y2="${420 + r * 40}" stroke="${CYAN}" stroke-opacity="0.45" stroke-width="2"/>`;
    }
    for (let c = 0; c < 5; c++) s += `<line x1="${735 + c * 32}" y1="410" x2="${735 + c * 32}" y2="660" stroke="${CYAN}" stroke-opacity="0.45" stroke-width="2"/>`;
    s += `<rect x="760" y="560" width="80" height="100" fill="${CYAN}" opacity="0.4"/>`;
    s += drop(640, 440, 22) + drop(960, 500, 18) + drop(620, 560, 14);
    s += `<rect x="760" y="268" width="80" height="34" rx="6" fill="${GOLD}"/>`;
    // médaille
    s += `<path d="M1080 300 L1050 420 M1120 300 L1150 420" stroke="${CYAN}" stroke-width="16"/><circle cx="1100" cy="460" r="56" fill="${GOLD}"/><circle cx="1100" cy="460" r="38" fill="none" stroke="#8A6A1F" stroke-width="5"/>`;
    return s + floor(accent);
  },

  "ART-FRB": ({ accent }) => {
    let s = stars(2007, 120, 700);
    // radiotélescope
    s += `<path d="M520 520 A260 140 0 0 0 1000 520 Z" fill="${SLATE}" stroke="${IVORY}" stroke-opacity="0.8" stroke-width="5" transform="rotate(-24 760 520)"/>`;
    s += `<line x1="760" y1="520" x2="660" y2="380" stroke="${IVORY}" stroke-width="5"/><circle cx="660" cy="380" r="12" fill="${GOLD}"/>`;
    s += `<path d="M720 560 L680 ${FLOOR} M800 560 L840 ${FLOOR}" stroke="${IVORY}" stroke-opacity="0.7" stroke-width="10"/>`;
    // le sursaut : une impulsion fine
    s += `<polyline points="200,200 520,200 560,200 575,60 590,330 605,200 1400,200" fill="none" stroke="${GOLD}" stroke-width="6" stroke-linejoin="round"/>`;
    s += `<circle cx="1320" cy="140" r="34" fill="${CYAN}" fill-opacity="0.25"/><circle cx="1320" cy="140" r="12" fill="${CYAN}"/>`;
    return s + floor(accent);
  },

  "ART-FUSION": ({ accent }) => {
    let s = arches(accent);
    s += `<rect x="460" y="400" width="680" height="300" rx="10" fill="${SLATE}" stroke="${IVORY}" stroke-opacity="0.5" stroke-width="4"/>`;
    for (let i = 0; i < 6; i++) s += `<line x1="${500 + i * 120}" y1="400" x2="${500 + i * 120}" y2="700" stroke="${IVORY}" stroke-opacity="0.15" stroke-width="3"/>`;
    s += `<ellipse cx="800" cy="550" rx="220" ry="90" fill="none" stroke="${GOLD}" stroke-width="22"/>`;
    s += `<ellipse cx="800" cy="550" rx="160" ry="52" fill="${CYAN}" fill-opacity="0.35"/>`;
    s += `<ellipse cx="800" cy="550" rx="90" ry="24" fill="${IVORY}" fill-opacity="0.9"/>`;
    s += sun(1260, 220, 50, GOLD);
    return s + floor(accent);
  },

  "ART-BREATHING-CONCRETE": ({ accent }) => {
    let s = arches(accent);
    s += `<rect x="300" y="240" width="300" height="300" fill="${CYAN}" fill-opacity="0.08" stroke="${IVORY}" stroke-opacity="0.6" stroke-width="5"/><line x1="450" y1="240" x2="450" y2="540" stroke="${IVORY}" stroke-opacity="0.6" stroke-width="5"/><line x1="300" y1="390" x2="600" y2="390" stroke="${IVORY}" stroke-opacity="0.6" stroke-width="5"/>`;
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
      const x = 720 + c * 110 + (r % 2) * 55;
      s += `<rect x="${x}" y="${300 + r * 80}" width="100" height="70" fill="${IVORY}" fill-opacity="${0.55 + ((r + c) % 3) * 0.1}"/>`;
    }
    const rand = rng(2046);
    for (let i = 0; i < 18; i++) {
      const x = r1(700 + rand() * 720), y = r1(160 + rand() * 120), rr = r1(8 + rand() * 16);
      s += `<circle cx="${x}" cy="${y}" r="${rr}" fill="none" stroke="${CYAN}" stroke-width="3" opacity="0.8"/>`;
    }
    s += `<text x="1060" y="150" text-anchor="middle" font-family="sans-serif" font-size="44" font-weight="700" fill="${CYAN}">CO₂</text>`;
    return s + floor(accent);
  },
};

/* ---------- registre (miroir de src/lib/image-assets.ts) ---------- */

const ASSETS = {
  "HERO-01": ["#1B2A44", "gold"],
  "ROOM-01": ["#27364B", "cyan"],
  "ROOM-02": ["#1D4A52", "cyan"],
  "ROOM-03": ["#4A3320", "gold"],
  "ROOM-04": ["#1F4A3A", "cyan"],
  "ROOM-05": ["#4A4220", "gold"],
  "ROOM-06": ["#3B2A2A", "gold"],
  "ROOM-MR": ["#4A3320", "gold"],
  "ART-AQUA": ["#1F4A3A", "cyan"],
  "ART-CHINGUETTI": ["#3B2A2A", "gold"],
  "ART-SOLAR-COOKER": ["#4A4220", "gold"],
  "ART-TRANSLATOR": ["#27364B", "cyan"],
  "ART-LANGUAGES": ["#3B2A2A", "gold"],
  "ART-FLOATING-GARDEN": ["#1F4A3A", "cyan"],
  "ART-SOLAR-TREE": ["#1D4A52", "cyan"],
  "ART-SOLAR-RISE": ["#1F4A3A", "cyan"],
  "ART-SMART-RECYCLING": ["#1F4A3A", "cyan"],
  "ART-DESALINATION": ["#1D4A52", "cyan"],
  "ART-GREEN-CITY": ["#27364B", "cyan"],
  "ART-GREAT-GREEN-WALL": ["#1F4A3A", "cyan"],
  "ART-DESERT-AGRI": ["#4A4220", "gold"],
  "ART-SMART-DOCTOR": ["#1D4A52", "cyan"],
  "ART-MARS-HOME": ["#4A3320", "gold"],
  "EXPO-RENEWABLES": ["#1F4A3A", "cyan"],
  "EXPO-MEDICINE": ["#1D4A52", "cyan"],
  "EXPO-INTERNET": ["#27364B", "cyan"],
  "EXPO-2046": ["#27364B", "cyan"],
  "EXPO-DESERT-WATER": ["#1F4A3A", "cyan"],
  "ART-SMARTPHONE": ["#27364B", "cyan"],
  "ART-GEN-AI": ["#27364B", "cyan"],
  "ART-ROBOTS": ["#27364B", "cyan"],
  "ART-TEACHER": ["#27364B", "gold"],
  "ART-GENOME": ["#1D4A52", "cyan"],
  "ART-MRNA": ["#1D4A52", "cyan"],
  "ART-CRISPR": ["#1D4A52", "cyan"],
  "ART-ROCKETS": ["#1B2A44", "gold"],
  "ART-JWST": ["#1B2A44", "gold"],
  "ART-GATEWAY": ["#1B2A44", "gold"],
  "ART-MICRO-IRRIGATION": ["#4A4220", "gold"],
  "ART-PETASE": ["#1F4A3A", "cyan"],
  "ART-NUIT-INFO": ["#1B2A44", "gold"],
  "ART-FRB": ["#1B2A44", "gold"],
  "ART-FUSION": ["#27364B", "cyan"],
  "ART-BREATHING-CONCRETE": ["#1F4A3A", "cyan"],
  "ART-LEPINE": ["#27364B", "cyan"],
};

function render(id, [top, accentName]) {
  const accent = accentName === "cyan" ? CYAN : GOLD;
  const body = SCENES[id]({ accent, id, seed: hash(id) });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${NAVY}"/></linearGradient><radialGradient id="glow"><stop offset="0" stop-color="${GOLD}" stop-opacity="0.55"/><stop offset="1" stop-color="${GOLD}" stop-opacity="0"/></radialGradient><radialGradient id="glow2"><stop offset="0" stop-color="${CYAN}" stop-opacity="0.45"/><stop offset="1" stop-color="${CYAN}" stop-opacity="0"/></radialGradient><radialGradient id="vignette" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stop-color="${NAVY}" stop-opacity="0"/><stop offset="1" stop-color="${NAVY}" stop-opacity="0.7"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#bg)"/><ellipse cx="800" cy="460" rx="700" ry="420" fill="${accent}" opacity="0.05"/>${body}<rect width="${W}" height="${H}" fill="url(#vignette)"/></svg>\n`;
}

mkdirSync(OUT, { recursive: true });
const missing = Object.keys(ASSETS).filter((id) => !SCENES[id]);
if (missing.length) {
  console.error(`Scènes manquantes : ${missing.join(", ")}`);
  process.exit(1);
}
for (const [id, cfg] of Object.entries(ASSETS)) {
  const file = join(OUT, `${id.toLowerCase()}.svg`);
  writeFileSync(file, render(id, cfg));
}
console.log(`${Object.keys(ASSETS).length} illustrations écrites dans public/images/illustrations/`);
