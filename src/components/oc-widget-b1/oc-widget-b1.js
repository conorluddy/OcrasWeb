import { eclipseLayout, heroNumber, readAttrs, wordmark, uid } from '../_shared/widget.js';

/**
 * B1 — Hero Number Inside. Numeral centred over the eclipse disc.
 */
class OcWidgetB1 extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    this.dataset.rendered = '1';
    const { st, tweaks, isMed, w, h } = readAttrs(this);
    const dark = tweaks.mode === 'dark';
    const bg = dark ? '#0f0f10' : '#f1ece0';
    const fg = dark ? '#f3eee4' : '#111';
    const outerCol = dark ? '#1c1c1f' : '#e6e0d1';
    const outerR = isMed ? 72 : 60;
    const innerR = Math.round(outerR * 0.62);
    const hero = heroNumber(st, tweaks.numFmt);
    const L = eclipseLayout({ w, h, outerR, innerR, windowStart: st.windowStart, windowEnd: st.windowEnd, nowMin: st.nowMin, state: st.state });
    const maskId = uid('b1');
    const pad = isMed ? 18 : 12;
    const topRow = isMed ? 14 : 10;

    this.innerHTML = `
      <div class="oc-widget__tile" style="width:${w}px;height:${h}px;background:${bg};color:${fg};">
        <svg width="${w}" height="${h}">
          <defs><clipPath id="${maskId}"><circle cx="${L.outerCx}" cy="${L.outerCy}" r="${outerR}"/></clipPath></defs>
          <circle cx="${L.outerCx}" cy="${L.outerCy}" r="${outerR}" fill="${outerCol}"/>
          <g clip-path="url(#${maskId})"><circle cx="${L.cx}" cy="${L.cy}" r="${innerR}" fill="${tweaks.accent}" opacity="0.9"/></g>
        </svg>
        <div class="oc-widget__hero-center">
          <div class="oc-widget__label" style="opacity:0.8;letter-spacing:0.2em;">${hero.label}</div>
          <div class="oc-widget__hero-value" style="font-size:${isMed ? 40 : 28}px;">${hero.value}</div>
        </div>
        <div class="oc-widget__label" style="position:absolute;top:${topRow}px;left:${pad}px;right:${pad}px;display:flex;justify-content:space-between;opacity:0.7;">
          ${wordmark(tweaks.wordmark, fg)}
          <span style="white-space:nowrap;">${st.presetLabel}</span>
        </div>
      </div>
    `;
  }
}
customElements.define('oc-widget-b1', OcWidgetB1);
