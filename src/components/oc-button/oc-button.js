class OcButton extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    this.dataset.rendered = '1';
    const href = this.getAttribute('href');
    const variant = this.getAttribute('variant') ?? 'primary';
    const label = this.innerHTML.trim();
    const tag = href ? 'a' : 'button';
    const attrs = href ? `href="${href}"` : 'type="button"';
    this.innerHTML = `<${tag} class="oc-button__inner oc-button--${variant}" ${attrs}>${label}</${tag}>`;
  }
}
customElements.define('oc-button', OcButton);
