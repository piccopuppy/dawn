class CartYouMayAlsoLike extends HTMLElement {
  cartUpdateUnsubscriber = undefined;
  refreshing = false;

  connectedCallback() {
    this.sectionId = this.dataset.sectionId;
    this.cartUpdateUnsubscriber = subscribe(PUB_SUB_EVENTS.cartUpdate, () => this.refresh());
  }

  disconnectedCallback() {
    this.cartUpdateUnsubscriber?.();
  }

  refresh() {
    if (this.refreshing) return;
    this.refreshing = true;

    fetch(`${routes.cart_url}?section_id=${this.sectionId}`)
      .then((response) => response.text())
      .then((responseText) => {
        const html = new DOMParser().parseFromString(responseText, 'text/html');
        const source = html.getElementById(`shopify-section-${this.sectionId}`);
        const target = document.getElementById(`shopify-section-${this.sectionId}`);
        if (source && target) target.innerHTML = source.innerHTML;
      })
      .catch((error) => console.error(error))
      .finally(() => {
        this.refreshing = false;
      });
  }
}

if (!customElements.get('cart-you-may-also-like')) {
  customElements.define('cart-you-may-also-like', CartYouMayAlsoLike);
}
