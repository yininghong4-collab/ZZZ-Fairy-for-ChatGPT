// Shared local display-name rules. No HTML or CSS is constructed from the name.
const FairyIdentity = Object.freeze({
  normalize(value) {
    if (typeof value !== 'string') return '';
    return Array.from(value.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, '').trim()).slice(0, 24).join('').trim();
  },
  display(value) { return this.normalize(value) || 'Fairy'; }
});
