class OcCard extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    this.dataset.rendered = '1';
    const title = this.getAttribute('title');
    const eyebrow = this.getAttribute('eyebrow');
    const body = this.innerHTML;
    this.removeAttribute('title');
    this.innerHTML = `
      ${eyebrow ? `<oc-eyebrow>${eyebrow}</oc-eyebrow>` : ''}
      ${title ? `<h3 class="oc-card__title">${title}</h3>` : ''}
      <div class="oc-card__body">${body}</div>
    `;
  }
}
customElements.define('oc-card', OcCard);
