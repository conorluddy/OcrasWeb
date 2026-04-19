/**
 * <oc-phone-mockup src="..." alt="..." width="218">
 *
 * Ported from conorfyi/src/app/components/PhoneMockup.tsx. Vanilla custom
 * element — no React, no next/image. Pointer/touch-reactive 3D tilt,
 * Dynamic Island, camera lens with specular highlight, edge extrusion,
 * ambient shadow, screen shine. Respects prefers-reduced-motion.
 *
 * Attrs:
 *   src    — image path (required)
 *   alt    — alt text (required)
 *   width  — phone width in px (default 218). Height auto at iPhone 17 Pro ratio (2622:1206).
 */
const MAX_TILT = 8;
const EDGE_DEPTH = 2;
const EDGE_LAYERS = 2;
const SHINE_MAX_OFFSET = 10;

class OcPhoneMockup extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    this.dataset.rendered = '1';

    // Capture any slotted content (e.g. <oc-widget-b1>) — it will replace the img screen.
    const slotted = this.innerHTML.trim();

    const src = this.getAttribute('src') ?? '';
    const alt = this.getAttribute('alt') ?? '';
    const width = parseInt(this.getAttribute('width') ?? '218', 10);

    const height = Math.round(width * (2622 / 1206));
    const outerRadius = Math.round(width * 0.12);
    const innerRadius = outerRadius - 5;
    const shineInset = 3;
    const shineRadius = innerRadius - shineInset;
    const notchW = Math.round(width * 0.33);
    const notchH = Math.round(width * 0.09);
    const lensDiameter = Math.round(notchH * 0.8);
    const lensPad = Math.round((notchH - lensDiameter) / 2);

    const btnW = Math.max(2, Math.round(width * 0.013));
    const totalHeight = height + 12;
    const buttons = [
      { side: 'left', top: 0.155, h: 0.032 },
      { side: 'left', top: 0.215, h: 0.06 },
      { side: 'left', top: 0.29, h: 0.06 },
      { side: 'right', top: 0.22, h: 0.08 },
    ];
    const btnGrad = 'linear-gradient(to bottom, #555, #333, #444)';

    this.innerHTML = `
      <div class="oc-phone" style="display:inline-block;padding:1px;border-radius:${outerRadius + 1}px;background:linear-gradient(135deg,#555 0%,#000 100%);transform-style:preserve-3d;will-change:transform;transition:transform 300ms ease-out, box-shadow 300ms ease-out;">
        <div style="padding:5px;border-radius:${outerRadius}px;background:#181818;">
          <div class="oc-phone__screen" style="position:relative;border-radius:${innerRadius}px;overflow:hidden;line-height:0;">
            <div class="oc-phone__notch" style="position:absolute;top:8px;left:50%;transform:translateX(-50%);width:${notchW}px;height:${notchH}px;border-radius:999px;background:#181818;z-index:1;">
              <div style="position:absolute;top:${lensPad}px;right:${lensPad}px;width:${lensDiameter}px;height:${lensDiameter}px;border-radius:50%;background:radial-gradient(circle at 65% 65%, #1a1a1a 0%, #050505 100%);box-shadow:inset 0 0 1px 0.5px rgba(255,255,255,0.08);overflow:hidden;">
                <div style="position:absolute;inset:2px;border-radius:50%;background:radial-gradient(circle at 60% 60%, #222 0%, #0a0a0a 60%, #050505 100%);box-shadow:inset 0 0 1px 0.5px rgba(255,255,255,0.05);">
                  <div class="oc-phone__lens-soft" style="position:absolute;top:50%;left:50%;width:40%;height:40%;border-radius:50%;background:radial-gradient(circle, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 100%);transition:top 300ms ease-out, left 300ms ease-out;"></div>
                  <div class="oc-phone__lens-sharp" style="position:absolute;top:50%;left:50%;width:20%;height:20%;border-radius:50%;background:linear-gradient(135deg, rgba(80,180,255,0.35) 0%, rgba(0,220,160,0.25) 100%);transition:top 300ms ease-out, left 300ms ease-out;"></div>
                </div>
                <div class="oc-phone__lens-rim" style="position:absolute;top:-5%;left:5%;width:60%;height:60%;border-radius:50%;background:radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 70%);z-index:10;transform:scale(1.5);opacity:0.6;"></div>
              </div>
            </div>
            ${slotted
              ? `<div class="oc-phone__content" role="img" aria-label="${alt}" style="width:${width}px;height:${height}px;display:flex;flex-direction:column;background:#050506;color:#f3eee4;font-family:'Space Grotesk',sans-serif;">${slotted}</div>`
              : `<img src="${src}" alt="${alt}" width="${width}" height="${height}" style="width:${width}px;height:${height}px;object-fit:cover;display:block;" loading="lazy" decoding="async">`}
            <div style="position:absolute;inset:0;border-radius:${innerRadius}px;box-shadow:inset 0 0 3px 1px rgba(0,0,0,0.4);pointer-events:none;z-index:2;"></div>
            <div class="oc-phone__shine-sharp" style="position:absolute;top:${-(width * 0.25)}px;left:${-(width * 0.25)}px;right:${-(width * 0.25)}px;bottom:${-(width * 0.25)}px;border-radius:${shineRadius}px;background:linear-gradient(155deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.08) 35%, rgba(255,255,255,0) 35%);pointer-events:none;z-index:2;transition:transform 300ms ease-out, opacity 300ms ease-out;"></div>
            <div class="oc-phone__shine-soft" style="position:absolute;inset:${shineInset}px;border-radius:${shineRadius}px;background:linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 55%);pointer-events:none;z-index:2;transition:transform 300ms ease-out, opacity 300ms ease-out;"></div>
          </div>
        </div>
        ${buttons.map((b, i) => `
          <div class="oc-phone__btn" data-side="${b.side}" style="position:absolute;background:${btnGrad};pointer-events:none;transition:opacity 300ms ease-out;${b.side === 'left' ? 'left' : 'right'}:-${btnW}px;top:${Math.round(totalHeight * b.top)}px;width:${btnW}px;height:${Math.round(totalHeight * b.h)}px;border-radius:${b.side === 'left' ? `${btnW}px 0 0 ${btnW}px` : `0 ${btnW}px ${btnW}px 0`};opacity:0.3;"></div>
        `).join('')}
      </div>
    `;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const phone = this.querySelector('.oc-phone');
    const lensSoft = this.querySelector('.oc-phone__lens-soft');
    const lensSharp = this.querySelector('.oc-phone__lens-sharp');
    const lensRim = this.querySelector('.oc-phone__lens-rim');
    const shineSharp = this.querySelector('.oc-phone__shine-sharp');
    const shineSoft = this.querySelector('.oc-phone__shine-soft');
    const leftBtns = this.querySelectorAll('.oc-phone__btn[data-side="left"]');
    const rightBtns = this.querySelectorAll('.oc-phone__btn[data-side="right"]');

    const ambient = [
      '0 1px 2px rgba(0,0,0,0.15)',
      '0 2px 4px rgba(0,0,0,0.12)',
      '0 4px 8px rgba(0,0,0,0.10)',
      '0 6px 12px 2px rgba(0,0,0,0.08)',
      '0 8px 16px 4px rgba(0,0,0,0.06)',
      '0 12px 24px 6px rgba(0,0,0,0.05)',
      '0 16px 32px 10px rgba(0,0,0,0.04)',
      '0 24px 48px 16px rgba(0,0,0,0.03)',
      '0 32px 64px 24px rgba(0,0,0,0.03)',
    ].join(', ');

    const applyTilt = (rotateX, rotateY) => {
      phone.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

      const edgeX = -(rotateY / MAX_TILT) * EDGE_DEPTH;
      const edgeY = (rotateX / MAX_TILT) * EDGE_DEPTH;
      const edges = Array.from({ length: EDGE_LAYERS }, (_, i) => {
        const t = (i + 1) / EDGE_LAYERS;
        return `${edgeX * t}px ${edgeY * t}px 0 0 #222`;
      }).join(', ');
      phone.style.boxShadow = `${edges}, ${ambient}`;

      const shineX = -(rotateY / MAX_TILT) * SHINE_MAX_OFFSET;
      const shineY = (rotateX / MAX_TILT) * SHINE_MAX_OFFSET;
      const lightAlign = (-rotateY + rotateX) / (2 * MAX_TILT);
      const shineOpacity = Math.max(0, Math.min(1, 0.5 + lightAlign * 0.5));
      const shineAngle = (rotateY / MAX_TILT) * 5;

      shineSharp.style.transform = `translate(${shineX}px, ${shineY}px) rotate(${shineAngle}deg)`;
      shineSharp.style.opacity = shineOpacity;
      shineSoft.style.transform = `translate(${shineX * 0.6}px, ${shineY * 0.6}px)`;
      shineSoft.style.opacity = shineOpacity;

      const lensTop = 50 + (rotateX / MAX_TILT) * 10;
      const lensLeft = 50 + (rotateY / MAX_TILT) * 10;
      lensSoft.style.top = `${lensTop}%`;
      lensSoft.style.left = `${lensLeft}%`;
      lensSharp.style.top = `${lensTop}%`;
      lensSharp.style.left = `${lensLeft}%`;

      lensRim.style.top = `${-5 + (rotateX / MAX_TILT) * 5}%`;
      lensRim.style.left = `${5 - (rotateY / MAX_TILT) * 5}%`;

      const leftOp = 0.3 + Math.max(0, rotateY / MAX_TILT) * 0.4;
      const rightOp = 0.3 + Math.max(0, -rotateY / MAX_TILT) * 0.4;
      leftBtns.forEach(b => { b.style.opacity = leftOp; });
      rightBtns.forEach(b => { b.style.opacity = rightOp; });
    };

    applyTilt(0, 0);

    const tiltFromPoint = (cx, cy) => {
      if (mq.matches) return;
      const rect = phone.getBoundingClientRect();
      const x = ((cx - rect.left) / rect.width) * 2 - 1;
      const y = ((cy - rect.top) / rect.height) * 2 - 1;
      applyTilt(-y * MAX_TILT, x * MAX_TILT);
    };

    phone.addEventListener('mousemove', e => tiltFromPoint(e.clientX, e.clientY));
    phone.addEventListener('mouseleave', () => applyTilt(0, 0));
    phone.addEventListener('touchmove', e => {
      const t = e.touches[0];
      if (t) tiltFromPoint(t.clientX, t.clientY);
    }, { passive: true });
    phone.addEventListener('touchend', () => applyTilt(0, 0));
  }
}
customElements.define('oc-phone-mockup', OcPhoneMockup);
