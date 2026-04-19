import { fmtClock, readAttrs, wordmark } from '../_shared/widget.js';

/**
 * A2 — Orbital. Inner disc orbits inside the outer; window is an arc outside.
 */
class OcWidgetA2 extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    this.dataset.rendered = '1';
    const { st, tweaks, isMed, w, h } = readAttrs(this);
    const dark = tweaks.mode === 'dark';
    const bg = dark ? '#0a0a0b' : '#f1ece0';
    const fg = dark ? '#f3eee4' : '#111';
    const outerCol = dark ? '#1a1a1c' : '#e6e0d1';
    const outerR = isMed ? 64 : 58;
    const innerR = Math.round(outerR * 0.42);
    const cx = w / 2, cy = h / 2;
    const orbitR = outerR - innerR - 4;
    const ang = ((st.nowMin || 0) / (24 * 60)) * 2 * Math.PI - Math.PI / 2;
    const ix = cx + Math.cos(ang) * orbitR;
    const iy = cy + Math.sin(ang) * orbitR;
    const sa = (st.windowStart / (24 * 60)) * 2 * Math.PI - Math.PI / 2;
    const ea = (st.windowEnd / (24 * 60)) * 2 * Math.PI - Math.PI / 2;
    const large = (st.windowEnd - st.windowStart) > 12 * 60 ? 1 : 0;
    const arcR = outerR + 6;
    const asx = cx + Math.cos(sa) * arcR, asy = cy + Math.sin(sa) * arcR;
    const aex = cx + Math.cos(ea) * arcR, aey = cy + Math.sin(ea) * arcR;

    const ticks = Array.from({ length: 24 }).map((_, i) => {
      const a = (i / 24) * 2 * Math.PI - Math.PI / 2;
      const r1 = outerR, r2 = outerR + (i % 6 === 0 ? 4 : 2);
      return `<line x1="${cx + Math.cos(a) * r1}" y1="${cy + Math.sin(a) * r1}" x2="${cx + Math.cos(a) * r2}" y2="${cy + Math.sin(a) * r2}" stroke="${fg}" stroke-opacity="0.22" stroke-width="1"/>`;
    }).join('');

    const pad = isMed ? 18 : 12;
    const topRow = isMed ? 14 : 10;
    const botRow = isMed ? 14 : 10;
    const bottomTxt = st.state === 'off'
      ? 'OFF DAY'
      : `${st.state} · ${fmtClock(st.windowStart)}·${fmtClock(st.windowEnd)}`;

    this.innerHTML = `
      <div class="oc-widget__tile" style="width:${w}px;height:${h}px;background:${bg};color:${fg};">
        <svg width="${w}" height="${h}">
          <circle cx="${cx}" cy="${cy}" r="${outerR}" fill="${outerCol}"/>
          <path d="M ${asx} ${asy} A ${arcR} ${arcR} 0 ${large} 1 ${aex} ${aey}" fill="none" stroke="${tweaks.accent}" stroke-width="2" stroke-linecap="round" opacity="${st.state === 'off' ? 0.25 : 1}"/>
          <circle cx="${ix}" cy="${iy}" r="${innerR}" fill="${tweaks.accent}"/>
          ${ticks}
        </svg>
        <div class="oc-widget__label" style="position:absolute;top:${topRow}px;left:${pad}px;right:${pad}px;display:flex;justify-content:space-between;opacity:0.75;">
          ${wordmark(tweaks.wordmark, fg)}
          <span style="white-space:nowrap;">${st.presetLabel}</span>
        </div>
        <div class="oc-widget__label" style="position:absolute;bottom:${botRow}px;left:0;right:0;text-align:center;opacity:0.75;letter-spacing:0.2em;">
          ${bottomTxt}
        </div>
      </div>
    `;
  }
}
customElements.define('oc-widget-a2', OcWidgetA2);
