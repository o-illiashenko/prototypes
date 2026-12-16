/* ============================================================
 * Bilagsføring – status per voucher: which tab it sits in and why.
 *   Til bekreftelse: ready, but a rule says a person must confirm
 *   Til kontroll:    the assistant was unsure or something is off
 *   Bokførte:        posted automatically, confirmed or posted by you
 * field = the list column the status is about (marked yellow).
 * Prototype data, derived from the voucher id.
 * ============================================================ */
(function () {
  // A reload of the prototype starts the onboarding over (user request); moving between pages keeps it
  try { var nav = performance.getEntriesByType('navigation')[0]; if (nav && nav.type === 'reload') localStorage.removeItem('konsern-v2-bfa'); } catch (e) {}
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
    if (!full(v)) return null;
    if ((v.doc === 'Kreditnota' || v.belop < 0) ) return RULES.kredit;
    if (/purring/i.test(v.beskrivelse) ) return RULES.purring;
    if (Math.abs(v.belop) > 25000 && v.id % 3 === 0) return RULES.grense;
    if (v.id % 19 === 14) return RULES.ny;
    if (v.id % 23 === 20) return RULES.periode;
    return null;
  }
  function overLimit(v) { return 'Beløpet er over grensen på 25 000,00 som konsernet har satt for automatisk bokføring (' + nok(v.belop) + '). Konteringen er klar.'; }

  // Til kontroll: one clear reason each (user request: no two that read alike)
  function acc(v) { return KV2.accounts(v)[0] || '6800 Kontorrekvisita'; }
  var CHECK = [
    { label: 'Konto rettet', field: 'kostnadskonto', text: function (v) { return 'Du rettet kontoen fra 6800 Kontorrekvisita til ' + acc(v) + ' på 2 bilag fra ' + v.leverandor + ' i november. Assistenten foreslår ' + acc(v) + ' nå, men venter til du har bekreftet det nye mønsteret én gang til.'; } },
    { label: 'Uvanlig beløp', field: 'belop', text: function (v) { var f = 2 + (v.id % 4) * 0.4; return 'Beløpet er ' + String(f.toFixed(1)).replace('.', ',') + ' ganger høyere enn snittet av de siste 5 fakturaene fra ' + v.leverandor + ' (' + nok(Math.abs(v.belop) / f / 1.25) + ' eks. mva.). Konteringen ser riktig ut.'; } },
    { label: 'Nytt kontonummer', field: 'leverandor', text: function (v) { return v.leverandor + ' har oppgitt et annet bankkontonummer enn på forrige faktura (1503 12 34567 mot 1607 30 55218). Sjekk med leverandøren før fakturaen betales.'; } },
    { label: 'Mulig duplikat', field: 'beskrivelse', text: function (v) { return 'En faktura fra ' + v.leverandor + ' med samme beløp og nesten samme beskrivelse ble bokført for 6 dager siden. Sjekk at dette ikke er samme faktura sendt to ganger.'; } },
    { label: 'Avvikende mva-kode', field: 'mva', text: function (v) { return 'Fakturaen har ' + (KV2.vatCodes(v)[0] || '25 %') + ' mva, men de siste fakturaene fra ' + v.leverandor + ' er ført med 15 % (næringsmiddel). Kontroller mva-koden.'; } },
    { label: 'Konto rettet', field: 'kostnadskonto', text: function (v) { return 'Du rettet kontoen fra 6800 Kontorrekvisita til ' + acc(v) + ' på 2 bilag fra ' + v.leverandor + ' i november. Assistenten foreslår ' + acc(v) + ' nå, men venter til du har bekreftet det nye mønsteret én gang til.'; } },
    { label: 'Mangler avdeling', field: 'avdeling', text: function (v) { return v.selskap + ' krever avdeling på alle kostnader. Lignende bilag er ført på både Drift og Salg, så assistenten valgte ingen.'; } },
    { label: 'Mangler prosjekt', field: 'prosjekt', text: function (v) { return 'Lignende bilag fra ' + v.leverandor + ' er ført på 3 ulike prosjekter. Velg prosjekt før bilaget bokføres.'; } }
  ];
  var NOT_DONE = [
    { label: 'Ikke gjenkjent', field: 'leverandor', text: function () { return 'Leverandøren finnes ikke i leverandørregisteret, og assistenten har ikke sett lignende bilag før. Registrer leverandøren og konter bilaget.'; } },
    { label: 'Uleselig vedlegg', field: 'beskrivelse', text: function () { return 'Vedlegget er et bilde med lav kvalitet. Assistenten kunne ikke lese beløp og dato sikkert. Se vedlegget og fyll inn feltene.'; } },
    { label: 'Mangler kostnadskonto', field: 'kostnadskonto', text: function (v) { return 'Assistenten fant leverandøren, men ' + v.leverandor + ' har ikke fakturert ' + v.selskap + ' før. Velg kostnadskonto.'; } }
  ];

  // Posted automatically by the assistant: fully coded and inside the rules
  // A fully coded voucher can still need a look (Konto rettet, Uvanlig beløp …): about one in seven
  function needsCheck(v) { return full(v) && !rule(v) && v.id % 9 === 0; }
  function isAuto(v) { return full(v) && !rule(v) && !needsCheck(v); }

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
    var r = v.uploaded ? NOT_DONE[0] : KV2.autoLevel(v) === 'none' ? NOT_DONE[v.id % NOT_DONE.length] : CHECK[v.id % CHECK.length];
    if (r.field === 'prosjekt' && !hasProjects(v.selskap)) r = CHECK[0];   // no project module: nothing can be missing
    return { tab: 'kontroll', label: r.label, field: r.field, tone: 'warning', text: r.text(v) };
  }

  // Some clients don't have the project module at all (prototype data)
  function hasProjects(name) { var h = 0; for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 997; return h % 4 !== 0; }

  window.BSTATUS = {
    hasProjects: hasProjects,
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
