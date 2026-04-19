import { eclipseLayout, fmtClock, heroNumber, readAttrs, uid } from '../_shared/widget.js';

/**
 * B2 — Leading-Edge Now. Inner disc's leading edge marks "now"; hero number right-aligned.
 */
class OcWidgetB2 extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    this.dataset.rendered = '1';
    const { st, tweaks, isMed, w, h } = readAttrs(this);
    const dark = tweaks.mode === 'dark';
    const bg = dark ? '#0a0a0b' : '#f1ece0';
    const fg = dark ? '#f3eee4' : '#111';
    const outerCol = dark ? '#1c1c1f' : '#e6e0d1';
    const outerR = isMed ? 62 : 54;
    const innerR = Math.round(outerR * 0.62);
    const L = eclipseLayout({ w, h, outerR, innerR, windowStart: st.windowStart, windowEnd: st.windowEnd, nowMin: st.nowMin, state: st.state });
    const cx = L.cx - innerR;
    const hero = heroNumber(st, tweaks.numFmt);
    const maskId = uid('b2');
    const pad = isMed ? 18 : 12;
    const topRow = isMed ? 14 : 10;
    const botRow = isMed ? 14 : 10;

    this.innerHTML = `
      <div class="oc-widget__tile" style="width:${w}px;height:${h}px;background:${bg};color:${fg};">
        <svg width="${w}" height="${h}">
          <defs><clipPath id="${maskId}"><circle cx="${L.outerCx}" cy="${L.outerCy}" r="${outerR}"/></clipPath></defs>
          <circle cx="${L.outerCx}" cy="${L.outerCy}" r="${outerR}" fill="${outerCol}"/>
          <g clip-path="url(#${maskId})"><circle cx="${cx}" cy="${L.cy}" r="${innerR}" fill="${tweaks.accent}"/></g>
          <line x1="${cx}" y1="${L.cy - outerR - 6}" x2="${cx}" y2="${L.cy - outerR - 2}" stroke="${tweaks.accent}" stroke-width="2"/>
        </svg>
        <div class="oc-widget__label" style="position:absolute;top:${topRow}px;left:${pad}px;right:${pad}px;display:flex;justify-content:space-between;opacity:0.75;">
          <span>NOW ${fmtClock(st.nowMin || 0)}</span>
          <span style="white-space:nowrap;">${st.presetLabel}</span>
        </div>
        <div style="position:absolute;bottom:${botRow}px;left:${pad}px;right:${pad}px;display:flex;justify-content:space-between;align-items:baseline;">
          <div>
            <div style="font-size:${isMed ? 26 : 18}px;font-weight:700;letter-spacing:-0.03em;line-height:1;">${hero.value}</div>
            <div class="oc-widget__label" style="opacity:0.7;margin-top:2px;">${hero.label}</div>
          </div>
          <div class="oc-widget__label" style="opacity:0.6;text-align:right;letter-spacing:0.16em;">
            <div>${fmtClock(st.windowStart)}</div>
            <div>${fmtClock(st.windowEnd)}</div>
          </div>
        </div>
      </div>
    `;
  }
}
customElements.define('oc-widget-b2', OcWidgetB2);
