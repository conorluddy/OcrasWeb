import { eclipseLayout, fmtClock, readAttrs, wordmark, uid } from '../_shared/widget.js';

/**
 * A1 — Linear Eclipse. Centered outer disc; inner disc sweeps horizontally.
 */
class OcWidgetA1 extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    this.dataset.rendered = '1';
    const { st, tweaks, isMed, w, h } = readAttrs(this);
    const dark = tweaks.mode === 'dark';
    const bg = dark ? '#0f0f10' : '#f1ece0';
    const fg = dark ? '#f3eee4' : '#0f0f10';
    const outerCol = dark ? '#1f1f22' : '#e0dbcf';
    const outerStroke = dark ? '#2a2a2e' : '#cdc7b8';
    const outerR = isMed ? 64 : 56;
    const innerR = Math.round(outerR * 0.62);
    const L = eclipseLayout({ w, h, outerR, innerR, windowStart: st.windowStart, windowEnd: st.windowEnd, nowMin: st.nowMin, state: st.state });
    const maskId = uid('a1');
    const pad = isMed ? 18 : 12;
    const topRow = isMed ? 14 : 10;
    const botRow = isMed ? 14 : 10;

    this.innerHTML = `
      <div class="oc-widget__tile" style="width:${w}px;height:${h}px;background:${bg};color:${fg};">
        <svg width="${w}" height="${h}">
          <defs><clipPath id="${maskId}"><circle cx="${L.outerCx}" cy="${L.outerCy}" r="${outerR}"/></clipPath></defs>
          <circle cx="${L.outerCx}" cy="${L.outerCy}" r="${outerR}" fill="${outerCol}" stroke="${outerStroke}" stroke-width="1"/>
          <g clip-path="url(#${maskId})"><circle cx="${L.cx}" cy="${L.cy}" r="${innerR}" fill="${tweaks.accent}"/></g>
          <circle cx="${L.outerCx}" cy="${L.outerCy}" r="${outerR}" fill="none" stroke="${fg}" stroke-opacity="0.15" stroke-width="1"/>
        </svg>
        <div class="oc-widget__label" style="position:absolute;top:${topRow}px;left:${pad}px;opacity:0.75;">${wordmark(tweaks.wordmark, fg)}</div>
        <div class="oc-widget__label" style="position:absolute;top:${topRow}px;right:${pad}px;opacity:0.6;">${st.presetLabel}</div>
        <div class="oc-widget__label" style="position:absolute;bottom:${botRow}px;left:${pad}px;right:${pad}px;display:flex;justify-content:space-between;opacity:0.7;">
          <span>${fmtClock(st.windowStart)}</span>
          <span style="opacity:0.55;">${st.state === 'off' ? 'OFF' : st.state}</span>
          <span>${fmtClock(st.windowEnd)}</span>
        </div>
      </div>
    `;
  }
}
customElements.define('oc-widget-a1', OcWidgetA1);
