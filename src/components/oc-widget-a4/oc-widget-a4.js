import { eclipseLayout, fmtClock, readAttrs, wordmark, uid } from '../_shared/widget.js';

/**
 * A4 — Twin Rings. Both discs as outlines; accent vesica during overlap.
 */
class OcWidgetA4 extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    this.dataset.rendered = '1';
    const { st, tweaks, isMed, w, h } = readAttrs(this);
    const dark = tweaks.mode === 'dark';
    const bg = dark ? '#0a0a0b' : '#f1ece0';
    const fg = dark ? '#f3eee4' : '#111';
    const outerR = isMed ? 62 : 54;
    const innerR = Math.round(outerR * 0.62);
    const L = eclipseLayout({ w, h, outerR, innerR, windowStart: st.windowStart, windowEnd: st.windowEnd, nowMin: st.nowMin, state: st.state });
    const maskId = uid('a4');
    const pad = isMed ? 18 : 12;
    const topRow = isMed ? 14 : 10;
    const botRow = isMed ? 14 : 10;
    const bottomTxt = st.state === 'off'
      ? 'OFF'
      : `${st.state === 'fasting' ? 'fast' : 'eat'} · ${fmtClock(st.windowStart)}·${fmtClock(st.windowEnd)}`;

    this.innerHTML = `
      <div class="oc-widget__tile" style="width:${w}px;height:${h}px;background:${bg};color:${fg};">
        <svg width="${w}" height="${h}">
          <defs><clipPath id="${maskId}"><circle cx="${L.outerCx}" cy="${L.outerCy}" r="${outerR}"/></clipPath></defs>
          <circle cx="${L.outerCx}" cy="${L.outerCy}" r="${outerR}" fill="none" stroke="${fg}" stroke-width="1.5" stroke-opacity="0.55"/>
          <g clip-path="url(#${maskId})"><circle cx="${L.cx}" cy="${L.cy}" r="${innerR}" fill="${tweaks.accent}" opacity="${st.state === 'off' ? 0 : 0.95}"/></g>
          <circle cx="${L.cx}" cy="${L.cy}" r="${innerR}" fill="none" stroke="${fg}" stroke-width="1.5" stroke-opacity="${st.state === 'off' ? 0.25 : 0.55}"/>
        </svg>
        <div class="oc-widget__label" style="position:absolute;top:${topRow}px;left:${pad}px;right:${pad}px;display:flex;justify-content:space-between;opacity:0.75;">
          ${wordmark(tweaks.wordmark, fg)}
          <span style="white-space:nowrap;">${st.presetLabel}</span>
        </div>
        <div class="oc-widget__label" style="position:absolute;bottom:${botRow}px;left:0;right:0;text-align:center;opacity:0.75;letter-spacing:0.22em;">
          ${bottomTxt}
        </div>
      </div>
    `;
  }
}
customElements.define('oc-widget-a4', OcWidgetA4);
