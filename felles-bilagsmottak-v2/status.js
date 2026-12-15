/* ============================================================
 * Bilagsføring – status per voucher: which tab it sits in and why.
 *   Til bekreftelse: ready, but a rule says a person must confirm
 *   Til kontroll:    the assistant was unsure or something is off
 *   Bokførte:        posted automatically, confirmed or posted by you
 * field = the list column the status is about (marked yellow).
 * Prototype data, derived from the voucher id.
 * ============================================================ */
(function () {
  var nok = function (n) { return n.toLocaleString('nb-NO', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/ /g, ' '); };

  // Til bekreftelse: fully coded vouchers that a rule stops from being posted
  // automatically (Figma: blue dot + Bekreft)
  var RULES = {
    purring:  { label: 'Purring', field: 'beskrivelse', text: function () { return 'Bilaget ser ut som en purring. Bekreft at den opprinnelige fakturaen ikke allerede er betalt.'; } },
    kredit:   { label: 'Kreditnota', field: 'belop', text: function (v) { return 'Kreditnotaen er koblet til en tidligere faktura fra ' + v.leverandor + '. Bekreft koblingen før den bokføres.'; } },
    grense:   { label: 'Over beløpsgrense', field: 'belop', text: overLimit },
    ny:       { label: 'Ny leverandør', field: 'leverandor', text: function (v) { return 'Første faktura fra ' + v.leverandor + ' kontrolleres alltid. Konteringen er foreslått ut fra lignende leverandører.'; } },
    periode:  { label: 'Delt og periodisert', field: 'kostnadskonto', text: function () { return 'Fakturaen gjelder 12 måneder og er periodisert fra oktober 2026 til september 2027.'; } }
  };
  function full(v) { return !v.uploaded && KV2.autoLevel(v) === 'full'; }
  function rule(v) {
    // Only among the first rows, so the tab stays short, as in the sketch
    if (!full(v) || v.id > 120) return null;
    if (v.doc === 'Kreditnota' || v.belop < 0) return RULES.kredit;
    if (/purring/i.test(v.beskrivelse)) return RULES.purring;
    if (Math.abs(v.belop) > 25000) return RULES.grense;
    if (v.id === 14 || v.id === 47) return RULES.ny;
    if (v.id === 24) return RULES.periode;
    return null;
  }
  function overLimit(v) { return 'Beløpet er over grensen på 25 000,00 som konsernet har satt for automatisk bokføring (' + nok(v.belop) + '). Konteringen er klar.'; }

  // Til kontroll: reasons, weighted (Konto rettet is the most common)
  var CHECK = [
    { label: 'Konto rettet', field: 'kostnadskonto', text: function (v) { return 'Kontoen er rettet på lignende bilag fra ' + v.leverandor + '. Bokføringsassistenten venter til den har sett det nye mønsteret tre ganger.'; } },
    { label: 'Uvanlig beløp', field: 'belop', text: function (v) { var f = 2 + (v.id % 4) * 0.4; return 'Beløpet er ' + String(f.toFixed(1)).replace('.', ',') + ' ganger høyere enn snittet de siste 5 fakturaene (' + nok(Math.abs(v.belop) / f / 1.25) + ' eks. mva.). Kontering og leverandør ser riktig ut.'; } },
    { label: 'Endret kontering', field: 'kostnadskonto', text: function () { return 'Konteringen er en annen enn på de siste fakturaene fra leverandøren. Kontroller at kostnadskontoen stemmer.'; } },
    { label: 'Konto rettet', field: 'kostnadskonto', text: function (v) { return 'Kontoen er rettet på lignende bilag fra ' + v.leverandor + '. Bokføringsassistenten venter til den har sett det nye mønsteret tre ganger.'; } },
    { label: 'Nytt kontonummer', field: 'leverandor', text: function () { return 'Leverandøren har oppgitt et annet bankkontonummer enn sist (1503 12 34567). Kontroller at det stemmer før fakturaen betales.'; } },
    { label: 'Mangler avdeling', field: 'avdeling', text: function (v) { return v.selskap + ' krever avdeling på kostnader, og bokføringsassistenten fant ingen sikker avdeling.'; } },
    { label: 'Konto rettet', field: 'kostnadskonto', text: function (v) { return 'Kontoen er rettet på lignende bilag fra ' + v.leverandor + '. Bokføringsassistenten venter til den har sett det nye mønsteret tre ganger.'; } },
    { label: 'Mangler prosjekt', field: 'prosjekt', text: function () { return 'Lignende bilag er ført på ulike prosjekter. Velg prosjekt før bilaget bokføres.'; } }
  ];
  var NOT_RECOGNISED = { label: 'Ikke gjenkjent', field: 'leverandor', text: function () { return 'Bokføringsassistenten kjente ikke igjen bilaget og har ikke foreslått noe. Registrer det manuelt.'; } };

  // Posted automatically by the assistant: fully coded and inside the rules
  function isAuto(v) { return full(v) && !rule(v); }

  function get(v) {
    var booked = KV2.getBooked().indexOf(v.id) !== -1;
    if (booked || isAuto(v)) {
      var how = booked ? (rule(v) ? 'Bekreftet' : 'Bokført av deg') : 'Bokført automatisk';
      return { tab: 'bokfort', label: how, field: null, tone: 'success',
        text: booked ? (rule(v) ? 'Bekreftet og bokført i denne økten.' : 'Bokført manuelt i denne økten.')
                     : 'Bokføringsassistenten var sikker på konteringen, og bilaget var innenfor reglene.' };
    }
    var c = rule(v);
    if (c) return { tab: 'bekreft', label: c.label, field: c.field, tone: 'info', text: c.text(v) };
    var r = v.uploaded || KV2.autoLevel(v) === 'none' ? NOT_RECOGNISED : CHECK[v.id % CHECK.length];
    return { tab: 'kontroll', label: r.label, field: r.field, tone: 'warning', text: r.text(v) };
  }

  window.BSTATUS = {
    get: get,
    tab: function (v) { return get(v).tab; },
    tabs: [['bekreft', 'Til bekreftelse'], ['kontroll', 'Til kontroll'], ['bokfort', 'Bokførte']]
  };

  /* Tooltip on the status (title + explanation), floats above the table */
  var tip = document.createElement('div');
  tip.className = 'bm-status-tip';
  tip.setAttribute('role', 'tooltip');
  tip.id = 'bmStatusTip';
  document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(tip); });
  function show(el) {
    var v = KV2.byId(Number(el.dataset.statusId));
    if (!v) return;
    var s = get(v);
    tip.innerHTML = '<b></b><span></span>';
    tip.firstChild.textContent = s.label;
    tip.lastChild.textContent = s.text;
    tip.style.display = 'block';
    var r = el.getBoundingClientRect(), w = tip.offsetWidth;
    tip.style.left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8)) + 'px';
    tip.style.top = (r.bottom + 8) + 'px';
    el.setAttribute('aria-describedby', 'bmStatusTip');
  }
  function hide() { tip.style.display = ''; }
  document.addEventListener('mouseover', function (e) { var el = e.target.closest && e.target.closest('[data-status-id]'); if (el) show(el); });
  document.addEventListener('mouseout', function (e) { if (e.target.closest && e.target.closest('[data-status-id]')) hide(); });
  document.addEventListener('focusin', function (e) { var el = e.target.closest && e.target.closest('[data-status-id]'); if (el) show(el); else hide(); });
  document.addEventListener('scroll', hide, true);
})();
