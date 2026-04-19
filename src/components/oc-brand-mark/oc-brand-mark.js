class OcBrandMark extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    this.dataset.rendered = '1';
    const subtitle = this.getAttribute('subtitle');
    this.innerHTML = `
      <span class="oc-brand-mark__dot" aria-hidden="true"></span>
      <span class="oc-brand-mark__name">OCRAS${subtitle ? ` <span>/ ${subtitle}</span>` : ''}</span>
    `;
  }
}
customElements.define('oc-brand-mark', OcBrandMark);
