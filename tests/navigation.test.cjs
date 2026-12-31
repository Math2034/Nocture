const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '..', 'js', 'script.js'), 'utf8');

function setup(endpoint) {
  const events = {};
  const document = {
    activeElement: null,
    addEventListener(name, fn) { events[name] = fn; },
    getElementById(id) { return id === 'sidenav' ? nav : id === 'hero' ? hero : null; },
    querySelector(selector) { return selector === '.menu-toggle' ? toggle : form; }
  };
  function element() {
    return {
      listeners: {}, attributes: {},
      addEventListener(name, fn) { this.listeners[name] = fn; },
      setAttribute(name, value) { this.attributes[name] = value; },
      focus() { document.activeElement = this; }
    };
  }
  const toggle = element(), close = element(), hero = element(), nav = element();
  const classes = new Set();
  nav.classList = {
    contains: name => classes.has(name),
    toggle(name, force) { if (force) classes.add(name); else classes.delete(name); }
  };
  nav.inert = true;
  nav.querySelector = () => close;
  nav.contains = el => el === close || el === nav;
  toggle.contains = el => el === toggle;
  const fields = { disabled: true }, note = { hidden: false };
  const form = {
    dataset: { endpoint },
    querySelector(selector) { return selector === '.contact-fields' ? fields : note; }
  };
  vm.runInNewContext(source, { document });
  return { document, events, toggle, close, hero, nav, form, fields, note };
}
let t = setup('');
assert.equal(t.fields.disabled, true);
t.toggle.listeners.click();
assert.equal(t.nav.inert, false);
assert.equal(t.toggle.attributes['aria-expanded'], 'true');
assert.equal(t.document.activeElement, t.close);
t.events.keydown({ key: 'Escape' });
assert.equal(t.nav.inert, true);
assert.equal(t.document.activeElement, t.toggle);
t.toggle.listeners.click();
t.nav.listeners.click({ target: { closest: () => ({ getAttribute: () => '#hero' }) } });
assert.equal(t.document.activeElement, t.hero);
assert.equal(t.nav.inert, true);
t = setup('https://formspree.io/f/abc123');
assert.equal(t.fields.disabled, false);
assert.equal(t.form.method, 'POST');
assert.equal(t.form.action, 'https://formspree.io/f/abc123');
assert.equal(t.note.hidden, true);
assert.equal(setup('https://example.com/f/abc123').fields.disabled, true);
console.log('Navigation and form configuration tests passed');
