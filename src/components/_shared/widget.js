/**
 * Shared model + geometry for the Ocras v4 eclipse widget variants.
 * Ported from Ocras/Design/ClaudeDesign/Ocras/src/v2/model.jsx
 * and Ocras/Design/ClaudeDesign/Ocras/src/v4/variants.jsx.
 */

export const PRESETS = {
  '16:8': { startMin: 12 * 60, durMin: 8 * 60, label: '16 : 8' },
  '18:6': { startMin: 13 * 60, durMin: 6 * 60, label: '18 : 6' },
  '20:4': { startMin: 16 * 60, durMin: 4 * 60, label: '20 : 4' },
  'omad': { startMin: 18 * 60, durMin: 1 * 60, label: 'OMAD' },
};

function mmToHM(m) {
  const h = Math.floor(m / 60) % 24;
  const mm = Math.floor(m) % 60;
  return { h, m: mm };
}

export function fmtClock(m) {
  const { h, m: mm } = mmToHM(m);
  return `${String(h).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

export function fmtDurCompact(totalMin) {
  const m = Math.max(0, Math.round(totalMin));
  const h = Math.floor(m / 60);
  return `${h}:${String(m % 60).padStart(2, '0')}`;
}

export function deriveState(nowMin, offDay, presetKey = '16:8') {
  const p = PRESETS[presetKey] ?? PRESETS['16:8'];
  const s = p.startMin;
  const d = p.durMin;
  const e = s + d;
  const fastDur = 24 * 60 - d;
  if (offDay) {
    return {
      state: 'off', progress: 0, elapsedMin: 0, remainingMin: 0, totalMin: 0,
      windowStart: s, windowEnd: e, phaseLabel: 'Off day', presetLabel: p.label, nowMin,
    };
  }
  let state, elapsed, remaining, total;
  if (nowMin >= s && nowMin < e) {
    state = 'eating';
    elapsed = nowMin - s;
    total = d;
    remaining = e - nowMin;
  } else {
    state = 'fasting';
    total = fastDur;
    if (nowMin < s) { elapsed = (24 * 60 - e) + nowMin; remaining = s - nowMin; }
    else { elapsed = nowMin - e; remaining = (24 * 60 - nowMin) + s; }
  }
  return {
    state,
    progress: Math.min(1, elapsed / total),
    elapsedMin: elapsed,
    remainingMin: remaining,
    totalMin: total,
    windowStart: s,
    windowEnd: e,
    phaseLabel: state === 'fasting' ? 'Fasting' : 'Eating',
    presetLabel: p.label,
    nowMin,
  };
}

export function heroNumber(st, fmt) {
  if (st.state === 'off') return { label: 'Day off', value: '—' };
  if (fmt === 'elapsed') {
    return { label: st.state === 'fasting' ? 'Fasted' : 'Eating', value: fmtDurCompact(st.elapsedMin) };
  }
  if (fmt === 'end') {
    return { label: st.state === 'fasting' ? 'Opens at' : 'Closes at', value: fmtClock(st.state === 'fasting' ? st.windowStart : st.windowEnd) };
  }
  return { label: st.state === 'fasting' ? 'Fasting' : 'Eating', value: fmtDurCompact(st.remainingMin) };
}

/**
 * Eclipse geometry: inner disc traverses horizontally across the tile.
 * Schedule drives position — windowStart = first external tangent on left,
 * windowEnd = last external tangent on right.
 */
export function eclipseLayout({ w, h, outerR, innerR, windowStart, windowEnd, nowMin, state }) {
  const cy = h / 2;
  const outerCx = w / 2;
  const firstTouch = outerCx - outerR - innerR;
  const lastTouch = outerCx + outerR + innerR;
  const leftPark = firstTouch - (w * 0.15);
  const rightPark = lastTouch + (w * 0.15);
  const dayMin = 24 * 60;
  const nm = ((nowMin % dayMin) + dayMin) % dayMin;
  let x;
  if (nm <= windowStart) {
    const t = windowStart === 0 ? 0 : nm / windowStart;
    x = leftPark + (firstTouch - leftPark) * t;
  } else if (nm <= windowEnd) {
    const t = (nm - windowStart) / (windowEnd - windowStart);
    x = firstTouch + (lastTouch - firstTouch) * t;
  } else {
    const t = (nm - windowEnd) / (dayMin - windowEnd);
    x = lastTouch + (rightPark - lastTouch) * t;
  }
  if (state === 'off') x = rightPark + 20;
  return { cx: x, cy, outerCx, outerCy: cy, firstTouch, lastTouch, leftPark, rightPark };
}

export function hexToRgba(hex, a = 1) {
  const m = hex.replace('#', '');
  const n = m.length === 3 ? m.split('').map(c => c + c).join('') : m;
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
}

/**
 * Read commonly-used attributes from a widget element, with sensible defaults.
 * Returns `{ st, tweaks, size, w, h }` where `st` is the derived state and
 * `tweaks` carries accent / mode / wordmark / numFmt.
 */
export function readAttrs(el) {
  const preset = el.getAttribute('preset') ?? '16:8';
  const offDay = el.hasAttribute('off');
  // Default "now" = the preset's window-start + 2h — lands mid-eating, looks alive.
  const defaultNow = (PRESETS[preset] ?? PRESETS['16:8']).startMin + 2 * 60;
  const nowMin = parseInt(el.getAttribute('now-min') ?? String(defaultNow), 10);
  const st = deriveState(nowMin, offDay, preset);
  const tweaks = {
    accent: el.getAttribute('accent') ?? '#ff5b1f',
    mode: el.getAttribute('mode') ?? 'dark',
    wordmark: el.hasAttribute('wordmark'),
    numFmt: el.getAttribute('num-fmt') ?? 'remaining',
  };
  const size = el.getAttribute('size') === 'small' ? 'small' : 'med';
  const isMed = size === 'med';
  return { st, tweaks, size, isMed, w: isMed ? 364 : 170, h: 170 };
}

/**
 * Shared wordmark snippet (matches v2 shared.jsx).
 */
export function wordmark(show, color, size = 9) {
  if (!show) return '<span></span>';
  return `<span style="display:inline-flex;align-items:center;gap:5px;color:${color};font-size:${size}px;letter-spacing:0.18em;text-transform:uppercase;font-weight:600;opacity:0.75;">
    <span style="width:5px;height:5px;border-radius:50%;background:#ff5b1f;box-shadow:0 0 0 2px rgba(255,91,31,0.2);"></span>
    OCRAS
  </span>`;
}

let _uid = 0;
export function uid(prefix = 'u') { return `${prefix}-${++_uid}`; }
