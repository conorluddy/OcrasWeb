class OcFooter extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    this.dataset.rendered = '1';
    const year = new Date().getFullYear();
    this.innerHTML = `
      <div class="oc-footer__inner wrap wrap--wide">
        <oc-brand-mark subtitle="v1"></oc-brand-mark>
        <nav class="oc-footer__links" aria-label="Footer">
          <a href="/">Home</a>
          <a href="/privacy.html">Privacy</a>
          <a href="/terms.html">Terms</a>
          <a href="/support.html">Health &amp; sources</a>
          <a href="https://github.com/conorluddy" rel="noopener">GitHub</a>
        </nav>
        <p class="oc-footer__meta">© ${year} · Dublin · Made for iOS 26</p>
      </div>
    `;
  }
}
customElements.define('oc-footer', OcFooter);
