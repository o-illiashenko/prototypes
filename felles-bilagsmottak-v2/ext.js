/* ============================================================
 * Konsern V2 – shared helpers for Tilleggstjenester, aktivering
 * and Bokføringsassistent. Activation state lives in localStorage
 * (prototype only, per browser).
 * ============================================================ */
(function () {
  var KEY = 'konsern-v2-bfa';
  // Reload of the prototype starts the onboarding over (user request); page-to-page navigation keeps it
  try { var nav = performance.getEntriesByType('navigation')[0]; if (nav && nav.type === 'reload') localStorage.removeItem(KEY); } catch (e) {}

  /* Companies: every client in the workspace (about 300 in a large byrå), with
   * ansvarlig, pakke, kategori and who does the bookkeeping. Prototype data. */
  var ANSV = ['Magnus Berg', 'Ingrid Solberg', 'Erik Bakke', 'Sindre Haugen', 'Nora Vik', 'Anders Strand', 'Lars Hovland', 'Frida Aas', 'Hedda Johansen', 'Thale Nygård', 'Jonas Lie', 'Maria Dahl'];
  var PAKKER = ['Smart', 'Komplett', 'Start', 'Pro', 'Smart', 'Komplett'];
  var KATEGORIER = ['Bygg og anlegg', 'Handel', 'Eiendom', 'Tjenester', 'Restaurant og servering', 'Helse', 'Transport', 'Holding'];
  var units = (window.KV2 && KV2.units && KV2.units.length) ? KV2.units : ['Arktis Gruppen AS', 'Arktis Drift AS', 'Arktis Handel AS'];
  var COMPANIES = units.map(function (name, i) {
    var h = 0; for (var k = 0; k < name.length; k++) h = (h * 31 + name.charCodeAt(k)) % 9973;
    var g = (i * 7) % 10;
    return {
      name: name,
      group: g < 6 ? 'konsern' : g < 9 ? 'begge' : 'selv',
      ansvarlig: ANSV[(i * 5 + (h % 3)) % ANSV.length],
      pakke: PAKKER[h % PAKKER.length],
      kategori: KATEGORIER[(h >> 2) % KATEGORIER.length]
    };
  });
  var GROUPS = [
    { id: 'konsern', label: 'Konsernet bokfører for disse selskapene', def: 'all' },
    { id: 'begge',   label: 'Konsernet og selskapene er involvert i like stor grad', def: 'all' },
    { id: 'selv',    label: 'Disse selskapene bokfører selv', def: 'none' }
  ];

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; }
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function clear() { try { localStorage.removeItem(KEY); } catch (e) {} }

  var ICON = {
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" fill="currentColor"/></svg>',
    fwd: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13h12.17l-5.59 5.59L12 20l8-8-8-8-1.41 1.41L16.17 11H4v2z" fill="currentColor"/></svg>',
    down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z" fill="currentColor"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z" fill="currentColor"/></svg>',
    upload: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95A5.47 5.47 0 0 1 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11A2.98 2.98 0 0 1 22 15c0 1.65-1.35 3-3 3zM8 13h2.55v3h2.9v-3H16l-4-4z" fill="currentColor"/></svg>',
    file: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z" fill="currentColor"/></svg>',
    del: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 9v10H8V9h8m-1.5-6h-5l-1 1H5v2h14V4h-3.5l-1-1zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7z" fill="currentColor"/></svg>',
    edit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM5.92 19H5v-.92l9.06-9.06.92.92L5.92 19zM20.71 5.63l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83a.996.996 0 0 0 0-1.41z" fill="currentColor"/></svg>',
    sort: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5.83 15.17 9l1.41-1.41L12 3 7.41 7.59 8.83 9 12 5.83zm0 12.34L8.83 15l-1.41 1.41L12 21l4.59-4.59L15.17 15 12 18.17z" fill="currentColor"/></svg>',
    asc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z" fill="currentColor"/></svg>',
    desc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z" fill="currentColor"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" fill="currentColor"/></svg>',
    error: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" fill="currentColor"/></svg>',
    more: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" fill="currentColor"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 21h-1l1-7H7.5c-.88 0-.33-.75-.31-.78C8.48 10.94 10.42 7.54 13.01 3h1l-1 7h3.51c.4 0 .62.19.4.66C12.97 17.55 11 21 11 21z" fill="currentColor"/></svg>'
  };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function toast(title, body) {
    var wrap = document.querySelector('.x-toast-wrap');
    if (!wrap) { wrap = document.createElement('div'); wrap.className = 'x-toast-wrap'; wrap.setAttribute('aria-live', 'polite'); document.body.appendChild(wrap); }
    var t = document.createElement('div');
    t.className = 'x-toast';
    t.innerHTML = '<span><b>' + esc(title) + '</b>' + (body ? '<br>' + esc(body) : '') + '</span>';
    wrap.appendChild(t);
    setTimeout(function () { t.remove(); }, 3200);
  }

  function initials(name) {
    return name.split(' ').filter(function (w) { return w !== 'AS'; }).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase();
  }

  window.BFA = { load: load, save: save, clear: clear, companies: COMPANIES, groups: GROUPS, ansvarlige: ANSV, pakker: ['Start', 'Smart', 'Komplett', 'Pro'], kategorier: KATEGORIER, icon: ICON, esc: esc, toast: toast, initials: initials };
})();
