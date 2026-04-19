import { fmtClock, heroNumber, readAttrs, uid } from '../_shared/widget.js';

/**
 * B4 — Off-Screen Wait. Disc travels left→right across the tile; during fasting it parks off-right.
 */
class OcWidgetB4 extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    this.dataset.rendered = '1';
    const { st, tweaks, isMed, w, h } = readAttrs(this);
    const dark = tweaks.mode === 'dark';
    const bg = dark ? '#0a0a0b' : '#f1ece0';
    const fg = dark ? '#f3eee4' : '#111';
    const outerCol = dark ? '#1c1c1f' : '#e6e0d1';
    const outerR = isMed ? 56 : 48;
    const innerR = Math.round(outerR * 0.62);
    const outerCx = isMed ? w * 0.32 : w * 0.5;
    const outerCy = h / 2;
    const firstTouch = outerCx - outerR - innerR;
    const lastTouch = outerCx + outerR + innerR;
    const leftPark = 20 + innerR;
    const rightPark = w - 20 - innerR;
    const nm = st.nowMin || 0;
    let ix;
    if (nm <= st.windowStart) ix = leftPark + (firstTouch - leftPark) * (st.windowStart === 0 ? 0 : nm / st.windowStart);
    else if (nm <= st.windowEnd) ix = firstTouch + (lastTouch - firstTouch) * ((nm - st.windowStart) / (st.windowEnd - st.windowStart));
    else ix = lastTouch + (rightPark - lastTouch) * ((nm - st.windowEnd) / (24 * 60 - st.windowEnd));
    if (st.state === 'off') ix = rightPark;

    const maskId = uid('b4');
    const hero = heroNumber(st, tweaks.numFmt);

    const side = isMed
      ? `<div style="position:absolute;right:18px;top:14px;bottom:14px;width:140px;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-end;text-align:right;">
          <div class="oc-widget__label" style="opacity:0.7;">${st.presetLabel}</div>
          <div>
            <div style="font-size:28px;font-weight:700;letter-spacing:-0.04em;line-height:1;">${hero.value}</div>
            <div class="oc-widget__label" style="opacity:0.7;margin-top:4px;">${hero.label}</div>
          </div>
          <div class="oc-widget__label" style="opacity:0.55;">${fmtClock(st.windowStart)}·${fmtClock(st.windowEnd)}</div>
        </div>`
      : `<div class="oc-widget__label" style="position:absolute;bottom:10px;left:0;right:0;text-align:center;opacity:0.75;">${st.state === 'off' ? 'OFF' : hero.value}</div>`;

    this.innerHTML = `
      <div class="oc-widget__tile" style="width:${w}px;height:${h}px;background:${bg};color:${fg};">
        <svg width="${w}" height="${h}">
          <defs><clipPath id="${maskId}"><circle cx="${outerCx}" cy="${outerCy}" r="${outerR}"/></clipPath></defs>
          <line x1="20" y1="${outerCy}" x2="${w - 20}" y2="${outerCy}" stroke="${fg}" stroke-opacity="0.08" stroke-width="1" stroke-dasharray="2 4"/>
          <circle cx="${outerCx}" cy="${outerCy}" r="${outerR}" fill="${outerCol}"/>
          <circle cx="${ix}" cy="${outerCy}" r="${innerR}" fill="${tweaks.accent}" opacity="0.55"/>
          <g clip-path="url(#${maskId})"><circle cx="${ix}" cy="${outerCy}" r="${innerR}" fill="${tweaks.accent}"/></g>
        </svg>
        ${side}
      </div>
    `;
  }
}
customElements.define('oc-widget-b4', OcWidgetB4);
