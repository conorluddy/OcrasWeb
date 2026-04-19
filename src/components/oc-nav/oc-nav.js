class OcNav extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    this.dataset.rendered = '1';
    this.innerHTML = `
      <div class="oc-nav__inner wrap wrap--wide">
        <a class="oc-nav__brand" href="/">
          <oc-brand-mark subtitle="fasting, widget-first"></oc-brand-mark>
        </a>
        <nav class="oc-nav__links" aria-label="Primary">
          <a href="/#features">Features</a>
          <a href="/#widgets">Widgets</a>
          <a href="/#surfaces">Surfaces</a>
          <a href="/privacy.html">Privacy</a>
          <a href="/terms.html">Terms</a>
          <oc-button variant="primary" href="#">App Store</oc-button>
        </nav>
      </div>
    `;
  }
}
customElements.define('oc-nav', OcNav);
