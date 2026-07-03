// <boon-icon name="…" size="20"> — renders icons from ds/icons/icon-data.js (Phosphor set).
// Strips the full-canvas background rect that some glyphs (Menu/Star/X) carry.
(function () {
  let icons = null;
  const pend = [];
  const ready = import('./ds/icons/icon-data.js').then((m) => {
    icons = m.default;
    pend.forEach((el) => el.render());
    pend.length = 0;
  });

  class BoonIcon extends HTMLElement {
    static get observedAttributes() { return ['name', 'size']; }
    connectedCallback() {
      if (icons) this.render();
      else pend.push(this);
    }
    attributeChangedCallback() { if (icons) this.render(); }
    render() {
      const d = icons && icons[this.getAttribute('name')];
      const s = this.getAttribute('size') || 20;
      if (!d) { this.innerHTML = ''; return; }
      // remove full-canvas rect path (e.g. "M 0 0 L 24 0 L 24 24 L 0 24 L 0 0 Z")
      const body = d.body.replace(/<path d="M 0 0 L (\d+) 0 L \1 \1 L 0 \1 L 0 0 Z"[^>]*\/>/g, '');
      this.style.display = 'inline-flex';
      this.style.lineHeight = '0';
      this.innerHTML = '<svg width="' + s + '" height="' + s + '" viewBox="' + d.viewBox + '" fill="none">' + body + '</svg>';
    }
  }
  if (!customElements.get('boon-icon')) customElements.define('boon-icon', BoonIcon);
})();
