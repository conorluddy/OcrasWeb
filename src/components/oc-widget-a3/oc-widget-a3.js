import { eclipseLayout, fmtClock, readAttrs, uid } from '../_shared/widget.js';

/**
 * A3 — Inverted (Braun poster). Cream paper + ink accent, always.
 */
class OcWidgetA3 extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    this.dataset.rendered = '1';
    const { st, tweaks, isMed, w, h } = readAttrs(this);
    const dark = tweaks.mode === 'dark';
    const bg = dark ? '#1c1a15' : '#f0eadb';
    const fg = dark ? '#eae3d0' : '#111';
    const outerCol = dark ? '#2a261d' : '#e7e0cc';
    const innerCol = st.state === 'fasting' ? tweaks.accent : (dark ? '#111' : '#111');
    const outerR = isMed ? 64 : 56;
    const innerR = Math.round(outerR * 0.62);
    const L = eclipseLayout({ w, h, outerR, innerR, windowStart: st.windowStart, windowEnd: st.windowEnd, nowMin: st.nowMin, state: st.state });
    const maskId = uid('a3');
    const pad = isMed ? 20 : 12;
    const topRow = isMed ? 14 : 10;
    const botRow = isMed ? 14 : 10;

    this.innerHTML = `
      <div class="oc-widget__tile" style="width:${w}px;height:${h}px;background:${bg};color:${fg};">
        <svg width="${w}" height="${h}">
          <defs><clipPath id="${maskId}"><circle cx="${L.outerCx}" cy="${L.outerCy}" r="${outerR}"/></clipPath></defs>
          <circle cx="${L.outerCx}" cy="${L.outerCy}" r="${outerR}" fill="${outerCol}"/>
          <g clip-path="url(#${maskId})"><circle cx="${L.cx}" cy="${L.cy}" r="${innerR}" fill="${innerCol}"/></g>
        </svg>
        <div class="oc-widget__label" style="position:absolute;top:${topRow}px;left:${pad}px;font-weight:700;font-size:10px;letter-spacing:0.18em;">Ocras</div>
        <div class="oc-widget__label" style="position:absolute;top:${topRow}px;right:${pad}px;font-weight:700;font-size:10px;letter-spacing:0.16em;opacity:0.7;">${st.presetLabel}</div>
        <div class="oc-widget__label" style="position:absolute;bottom:${botRow}px;left:${pad}px;right:${pad}px;display:flex;justify-content:space-between;font-weight:700;letter-spacing:0.16em;font-size:10px;">
          <span>${fmtClock(st.windowStart)}</span>
          <span style="opacity:0.5;">${st.state === 'off' ? 'standby' : st.state}</span>
          <span>${fmtClock(st.windowEnd)}</span>
        </div>
      </div>
    `;
  }
}
customElements.define('oc-widget-a3', OcWidgetA3);
