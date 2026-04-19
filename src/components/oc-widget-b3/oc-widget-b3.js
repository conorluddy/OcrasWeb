import { eclipseLayout, heroNumber, hexToRgba, readAttrs, wordmark, uid } from '../_shared/widget.js';

/**
 * B3 — Eclipse + 24-dot ring. D07 cross-pollination.
 */
class OcWidgetB3 extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    this.dataset.rendered = '1';
    const { st, tweaks, isMed, w, h } = readAttrs(this);
    const dark = tweaks.mode === 'dark';
    const bg = dark ? '#0a0a0b' : '#f1ece0';
    const fg = dark ? '#f3eee4' : '#111';
    const outerCol = dark ? '#1c1c1f' : '#e6e0d1';
    const outerR = isMed ? 60 : 52;
    const innerR = Math.round(outerR * 0.55);
    const L = eclipseLayout({ w, h, outerR, innerR, windowStart: st.windowStart, windowEnd: st.windowEnd, nowMin: st.nowMin, state: st.state });
    const ringR = outerR + 12;
    const maskId = uid('b3');
    const hero = heroNumber(st, tweaks.numFmt);

    const dots = Array.from({ length: 24 }).map((_, i) => {
      const a = (i / 24) * 2 * Math.PI - Math.PI / 2;
      const x = L.outerCx + Math.cos(a) * ringR;
      const y = L.outerCy + Math.sin(a) * ringR;
      const mm = (i / 24) * 24 * 60;
      const inWin = mm >= st.windowStart && mm < st.windowEnd;
      const isNow = Math.floor(((st.nowMin || 0) / 60)) === i;
      const fill = st.state === 'off'
        ? hexToRgba(dark ? '#ffffff' : '#111111', 0.18)
        : (isNow ? tweaks.accent : (inWin ? fg : hexToRgba(dark ? '#ffffff' : '#111111', 0.22)));
      const r = isNow ? 2.8 : (inWin ? 2 : 1.6);
      return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
    }).join('');

    const pad = isMed ? 18 : 12;
    const topRow = isMed ? 14 : 10;

    this.innerHTML = `
      <div class="oc-widget__tile" style="width:${w}px;height:${h}px;background:${bg};color:${fg};">
        <svg width="${w}" height="${h}">
          <defs><clipPath id="${maskId}"><circle cx="${L.outerCx}" cy="${L.outerCy}" r="${outerR}"/></clipPath></defs>
          ${dots}
          <circle cx="${L.outerCx}" cy="${L.outerCy}" r="${outerR}" fill="${outerCol}"/>
          <g clip-path="url(#${maskId})"><circle cx="${L.cx}" cy="${L.cy}" r="${innerR}" fill="${tweaks.accent}"/></g>
        </svg>
        <div class="oc-widget__label" style="position:absolute;top:${topRow}px;left:${pad}px;right:${pad}px;display:flex;justify-content:space-between;opacity:0.75;">
          ${wordmark(tweaks.wordmark, fg)}
          <span style="white-space:nowrap;">${st.presetLabel}</span>
        </div>
        ${isMed ? `<div class="oc-widget__label" style="position:absolute;bottom:6px;left:0;right:0;text-align:center;font-size:11px;letter-spacing:0.14em;font-weight:700;opacity:0.9;">
          ${hero.value} <span style="opacity:0.55;font-weight:500;">${hero.label}</span>
        </div>` : ''}
      </div>
    `;
  }
}
customElements.define('oc-widget-b3', OcWidgetB3);
