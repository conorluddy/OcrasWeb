class OcSurface extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    this.dataset.rendered = '1';
    const inner = this.innerHTML;
    const wrap = this.getAttribute('wrap') ?? 'default';
    this.innerHTML = `<div class="oc-surface__inner wrap wrap--${wrap}">${inner}</div>`;
  }
}
customElements.define('oc-surface', OcSurface);
