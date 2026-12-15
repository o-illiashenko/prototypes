/* ============================================================
 * Konsern V2 – Felles bilagsmottak
 * Shared data + rendering for bilagsmottak.html and bilagsko.html.
 * Requires icons.js (window.ATLAS_ICONS) to be loaded first.
 * ============================================================ */

(function () {
  var I = window.ATLAS_ICONS;

  /* ── Modus: Utvikling | Design (topbar switcher) ─────────────
   * "Utvikling" is the version developers build from: the prototype as it
   * stood when development started (2026-10-19). Every change or experiment
   * after that goes behind KV2.design (here: DESIGN) so Utvikling stays put:
   *   if (DESIGN) { …new behaviour… }        // bilag.js
   *   if (KV2.design) { … }                  // pages
   *   html.bm-mode-design .my-new-thing {…}  // css
   * Default for a first visit is Utvikling (the shared link goes to developers). */
  var MODE_KEY = 'konsern-v2-modus';
  // The Utvikling/Design switch is gone from the topbar (user request, 2026-12-15): always Utvikling
  var DESIGN = false;
  document.documentElement.classList.toggle('bm-mode-design', DESIGN);
  document.documentElement.classList.toggle('bm-mode-dev', !DESIGN);

  /* ── Shell (spacesuit) — sidebar from Figma 3206:92718 ───── */
  window.konsernShell = function (active) {
    window.SPACESUIT = {
      company: { badge: 'T', name: 'Toppenhet' },
      active: active,
      nav: [
        { id: 'hjem', label: 'Hjem', href: 'hjem.html', icon: 'home' },   // was Favoritter (user request)
        { id: 'innboks', label: 'Innboks', href: '#', icon: 'mail' },
        { id: 'portefolje', label: 'Portefølje', icon: I.group, children: [
          { id: 'alle-enheter', label: 'Alle enheter', href: '#' },
          { id: 'opprett-ny', label: 'Opprett ny', href: '#' },
          { id: 'tilganger', label: 'Tilganger', href: '#' }
        ] },
        { id: 'bilagsmottak', label: 'Bilagsføring', href: 'bilagsmottak.html', icon: I.voucher }
      ].concat((function () {
        // Bokføringsassistent shows in the menu once it is activated (ext.js, localStorage)
        try { var s = JSON.parse(localStorage.getItem('konsern-v2-bfa')); if (s && s.active) return [{ id: 'bokforingsassistent', label: 'Bokføringsassistent', href: 'bokforingsassistent.html', icon: I.automated }]; } catch (e) {}
        return [];
      })()).concat([
        { id: 'rapporter', label: 'Rapporter', href: '#', icon: I.grid },
        { id: 'kvalitet', label: 'Kvalitet', href: '#', icon: I.list },
        { id: 'integrasjoner', label: 'Integrasjoner', href: '#', icon: I.puzzle },
        { id: 'konserninnstillinger', label: 'Konserninnstillinger', icon: 'settings', children: [
          { id: 'innstillinger', label: 'Innstillinger', href: '#' },
          { id: 'brukere', label: 'Brukere og tilganger', href: '#' },
          { id: 'tilleggstjenester', label: 'Tilleggstjenester', href: 'tilleggstjenester.html' },
          { id: 'kontoplaner', label: 'Kontoplaner', href: '#' },
          { id: 'konsern-integrasjoner', label: 'Integrasjoner', href: '#' },
          { id: 'selskapsinformasjon', label: 'Selskapsinformasjon', href: '#' }
        ] }
      ])
    };
  };

  /* ── Vouchers (rows from Figma Row Table 3206:91109) ─────── */
  /* Vouchers — placeholder data taken from the Bilagsmottak in Tripletex's
   * development test account (Tripletex Utvikling Full Pakke ASA). Selskap is
   * spread across the konsern's units. doc = the "Type" column in Tripletex. */
  var VOUCHERS = [
    { id: 1,  selskap: 'Arktis Gruppen AS', beskrivelse: 'Kopipapir, toner og frakt',       leverandor: 'Kontorkompaniet Nordvik AS', forfall: '2026-09-28', belop: 5003.75,   fakturadato: '2026-09-14', fakturanummer: '20260914',   doc: 'Faktura' },
    { id: 2,  selskap: 'Arktis Drift AS',   beskrivelse: 'Rådgivning august 2026',          leverandor: 'Bergli Rådgivning AS',       forfall: '2026-09-08', belop: 66406.25,  fakturadato: '2026-08-25', fakturanummer: '2026-0388',  doc: 'Faktura' },
    { id: 3,  selskap: 'Arktis Eiendom AS', beskrivelse: 'Julebord: drikke',                leverandor: 'Ærlig Øl & Søn AS',          forfall: '2026-09-26', belop: 11125,     fakturadato: '2026-09-12', fakturanummer: '4471',       doc: 'Faktura' },
    { id: 4,  selskap: 'Arktis Handel AS',  beskrivelse: 'Reparasjon av el-anlegg',         leverandor: 'Elektro Vest AS',            forfall: '2026-09-16', belop: 8775,      fakturadato: '2026-09-02', fakturanummer: 'EV-3381',    doc: 'Faktura' },
    { id: 5,  selskap: 'Arktis Digital AS', beskrivelse: 'Purring faktura 20260801 + gebyr', leverandor: 'Kontorkompaniet Nordvik AS', forfall: '2026-09-28', belop: 3155,      fakturadato: '2026-09-14', fakturanummer: 'P-20260801', doc: 'Faktura' },
    { id: 6,  selskap: 'Arktis Service AS', beskrivelse: 'Transport september',             leverandor: 'Viken Transport AS',         forfall: '2026-10-15', belop: 8900,      fakturadato: '2026-10-01', fakturanummer: '2026-0440',  doc: 'Faktura' },
    { id: 7,  selskap: 'Arktis Gruppen AS', beskrivelse: 'Retur toner, krediterer faktura 20260914', leverandor: 'Kontorkompaniet Nordvik AS', forfall: '', belop: -1686.25, fakturadato: '2026-09-14', fakturanummer: '20260921',   doc: 'Kreditnota' },
    { id: 8,  selskap: 'Arktis Drift AS',   beskrivelse: 'Fast renhold august',             leverandor: 'Renhold Plus AS',            forfall: '2026-09-16', belop: 8000,      fakturadato: '2026-09-02', fakturanummer: '77201',      doc: 'Faktura' },
    { id: 9,  selskap: 'Arktis Eiendom AS', beskrivelse: 'Nettleie og energi august',       leverandor: 'Strøm Nord AS',              forfall: '2026-09-17', belop: 4050.62,   fakturadato: '2026-09-03', fakturanummer: '77101',      doc: 'Faktura' },
    { id: 10, selskap: 'Arktis Handel AS',  beskrivelse: 'Utskifting blandebatteri',        leverandor: 'Rørlegger Hansen AS',        forfall: '2026-09-18', belop: 6393.75,   fakturadato: '2026-09-04', fakturanummer: '77001',      doc: 'Faktura' },
    { id: 11, selskap: 'Arktis Service AS', beskrivelse: 'Konsulenttimer uke 27–37',        leverandor: 'Bergli Rådgivning AS',       forfall: '2026-10-09', belop: 949218.75, fakturadato: '2026-09-09', fakturanummer: '2026-0412',  doc: 'Faktura' },
    { id: 12, selskap: 'Arktis Gruppen AS', beskrivelse: 'Kontorstoler, skrivebord og dokkingstasjoner', leverandor: 'Nordvik Kontor & IT AS', forfall: '2026-09-18', belop: 44350, fakturadato: '2026-09-04', fakturanummer: '240517', doc: 'Faktura' },
    { id: 13, selskap: 'Arktis Drift AS',   beskrivelse: 'Kaffe til kontoret',              leverandor: 'Bergen Kaffebrenneri AS',    forfall: '2026-10-10', belop: 5395.80,   fakturadato: '2026-09-10', fakturanummer: '2026-0912',  doc: 'Faktura' },
    { id: 14, selskap: 'Arktis Eiendom AS', beskrivelse: 'Renhold kontorlokaler',           leverandor: 'Nordlys Renhold AS',         forfall: '2026-09-29', belop: 8843.75,   fakturadato: '2026-09-15', fakturanummer: '10457',      doc: 'Faktura' },
    { id: 15, selskap: 'Arktis Handel AS',  beskrivelse: 'Varer iht. faktura 2801-3',       leverandor: 'Geir Gullbekk AS',           forfall: '2024-02-24', belop: 16031,     fakturadato: '2024-02-10', fakturanummer: '2801-3',     doc: 'EHF' },
    { id: 16, selskap: 'Arktis Digital AS', beskrivelse: 'Ordrebekreftelse DU-884201',      leverandor: 'Datautstyr.no',              forfall: '2026-09-11', belop: 6038,      fakturadato: '2026-09-11', fakturanummer: '',           doc: 'Kvittering' },
    { id: 17, selskap: 'Arktis Service AS', beskrivelse: 'Lisenser Microsoft 365, oktober', leverandor: 'Skyline IT AS',              forfall: '2026-10-20', belop: 12487.50,  fakturadato: '2026-10-06', fakturanummer: '2026-1006',  doc: 'EHF' },
    { id: 18, selskap: 'Arktis Eiendom AS', beskrivelse: 'Vaktmestertjenester september',   leverandor: 'Byggservice Nord AS',        forfall: '2026-10-14', belop: 18750,     fakturadato: '2026-09-30', fakturanummer: 'BN-5512',    doc: 'Faktura' },
    { id: 19, selskap: 'Arktis Handel AS',  beskrivelse: 'Emballasje og pallefilm',         leverandor: 'Pakkeriet AS',               forfall: '2026-10-12', belop: 7343.75,   fakturadato: '2026-09-28', fakturanummer: '33019',      doc: 'EHF' },
    { id: 20, selskap: 'Arktis Digital AS', beskrivelse: 'Annonsering september',           leverandor: 'Mediehuset Vest AS',         forfall: '2026-10-18', belop: 25000,     fakturadato: '2026-10-04', fakturanummer: 'MV-2026-889', doc: 'Faktura' },
    { id: 21, selskap: 'Arktis Gruppen AS', beskrivelse: 'Revisjon halvår 2026',            leverandor: 'Revisorgruppen Nord AS',     forfall: '2026-10-25', belop: 43750,     fakturadato: '2026-10-11', fakturanummer: '7781',       doc: 'EHF' },
    { id: 22, selskap: 'Arktis Drift AS',   beskrivelse: 'Leie av lift, 3 dager',           leverandor: 'Maskinutleie Midt AS',       forfall: '2026-10-16', belop: 9937.50,   fakturadato: '2026-10-02', fakturanummer: 'ML-40213',   doc: 'Faktura' },
    { id: 23, selskap: 'Arktis Service AS', beskrivelse: 'Mobilabonnement september',       leverandor: 'Telenett AS',                forfall: '2026-10-15', belop: 3486.25,   fakturadato: '2026-10-01', fakturanummer: '550091827',  doc: 'EHF' },
    { id: 24, selskap: 'Arktis Handel AS',  beskrivelse: 'Arbeidsklær og verneutstyr',      leverandor: 'Verneutstyr Norge AS',       forfall: '2026-10-21', belop: 6122.50,   fakturadato: '2026-10-07', fakturanummer: 'VU-11870',   doc: 'Faktura' }
  ];

  /* Extra fields for the Visningsvalg columns (prototype data, one entry per voucher id) */
  var EXTRA = {
    kostnadskonto: ['6800 Kontorrekvisita', '6790 Annen fremmed tjeneste', '5990 Annen personalkostnad', '6600 Reparasjon og vedlikehold', '7770 Bank- og kortgebyr', '6100 Frakt og transport', '6800 Kontorrekvisita', '6360 Renhold', '6340 Lys, varme', '6600 Reparasjon og vedlikehold', '6790 Annen fremmed tjeneste', '6540 Inventar', '5990 Annen personalkostnad', '6360 Renhold', '4300 Innkjøp av varer', '6550 Driftsmateriale', '6420 Leie datasystemer', '6620 Reparasjon bygninger', '4300 Innkjøp emballasje', '7320 Reklamekostnad', '6705 Revisjonshonorar', '6440 Leie maskiner', '6900 Telefon', '5930 Arbeidstøy'],
    mva:           ['25 %', '25 %', '25 %', '25 %', '0 %', '25 %', '25 %', '25 %', '25 %', '25 %', '25 %', '25 %', '15 %', '25 %', '25 %', '25 %', '25 %', '25 %', '25 %', '25 %', '25 %', '25 %', '25 %', '25 %'],
    prosjekt:      ['', 'P-104 Nytt ERP', '', 'P-102 Salg vest', 'P-110 Kickoff', '', '', '', 'P-104 Nytt ERP', 'P-115 Kampanje', '', '', 'P-120 Strategi', '', '', '', '', '', '', 'P-115 Kampanje', '', 'P-102 Salg vest', '', ''],
    avdeling:      ['Administrasjon', 'IT', 'Drift', 'Salg', 'Administrasjon', 'Salg', 'Økonomi', 'Drift', 'IT', 'Marked', 'Drift', 'Lager', 'Ledelse', 'Administrasjon', 'Salg', 'Marked', 'IT', 'Drift', 'Lager', 'Marked', 'Økonomi', 'Drift', 'Administrasjon', 'Lager'],
    grossist:      ['', '', '', '', '', '', '', '', '', '', '', 'Tollpost Grossist AS', '', '', '', '', '', '', '', '', '', '', '', ''],
    kundensOrdrenr:['', '', '', '', 'O-5531', '', '', '', '', 'O-5602', '', 'O-5610', '', '', '', '', '', '', 'O-5655', '', '', '', '', 'O-5671'],
    kjopersBestillingsnr: ['B-2209', '', '', '', 'B-2231', '', '', 'B-2240', '', 'B-2245', '', 'B-2251', '', 'B-2256', '', 'B-2260', 'B-2270', '', 'B-2274', '', '', 'B-2281', '', 'B-2288'],
    selgersRef:    ['Lene Berg', '', '', 'Jonas Vik', '', '', '', 'Mari Lie', '', '', '', 'Erik Holm', 'Sara Dahl', '', '', '', '', 'Mari Lie', '', 'Jonas Vik', '', '', '', 'Erik Holm'],
    kjopersRef:    ['Innkjøp', '', '', 'Salg', 'Ledelse', '', 'Økonomi', 'HMS', 'IT', 'Marked', '', 'Lager', 'Ledelse', 'Innkjøp', '', 'Marked', 'IT', 'Drift', 'Lager', 'Marked', 'Økonomi', 'Drift', '', 'HMS'],
    deresKontakt:  ['Ola Nordmann', 'Kari Nordmann', '', 'Per Hansen', 'Ola Nordmann', '', 'Kari Nordmann', '', 'Per Hansen', '', '', '', 'Ola Nordmann', '', '', '', 'Per Hansen', '', 'Kari Nordmann', '', 'Ola Nordmann', '', '', 'Per Hansen'],
    lastetOppAv:   ['EHF', 'EHF', 'Ola Nordmann', 'EHF', 'EHF', 'EHF', 'Kari Nordmann', 'EHF', 'EHF', 'Per Hansen', 'EHF', 'EHF', 'EHF', 'Ola Nordmann', 'Kari Nordmann', 'EHF', 'EHF', 'Kari Nordmann', 'EHF', 'EHF', 'EHF', 'Ola Nordmann', 'EHF', 'EHF']
  };

  function slug(name) {
    return name.toLowerCase().replace(/ as$/, '').replace(/æ/g, 'ae').replace(/ø/g, 'o').replace(/å/g, 'a').replace(/&/g, 'og').replace(/[^a-z0-9]+/g, '');
  }

  function addDays(iso, n) {
    if (!iso) return '';
    var d = new Date(iso + 'T12:00:00');
    d.setDate(d.getDate() + n);
    return d.toISOString().slice(0, 10);
  }

  /* More rows for testing the list scroll: variations of the 16 base vouchers
   * (other unit, earlier dates, new invoice number, adjusted amount). */
  /* Konsern structure. Every node is a company (parents too). */
  var COMPANY_TREE = [
    { name: 'Arktis Gruppen AS', children: [
      { name: 'Arktis Drift AS', children: [
        { name: 'Arktis Service AS' },
        { name: 'Arktis Renhold AS' }
      ] },
      { name: 'Arktis Handel AS', children: [
        { name: 'Arktis Digital AS' },
        { name: 'Arktis Butikk AS' }
      ] },
      { name: 'Arktis Eiendom AS', children: [
        { name: 'Arktis Eiendom Bergen AS' },
        { name: 'Arktis Eiendom Oslo AS' }
      ] },
      { name: 'Arktis Energi AS' }
    ] }
  ];
  /* "Stort konsern" (topbar toggle, user screenshot): 115 companies grouped in
   * teams. A team is a group node, not a company — it is never counted. */
  var LARGE_KEY = 'konsern-v2-stort';
  // Group size (topbar switcher): 'small' (Lite), 'large' (Stort: Team → Selskap),
  // 'huge' (Kjempestort: Gren → Team → Portefølje → Selskap)
  // Group size switch removed from the topbar (user request, 2026-12-15): always the small group
  var SIZE = 'small';
  var LARGE = SIZE !== 'small';
  if (SIZE === 'large') {
    var PRE = ['Bjørke', 'Eike', 'Furu', 'Lyng', 'Måne', 'Sol', 'Stjerne', 'Trolle', 'Fjell', 'Elve', 'Skog', 'Kløver', 'Rogne', 'Hassel', 'Lønne', 'Selje', 'Hegg', 'Blåbær', 'Tytte', 'Ekorn'];
    var SUF = ['haugen', 'tunet', 'lia', 'gården', 'stua', 'skogen', 'bakken', 'jordet', 'dalen', 'enga'];
    var pool = [];
    for (var si = 0; si < SUF.length; si++) for (var pi = 0; pi < PRE.length; pi++) pool.push(PRE[(pi + si * 3) % PRE.length] + SUF[si]);
    var TEAMS = [['Team A', 40], ['Team B', 12], ['Team C', 43], ['Team D', 20]];
    var used = 0;
    COMPANY_TREE = TEAMS.map(function (t) {
      var names = t[0] === 'Team B'
        ? ['Betegården', 'Bærlia', 'Frukthagen', 'Grønnsaksveien'].concat(pool.slice(used, used + t[1] - 4))
        : pool.slice(used, used + t[1]);
      used += t[0] === 'Team B' ? t[1] - 4 : t[1];
      return { name: t[0], group: true, children: names.map(function (n) { return { name: n }; }) };
    });
  }
  /* "Kjempestort konsern": four levels. Gren, Team and Portefølje are groups
   * (never counted as companies); names are unique, since nodes are found by name. */
  if (SIZE === 'huge') {
    var HPRE = ['Bjørke', 'Eike', 'Furu', 'Lyng', 'Måne', 'Sol', 'Stjerne', 'Trolle', 'Fjell', 'Elve', 'Skog', 'Kløver', 'Rogne', 'Hassel', 'Lønne', 'Selje', 'Hegg', 'Blåbær', 'Tytte', 'Ekorn'];
    var HSUF = ['haugen', 'tunet', 'lia', 'gården', 'stua', 'skogen', 'bakken', 'jordet', 'dalen', 'enga'];
    var hpool = [];
    for (var hs = 0; hs < HSUF.length; hs++) for (var hp = 0; hp < HPRE.length; hp++) hpool.push(HPRE[(hp + hs * 7) % HPRE.length] + HSUF[hs]);
    var hUsed = 0, teamNo = 0, portNo = 0;
    var LETTERS = 'ABCDEFGHIJKLMNOP';
    // [gren, teams] with [portfolios per team] and companies per portfolio
    var BRANCHES = [['Gren Nord', [3, 2]], ['Gren Midt', [2, 3, 2]], ['Gren Sør', [3, 2]]];
    COMPANY_TREE = BRANCHES.map(function (b) {
      return { name: b[0], group: true, children: b[1].map(function (ports) {
        var team = 'Team ' + LETTERS[teamNo++];
        var kids = [];
        for (var p = 0; p < ports; p++) {
          var size = 4 + ((portNo * 3) % 5);   // 4–8 companies
          portNo++;
          kids.push({ name: 'Portefølje ' + portNo, group: true, children: hpool.slice(hUsed, hUsed + size).map(function (n) { return { name: n }; }) });
          hUsed += size;
        }
        return { name: team, group: true, children: kids };
      }) };
    });
  }
  var UNITS = [];
  (function walk(nodes) { nodes.forEach(function (n) { if (!n.group) UNITS.push(n.name); if (n.children) walk(n.children); }); })(COMPANY_TREE);
  // Large group: spread the 16 base vouchers over the new companies too
  if (LARGE) VOUCHERS.forEach(function (v, i) { v.selskap = UNITS[(i * 7) % UNITS.length]; });
  // Large group: about four per company, so every company gets several
  var BASE_COUNT = VOUCHERS.length, TOTAL = LARGE ? Math.max(200, UNITS.length * 4) : 200;
  // Large group: the first rounds go round-robin (≥ 2 per company), the rest
  // unevenly so the companies differ in size
  function companyIndex(n, round) {
    var U = UNITS.length;
    if (!LARGE) return (n + round) % U;
    var k = n - BASE_COUNT - 1;
    return k < 2 * U ? k % U : (k * k + round) % U;
  }
  for (var n = BASE_COUNT + 1; n <= TOTAL; n++) {
    var base = VOUCHERS[(n - 1) % BASE_COUNT];
    var round = Math.floor((n - 1) / BASE_COUNT);           // 1, 2, 3 …
    var factor = [1, 0.85, 1.2, 0.6, 1.45][round % 5];
    VOUCHERS.push({
      id: n,
      base: base.id,
      factor: factor,
      selskap: UNITS[companyIndex(n, round)],
      beskrivelse: base.beskrivelse,
      leverandor: base.leverandor,
      fakturadato: addDays(base.fakturadato, -30 * round),
      forfall: addDays(base.forfall, -30 * round),
      fakturanummer: base.fakturanummer ? base.fakturanummer + '-' + round : '',
      belop: Math.round(base.belop * factor * 100) / 100,
      doc: base.doc
    });
  }

  // Due dates around the prototype's "today" (2026-10-19): only three vouchers
  // are overdue (user request), the rest are due within the next 30 days.
  // Invoice date 14 days before the due date.
  // Fully automated vouchers, so the due date is also filled in the detail
  var OVERDUE = { 4: -9, 14: -3, 17: -21 };
  VOUCHERS.forEach(function (v) {
    if (!v.forfall) return;
    v.forfall = addDays('2026-10-19', OVERDUE[v.id] || (v.id * 37) % 31);
    if (v.base || v.fakturadato > v.forfall) v.fakturadato = addDays(v.forfall, -14);
  });

  VOUCHERS.forEach(function (v, i) {
    Object.keys(EXTRA).forEach(function (k) { v[k] = EXTRA[k][i % BASE_COUNT]; });
    // Voucher types supported in Bilagsmottak (others excluded): see TYPES below
    // "Fra kunde": uploaded by the client themselves (not received as EHF)
    v.fraKunde = v.lastetOppAv !== 'EHF';
    var key = v.base || v.id;
    v.bilagstype = v.doc === 'Kvittering' ? 'Avansert bilag'
      : key === 6 || key === 12 ? 'Tolldeklarasjon'           // freight and goods across the border
      : key === 2 || key === 11 ? 'Inntekt'
      : 'Leverandørfaktura';
    v.type = v.bilagstype;                                    // "Type" column
    v.betaling = 'Ikke betalt';
    v.bankkonto = v.fakturadato ? '1503.' + String(10 + v.id * 7).slice(-2) + '.' + String(10000 + v.id * 3137).slice(-5) : '';
    v.kid = v.fakturanummer ? String(9800000000 + v.id * 731911).slice(0, 10) : '';
    v.mottatt = addDays(v.fakturadato, 1);
    var domain = /\.[a-z]+$/i.test(v.leverandor) ? v.leverandor.toLowerCase() : slug(v.leverandor) + '.no';
    v.avsender = v.fakturadato ? 'faktura@' + domain : '';
  });

  /* Order lines per voucher (placeholder data — amounts sum to the invoice amount) */
  var COST_SEED = {
    1:  [['Kopipapir A4 80g, 10 pk', 2190], ['Toner HP 59A, sort', 2375], ['Frakt', 438.75, '6100 Frakt og transport']],
    2:  [['Rådgivning august 2026', 66406.25]],
    3:  [['Drikke til julebord', 11125]],
    4:  [['Feilsøking og reparasjon el-anlegg', 8775]],
    5:  [['Utestående faktura 20260801', 3080, '', '25 %'], ['Purregebyr', 75, '7770 Bank- og kortgebyr', '0 %']],
    6:  [['Transport september', 8900]],
    7:  [['Retur toner HP 59A', -1686.25]],
    8:  [['Fast renhold august', 8000]],
    9:  [['Nettleie august', 1450.62], ['Energi august', 2600]],
    10: [['Blandebatteri', 2400, '6540 Inventar'], ['Arbeid rørlegger', 3993.75]],
    11: [['Konsulenttimer uke 27–37', 949218.75]],
    12: [['Kontorstoler, 6 stk', 23000, '6540 Inventar'], ['Skrivebord, 2 stk', 13900, '6540 Inventar'], ['Dokkingstasjoner, 6 stk', 6510, '6551 Datautstyr'], ['Frakt', 940, '6100 Frakt og transport']],
    13: [['Kaffebønner', 2195.80, '', '15 %'], ['Leie kaffemaskin', 3200, '', '25 %']],
    14: [['Renhold kontorlokaler', 8843.75]],
    15: [['Varer iht. faktura 2801-3', 16031]],
    16: [['Datautstyr', 6038]],
    17: [['Microsoft 365 Business Standard, 25 lisenser', 12487.5]],
    18: [['Vaktmester september', 15000], ['Materialer', 3750, '6600 Reparasjon og vedlikehold']],
    19: [['Pallefilm, 20 ruller', 3125], ['Esker 60x40, 500 stk', 4218.75]],
    20: [['Digital annonsering september', 25000]],
    21: [['Revisjon halvårsregnskap', 43750]],
    22: [['Leie saksløft, 3 dager', 8437.5], ['Levering og henting', 1500, '6100 Frakt og transport']],
    23: [['Mobilabonnement, 12 brukere', 3486.25]],
    24: [['Arbeidsjakker, 10 stk', 4372.5], ['Vernesko, 5 par', 1750, '5990 Annen personalkostnad']]
  };


  function uniq(list) { return list.filter(function (x, i) { return x && list.indexOf(x) === i; }); }
  var SUPPLIERS = uniq(VOUCHERS.map(function (v) { return v.leverandor; })).sort();
  var OPTIONS = {
    konto:    uniq(EXTRA.kostnadskonto).sort(),
    mva:      ['25 %', '15 %', '12 %', '0 %'],
    avdeling: uniq(EXTRA.avdeling).sort(),
    prosjekt: ['Ingen'].concat(uniq(EXTRA.prosjekt).sort()),
    lager:    ['Ingen', 'Hovedlager', 'Lager Bergen'],
    underleveranse: ['UL-01 Grunnarbeid', 'UL-02 Elektro', 'UL-03 Rør'],
    budsjettpost:   ['Drift', 'Investering', 'Markedsføring'],
    produkt:        ['Kontorrekvisita', 'Konsulenttjenester', 'Utstyr', 'Transport'],
    ansatt:         ['Ola Nordmann', 'Kari Nordmann', 'Per Hansen'],
    eiendel:        ['Firmabil EL 12345', 'Kontormaskiner'],
    kunde:          ['Nordlys Bygg AS', 'Fjord Eiendom AS', 'Vestland Handel AS'],
    fri1:           ['Region Nord', 'Region Sør', 'Region Vest'],
    fri2:           ['Kanal: Butikk', 'Kanal: Nett'],
    fri3:           ['Kostnadssted 100', 'Kostnadssted 200', 'Kostnadssted 300'],
    videreMva:      ['25 %', '15 %', '12 %', '0 %'],
    videreRabattType: ['Ingen rabatt', '5 %', '10 %', '15 %', '20 %'],
    periodKonto:    ['1700 Forskuddsbetalt kostnad', '1710 Forskuddsbetalt leie', '1720 Forskuddsbetalt forsikring'],
    periodMonth:    ['Januar', 'Februar', 'Mars', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Desember'],
    periodYear:     ['2026', '2027', '2028'],
    leverandor:     []
  };
  OPTIONS.leverandor = SUPPLIERS;

  /* Editable detail state, kept per voucher while the page is open */
  var DETAIL = {};
  var lineSeq = 0;

  /* prefilled = the line came from bilagsautomatisering / EHF. A line the user
   * creates ("Ny kostnad") starts completely empty — no suggestions. */
  function newLine(v, name, amount, prefilled, konto, mva) {
    if (!prefilled) {
      return {
        id: ++lineSeq, name: '', amount: 0, amountSet: false,
        konto: '', mva: '', avdeling: '', prosjekt: '', lager: '', fakturerbar: false,
        auto: {}
      };
    }
    return {
      id: ++lineSeq, name: name, amount: amount, amountSet: true,
      konto: konto || v.kostnadskonto, mva: mva || v.mva, avdeling: v.avdeling,
      prosjekt: v.prosjekt || '', lager: '', fakturerbar: false,
      // Rule: a field with a value is a suggestion (purple) until the user
      // changes it; a field without a suggestion stays empty.
      auto: { name: true, amount: true, konto: true, mva: true, avdeling: true, prosjekt: !!v.prosjekt }
    };
  }

  // Generated vouchers scale their base voucher's lines; the last line takes the rounding
  function seedLines(v) {
    if (!v.base) return COST_SEED[v.id] || [];
    var src = COST_SEED[v.base] || [];
    var lines = src.map(function (l) { return [l[0], Math.round(l[1] * v.factor * 100) / 100, l[2], l[3]]; });
    if (lines.length) {
      var rest = lines.slice(0, -1).reduce(function (t, l) { return t + l[1]; }, 0);
      lines[lines.length - 1][1] = Math.round((v.belop - rest) * 100) / 100;
    }
    return lines;
  }

  /* Comments (pattern from avvik-tilbakemelding-v1). Placeholder people only. */
  var ME = { name: 'Ola Nordmann', initials: 'ON' };
  // DESIGN: each company has an ansvarlig regnskapsfører (as in Tripletex); placeholder
  // people, picked from the company name so it stays the same between loads
  var ANSVARLIGE = ['Ola Nordmann', 'Kari Nordmann', 'Per Hansen', 'Lise Berg'];
  function ansvarlig(selskap) {
    var h = 0;
    for (var i = 0; i < selskap.length; i++) h = (h * 31 + selskap.charCodeAt(i)) % 9973;
    return ANSVARLIGE[h % ANSVARLIGE.length];
  }
  var COMMENT_SEED = [
    [{ name: 'Kari Nordmann', initials: 'KN', time: '10. okt. 2026 kl. 09:12', text: 'Hører denne til prosjektet, eller skal den på felleskostnader?' },
     { name: 'Ola Nordmann', initials: 'ON', time: '10. okt. 2026 kl. 11:40', text: 'Felleskostnader. Avdeling er riktig.' }],
    [{ name: 'Per Hansen', initials: 'PH', time: '11. okt. 2026 kl. 14:05', text: 'Beløpet stemmer ikke helt med tilbudet vi fikk. Sjekker med leverandøren før vi bokfører.', unread: true }],
    [{ name: 'Kari Nordmann', initials: 'KN', time: '12. okt. 2026 kl. 08:30', text: 'Godkjent av daglig leder.' }]
  ];

  function seedComments(v) {
    var id = v.base || v.id;
    var set = id % 3 === 0 ? COMMENT_SEED[0] : id % 4 === 0 ? COMMENT_SEED[1] : id % 5 === 0 ? COMMENT_SEED[2] : [];
    return set.map(function (c) {
      return { name: c.name, initials: c.initials, time: c.time, text: c.text, unread: !!c.unread, mine: c.name === ME.name };
    });
  }

  function nowLabel() {
    var d = new Date();
    var months = ['jan.', 'feb.', 'mars', 'apr.', 'mai', 'juni', 'juli', 'aug.', 'sep.', 'okt.', 'nov.', 'des.'];
    return d.getDate() + '. ' + months[d.getMonth()] + ' ' + d.getFullYear() + ' kl. '
      + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  /* How much bilagsautomatisering filled in (user request): 50 % nothing,
   * 30 % some, 20 % a lot. Spread over the ids so neighbours differ. */
  function autoLevel(v) {
    if (v.uploaded) return 'none';   // uploaded by hand: nothing suggested yet
    if (DESIGN && v.id === 9) return 'full';   // DESIGN: the EHF with many order lines (strøm), fully coded
    var k = (v.id * 7) % 10;
    return k < 5 ? 'none' : k < 8 ? 'some' : 'full';
  }

  // About 80 % of the vouchers "til registrering" already carry the supplier's
  // standard account and mva code (not automation, so not purple)
  function presetCoding(v) { return !v.uploaded && autoLevel(v) === 'none' && v.id % 5 !== 0; }

  /* DESIGN: Smart scan can't fill in Beskrivelse (learned in user testing), so
   * vouchers that are only partly filled come without one. Ferdig utfylt vouchers
   * keep theirs, but not as a suggestion (not purple). */
  function seedDesc(v) {
    var lvl = autoLevel(v);
    if (lvl === 'none') return '';
    return DESIGN && lvl !== 'full' ? '' : v.beskrivelse;
  }
  var DESC_AUTO = !DESIGN;

  function seededLines(v, lvl) {
    if (DESIGN && lvl !== 'none' && typeof ORDER_SEED !== 'undefined' && ORDER_SEED[v.id]) return orderSeedLines(v);
    if (lvl === 'none') {
      if (!presetCoding(v)) return [];
      var src = seedLines(v)[0] || [];
      var ln = newLine(v, '', 0, false);
      ln.konto = src[2] || v.kostnadskonto;
      ln.mva = src[3] || v.mva;
      return [ln];
    }
    return seedLines(v).map(function (l) {
      var ln = newLine(v, l[0], l[1], true, l[2], l[3]);
      // Some automation: description and amount from the EHF, the coding is left to the user
      if (lvl === 'some') { ln.konto = ''; ln.mva = ''; ln.avdeling = ''; ln.prosjekt = ''; ln.auto = { name: true, amount: true }; }
      // DESIGN: no line description from Smart scan either; Ferdig utfylt keeps it, not purple
      if (DESIGN) { if (lvl === 'some') ln.name = ''; ln.auto.name = false; }
      return ln;
    });
  }

  function detailState(v) {
    if (!DETAIL[v.id]) {
      var lvl = autoLevel(v), none = lvl === 'none', full = lvl === 'full';
      DETAIL[v.id] = {
        paid: false,
        // "Registrer betaling": shows the payment fields; independent of the Betalt status
        registerPay: !DESIGN,
        error: '',
        open: {},
        lines: seededLines(v, lvl),
        // Fakturadetaljer (Figma 3238:108957): suggested from the EHF
        invoice: {
          leverandor: none ? '' : v.leverandor,
          fakturanummer: none ? '' : v.fakturanummer,
          fakturadato: none ? '' : v.fakturadato,
          forfall: full ? v.forfall : '',
          // Prefilled from the EHF like the other fields; empty when nothing was automated
          beskrivelse: seedDesc(v),
          auto: { leverandor: !none, fakturanummer: !none && !!v.fakturanummer, fakturadato: !none && !!v.fakturadato, forfall: full && !!v.forfall }
        },
        comments: seedComments(v),
        commentsOpen: false,
        // Payment info (Figma 3232:96697) — suggested from the EHF / invoice
        payment: {
          type: '1920 Bankkonto',
          dato: full ? (v.forfall || v.fakturadato) : '',
          belop: none ? 0 : v.belop,
          kid: none ? '' : (v.kid || (v.fakturanummer ? 'Faktura ' + v.fakturanummer : '')),
          til: 'Innland',
          konto: full ? (v.bankkonto || '') : '',
          // Betalingstype and Betaling til have defaults; only full automation suggests them
          auto: { type: full, til: full, dato: full && !!(v.forfall || v.fakturadato), belop: !none, kid: !none && !!(v.kid || v.fakturanummer), konto: full && !!v.bankkonto }
        }
      };
    }
    return DETAIL[v.id];
  }

  function nok(n) {
    return 'NOK ' + n.toLocaleString('nb-NO', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/ /g, ' ');
  }

  function isoToNo(iso) {
    if (!iso) return '–';
    var p = iso.split('-');
    return p[2] + '.' + p[1] + '.' + p[0];
  }

  /* ── Posted vouchers — shared across tabs via localStorage ─ */
  var STORE_KEY = 'konsern-v2-bokfort';

  function getBooked() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || '[]'); } catch (e) { return []; }
  }

  function setBooked(ids) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(ids)); } catch (e) { /* private mode — ignore */ }
  }

  function unbook(id) {
    setBooked(getBooked().filter(function (x) { return x !== id; }));
  }

  function book(id) {
    var ids = getBooked();
    if (ids.indexOf(id) === -1) ids.push(id);
    setBooked(ids);
  }

  /* ── Detail pane (Figma "Bilag" 3206:91127) ──────────────── */
  var TYPES = ['Leverandørfaktura', 'Avansert bilag', 'Inntekt', 'Tolldeklarasjon'];

  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  }

  function parseAmount(text) {
    var n = parseFloat(String(text).replace(/\s|NOK/g, '').replace(',', '.'));
    return isNaN(n) ? 0 : Math.round(n * 100) / 100;
  }

  function amountInput(n) {
    return n.toLocaleString('nb-NO', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/ /g, ' ');
  }

  function sum(lines) {
    return Math.round(lines.reduce(function (t, l) { return t + l.amount; }, 0) * 100) / 100;
  }

  function selectField(line, field, label) {
    var auto = line.auto[field];
    var empty = !line[field];
    var opts = (empty ? '<option value="" selected>Velg</option>' : '')
      + OPTIONS[field].map(function (o) {
        return '<option' + (o === line[field] ? ' selected' : '') + '>' + esc(o) + '</option>';
      }).join('');
    // DESIGN: Mva-kode waits for a Kostnadskonto (user screenshot)
    var off = DESIGN && field === 'mva' && !line.konto && line.konto !== undefined;
    var select = '<select class="input' + (empty ? ' bm-select-empty' : '') + '" data-field="' + field + '" aria-label="' + label + '"' + (off ? ' disabled title="Velg kostnadskonto først"' : '') + '>' + opts + '</select>';
    return '<div class="form-group"><label class="input-label">' + label + '</label>'
      + (auto
        ? '<div class="bm-auto">' + select + '<span class="bm-auto-icon" title="Foreslått av automatisering">' + I.automated + '</span></div>'
        : select)
      + '</div>';
  }

  var CURRENCIES = ['NOK', 'EUR', 'SEK'];

  function amountField(line) {
    var auto = line.auto.amount;
    return '<div class="form-group"><label class="input-label">Beløp inkl. mva</label>'
      + '<div class="bm-amount bm-amount--currency' + (auto ? ' bm-amount--auto' : '') + '">'
      + '<span class="bm-amount-prefix"><select class="bm-currency" data-field="currency" aria-label="Valuta">'
      + CURRENCIES.map(function (c) { return '<option' + (c === (line.currency || 'NOK') ? ' selected' : '') + '>' + c + '</option>'; }).join('')
      + '</select>'
      + (auto ? '<span class="bm-auto-icon-inline" title="' + (line.rest ? 'Resten av fakturabeløpet' : 'Foreslått fra EHF') + '">' + I.automated + '</span>' : '') + '</span>'
      + '<input class="input" type="text" inputmode="decimal" data-field="amount"" value="' + (line.amountSet ? amountInput(line.amount) : '') + '" placeholder="0,00"></div></div>';
  }

  /* "Legg til/fjern felter" (user screenshot): fields on an order line.
   * locked = always shown (switch disabled); unavailable = disabled, off.
   * The order and on/off is a per-viewer preference shared by all vouchers. */
  // row = line in the user's field-order sheet: each row starts on a new grid
  // line, a skipped row number adds extra space before the group
  var LINE_FIELDS = [
    { key: 'name',           label: 'Beskrivelse',      kind: 'text', on: true, row: 1 },
    { key: 'amount',         label: 'Beløp inkl. mva',  kind: 'amount', on: true, row: 1 },
    { key: 'eksMva',         label: 'Beløp ekskl. mva', kind: 'money', on: true, row: 1 },
    { key: 'konto',          label: 'Kostnadskonto',    kind: 'select', locked: true, row: 2 },
    { key: 'mva',            label: 'Mva-kode',         kind: 'select', locked: true, row: 2 },
    { key: 'produkt',        label: 'Produkt',          kind: 'select', row: 3 },
    { key: 'antall',         label: 'Antall',           kind: 'number', row: 3 },
    { key: 'lager',          label: 'Lager',            kind: 'select', row: 3 },
    { key: 'leverandor',     label: 'Leverandør',       kind: 'select', row: 5 },
    { key: 'kunde',          label: 'Kunde',            kind: 'select', row: 5 },
    // Prosjekt carries "Fakturerbar"; ticked, it adds the Viderefakturering fields
    { key: 'prosjekt',       label: 'Prosjekt',         kind: 'project', row: 7 },
    { key: 'underleveranse', label: 'Underleveranse',   kind: 'select', row: 12 },
    { key: 'avdeling',       label: 'Avdeling',         kind: 'select', row: 12 },
    { key: 'ansatt',         label: 'Ansatt',           kind: 'select', row: 12 },
    { key: 'eiendel',        label: 'Eiendel',          kind: 'select', unavailable: true, row: 12 },
    { key: 'budsjettpost',   label: 'Budsjettpost',     kind: 'select', row: 12 },
    { key: 'fri1',           label: 'Fri dimensjon 1',  kind: 'select', row: 18 },
    { key: 'fri2',           label: 'Fri dimensjon 2',  kind: 'select', row: 18 },
    { key: 'fri3',           label: 'Fri dimensjon 3',  kind: 'select', row: 18 }
  ];
  // DESIGN: field names and order from the user's screenshot — Kostnadstittel,
  // Produkt / Lager / Antall, Budsjettpost on its own line
  if (DESIGN) {
    LINE_FIELDS.forEach(function (f) {
      // standard (Figma 3392:134531): Kostnadstittel, Beløp inkl. mva, Beløp ekskl. mva / Kostnadskonto, Mva-kode
      if (f.key === 'name') f.label = 'Kostnadstittel';
      if (f.key === 'budsjettpost') f.row = 13;
    });
    var lagerF = LINE_FIELDS.splice(LINE_FIELDS.findIndex(function (f) { return f.key === 'lager'; }), 1)[0];
    LINE_FIELDS.splice(LINE_FIELDS.findIndex(function (f) { return f.key === 'antall'; }), 0, lagerF);
  }
  // v2: new defaults (Beskrivelse → Mva-kode only); older saved choices are ignored
  var LF_KEY = DESIGN ? 'konsern-v2-linjefelter-v5-design' : 'konsern-v2-linjefelter-v2';

  function lfDefault() {
    var on = {};
    LINE_FIELDS.forEach(function (f) { on[f.key] = !!(f.on || f.locked); });
    return { order: LINE_FIELDS.map(function (f) { return f.key; }), on: on };
  }
  var lineFields = (function () {
    try {
      var saved = JSON.parse(localStorage.getItem(LF_KEY));
      if (saved && saved.order && saved.order.length === LINE_FIELDS.length) return saved;
    } catch (e) {}
    return lfDefault();
  })();
  function saveLineFields() { try { localStorage.setItem(LF_KEY, JSON.stringify(lineFields)); } catch (e) {} }
  function lfDef(key) { return LINE_FIELDS.filter(function (f) { return f.key === key; })[0]; }

  var CURRENCIES = ['NOK', 'EUR', 'SEK'];

  function moneyInput(line, key, auto) {
    var val = key === 'amount' ? (line.amountSet ? amountInput(line.amount) : '') : (line[key] ? amountInput(line[key]) : '');
    return '<div class="bm-amount bm-amount--currency' + (auto ? ' bm-amount--auto' : '') + '">'
      + '<span class="bm-amount-prefix"><select class="bm-currency" data-field="currency" aria-label="Valuta">'
      + CURRENCIES.map(function (c) { return '<option' + (c === (line.currency || 'NOK') ? ' selected' : '') + '>' + c + '</option>'; }).join('')
      + '</select>'
      + (auto ? '<span class="bm-auto-icon-inline" title="Foreslått fra EHF">' + I.automated + '</span>' : '') + '</span>'
      + '<input class="input" type="text" inputmode="decimal" data-field="' + key + '" value="' + val + '" placeholder="0,00"></div>';
  }

  function percentInput(line, key) {
    return '<div class="bm-suffix"><input class="input" type="text" inputmode="decimal" data-field="' + key + '" value="' + (line[key] ? amountInput(line[key]) : '') + '" placeholder="0,00">'
      + '<span class="bm-suffix-unit">%</span></div>';
  }

  /* Prosjekt + Fakturerbar; ticked, the Viderefakturering fields follow (user sheet rows 7–10) */
  function projectCells(line) {
    var noProject = !line.prosjekt;
    // selectField returns "<div form-group>label + field</div>"; append the checkbox inside the group
    var group = selectField(line, 'prosjekt', 'Prosjekt');
    group = group.slice(0, group.lastIndexOf('</div>'))
      + '<label class="checkbox-label bm-billable"' + (noProject ? ' title="Velg prosjekt først"' : '') + '>'
      + '<input type="checkbox" class="checkbox-input" data-field="fakturerbar"' + (line.fakturerbar ? ' checked' : '') + (noProject ? ' disabled' : '') + '>'
      + '<span class="checkbox-box"></span>Fakturerbar</label></div>';
    if (!line.fakturerbar) return [group];
    function g(label, input) { return '<div class="form-group"><label class="input-label">' + label + '</label>' + input + '</div>'; }
    if (DESIGN) return [group,
      g('Viderefakturering påslag', moneyInput(line, 'paslag', false)),
      g('Viderefakturering enhetspris', moneyInput(line, 'viderePris', false)),
      selectField(line, 'videreMva', 'Viderefakturering mva'),
      selectField(line, 'videreRabattType', 'Viderefakturering rabatt')];
    return [group,
      g('Viderefakturering påslag', percentInput(line, 'paslag')),
      g('Viderefakturering enhetspris', moneyInput(line, 'viderePris', false)),
      selectField(line, 'videreMva', 'Viderefakturering mva-sats'),
      g('Viderefakturering rabatt', percentInput(line, 'videreRabatt'))];
  }

  function lineFieldHtml(line, f) {
    var label = f.field || f.label;
    if (f.kind === 'select') return selectField(line, f.key, label);
    if (f.kind === 'project') return projectCells(line).join('');
    if (f.kind === 'checkbox') {
      return '<label class="checkbox-label bm-span"><input type="checkbox" class="checkbox-input" data-field="fakturerbar"' + (line.fakturerbar ? ' checked' : '') + '><span class="checkbox-box"></span>' + label + '</label>';
    }
    var input;
    if (f.kind === 'amount') input = moneyInput(line, 'amount', line.auto.amount);
    else if (f.kind === 'money') input = moneyInput(line, f.key, false);
    else if (f.kind === 'number' && DESIGN) input = '<div class="bm-stepper">'
      + '<button type="button" class="icon-btn" data-step="-1" data-step-field="' + f.key + '" aria-label="Færre">' + I.minus + '</button>'
      + '<input class="input" type="number" min="0" step="1" data-field="' + f.key + '" value="' + (line[f.key] || 0) + '" aria-label="' + label + '">'
      + '<button type="button" class="icon-btn" data-step="1" data-step-field="' + f.key + '" aria-label="Flere">' + I.add + '</button></div>';
    else if (f.kind === 'number') input = '<input class="input" type="number" min="0" step="1" data-field="' + f.key + '" value="' + (line[f.key] || '') + '" placeholder="0">';
    else input = autoWrap('<input class="input" type="text" data-field="' + f.key + '" value="' + esc(line[f.key] || '') + '" placeholder="' + (DESIGN ? 'F.eks. Feilsøking og reparasjon' : 'Hva gjelder kostnaden?') + '">', line.auto[f.key], 'bm-auto--input');
    return '<div class="form-group"><label class="input-label">' + label + '</label>' + input + '</div>';
  }

  /* Closed line (user screenshot): "Konto (Beskrivelse)" + "25 % mva." with
   * the full mva code in a tooltip + amount */
  var MVA_CODE = {
    '25 %': 'Mva-kode 1: Fradrag for inngående mva, alminnelig sats',
    '15 %': 'Mva-kode 11: Fradrag for inngående mva, middels sats',
    '12 %': 'Mva-kode 13: Fradrag for inngående mva, lav sats',
    '0 %':  'Mva-kode 0: Ingen mva-behandling'
  };
  function lineTitle(line) {
    if (line.konto && line.name) return esc(line.konto) + ' (' + esc(line.name) + ')';
    return esc(line.konto || line.name) || 'Ny kostnad';
  }
  function lineMvaHtml(line) {
    if (!line.mva) return '';
    return '<span class="tooltip-anchor bm-line-mva">' + line.mva + ' mva.'
      + '<span class="tooltip" role="tooltip">' + (MVA_CODE[line.mva] || 'Mva ' + line.mva) + '</span></span>';
  }
  function updateLineHead(r) {
    r.box.querySelector('.bm-line-name').innerHTML = lineTitle(r.line);
    r.box.querySelector('.bm-line-mva-slot').innerHTML = lineMvaHtml(r.line);
  }

  // Each sheet row starts a new grid line; a skipped row number adds space
  function lineCellsHtml(line, shown) {
    var prev = null;
    return shown.map(function (f) {
      var cells = f.kind === 'project' ? projectCells(line) : [lineFieldHtml(line, f)];
      var cls = '', spacer = '';
      if (f.row !== prev) {
        cls = ' bm-cell--start';
        if (prev !== null && f.row - prev > 1) spacer = '<div class="bm-row-gap" aria-hidden="true"></div>';
      }
      prev = f.row;
      return spacer + cells.map(function (c, i) { return '<div class="bm-cell' + (i === 0 ? cls : '') + '">' + c + '</div>'; }).join('');
    }).join('');
  }

  /* Periodisering (user screenshot): the toggle sits top right in the line;
   * switched on, a "Periodisering" group with the accrual fields follows the
   * other fields */
  function periodToggleHtml(line) {
    return '<div class="bm-period-toggle bm-span">'
      + '<label class="toggle-label"><input type="checkbox" class="toggle-input" data-field="periodiser"' + (line.periodiser ? ' checked' : '') + '>'
      + '<span class="toggle-track"><span class="toggle-thumb"></span></span>Periodiser kostnad</label></div>';
  }
  function periodFieldsHtml(line) {
    if (!line.periodiser) return '';
    return '<div class="bm-periodize bm-span">'
      + '<p class="bm-period-title">Periodisering</p>'
      + selectField(line, 'periodKonto', 'Periodiseringskonto')
      + '<div class="bm-period-grid">'
      + selectField(line, 'periodMonth', 'Startmåned')
      + selectField(line, 'periodYear', 'År')
      + '<div class="form-group"><label class="input-label">Antall perioder</label>'
      + '<input class="input" type="number" min="1" step="1" data-field="periodCount" value="' + (line.periodCount || '') + '" placeholder="F.eks. 12"></div>'
      + '</div></div>';
  }

  function lineHtml(line, isOpen) {
    var shown = LINE_FIELDS.filter(function (f) { return (f.locked || lineFields.on[f.key]) && !f.unavailable; });
    return '<div class="bm-line' + (isOpen ? ' bm-line--open' : '') + '" data-line="' + line.id + '">'
      + '<button type="button" class="bm-line-head" aria-expanded="' + isOpen + '">'
      + '<span class="bm-line-name">' + lineTitle(line) + '</span>'
      + '<span class="bm-line-mva-slot">' + lineMvaHtml(line) + '</span>'
      + '<span class="bm-line-amount">' + nok(line.amount) + '</span>'
      + (isOpen ? I.chevronUp : I.chevronDown)
      + '</button>'
      + '<div class="bm-line-body">'
      + periodToggleHtml(line)
      + lineCellsHtml(line, shown)
      + periodFieldsHtml(line)
      + '<div class="bm-line-actions bm-span">'
      + '<button type="button" class="btn btn-tertiary btn-small" data-action="remove-line">Slett kostnad' + I.delete + '</button>'
      + '</div></div></div>';
  }

  /* Field picker (user screenshot): "Tilbakestill", then "Alltid på"
   * (locked, greyed-out switches) and "Valgfrie" sorted alphabetically. */
  function fieldsMenuHtml() {
    function row(f) {
      var disabled = f.locked || f.unavailable;
      var on = f.unavailable ? false : f.locked ? true : !!lineFields.on[f.key];
      return '<label class="toggle-label bm-fields-row"' + (f.unavailable ? ' title="Ikke tilgjengelig for dette bilaget"' : '') + '>'
        + '<span class="bm-view-name">' + f.label + '</span>'
        + '<input type="checkbox" class="toggle-input" data-lf="' + f.key + '"' + (on ? ' checked' : '') + (disabled ? ' disabled' : '') + '>'
        + '<span class="toggle-track"><span class="toggle-thumb"></span></span></label>';
    }
    var locked = LINE_FIELDS.filter(function (f) { return f.locked; });
    var optional = LINE_FIELDS.filter(function (f) { return !f.locked; })
      .sort(function (x, y) { return x.label.localeCompare(y.label, 'nb'); });
    return '<div class="bm-fields-head"><span class="bm-fields-scope">Gjelder alle kostnader</span>'
      + '<button type="button" class="btn btn-tertiary btn-small" data-action="fields-reset">Tilbakestill</button></div>'
      + '<p class="bm-fields-group">Alltid på</p>' + locked.map(row).join('')
      + '<p class="bm-fields-group bm-fields-group--divider">Valgfrie</p>' + optional.map(row).join('');
  }


  function remainingHtml(v, st) {
    var diff = Math.round((v.belop - sum(st.lines)) * 100) / 100;
    if (!diff) return '';
    return '<div class="alert alert--warning bm-remaining">' + I.info.replace('<svg', '<svg class="alert-icon"')
      + '<p class="alert-message">' + (diff > 0
        ? nok(diff) + ' av fakturabeløpet er ikke fordelt på kostnader.'
        : 'Kostnadene er ' + nok(-diff) + ' høyere enn fakturabeløpet.')
      + '</p></div>';
  }

  function costsHtml(v, st) {
    if (DESIGN) return costsHtmlDesign(v, st);
    var body = '<div class="bm-lines">' + st.lines.map(function (l) { return lineHtml(l, !!st.open[l.id]); }).join('') + '</div>'
      + '<div class="bm-remaining-slot">' + remainingHtml(v, st) + '</div>'
      + '<div class="bm-lines-foot">'
      + '<button type="button" class="btn btn-tertiary btn-small" data-action="add-cost">Ny kostnad' + I.add + '</button>'
      + '</div>';
    var anyOpen = st.lines.some(function (l) { return st.open[l.id]; });
    return '<section class="bm-section bm-section--divided" data-section="costs">'
      + '<div class="bm-section-head"><div class="bm-section-title-group"><h2 class="bm-section-title">Kostnader</h2>'
      // Field picker for all lines (user screenshot): gear next to the heading
      + '<div class="drawer-anchor tooltip-anchor bm-fields">'
      + '<button type="button" class="icon-btn" data-action="fields-menu" aria-label="Legg til/fjern felter" aria-haspopup="dialog" aria-expanded="false">' + I.settings + '</button>'
      + '<span class="tooltip" role="tooltip">Legg til/fjern felter</span>'
      + '<div class="drawer bm-fields-menu" role="dialog" aria-label="Felter på alle kostnader" hidden></div>'
      + '</div></div>'
      + '<div class="bm-section-meta"><span class="bm-cost-total">' + nok(sum(st.lines)) + '</span>'
      + '<button type="button" class="icon-btn" data-action="toggle-all-lines" title="' + (anyOpen ? 'Lukk alle kostnader' : 'Åpne alle kostnader') + '" aria-label="' + (anyOpen ? 'Lukk alle kostnader' : 'Åpne alle kostnader') + '">' + (anyOpen ? I.collapseAll : I.expandAll) + '</button></div></div>'
      + '<div class="bm-section-body">' + body + '</div></section>';
  }

  /* ── DESIGN: Kostnader as one table (user screenshots 2026-11-19) ─────────────
   * Each cost is a group row — Beskrivelse, Kostnadskonto, Mva-kode and the fields
   * picked in "Vis felt" — with its order lines below it. The cost is what gets
   * posted; the order lines are the invoice's own specification of it.
   * Rules:
   *  - Kostnadskonto / Mva-kode / Prosjekt / Avdeling / Lokasjon on the cost set
   *    every order line in it.
   *  - An order line given another Kostnadskonto or Mva-kode moves to the cost with
   *    that coding, or to a new cost (a cost is always one konto + one mva-kode).
   *    The last line in a cost changes the cost itself instead.
   *  - Beløp ekskl. mva is Antall × Enhetspris; the cost's Beløp inkl. mva follows
   *    from its lines, except an amount read from the EHF, which is kept until a
   *    line is changed (the invoice's own rounding).
   * Replaces "Kostnadsoversikt" with collapsible lines and the Ordrelinjer modal. */
  I.calendar = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 22c-.55 0-1.02-.2-1.41-.59A1.93 1.93 0 0 1 3 20V6c0-.55.2-1.02.59-1.41C3.98 4.2 4.45 4 5 4h1V2h2v2h8V2h2v2h1c.55 0 1.02.2 1.41.59.39.39.59.86.59 1.41v14c0 .55-.2 1.02-.59 1.41-.39.39-.86.59-1.41.59H5Zm0-2h14V10H5v10ZM5 8h14V6H5v2Zm3 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm4 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm4 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm-8 4a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm4 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"/></svg>';
  OPTIONS.lokasjon = ['Bodø', 'Narvik', 'Oslo', 'Tromsø'];

  /* Order lines from the EHF for one voucher (placeholder data, user screenshot):
   * [Beskrivelse, Antall, Enhetspris ekskl. mva] */
  var ORDER_SEED = {
    9: { name: 'Strøm og nettleie august 2026', konto: '6340 Lys, varme', mva: '25 %', lines: [
      ['Spotpris august 2026, NO4', 4860, 0.3460],
      ['Påslag', 4860, 0.0490],
      ['Elsertifikater', 4860, 0.0028],
      ['Opprinnelsesgaranti, fornybar strøm', 4860, 0.0110],
      ['Avregning juli 2026, korrigert forbruk', 43, 0.3600],
      ['Fastbeløp strøm', 1, 49],
      ['Fastledd nettleie 25–50 kW, inkl. Enova-avgift', 1, 283.36],
      ['Energiledd dag, hverdager kl. 06–22', 3614, 0.1299],
      ['Energiledd natt og helg', 1246, 0.0799],
      ['Forbruksavgift (elavgift)', 4860, 0.0634],
      ['Fakturagebyr', 1, 28.75]
    ] }
  };
  function orderSeedLines(v) {
    var s = ORDER_SEED[v.id];
    var ln = newLine(v, s.name, v.belop, true, s.konto, s.mva);
    ln.auto.name = false;
    ln.ehf = true;
    ln.ol = s.lines.map(function (l) { return newOl({ name: l[0], konto: s.konto, mva: s.mva, prosjekt: ln.prosjekt, avdeling: ln.avdeling, antall: l[1], pris: l[2] }); });
    return [ln];
  }

  function rateOf(mva) { var m = /(\d+)\s*%/.exec(mva || ''); return m ? Number(m[1]) / 100 : 0; }
  function round4(n) { return Math.round(n * 10000) / 10000; }
  function parseNum(text) {
    var n = parseFloat(String(text).replace(/\s|NOK/g, '').replace(',', '.'));
    return isNaN(n) ? 0 : n;
  }
  function fmtNo(n, min, max) { return Number(n || 0).toLocaleString('nb-NO', { minimumFractionDigits: min, maximumFractionDigits: max }).replace(/\s/g, ' '); }
  function fmtQty(n) { return fmtNo(n, 0, 3); }
  function fmtPris(n) { return fmtNo(n, 2, 4); }
  function fmtKr(n) { return fmtNo(n, 2, 2); }

  function newOl(src) {
    return Object.assign({ id: ++olSeq, name: '', konto: '', mva: '', prosjekt: '', avdeling: '', lokasjon: '', antall: 1, pris: 0 }, src || {});
  }
  // Every cost carries its order lines; one made before this design gets one line
  function ensureOl(v, st) {
    st.lines.forEach(function (l) {
      if (l.ol) return;
      var child = newOl({ name: l.name, konto: l.konto, mva: l.mva, prosjekt: l.prosjekt || '', avdeling: l.avdeling || '', lokasjon: l.lokasjon || '' });
      if (l.amountSet && l.amount) { child.pris = round2(l.amount / (1 + rateOf(l.mva))); l.ehf = true; }
      l.ol = [child];
    });
    // A cost made up of several order lines opens, so the lines are seen
    if (!st.cgInit) {
      st.cgInit = true;
      st.lines.forEach(function (l) { if (st.open[l.id] === undefined) st.open[l.id] = l.ol.length > 1; });
    }
  }
  function cgEks(l) { return round2(l.ol.reduce(function (t, o) { return t + olEks(o); }, 0)); }
  function cgRecalc(l) {
    l.ehf = false;
    l.amount = round2(cgEks(l) * (1 + rateOf(l.mva)));
    l.amountSet = l.ol.some(function (o) { return Number(o.pris); });
    if (l.auto) l.auto.amount = false;
  }
  // The value every order line shares; null when they differ
  function cgCommon(l, k) {
    if (!l.ol.length) return l[k] || '';
    var first = l.ol[0][k] || '';
    return l.ol.every(function (o) { return (o[k] || '') === first; }) ? first : null;
  }
  function cgSync(l) { ['prosjekt', 'avdeling', 'lokasjon'].forEach(function (k) { var c = cgCommon(l, k); l[k] = c === null ? (l.ol[0][k] || '') : c; }); }

  /* "Vis felt" (user screenshot): per viewer, shared by all vouchers */
  var CF_KEY = 'konsern-v2-kostfelt-v1';
  var CF_LIST = [['prosjekt', 'Prosjekt'], ['videre', 'Viderefakturering'], ['avdeling', 'Avdeling'], ['lokasjon', 'Lokasjon'], ['periode', 'Periodisering']];
  var CF_DEFAULT = { prosjekt: true, videre: true, avdeling: false, lokasjon: false, periode: false };
  var costFields = (function () {
    try { var s = JSON.parse(localStorage.getItem(CF_KEY)); if (s && typeof s === 'object') return Object.assign({}, CF_DEFAULT, s); } catch (e) {}
    return Object.assign({}, CF_DEFAULT);
  })();
  function saveCostFields() { try { localStorage.setItem(CF_KEY, JSON.stringify(costFields)); } catch (e) {} }
  // Viderefakturering only shows together with Prosjekt
  function cfOn(k) { return k === 'videre' ? !!(costFields.prosjekt && costFields.videre) : !!costFields[k]; }
  function cgDims() { return ['prosjekt', 'avdeling', 'lokasjon'].filter(cfOn); }

  var DIM_LABEL = { prosjekt: 'Prosjekt', avdeling: 'Avdeling', lokasjon: 'Lokasjon' };
  function dimOptions(k) { return OPTIONS[k].filter(function (o) { return o !== 'Ingen'; }); }

  function cgUi(st) { return st.cgUi || (st.cgUi = { q: '', konto: '', sel: [], filterOpen: false, colsOpen: false, videreEdit: false }); }
  function cgFiltering(ui) { return !!(ui.q || ui.konto); }
  function olMatch(ui, o) { return (!ui.konto || o.konto === ui.konto) && (!ui.q || (o.name || '').toLowerCase().indexOf(ui.q) !== -1); }
  // What the table shows: [{ line, kids }] — while searching, the lines that match
  function cgView(st) {
    var ui = cgUi(st), f = cgFiltering(ui);
    return st.lines.map(function (l) {
      if (!f) return { line: l, kids: l.ol };
      var nameHit = ui.q && (l.name || '').toLowerCase().indexOf(ui.q) !== -1;
      var kids = l.ol.filter(function (o) { return nameHit ? (!ui.konto || o.konto === ui.konto) : olMatch(ui, o); });
      return kids.length ? { line: l, kids: kids } : null;
    }).filter(Boolean);
  }

  function cgSelectHtml(attr, field, val, label, list, opts) {
    opts = opts || {};
    var mixed = val === null, empty = !val;
    var head = mixed ? '<option value="" selected>Flere</option>'
      : opts.clearable ? '<option value=""' + (empty ? ' selected' : '') + '>–</option>'
      : empty ? '<option value="" selected>Velg</option>' : '';
    return '<select class="input ' + (opts.cls || '') + (empty && !mixed ? ' bm-select-empty' : '') + (opts.auto ? ' bm-ct-auto' : '') + '" ' + attr + '="' + field + '" aria-label="' + esc(label) + '"'
      + (opts.disabled ? ' disabled title="' + esc(opts.disabled) + '"' : '') + '>'
      + head + list.map(function (o) { return '<option' + (o === val ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>';
  }
  function tipBtnHtml(attr, icon, label, extra) {
    return '<span class="tooltip-anchor"><button type="button" class="icon-btn" ' + attr + ' aria-label="' + esc(label) + '"' + (extra || '') + '>' + icon + '</button>'
      + '<span class="tooltip" role="tooltip">' + esc(label.replace(/: .*$/, '')) + '</span></span>';
  }
  function moneyCell(attr, key, n, label, dec) {
    return '<span class="bm-ct-money"><span class="bm-ct-cur" aria-hidden="true">NOK</span><input class="input bm-ct-field" type="text" inputmode="decimal" ' + attr + '="' + key + '" value="' + (dec === 4 ? fmtPris(n) : fmtKr(n)) + '" aria-label="' + esc(label) + ', NOK"></span>';
  }

  function cgRowHtml(v, st, l, kids, open, ncols) {
    var ui = cgUi(st), dims = cgDims(), name = l.name || l.konto || 'Ny kostnad';
    var ids = kids.map(function (o) { return o.id; });
    var nSel = ids.filter(function (id) { return ui.sel.indexOf(id) !== -1; }).length;
    var allSel = ids.length && nSel === ids.length;
    var single = l.ol.length === 1;
    var auto = l.auto || {};
    var periodBtn = cfOn('periode') || l.periodiser;
    var proj = cgCommon(l, 'prosjekt');
    var h = '<tbody class="bm-cg' + (open ? ' bm-cg--open' : '') + '" data-cg="' + l.id + '">'
      + '<tr class="bm-cg-row' + (allSel ? ' bm-ct-selected' : '') + '">'
      + '<td class="bm-ct-check"><label class="checkbox-label"><input type="checkbox" class="checkbox-input" data-cg-check' + (allSel ? ' checked' : '') + (nSel && !allSel ? ' data-mixed' : '') + ' aria-label="Velg ordrelinjene i ' + esc(name) + '"><span class="checkbox-box"></span></label></td>'
      + '<td class="bm-ct-name"><div class="bm-cg-name">'
      + '<button type="button" class="icon-btn bm-cg-toggle" data-cg-toggle aria-expanded="' + open + '" aria-label="' + (open ? 'Skjul' : 'Vis') + ' ordrelinjer i ' + esc(name) + '"' + (cgFiltering(ui) ? ' disabled' : '') + '>' + (open ? I.chevronUp : I.chevronDown) + '</button>'
      + '<input class="input" type="text" data-cf="name" value="' + esc(l.name || '') + '" placeholder="Beskrivelse av kostnaden" aria-label="Beskrivelse, kostnad">'
      + '<span class="bm-cg-count" title="' + l.ol.length + (l.ol.length === 1 ? ' ordrelinje' : ' ordrelinjer') + '">' + l.ol.length + '</span></div></td>'
      + '<td>' + cgSelectHtml('data-cf', 'konto', l.konto, 'Kostnadskonto, ' + name, OPTIONS.konto, { auto: auto.konto }) + '</td>'
      + '<td>' + cgSelectHtml('data-cf', 'mva', l.mva, 'Mva-kode, ' + name, OPTIONS.mva, { auto: auto.mva, disabled: !l.konto ? 'Velg kostnadskonto først' : '' }) + '</td>';
    dims.forEach(function (k) {
      h += '<td>' + cgSelectHtml('data-cf', k, cgCommon(l, k), DIM_LABEL[k] + ', ' + name, dimOptions(k), { clearable: true }) + '</td>';
      if (k === 'prosjekt' && cfOn('videre')) {
        h += '<td class="bm-ct-videre-cell">' + (proj
          ? '<label class="checkbox-label"><input type="checkbox" class="checkbox-input" data-cf="fakturerbar"' + (l.fakturerbar ? ' checked' : '') + ' aria-label="Viderefakturer ' + esc(name) + '"><span class="checkbox-box"></span>Ja</label>'
          : '<span class="bm-ct-dash" title="Velg prosjekt for å viderefakturere">–</span>') + '</td>';
      }
    });
    h += '<td></td><td></td>'
      + '<td class="bm-ct-num" data-cg-eks>' + fmtKr(cgEks(l)) + '</td>'
      + '<td class="bm-ct-num bm-ct-inkl">' + (single
        ? moneyCell('data-cf', 'amount', l.amount, 'Beløp inkl. mva, ' + name, 2)
        : '<span data-cg-inkl>' + fmtKr(l.amount) + '</span>') + '</td>'
      + '<td class="bm-ct-act">'
      + (periodBtn ? tipBtnHtml('data-cg-period', I.calendar, (l.periodiser ? 'Fjern periodisering' : 'Periodiser') + ': ' + name, ' aria-pressed="' + !!l.periodiser + '"' + (l.periodiser ? ' data-on' : '')) : '')
      + tipBtnHtml('data-cg-copy', I.copy, 'Kopier kostnad: ' + name)
      + tipBtnHtml('data-cg-del', I.delete, 'Slett kostnad: ' + name)
      + '</td></tr>';
    if (l.periodiser) {
      h += '<tr class="bm-cg-period"><td></td><td colspan="' + (ncols - 2) + '"><div class="bm-cg-period-fields">'
        + '<div class="form-group"><label class="input-label">Periodiseringskonto</label>' + cgSelectHtml('data-cf', 'periodKonto', l.periodKonto, 'Periodiseringskonto', OPTIONS.periodKonto) + '</div>'
        + '<div class="form-group"><label class="input-label">Startmåned</label>' + cgSelectHtml('data-cf', 'periodMonth', l.periodMonth, 'Startmåned', OPTIONS.periodMonth) + '</div>'
        + '<div class="form-group"><label class="input-label">År</label>' + cgSelectHtml('data-cf', 'periodYear', l.periodYear, 'År', OPTIONS.periodYear) + '</div>'
        + '<div class="form-group"><label class="input-label">Antall perioder</label><input class="input" type="number" min="1" step="1" data-cf="periodCount" value="' + (l.periodCount || '') + '" placeholder="F.eks. 12" aria-label="Antall perioder"></div>'
        + '</div></td><td></td></tr>';
    }
    if (open) kids.forEach(function (o, i) { h += olRowHtml(l, o, i, ui, dims); });
    return h + '</tbody>';
  }

  function olRowHtml(l, o, i, ui, dims) {
    var on = ui.sel.indexOf(o.id) !== -1, nr = ', linje ' + (l.ol.indexOf(o) + 1) + (l.name ? ' i ' + l.name : '');
    var h = '<tr class="bm-ol-row' + (on ? ' bm-ct-selected' : '') + '" data-ol="' + o.id + '">'
      + '<td class="bm-ct-check"><label class="checkbox-label"><input type="checkbox" class="checkbox-input" data-ol-check' + (on ? ' checked' : '') + ' aria-label="Velg ' + esc(o.name || 'linje') + '"><span class="checkbox-box"></span></label></td>'
      + '<td class="bm-ct-name"><input class="input bm-ct-field bm-ol-name" type="text" data-of="name" value="' + esc(o.name || '') + '" placeholder="Beskrivelse" aria-label="Beskrivelse' + esc(nr) + '"></td>'
      + '<td>' + cgSelectHtml('data-of', 'konto', o.konto, 'Kostnadskonto' + nr, OPTIONS.konto, { cls: 'bm-ct-field' }) + '</td>'
      + '<td>' + cgSelectHtml('data-of', 'mva', o.mva, 'Mva-kode' + nr, OPTIONS.mva, { cls: 'bm-ct-field' }) + '</td>';
    dims.forEach(function (k) {
      h += '<td>' + cgSelectHtml('data-of', k, o[k] || '', DIM_LABEL[k] + nr, dimOptions(k), { cls: 'bm-ct-field', clearable: true }) + '</td>';
      if (k === 'prosjekt' && cfOn('videre')) h += '<td></td>';
    });
    return h + '<td class="bm-ct-num"><input class="input bm-ct-field" type="text" inputmode="decimal" data-of="antall" value="' + fmtQty(o.antall) + '" aria-label="Antall' + esc(nr) + '"></td>'
      + '<td class="bm-ct-num">' + moneyCell('data-of', 'pris', o.pris, 'Enhetspris' + nr, 4) + '</td>'
      + '<td class="bm-ct-num">' + moneyCell('data-of', 'eks', olEks(o), 'Beløp ekskl. mva' + nr, 2) + '</td>'
      + '<td></td>'
      + '<td class="bm-ct-act">' + tipBtnHtml('data-ol-copy', I.copy, 'Kopier ordrelinje: ' + (o.name || 'linje')) + tipBtnHtml('data-ol-del', I.delete, 'Slett ordrelinje: ' + (o.name || 'linje')) + '</td></tr>';
  }

  function costFieldsMenuHtml() {
    return '<p class="bm-ct-cols-title" id="bmCtColsTitle">Vis felt</p>'
      + '<p class="bm-ct-cols-desc">Prosjekt, avdeling og lokasjon vises også på kostnadene. Viderefakturering vises sammen med prosjekt.</p>'
      + CF_LIST.map(function (f) {
        var off = f[0] === 'videre' && !costFields.prosjekt;
        return '<label class="checkbox-label bm-ct-cols-row"' + (off ? ' title="Slå på Prosjekt først"' : '') + '><input type="checkbox" class="checkbox-input" data-ct-col="' + f[0] + '"' + (cfOn(f[0]) ? ' checked' : '') + (off ? ' disabled' : '') + '><span class="checkbox-box"></span>' + f[1] + '</label>';
      }).join('');
  }

  function videreHtml(st) {
    var ui = cgUi(st), vf = st.videre || (st.videre = { mode: 'all', vedlegg: false });
    var sum = (vf.mode === 'all' ? 'Alle ordrelinjer tas med på prosjekt' : 'Én linje per kostnad tas med på prosjekt') + ' • ' + (vf.vedlegg ? 'Vedlegg inkludert' : 'Vedlegg ikke inkludert');
    var h = '<div class="bm-ct-videre"><h3 class="bm-ct-videre-title">Prosjekt og viderefakturering</h3>';
    if (!ui.videreEdit) {
      return h + '<p class="bm-ct-videre-sum"><span>' + sum + '</span>' + tipBtnHtml('data-ct-videre-edit', I.edit, 'Endre prosjekt og viderefakturering') + '</p></div>';
    }
    return h + '<fieldset class="bm-ct-videre-form"><legend class="input-label">Ordrelinjer på prosjektet</legend>'
      + '<label class="radio-label"><input type="radio" class="radio-input" name="bmCtVidere" value="all"' + (vf.mode === 'all' ? ' checked' : '') + '><span class="radio-circle"></span>Ta med alle ordrelinjer</label>'
      + '<label class="radio-label"><input type="radio" class="radio-input" name="bmCtVidere" value="sum"' + (vf.mode === 'sum' ? ' checked' : '') + '><span class="radio-circle"></span>Ta med én linje per kostnad</label>'
      + '<label class="checkbox-label"><input type="checkbox" class="checkbox-input" data-ct-vedlegg' + (vf.vedlegg ? ' checked' : '') + '><span class="checkbox-box"></span>Legg ved fakturaen når kostnaden viderefaktureres</label>'
      + '<div class="bm-ct-videre-actions"><button type="button" class="btn btn-primary btn-small" data-ct-videre-save>Ferdig</button><button type="button" class="btn btn-tertiary btn-small" data-ct-videre-cancel>Avbryt</button></div>'
      + '</fieldset></div>';
  }

  function costsHtmlDesign(v, st) {
    ensureOl(v, st);
    var ui = cgUi(st), dims = cgDims(), view = cgView(st), filtering = cgFiltering(ui);
    // Selection only keeps lines that still exist
    var allIds = [];
    st.lines.forEach(function (l) { l.ol.forEach(function (o) { allIds.push(o.id); }); });
    ui.sel = ui.sel.filter(function (id) { return allIds.indexOf(id) !== -1; });
    var shownIds = [];
    view.forEach(function (g) { g.kids.forEach(function (o) { shownIds.push(o.id); }); });
    var nShownSel = shownIds.filter(function (id) { return ui.sel.indexOf(id) !== -1; }).length;
    var anyOpen = st.lines.some(function (l) { return st.open[l.id]; });
    var ncols = 3 + dims.length + (cfOn('videre') ? 1 : 0) + 5 + 1;   // check, name, konto, mva, dims, (videre), antall, pris, eks, inkl, act
    var kontoUsed = uniq(st.lines.reduce(function (a, l) { return a.concat(l.ol.map(function (o) { return o.konto; })); }, [])).sort();
    var batch = ui.sel.length > 0;

    var head = '<tr><th class="bm-ct-check"><label class="checkbox-label"><input type="checkbox" class="checkbox-input" data-ct-all' + (shownIds.length && nShownSel === shownIds.length ? ' checked' : '') + (nShownSel && nShownSel < shownIds.length ? ' data-mixed' : '') + ' aria-label="Velg alle ordrelinjer"><span class="checkbox-box"></span></label></th>'
      + '<th class="bm-ct-name"><span class="bm-ct-th-name">'
      + '<button type="button" class="icon-btn bm-cg-toggle" data-action="toggle-all-lines" aria-label="' + (anyOpen ? 'Skjul alle ordrelinjer' : 'Vis alle ordrelinjer') + '" title="' + (anyOpen ? 'Skjul alle ordrelinjer' : 'Vis alle ordrelinjer') + '"' + (filtering ? ' disabled' : '') + '>' + (anyOpen ? I.collapseAll : I.expandAll) + '</button>Beskrivelse</span></th>'
      + '<th class="bm-ct-konto">Kostnadskonto</th><th class="bm-ct-mva">Mva-kode</th>';
    dims.forEach(function (k) {
      head += '<th class="bm-ct-dim">' + DIM_LABEL[k] + '</th>';
      if (k === 'prosjekt' && cfOn('videre')) head += '<th class="bm-ct-vid">Viderefakturer</th>';
    });
    head += '<th class="bm-ct-num bm-ct-antall">Antall</th><th class="bm-ct-num bm-ct-pris">Enhetspris</th><th class="bm-ct-num bm-ct-sum">Beløp ekskl. mva</th><th class="bm-ct-num bm-ct-sum">Beløp inkl. mva</th><th class="bm-ct-act"><span class="sr-only">Handlinger</span></th></tr>';

    var body = view.map(function (g) { return cgRowHtml(v, st, g.line, g.kids, filtering || !!st.open[g.line.id], ncols); }).join('');
    if (!view.length) {
      body = '<tbody><tr><td colspan="' + ncols + '" class="bm-ct-empty">'
        + (filtering
          ? '<p class="bm-ct-empty-title">Ingen treff</p><p>Ingen ordrelinjer passer søket eller filteret.</p><button type="button" class="btn btn-secondary btn-small" data-ct-reset>Tilbakestill</button>'
          : '<p class="bm-ct-empty-title">Ingen kostnader ennå</p><p>Legg til en ordrelinje for å kontere fakturaen.</p>')
        + '</td></tr></tbody>';
    }

    // Table width: the set columns + room for Beskrivelse (CT_W matches bilag.css)
    var CT_W = { check: 48, konto: 176, mva: 96, dim: 160, vid: 120, antall: 88, pris: 128, sum: 128, act: 120, name: 260 };
    var minW = CT_W.check + CT_W.name + CT_W.konto + CT_W.mva + dims.length * CT_W.dim + (cfOn('videre') ? CT_W.vid : 0) + CT_W.antall + CT_W.pris + 2 * CT_W.sum + CT_W.act;
    return '<section class="bm-section bm-section--divided bm-ct-section" data-section="costs">'
      + '<div class="bm-section-head"><h2 class="bm-section-title">Kostnader</h2></div>'
      + '<div class="bm-ct-wrap">'
      + '<div class="bm-ct-tools"' + (batch ? ' hidden' : '') + '>'
      + '<div class="drawer-anchor bm-ct-filter-anchor"><button type="button" class="btn btn-secondary" data-ct-filter aria-haspopup="dialog" aria-expanded="' + !!ui.filterOpen + '">Filter'
      + (ui.konto ? '<span class="bm-filter-badge">1</span>' : '') + I.filter + '</button>'
      + '<div class="drawer bm-ct-filter" role="dialog" aria-label="Filter"' + (ui.filterOpen ? '' : ' hidden') + '><div class="form-group"><label class="input-label" for="bmCtKonto">Kostnadskonto</label>'
      + '<select class="input" id="bmCtKonto" data-ct-konto><option value="">Alle</option>' + kontoUsed.map(function (k) { return '<option' + (k === ui.konto ? ' selected' : '') + '>' + esc(k) + '</option>'; }).join('') + '</select></div></div></div>'
      + '<div class="input-search-wrap"><input class="input" type="search" placeholder="Søk" data-ct-search value="' + esc(ui.qRaw || '') + '" aria-label="Søk i ordrelinjer"><span class="input-search-icon">' + I.search + '</span></div>'
      + '<div class="drawer-anchor bm-ct-cols-anchor">' + tipBtnHtml('data-ct-cols', I.settings, 'Vis felt', ' aria-haspopup="dialog" aria-expanded="' + !!ui.colsOpen + '"')
      + '<div class="drawer bm-ct-cols" role="dialog" aria-labelledby="bmCtColsTitle"' + (ui.colsOpen ? '' : ' hidden') + '>' + costFieldsMenuHtml() + '</div></div>'
      + '</div>'
      + '<div class="bm-ct-batch"' + (batch ? '' : ' hidden') + '>'
      + '<span class="bm-ct-batch-n" aria-live="polite">' + ui.sel.length + ' valgt</span>'
      + '<select class="input" data-ct-batch="konto" aria-label="Sett kostnadskonto på valgte"><option value="">Sett kostnadskonto</option>' + OPTIONS.konto.map(function (k) { return '<option>' + esc(k) + '</option>'; }).join('') + '</select>'
      + '<select class="input" data-ct-batch="mva" aria-label="Sett mva-kode på valgte"><option value="">Sett mva-kode</option>' + OPTIONS.mva.map(function (k) { return '<option>' + esc(k) + '</option>'; }).join('') + '</select>'
      + '<button type="button" class="btn btn-secondary" data-ct-batch-del>Slett' + I.delete + '</button>'
      + '<button type="button" class="btn btn-tertiary" data-ct-batch-clear>Avbryt</button>'
      + '</div>'
      + '<div class="bm-ct-scroll"><table class="tx-table bm-ct" style="min-width:' + minW + 'px"><thead>' + head + '</thead>' + body + '</table></div>'
      + '<div class="bm-remaining-slot">' + remainingHtml(v, st) + '</div>'
      + '<div class="bm-ct-foot"><button type="button" class="btn btn-secondary btn-small" data-action="add-cost">Ny ordrelinje' + I.add + '</button>'
      + '<div class="bm-cost-sums">' + costSumsHtml(st) + '</div></div>'
      + '</div>'
      + (cfOn('videre') ? videreHtml(st) : '')
      + '</section>';
  }

  /* Interactions for the cost table. ctx() gives { v, st }; rerender() redraws the
   * section (and tells the list); refreshTotals() updates sums + the difference. */
  function bindCostTable(root, ctx, rerender, refreshTotals) {
    function sec() { return root.querySelector('[data-section="costs"]'); }
    function inTable(el) { return el && el.closest && el.closest('.bm-ct-section'); }
    function grpOf(el) {
      var b = el.closest('[data-cg]');
      if (!b) return null;
      var c = ctx(), id = Number(b.dataset.cg);
      var line = c.st.lines.filter(function (l) { return l.id === id; })[0];
      return line ? { box: b, v: c.v, st: c.st, line: line } : null;
    }
    function olOf(el, g) {
      var tr = el.closest('[data-ol]');
      if (!tr || !g) return null;
      var id = Number(tr.dataset.ol);
      return g.line.ol.filter(function (o) { return o.id === id; })[0] || null;
    }
    function keyFor(el) {
      if (!inTable(el)) return null;
      var d = el.dataset, b;
      if (d.cf && (b = el.closest('[data-cg]'))) return '[data-cg="' + b.dataset.cg + '"] [data-cf="' + d.cf + '"]';
      if (d.of && (b = el.closest('[data-ol]'))) return '[data-ol="' + b.dataset.ol + '"] [data-of="' + d.of + '"]';
      var attrs = ['data-ol-check', 'data-ol-copy', 'data-ol-del'];
      for (var i = 0; i < attrs.length; i++) if (el.hasAttribute(attrs[i]) && (b = el.closest('[data-ol]'))) return '[data-ol="' + b.dataset.ol + '"] [' + attrs[i] + ']';
      attrs = ['data-cg-check', 'data-cg-toggle', 'data-cg-period', 'data-cg-copy', 'data-cg-del'];
      for (i = 0; i < attrs.length; i++) if (el.hasAttribute(attrs[i]) && (b = el.closest('[data-cg]'))) return '[data-cg="' + b.dataset.cg + '"] [' + attrs[i] + ']';
      if (d.ctCol) return '[data-ct-col="' + d.ctCol + '"]';
      if (d.ctBatch) return '[data-ct-batch="' + d.ctBatch + '"]';
      attrs = ['data-ct-all', 'data-ct-search', 'data-ct-filter', 'data-ct-konto', 'data-ct-cols', 'data-ct-videre-edit', 'data-ct-vedlegg'];
      for (i = 0; i < attrs.length; i++) if (el.hasAttribute(attrs[i])) return '[' + attrs[i] + ']';
      if (d.action) return '.bm-ct-section [data-action="' + d.action + '"]';
      return null;
    }
    function redraw(focusSel) {
      var key = focusSel || keyFor(document.activeElement);
      var sc = root.querySelector('.bm-ct-scroll'), left = sc ? sc.scrollLeft : 0;
      var pane = root.closest('.bm-detail') || root, top = pane.scrollTop;
      rerender();
      var sc2 = root.querySelector('.bm-ct-scroll');
      if (sc2) sc2.scrollLeft = left;
      pane.scrollTop = top;
      root.querySelectorAll('.bm-ct-section input[data-mixed]').forEach(function (i) { i.indeterminate = true; });
      var el = key && root.querySelector(key);
      if (el) el.focus({ preventScroll: true });
    }
    function snapshot(st) { return st.lines.map(function (l) { return Object.assign({}, l, { ol: l.ol.slice() }); }); }
    function restore(owner, snap) {
      var st = detailState(owner);
      st.lines.splice.apply(st.lines, [0, st.lines.length].concat(snap));
      if (ctx().v === owner) redraw();
    }
    // A cost with no lines left goes too
    function dropEmpty(st) {
      for (var i = st.lines.length - 1; i >= 0; i--) if (!st.lines[i].ol.length) st.lines.splice(i, 1);
    }
    /* An order line coded differently from its cost moves to the cost with that
     * coding, or to a new cost right after this one. The only line of a cost
     * changes the cost instead. Returns the cost the line ends up in. */
    function place(st, line, o) {
      if (o.konto === line.konto && o.mva === line.mva) { cgRecalc(line); return line; }
      if (line.ol.length === 1) {
        if (line.auto) { if (o.konto !== line.konto) line.auto.konto = false; if (o.mva !== line.mva) line.auto.mva = false; }
        line.konto = o.konto; line.mva = o.mva; cgRecalc(line); return line;
      }
      line.ol.splice(line.ol.indexOf(o), 1);
      var to = st.lines.filter(function (l) { return l !== line && l.konto === o.konto && l.mva === o.mva; })[0];
      place.created = !to;
      if (!to) {
        to = newLine(ctx().v, '', 0, false);
        to.name = o.name; to.konto = o.konto; to.mva = o.mva; to.ol = [];
        st.lines.splice(st.lines.indexOf(line) + 1, 0, to);
      }
      to.ol.push(o);
      st.open[to.id] = true;
      cgRecalc(to); cgSync(to);
      cgRecalc(line); cgSync(line);
      return to;
    }
    // Live: the cells that follow from Antall / Enhetspris / Beløp
    function liveTotals(g, o, except) {
      cgRecalc(g.line);
      if (o) {
        var tr = g.box.querySelector('[data-ol="' + o.id + '"]');
        if (tr) {
          var eks = tr.querySelector('[data-of="eks"]'), pr = tr.querySelector('[data-of="pris"]');
          if (eks && except !== 'eks') eks.value = fmtKr(olEks(o));
          if (pr && except !== 'pris') pr.value = fmtPris(o.pris);
        }
      }
      var ge = g.box.querySelector('[data-cg-eks]'); if (ge) ge.textContent = fmtKr(cgEks(g.line));
      var gi = g.box.querySelector('[data-cg-inkl]'); if (gi) gi.textContent = fmtKr(g.line.amount);
      var ga = g.box.querySelector('[data-cf="amount"]'); if (ga && except !== 'amount') ga.value = fmtKr(g.line.amount);
      refreshTotals();
    }
    function setDrawer(which, open) {
      var ui = cgUi(ctx().st), s = sec();
      ui[which] = open;
      var d = s && s.querySelector(which === 'filterOpen' ? '.bm-ct-filter' : '.bm-ct-cols');
      var b = s && s.querySelector(which === 'filterOpen' ? '[data-ct-filter]' : '[data-ct-cols]');
      if (d) d.hidden = !open;
      if (b) b.setAttribute('aria-expanded', String(open));
    }
    document.addEventListener('click', function (e) {
      if (!root.contains(e.target) && !document.contains(e.target)) return;
      var c = ctx && root.querySelector('.bm-ct-section');
      if (!c) return;
      if (!e.target.closest('.bm-ct-filter-anchor') && !c.querySelector('.bm-ct-filter').hidden) setDrawer('filterOpen', false);
      if (!e.target.closest('.bm-ct-cols-anchor') && !c.querySelector('.bm-ct-cols').hidden) setDrawer('colsOpen', false);
    });

    root.addEventListener('click', function (e) {
      var t = e.target;
      if (!inTable(t)) return;
      var c = ctx(), st = c.st, ui = cgUi(st), g, o, el;
      if (t.closest('[data-action="toggle-all-lines"]')) {
        e.stopImmediatePropagation();
        var anyOpen = st.lines.some(function (l) { return st.open[l.id]; });
        st.lines.forEach(function (l) { st.open[l.id] = !anyOpen; });
        redraw();
        return;
      }
      if (t.closest('[data-action="add-cost"]')) {
        e.stopImmediatePropagation();   // the older "Ny kostnad" handler stays out of it
        var nl = newLine(c.v, '', 0, false);
        var first = newOl();
        nl.ol = [first];
        st.lines.push(nl);
        st.open[nl.id] = true;
        ui.q = ''; ui.qRaw = ''; ui.konto = '';
        redraw('[data-ol="' + first.id + '"] [data-of="name"]');
        return;
      }
      if ((el = t.closest('[data-ct-filter]'))) { setDrawer('filterOpen', !ui.filterOpen); if (ui.filterOpen) sec().querySelector('[data-ct-konto]').focus(); return; }
      if ((el = t.closest('[data-ct-cols]'))) { setDrawer('colsOpen', !ui.colsOpen); if (ui.colsOpen) { var f1 = sec().querySelector('[data-ct-col]'); if (f1) f1.focus(); } return; }
      if (t.closest('[data-ct-reset]')) { ui.q = ''; ui.qRaw = ''; ui.konto = ''; redraw('[data-ct-search]'); return; }
      if (t.closest('[data-ct-batch-clear]')) { ui.sel = []; redraw('[data-ct-all]'); return; }
      if (t.closest('[data-ct-batch-del]')) {
        var ids = ui.sel.slice(), snap = snapshot(st), owner = c.v;
        st.lines.forEach(function (l) { l.ol = l.ol.filter(function (x) { return ids.indexOf(x.id) === -1; }); if (l.ol.length) { cgRecalc(l); cgSync(l); } });
        dropEmpty(st);
        ui.sel = [];
        redraw('[data-ct-all]');
        notify(ids.length === 1 ? 'Ordrelinjen er slettet' : ids.length + ' ordrelinjer er slettet', { undo: function () { restore(owner, snap); } });
        return;
      }
      if (t.closest('[data-ct-videre-edit]')) { ui.videreEdit = true; redraw('[name="bmCtVidere"]:checked'); return; }
      if (t.closest('[data-ct-videre-cancel]')) { ui.videreEdit = false; redraw('[data-ct-videre-edit]'); return; }
      if (t.closest('[data-ct-videre-save]')) {
        var s = sec(), r = s.querySelector('[name="bmCtVidere"]:checked');
        st.videre = { mode: r ? r.value : 'all', vedlegg: s.querySelector('[data-ct-vedlegg]').checked };
        ui.videreEdit = false;
        redraw('[data-ct-videre-edit]');
        return;
      }
      g = grpOf(t);
      if (!g) return;
      if (t.closest('[data-cg-toggle]')) { st.open[g.line.id] = !st.open[g.line.id]; redraw(); return; }
      if (t.closest('[data-cg-period]')) {
        g.line.periodiser = !g.line.periodiser;
        redraw(g.line.periodiser ? '[data-cg="' + g.line.id + '"] [data-cf="periodKonto"]' : null);
        return;
      }
      if (t.closest('[data-cg-copy]')) {
        var cp = Object.assign({}, g.line, { id: ++lineSeq, auto: {} });
        cp.ol = g.line.ol.map(function (x) { return Object.assign({}, x, { id: ++olSeq }); });
        st.lines.splice(st.lines.indexOf(g.line) + 1, 0, cp);
        st.open[cp.id] = st.open[g.line.id];
        redraw('[data-cg="' + cp.id + '"] [data-cf="name"]');
        var ni = root.querySelector('[data-cg="' + cp.id + '"] [data-cf="name"]'); if (ni) ni.select();
        return;
      }
      if (t.closest('[data-cg-del]')) {
        var snap2 = snapshot(st), owner2 = c.v, i = st.lines.indexOf(g.line), gone = g.line;
        st.lines.splice(i, 1);
        var next = st.lines[i] || st.lines[i - 1];
        redraw(next ? '[data-cg="' + next.id + '"] [data-cg-del]' : '[data-action="add-cost"]');
        notify('Kostnaden er slettet', { body: esc(gone.name || gone.konto || 'Ny kostnad') + ' · ' + nok(gone.amount), undo: function () { restore(owner2, snap2); } });
        return;
      }
      o = olOf(t, g);
      if (!o) return;
      if (t.closest('[data-ol-copy]')) {
        var co = Object.assign({}, o, { id: ++olSeq });
        g.line.ol.splice(g.line.ol.indexOf(o) + 1, 0, co);
        cgRecalc(g.line);
        redraw('[data-ol="' + co.id + '"] [data-of="name"]');
        return;
      }
      if (t.closest('[data-ol-del]')) {
        var snap3 = snapshot(st), owner3 = c.v, j = g.line.ol.indexOf(o);
        g.line.ol.splice(j, 1);
        var nxt = g.line.ol[j] || g.line.ol[j - 1];
        if (g.line.ol.length) { cgRecalc(g.line); cgSync(g.line); } else dropEmpty(st);
        redraw(nxt ? '[data-ol="' + nxt.id + '"] [data-ol-del]' : '[data-action="add-cost"]');
        notify('Ordrelinjen er slettet', { body: esc(o.name || 'Ordrelinje') + ' · ' + nok(olEks(o)) + ' ekskl. mva', undo: function () { restore(owner3, snap3); } });
      }
    });

    root.addEventListener('input', function (e) {
      var t = e.target;
      if (!inTable(t)) return;
      var c = ctx(), ui = cgUi(c.st);
      if (t.matches('[data-ct-search]')) {
        ui.qRaw = t.value; ui.q = t.value.trim().toLowerCase();
        var pos = t.selectionStart;
        redraw('[data-ct-search]');
        var s2 = root.querySelector('[data-ct-search]'); if (s2) s2.setSelectionRange(pos, pos);
        return;
      }
      var g = grpOf(t);
      if (!g) return;
      var cf = t.dataset.cf, of = t.dataset.of;
      if (cf === 'name') { g.line.name = t.value; if (g.line.auto) g.line.auto.name = false; return; }
      if (cf === 'periodCount') { g.line.periodCount = t.value; return; }
      if (cf === 'amount') {
        var inkl = round2(parseNum(t.value)), only = g.line.ol[0];
        only.pris = round4(inkl / (1 + rateOf(g.line.mva)) / (Number(only.antall) || 1));
        g.line.amount = inkl; g.line.amountSet = t.value.trim() !== '';
        var tr = g.box.querySelector('[data-ol="' + only.id + '"]');
        if (tr) { tr.querySelector('[data-of="pris"]').value = fmtPris(only.pris); tr.querySelector('[data-of="eks"]').value = fmtKr(olEks(only)); }
        var ge = g.box.querySelector('[data-cg-eks]'); if (ge) ge.textContent = fmtKr(cgEks(g.line));
        g.line.ehf = true;   // the amount as typed (incl. its rounding) stands
        if (g.line.auto) g.line.auto.amount = false;
        refreshTotals();
        return;
      }
      var o = olOf(t, g);
      if (!o) return;
      if (of === 'name') { o.name = t.value; return; }
      if (of === 'antall') { o.antall = parseNum(t.value); liveTotals(g, o, 'antall'); return; }
      if (of === 'pris') { o.pris = round4(parseNum(t.value)); liveTotals(g, o, 'pris'); return; }
      if (of === 'eks') { var ek = parseNum(t.value); o.pris = round4(ek / (Number(o.antall) || 1)); liveTotals(g, o, 'eks'); return; }
    });

    root.addEventListener('change', function (e) {
      var t = e.target;
      if (!inTable(t)) return;
      var c = ctx(), st = c.st, ui = cgUi(st);
      if (t.matches('[data-ct-konto]')) { ui.konto = t.value; redraw(); return; }
      if (t.dataset.ctCol) {
        costFields[t.dataset.ctCol] = t.checked;
        saveCostFields();
        ui.colsOpen = true;
        redraw();
        return;
      }
      if (t.dataset.ctBatch) {
        var key = t.dataset.ctBatch, val = t.value;
        if (!val) return;
        var picked = [];
        st.lines.forEach(function (l) { l.ol.forEach(function (o) { if (ui.sel.indexOf(o.id) !== -1) picked.push({ line: l, o: o }); }); });
        picked.forEach(function (p) {
          var home = st.lines.filter(function (l) { return l.ol.indexOf(p.o) !== -1; })[0];
          p.o[key] = val;
          if (home) place(st, home, p.o);
        });
        dropEmpty(st);
        redraw('[data-ct-batch="' + key + '"]');
        notify(picked.length === 1 ? '1 ordrelinje er endret' : picked.length + ' ordrelinjer er endret', { body: (key === 'konto' ? 'Kostnadskonto: ' : 'Mva-kode: ') + esc(val) });
        return;
      }
      if (t.matches('[data-ct-all]')) {
        var shown = [];
        cgView(st).forEach(function (gv) { gv.kids.forEach(function (o) { shown.push(o.id); }); });
        var some = shown.some(function (id) { return ui.sel.indexOf(id) !== -1; });
        ui.sel = some ? ui.sel.filter(function (id) { return shown.indexOf(id) === -1; }) : ui.sel.concat(shown);
        redraw('[data-ct-all]');
        return;
      }
      if (t.name === 'bmCtVidere' || t.matches('[data-ct-vedlegg]')) return;
      var g = grpOf(t);
      if (!g) return;
      var l = g.line;
      if (t.matches('[data-cg-check]')) {
        var mine = (cgView(st).filter(function (gv) { return gv.line === l; })[0] || { kids: [] }).kids.map(function (o) { return o.id; });
        var any = mine.some(function (id) { return ui.sel.indexOf(id) !== -1; });
        ui.sel = any ? ui.sel.filter(function (id) { return mine.indexOf(id) === -1; }) : ui.sel.concat(mine);
        redraw();
        return;
      }
      var cf = t.dataset.cf;
      if (cf) {
        if (cf === 'name' || cf === 'periodCount') return;
        if (cf === 'amount') { t.value = fmtKr(l.amount); return; }
        if (cf === 'fakturerbar') { l.fakturerbar = t.checked; return; }
        if (cf === 'konto' || cf === 'mva') {
          l[cf] = t.value;
          if (l.auto) l.auto[cf] = false;
          l.ol.forEach(function (o) { o[cf] = t.value; });
          cgRecalc(l);
          redraw();
          root.dispatchEvent(new CustomEvent('voucherchange', { bubbles: true, detail: { what: 'accounts' } }));
          return;
        }
        if (cf === 'prosjekt' || cf === 'avdeling' || cf === 'lokasjon') {
          if (!t.value && cgCommon(l, cf) === null) { redraw(); return; }   // "Flere" kept as it is
          l[cf] = t.value;
          l.ol.forEach(function (o) { o[cf] = t.value; });
          if (cf === 'prosjekt' && !t.value) l.fakturerbar = false;
          redraw();
          return;
        }
        l[cf] = t.value;   // periodisering selects
        redraw();
        return;
      }
      var o = olOf(t, g), of = t.dataset.of;
      if (!o || !of) return;
      if (t.matches('[data-ol-check]')) return;
      if (of === 'name') return;
      // Already counted while typing; only tidy the number (no redraw, so a click on
      // the next field still lands)
      if (of === 'antall') { t.value = fmtQty(o.antall); return; }
      if (of === 'pris') { t.value = fmtPris(o.pris); return; }
      if (of === 'eks') { t.value = fmtKr(olEks(o)); return; }
      if (of === 'konto' || of === 'mva') {
        o[of] = t.value;
        var to = place(st, l, o);
        redraw(to !== l
          ? '[data-ol="' + o.id + '"] [data-of="' + of + '"]'
          : null);
        if (to !== l) notify(place.created ? 'Ordrelinjen er en egen kostnad' : 'Ordrelinjen er flyttet', {
          body: place.created
            ? esc(o.name || 'Ordrelinjen') + ' har en annen ' + (of === 'konto' ? 'kostnadskonto' : 'mva-kode') + ' enn resten av «' + esc(l.name || l.konto) + '».'
            : esc(o.name || 'Ordrelinjen') + ' ligger nå under «' + esc(to.name || to.konto) + '», som har samme konto og mva-kode.'
        });
        root.dispatchEvent(new CustomEvent('voucherchange', { bubbles: true, detail: { what: 'accounts' } }));
        return;
      }
      if (of === 'prosjekt' || of === 'avdeling' || of === 'lokasjon') {
        o[of] = t.value;
        cgSync(l);
        if (of === 'prosjekt' && cgCommon(l, 'prosjekt') === '') l.fakturerbar = false;
        redraw();
      }
    });
    // Row checkboxes: change fires before the row is redrawn
    root.addEventListener('change', function (e) {
      var t = e.target;
      if (!inTable(t) || !t.matches('[data-ol-check]')) return;
      var g = grpOf(t), o = olOf(t, g), ui = cgUi(ctx().st);
      if (!o) return;
      ui.sel = t.checked ? ui.sel.concat([o.id]) : ui.sel.filter(function (id) { return id !== o.id; });
      redraw();
    });

    root.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !inTable(e.target)) return;
      var ui = cgUi(ctx().st);
      if (ui.filterOpen) { setDrawer('filterOpen', false); sec().querySelector('[data-ct-filter]').focus(); e.stopPropagation(); e.preventDefault(); return; }
      if (ui.colsOpen) { setDrawer('colsOpen', false); sec().querySelector('[data-ct-cols]').focus(); e.stopPropagation(); e.preventDefault(); return; }
      if (e.target.matches('[data-ct-search]') && e.target.value) { ui.q = ''; ui.qRaw = ''; redraw('[data-ct-search]'); e.stopPropagation(); e.preventDefault(); }
    });
  }

  // Eks. mva / mva / inkl. mva over all cost lines (mva rate from each line's code)
  function costSumsHtml(st) {
    var rate = function (l) { var m = /(\d+)\s*%/.exec(l.mva || ''); return m ? Number(m[1]) / 100 : 0; };
    var inkl = sum(st.lines);
    // DESIGN: ekskl. mva from the order lines (Antall × Enhetspris)
    var eks = Math.round(st.lines.reduce(function (t, l) { return t + (l.ol ? cgEks(l) : l.amount / (1 + rate(l))); }, 0) * 100) / 100;
    var mva = Math.round((inkl - eks) * 100) / 100;
    function total(label, val) {
      return '<div class="bm-cost-sum"><span class="bm-cost-sum-label">' + label + '</span><span class="bm-cost-sum-value">' + amountInput(val) + '</span></div>';
    }
    return total('Beløp ekskl. mva', eks) + total('Mva-beløp', mva) + total('Beløp inkl. mva', inkl);
  }

  /* DESIGN: "Vis ordrelinjer" (user screenshot) — the invoice's own lines from
   * the EHF / scan in a wide modal. Each line can be edited in place (click a row),
   * copied or deleted; searching and a Regnskapskonto filter narrow the list.
   * "Ferdig" turns the lines into cost lines: one per Regnskapskonto + Mva-kode,
   * with the amount incl. mva — previewed live as "Gir N kostnader". */
  var OL_MVA = [
    { code: '1',  rate: 25, text: '1: (25%) Fradrag inngående avgift, alminnelig sats' },
    { code: '11', rate: 15, text: '11: (15%) Fradrag inngående avgift, middels sats' },
    { code: '13', rate: 12, text: '13: (12%) Fradrag inngående avgift, lav sats' },
    { code: '0',  rate: 0,  text: '0: (0%) Ingen avgiftsbehandling' }
  ];
  function olMva(code) { return OL_MVA.filter(function (m) { return m.code === code; })[0] || OL_MVA[0]; }
  function olFromPct(pct) { var n = parseInt(pct, 10); var m = OL_MVA.filter(function (x) { return x.rate === n; })[0]; return (m || OL_MVA[0]).code; }
  var olSeq = 0;
  function invoiceOrderLines(v, st) {
    st = st || detailState(v);
    if (!st.orderLines) {
      var src = seedLines(v);
      if (!src.length) src = [[v.beskrivelse || 'Faktura', v.belop]];
      st.orderLines = src.map(function (l) {
        var code = olFromPct(l[3] || v.mva || '25 %'), rate = olMva(code).rate / 100;
        return { id: ++olSeq, name: l[0], konto: l[2] || v.kostnadskonto || OPTIONS.konto[0], mva: code, antall: 1, pris: Math.round(l[1] / (1 + rate) * 100) / 100 };
      });
    }
    return st.orderLines;
  }
  function olEks(l) { return Math.round(l.antall * l.pris * 100) / 100; }
  function olGroups(lines) {
    var groups = [];
    lines.forEach(function (l) {
      var g = groups.filter(function (x) { return x.konto === l.konto && x.mva === l.mva; })[0];
      if (!g) { g = { konto: l.konto, mva: l.mva, eks: 0 }; groups.push(g); }
      g.eks += olEks(l);
    });
    groups.forEach(function (g) { g.inkl = Math.round(g.eks * (1 + olMva(g.mva).rate / 100) * 100) / 100; });
    return groups;
  }
  /* Atlas KB review (user request): editing table rows = hover/focus reveals every
   * editable field in the row, no click-to-edit, footprint reserved; Esc restores
   * the row. Modal: close / Esc / backdrop keep the draft, Avbryt discards it,
   * Ferdig commits + Notification. Table: select-all with indeterminate and a
   * batch bar in place of the filter row, Atlas tooltips (no native title),
   * single-currency values without "NOK", a summary footer with its scope,
   * a No results empty state, Angre on delete. */
  function openOrderLines(v, st, onDone, returnFocus) {
    var old = document.getElementById('bmOrderLines');
    if (old) old.remove();
    // A dismissed draft comes back; otherwise start from the saved lines
    var lines = (st.olDraft || invoiceOrderLines(v, st)).map(function (l) { return Object.assign({}, l); });
    var query = '', kontoFilter = '', checked = [], rowSnap = null;
    var m = document.createElement('div');
    m.className = 'modal-backdrop'; m.id = 'bmOrderLines';
    // Visible tooltip says the action; the accessible name adds which line (table.md § Accessibility)
    function tipBtn(attr, icon, label, row) {
      return '<span class="tooltip-anchor"><button type="button" class="icon-btn" ' + attr + ' aria-label="' + label + (row ? ': ' + esc(row) : '') + '">' + icon + '</button><span class="tooltip" role="tooltip">' + label + '</span></span>';
    }
    m.innerHTML = '<div class="modal bm-order-modal" role="dialog" aria-modal="true" aria-labelledby="bmOrderTitle" aria-describedby="bmOrderSub">'
      + '<div class="modal-header"><p class="modal-title" id="bmOrderTitle">Ordrelinjer</p>'
      + '<p class="modal-subtitle" id="bmOrderSub">' + esc(v.leverandor || '') + (v.fakturanummer ? ' · faktura ' + esc(v.fakturanummer) : '') + '</p></div>'
      // Close: upper right, accessible name Lukk, no tooltip (modal.md § Modal anatomy)
      + '<span class="bm-order-close"><button class="modal-close icon-btn" type="button" aria-label="Lukk" data-ol-close>' + I.close + '</button></span>'
      + '<div class="bm-order-body"><div class="table-container bm-order-tc">'
      + '<div class="table-toolbar bm-order-tools" data-ol-tools>'
      + '<div class="drawer-anchor"><button class="btn btn-secondary" type="button" data-ol-filter aria-expanded="false">Filter<span class="bm-filter-badge" data-ol-badge hidden>1</span>' + I.filter + '</button>'
      + '<div class="drawer bm-order-filter" hidden><div class="form-group"><label class="input-label" for="bmOlKonto">Kostnadskonto</label>'
      + '<select class="input" id="bmOlKonto" data-ol-konto><option value="">Alle</option>' + OPTIONS.konto.map(function (k) { return '<option>' + esc(k) + '</option>'; }).join('') + '</select></div></div></div>'
      + '<div class="input-search-wrap"><input class="input" type="search" placeholder="Søk" data-ol-search aria-label="Søk i ordrelinjer"><span class="input-search-icon">' + I.search + '</span></div>'
      + '</div>'
      + '<div class="bm-order-batch" data-ol-batch hidden>'
      + '<span class="bm-order-batch-n" data-ol-count aria-live="polite"></span>'
      + '<select class="input" data-ol-batch-konto aria-label="Sett kostnadskonto på valgte"><option value="">Sett kostnadskonto</option>' + OPTIONS.konto.map(function (k) { return '<option>' + esc(k) + '</option>'; }).join('') + '</select>'
      + '<select class="input" data-ol-batch-mva aria-label="Sett mva-kode på valgte"><option value="">Sett mva-kode</option>' + OL_MVA.map(function (x) { return '<option value="' + x.code + '">' + esc(x.text) + '</option>'; }).join('') + '</select>'
      + '<button type="button" class="btn btn-secondary" data-ol-batch-del>Slett' + I.delete + '</button>'
      + '<button type="button" class="btn btn-tertiary" data-ol-batch-clear>Fjern markering</button>'
      + '</div>'
      + '<div class="bm-order-scroll" tabindex="0" aria-label="Ordrelinjer"><table class="tx-table table-standard bm-order-table"><thead><tr>'
      + '<th class="bm-ol-check"><label class="checkbox-label"><input type="checkbox" class="checkbox-input" data-ol-all aria-label="Velg alle"><span class="checkbox-box"></span></label></th>'
      + '<th>Beskrivelse</th><th>Kostnadskonto</th><th>Mva-kode</th><th class="bm-ol-num">Antall</th><th class="bm-ol-num">Enhetspris</th><th class="bm-ol-num">Beløp ekskl. mva</th><th class="bm-ol-act"><span class="sr-only">Handlinger</span></th>'
      + '</tr></thead><tbody data-ol-rows></tbody><tfoot data-ol-foot></tfoot></table></div>'
      + '</div></div>'
      + '<p class="bm-order-gives" data-ol-gives aria-live="polite"></p>'
      + '<div class="modal-footer bm-order-foot">'
      + '<div class="bm-order-actions"><button class="btn btn-primary" type="button" data-ol-done>Ferdig</button>'
      + '<button class="btn btn-tertiary" type="button" data-ol-cancel>Avbryt</button></div></div></div>';
    document.body.appendChild(m);
    var tbody = m.querySelector('[data-ol-rows]'), tfoot = m.querySelector('[data-ol-foot]'), gives = m.querySelector('[data-ol-gives]');
    function shortKonto(k) { return String(k).split(' ')[0]; }
    function shown() {
      return lines.filter(function (l) {
        return (!kontoFilter || l.konto === kontoFilter) && (!query || l.name.toLowerCase().indexOf(query) !== -1);
      });
    }
    // Atlas Currency input: the NOK word-mark keeps the left edge, the value sits right
    function moneyField(key, n, label) {
      return '<span class="bm-ol-money"><span class="bm-ol-cur" aria-hidden="true">NOK</span><input class="input bm-ol-field" type="text" inputmode="decimal" data-ol-f="' + key + '" value="' + amountInput(n) + '" aria-label="' + label + ', NOK"></span>';
    }
    // Every row carries its fields; at rest they read as text, hover/focus shows them
    function rowHtml(l) {
      var mv = olMva(l.mva), on = checked.indexOf(l.id) !== -1;
      var nr = ', linje ' + (lines.indexOf(l) + 1);   // field names say which line (table.md § Accessibility)
      return '<tr data-ol="' + l.id + '"' + (on ? ' class="bm-ol-selected"' : '') + '>'
        + '<td class="bm-ol-check"><label class="checkbox-label"><input type="checkbox" class="checkbox-input" data-ol-check' + (on ? ' checked' : '') + ' aria-label="Velg ' + esc(l.name) + '"><span class="checkbox-box"></span></label></td>'
        + '<td><input class="input bm-ol-field" type="text" data-ol-f="name" value="' + esc(l.name) + '" aria-label="Beskrivelse' + nr + '"></td>'
        + '<td><span class="tooltip-anchor bm-ol-tip"><select class="input bm-ol-field" data-ol-f="konto" aria-label="Kostnadskonto' + nr + '">' + OPTIONS.konto.map(function (k) { return '<option' + (k === l.konto ? ' selected' : '') + '>' + esc(k) + '</option>'; }).join('') + '</select><span class="tooltip" role="tooltip">' + esc(l.konto) + '</span></span></td>'
        + '<td><span class="tooltip-anchor bm-ol-tip"><select class="input bm-ol-field" data-ol-f="mva" aria-label="Mva-kode' + nr + '">' + OL_MVA.map(function (x) { return '<option value="' + x.code + '"' + (x.code === l.mva ? ' selected' : '') + '>' + x.code + ': (' + x.rate + ' %)</option>'; }).join('') + '</select><span class="tooltip" role="tooltip">' + esc(mv.text) + '</span></span></td>'
        + '<td class="bm-ol-num"><input class="input bm-ol-field" type="text" inputmode="numeric" data-ol-f="antall" value="' + l.antall + '" aria-label="Antall' + nr + '"></td>'
        + '<td class="bm-ol-num">' + moneyField('pris', l.pris, 'Enhetspris' + nr) + '</td>'
        + '<td class="bm-ol-num">' + moneyField('eks', olEks(l), 'Beløp ekskl. mva' + nr) + '</td>'
        + '<td class="bm-ol-act">' + tipBtn('data-ol-copy', I.copy, 'Kopier linje', l.name) + tipBtn('data-ol-del', I.delete, 'Slett linje', l.name) + '</td></tr>';
    }
    function renderGives() {
      var g = olGroups(lines);
      gives.innerHTML = '<span class="bm-order-gives-n">Gir ' + g.length + (g.length === 1 ? ' kostnad' : ' kostnader') + '</span>'
        + g.map(function (x, i) { return '<span>' + (i + 1) + ': ' + esc(shortKonto(x.konto)) + ' · ' + olMva(x.mva).rate + ' % · ' + nok(x.inkl) + '</span>'; }).join('');
      var list = shown(), sumEks = Math.round(list.reduce(function (t, l) { return t + olEks(l); }, 0) * 100) / 100;
      var scope = list.length === lines.length ? 'Sum alle ' + lines.length + ' linjer' : 'Sum ' + list.length + ' treff';
      tfoot.innerHTML = list.length ? '<tr><td colspan="6" class="bm-ol-sum-label">' + scope + '</td><td class="bm-ol-num bm-ol-sum">' + amountInput(sumEks) + '</td><td></td></tr>' : '';
    }
    function syncSelection() {
      var list = shown(), n = list.filter(function (l) { return checked.indexOf(l.id) !== -1; }).length;
      var all = m.querySelector('[data-ol-all]');
      all.checked = list.length > 0 && n === list.length;
      all.indeterminate = n > 0 && n < list.length;
      var any = checked.length > 0;
      m.querySelector('[data-ol-tools]').hidden = any;
      m.querySelector('[data-ol-batch]').hidden = !any;
      m.querySelector('[data-ol-count]').textContent = checked.length + ' valgt';
      tbody.querySelectorAll('[data-ol-copy], [data-ol-del]').forEach(function (b) { b.disabled = any; });
      m.querySelector('[data-ol-badge]').hidden = !kontoFilter;
    }
    function render() {
      var list = shown();
      tbody.innerHTML = list.length ? list.map(rowHtml).join('')
        : '<tr><td colspan="8" class="bm-ol-empty"><p class="bm-ol-empty-title">Ingen treff</p><p>Ingen ordrelinjer passer søket eller filteret.</p>'
          + '<button type="button" class="btn btn-tertiary btn-small" data-ol-reset>Tilbakestill</button></td></tr>';
      syncSelection();
      renderGives();
    }
    function lineOfEl(el) { var tr = el.closest('[data-ol]'); if (!tr) return null; var id = Number(tr.dataset.ol); return lines.filter(function (l) { return l.id === id; })[0]; }
    function dismiss() { st.olDraft = lines; finish(); }          // close, Esc, backdrop: "not now"
    function finish() {
      m.remove(); document.removeEventListener('keydown', onKey, true);
      // Back to "Vis ordrelinjer" (re-found: Ferdig re-renders the costs)
      var to = returnFocus && document.contains(returnFocus) ? returnFocus : document.querySelector('[data-action="order-lines"]');
      if (to) to.focus();
    }
    function removeLines(ids, label) {
      var before = lines.slice(), keepChecked = checked.slice();
      lines = lines.filter(function (l) { return ids.indexOf(l.id) === -1; });
      checked = checked.filter(function (x) { return ids.indexOf(x) === -1; });
      render();
      notify(label, { undo: function () { if (!document.contains(m)) return; lines = before; checked = keepChecked; render(); } });
    }
    function onKey(e) {
      if (!document.contains(m)) return;
      if (e.key === 'Escape') {
        var dr = m.querySelector('.bm-order-filter');
        if (!dr.hidden) {
          dr.hidden = true; e.stopPropagation();
          var fbtn = m.querySelector('[data-ol-filter]'); fbtn.setAttribute('aria-expanded', 'false'); fbtn.focus();
          return;
        }
        // Esc in a row's field restores the row as it was when focus entered it
        var tr = e.target.closest && e.target.closest('[data-ol]');
        if (tr && rowSnap && rowSnap.id === Number(tr.dataset.ol)) {
          var l = lineOfEl(tr); Object.assign(l, rowSnap); rowSnap = null;
          var focusKey = e.target.dataset.olF; render();
          var back = tbody.querySelector('[data-ol="' + l.id + '"] [data-ol-f="' + focusKey + '"]'); if (back) back.focus();
          e.stopPropagation(); return;
        }
        if (e.target.matches && e.target.matches('[data-ol-search]') && e.target.value) { e.target.value = ''; query = ''; render(); e.stopPropagation(); return; }
        e.stopPropagation(); dismiss(); return;
      }
      if (e.key === 'Tab') {   // keep focus inside the modal
        var f = Array.prototype.filter.call(m.querySelectorAll('button, input, select, [tabindex="0"]'), function (x) { return x.offsetParent !== null && !x.disabled; });
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    }
    var downOnBackdrop = false;
    m.addEventListener('mousedown', function (e) { downOnBackdrop = e.target === m; });
    m.addEventListener('focusin', function (e) {
      var tr = e.target.closest('[data-ol]');
      if (!tr) return;
      if (!rowSnap || rowSnap.id !== Number(tr.dataset.ol)) rowSnap = Object.assign({}, lineOfEl(tr));
    });
    m.addEventListener('click', function (e) {
      if (e.target === m) { if (downOnBackdrop) dismiss(); return; }
      if (e.target.closest('[data-ol-close]')) { dismiss(); return; }
      if (e.target.closest('[data-ol-cancel]')) { st.olDraft = null; finish(); return; }   // Avbryt: throw the draft away
      var fb = e.target.closest('[data-ol-filter]');
      if (fb) {
        var dr = m.querySelector('.bm-order-filter'); dr.hidden = !dr.hidden; fb.setAttribute('aria-expanded', String(!dr.hidden));
        if (!dr.hidden) dr.querySelector('select, input').focus();
        return;
      }
      if (e.target.closest('[data-ol-reset]')) { query = ''; kontoFilter = ''; m.querySelector('[data-ol-search]').value = ''; m.querySelector('[data-ol-konto]').value = ''; render(); m.querySelector('[data-ol-search]').focus(); return; }
      if (e.target.closest('[data-ol-batch-clear]')) { checked = []; render(); m.querySelector('[data-ol-all]').focus(); return; }
      if (e.target.closest('[data-ol-batch-del]')) { var n = checked.length; removeLines(checked.slice(), n === 1 ? 'Linjen er slettet' : n + ' linjer er slettet'); m.querySelector('[data-ol-all]').focus(); return; }
      if (e.target.closest('[data-ol-done]')) {
        st.orderLines = lines; st.olDraft = null;
        var groups = olGroups(lines);
        st.lines = groups.map(function (g) {
          var ln = newLine(v, '', 0, false);
          ln.konto = g.konto; ln.mva = olMva(g.mva).rate + ' %'; ln.amount = g.inkl; ln.amountSet = true;
          ln.auto = { amount: true, konto: true, mva: true };
          return ln;
        });
        st.open = {};
        if (onDone) onDone();
        finish();
        notify('Ordrelinjene er fordelt på kostnader', { body: groups.length + (groups.length === 1 ? ' kostnad' : ' kostnader') + ' i Kostnadsoversikt.' });
        return;
      }
      var l = lineOfEl(e.target);
      if (!l) return;
      if (e.target.closest('[data-ol-copy]')) {
        var cp = Object.assign({}, l, { id: ++olSeq });
        lines.splice(lines.indexOf(l) + 1, 0, cp);
        render();
        var nf = tbody.querySelector('[data-ol="' + cp.id + '"] [data-ol-f="name"]'); if (nf) { nf.focus(); nf.select(); }
        return;
      }
      if (e.target.closest('[data-ol-del]')) {
        var rows = shown(), i = rows.indexOf(l), next = rows[i + 1] || rows[i - 1];
        removeLines([l.id], 'Linjen er slettet');
        var to = next && tbody.querySelector('[data-ol="' + next.id + '"] [data-ol-del]');
        (to || m.querySelector('[data-ol-reset]') || m.querySelector('[data-ol-search]')).focus();
      }
    });
    m.addEventListener('change', function (e) {
      if (e.target.matches('[data-ol-all]')) {
        var ids = shown().map(function (l) { return l.id; });
        // Some or all selected → clear (the indeterminate box clears first); none → select all shown
        var some = ids.some(function (x) { return checked.indexOf(x) !== -1; });
        checked = some ? checked.filter(function (x) { return ids.indexOf(x) === -1; }) : checked.concat(ids);
        render(); m.querySelector('[data-ol-all]').focus(); return;
      }
      if (e.target.matches('[data-ol-check]')) {
        var cl = lineOfEl(e.target);
        checked = e.target.checked ? checked.concat([cl.id]) : checked.filter(function (x) { return x !== cl.id; });
        e.target.closest('tr').classList.toggle('bm-ol-selected', e.target.checked);
        syncSelection(); return;
      }
      if (e.target.matches('[data-ol-konto]')) { kontoFilter = e.target.value; render(); return; }
      if (e.target.matches('[data-ol-batch-konto]') || e.target.matches('[data-ol-batch-mva]')) {
        var key = e.target.matches('[data-ol-batch-konto]') ? 'konto' : 'mva', val = e.target.value;
        if (!val) return;
        lines.forEach(function (l) { if (checked.indexOf(l.id) !== -1) l[key] = val; });
        e.target.value = '';
        render(); return;
      }
      var k = e.target.dataset.olF, ln = lineOfEl(e.target);
      if (!k || !ln) return;
      if (k === 'pris') e.target.value = amountInput(ln.pris);
      if (k === 'eks') e.target.value = amountInput(olEks(ln));
      if (k === 'konto' || k === 'mva') {   // keep the tooltip in step with the choice
        var tip = e.target.parentNode.querySelector('.tooltip');
        if (tip) tip.textContent = k === 'konto' ? ln.konto : olMva(ln.mva).text;
      }
    });
    m.addEventListener('input', function (e) {
      if (e.target.matches('[data-ol-search]')) { query = e.target.value.trim().toLowerCase(); render(); return; }
      var k = e.target.dataset.olF, l = lineOfEl(e.target);
      if (!k || !l) return;
      // The row as it was before this round of edits, for Esc
      if (!rowSnap || rowSnap.id !== l.id) rowSnap = Object.assign({}, l);
      if (k === 'name' || k === 'konto' || k === 'mva') l[k] = e.target.value;
      if (k === 'antall') l.antall = Math.max(0, parseInt(e.target.value, 10) || 0);
      if (k === 'pris') l.pris = parseAmount(e.target.value);
      // Typing the line amount sets the unit price from it (antall stays)
      if (k === 'eks') { if (!l.antall) l.antall = 1; l.pris = Math.round(parseAmount(e.target.value) / l.antall * 100) / 100; }
      var tr = e.target.closest('tr');
      var eks = tr.querySelector('[data-ol-f="eks"]'), pr = tr.querySelector('[data-ol-f="pris"]'), an = tr.querySelector('[data-ol-f="antall"]');
      if (eks && k !== 'eks') eks.value = amountInput(olEks(l));
      if (pr && k === 'eks') pr.value = amountInput(l.pris);
      if (an && k === 'eks') an.value = l.antall;
      renderGives();
    });
    document.addEventListener('keydown', onKey, true);
    render();
    m.querySelector('[data-ol-search]').focus();
  }

  function commentsHtml(st) {
    var list = st.comments.map(function (c, i) {
      return '<div class="bm-comment">'
        + '<div class="bm-comment-avatar" aria-hidden="true">' + c.initials + '</div>'
        + '<div class="bm-comment-main"><div class="bm-comment-head">'
        + '<span class="bm-comment-author">' + esc(c.name) + '</span>'
        + '<span class="bm-comment-time">' + c.time + '</span>'
        + (c.unread ? '<span class="bm-comment-unread" title="Ulest"></span>' : '')
        + (c.mine ? '<button type="button" class="icon-btn bm-comment-delete" data-action="delete-comment" data-index="' + i + '" title="Slett kommentar">' + I.delete + '</button>' : '')
        + '</div><p class="bm-comment-body">' + esc(c.text) + '</p></div></div>';
    }).join('');
    var composer = st.composing
      ? '<div class="bm-comment-new"><label class="input-label" for="bmCommentText">Ny kommentar</label>'
        + '<textarea class="input" id="bmCommentText" data-comment-text placeholder="Skriv en kommentar"></textarea>'
        + '<div class="bm-comment-actions"><button type="button" class="btn btn-primary btn-small" data-action="save-comment">Lagre</button>'
        + '<button type="button" class="btn btn-secondary btn-small" data-action="cancel-comment">Avbryt</button></div></div>'
      : '<button type="button" class="btn btn-secondary btn-small bm-comment-add" data-action="add-comment">Legg til kommentar</button>';
    // DESIGN: the comments section in the detail is always open (user request) —
    // no accordion head to toggle, and showing them marks them as read
    if (false) {
      return '<div class="bm-acc bm-acc--open bm-acc--static" data-section="comments">'
        + '<p class="bm-acc-head">Kommentarer (' + st.comments.length + ')</p>'
        + '<div class="bm-acc-body"><div class="bm-comment-list">' + list + composer + '</div></div></div>';
    }
    return '<div class="bm-acc' + (st.commentsOpen ? ' bm-acc--open' : '') + '" data-section="comments">'
      + '<button type="button" class="bm-acc-head" data-action="toggle-comments" aria-expanded="' + !!st.commentsOpen + '">'
      + '<span class="bm-acc-chevron">' + I.chevronDown + '</span>'
      + '<span>Kommentarer (' + st.comments.length + ')</span>'
      + (st.comments.some(function (c) { return c.unread; }) ? '<span class="bm-comment-unread" title="Uleste kommentarer"></span>' : '')
      + '</button>'
      + '<div class="bm-acc-body"><div class="bm-comment-list">' + list + composer + '</div></div></div>';
  }

  var PAY_TYPES = ['1920 Bankkonto', '1900 Kontanter', '2050 Kredittkort'];

  function autoWrap(inner, auto, extraClass) {
    if (!auto) return inner;
    return '<div class="bm-auto' + (extraClass ? ' ' + extraClass : '') + '">' + inner
      + '<span class="bm-auto-icon" title="Foreslått fra EHF">' + I.automated + '</span></div>';
  }

  function paymentHtml(st) {
    var p = st.payment;
    function opts(list, val) {
      return list.map(function (o) { return '<option' + (o === val ? ' selected' : '') + '>' + o + '</option>'; }).join('');
    }
    // Own section after Kostnader, shown while "Registrer betaling" is on (user screenshot)
    return '<section class="bm-section bm-section--divided" data-section="payment">'
      + '<div class="bm-section-head"><h2 class="bm-section-title">Betaling</h2></div>'
      + '<div class="bm-pay-grid">'
      + '<div class="form-group"><label class="input-label">Betalingstype <span class="required">*</span></label>'
      + autoWrap('<select class="input" data-pay="type">' + opts(PAY_TYPES, p.type) + '</select>', p.auto.type) + '</div>'
      // Figma labels this field "Mva-kode", but it holds the payment date
      + '<div class="form-group"><label class="input-label">Betalingsdato</label>'
      + autoWrap('<input class="input" type="date" data-pay="dato" value="' + (p.dato || '') + '">', p.auto.dato, 'bm-auto--date') + '</div>'
      + '<div class="form-group"><label class="input-label">Beløp</label>'
      + '<div class="bm-amount' + (p.auto.belop ? ' bm-amount--auto' : '') + '"><span class="bm-amount-prefix">NOK'
      + (p.auto.belop ? '<span class="bm-auto-icon-inline" title="Foreslått fra EHF">' + I.automated + '</span>' : '') + '</span>'
      + '<input class="input" type="text" inputmode="decimal" data-pay="belop" value="' + amountInput(p.belop) + '"></div></div>'
      + '<div class="form-group"><label class="input-label">KID-nummer/melding</label>'
      + autoWrap('<input class="input" type="text" data-pay="kid" value="' + esc(p.kid) + '">', p.auto.kid, 'bm-auto--input') + '</div>'
      + '<div class="form-group"><label class="input-label">Betaling til</label>'
      + autoWrap('<select class="input" data-pay="til">' + opts(['Innland', 'Utland'], p.til) + '</select>', p.auto.til) + '</div>'
      + '<div class="form-group"><label class="input-label">IBAN/kontonummer</label>'
      + autoWrap('<input class="input" type="text" data-pay="konto" value="' + esc(p.konto) + '" placeholder="F.eks. 000 000 000">', p.auto.konto, 'bm-auto--input') + '</div>'
      + '</div></section>';
  }

  /* DESIGN: "Betaling" is always there with "Registrer betaling" in its head
   * (user screenshot); off, an empty state says how to register one */
  function paymentSectionDesign(st) {
    var head = '<div class="bm-section-head"><h2 class="bm-section-title">Betaling</h2>'
      + '<label class="toggle-label bm-inv-paid"><input type="checkbox" class="toggle-input" data-field="registerPay"' + (st.registerPay ? ' checked' : '') + '><span class="toggle-track"><span class="toggle-thumb"></span></span>Registrer betaling</label></div>';
    if (st.registerPay) return paymentHtml(st).replace('<div class="bm-section-head"><h2 class="bm-section-title">Betaling</h2></div>', head);
    return '<section class="bm-section bm-section--divided" data-section="payment">' + head
      + '<div class="bm-pay-empty"><img src="assets/illustration-coins.svg" alt="" width="100" height="100">'
      + '<div><p class="bm-pay-empty-title">Ingen betaling registrert</p>'
      + '<p class="bm-pay-empty-text">Velg «Registrer betaling» hvis fakturaen er betalt.</p></div></div></section>';
  }

  function statusesHtml(v, st) {
    var booked = getBooked().indexOf(v.id) !== -1;
    var key = FORM_KEY[v.bilagstype];
    var bookedHtml = booked
        ? '<span class="status-dot status-dot--success">Bokført</span>'
        : '<span class="status-dot status-dot--warning">Ikke bokført</span>';
    // Payment status only applies to invoices and income
    if (key === 'adv' || key === 'toll') return bookedHtml;
    if (key === 'inc') {
      return bookedHtml + (formState(v, st, 'inc').payments.length
        ? '<span class="status-dot status-dot--success">Innbetalt</span>'
        : '<span class="status-dot status-dot--warning">Ikke innbetalt</span>');
    }
    return bookedHtml
      + (st.paid
        ? '<span class="status-dot status-dot--success">Betalt</span>'
        : '<span class="status-dot status-dot--warning">Ikke betalt</span>');
  }

  function section(title, metaHtml, bodyHtml) {
    return '<section class="bm-section">'
      + '<div class="bm-section-head"><h2 class="bm-section-title">' + title + '</h2>'
      + '<div class="bm-section-meta">' + metaHtml + '</div></div>'
      + '<div class="bm-section-body">' + bodyHtml + '</div></section>';
  }

  function collapseBtn(icon, title) {
    return '<button type="button" class="icon-btn" data-collapse title="' + title + '">' + icon + '</button>';
  }

  function invoiceHtml(v, st) {
    if (DESIGN) return invoiceHtmlDesign(v, st);
    var inv = st.invoice;
    var supplierOpts = (inv.leverandor ? '' : '<option value="" selected>Velg</option>')
      + SUPPLIERS.map(function (o) { return '<option' + (o === inv.leverandor ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('');
    function dateField(key, label) {
      return '<div class="form-group"><label class="input-label">' + label + '</label>'
        + autoWrap('<input class="input" type="date" data-inv="' + key + '" value="' + (inv[key] || '') + '">', inv.auto[key], 'bm-auto--date') + '</div>';
    }
    return '<section class="bm-section bm-section--divided" data-section="invoice">'
      // "Registrer betaling" sits in the section head (user screenshot)
      + '<div class="bm-section-head"><h2 class="bm-section-title">Fakturadetaljer</h2>'
      + '<label class="toggle-label bm-inv-paid"><input type="checkbox" class="toggle-input" data-field="registerPay"' + (st.registerPay ? ' checked' : '') + '><span class="toggle-track"><span class="toggle-thumb"></span></span>Registrer betaling</label></div>'
      + '<div class="bm-inv-grid">'
      + '<div class="form-group"><label class="input-label">Leverandør</label>'
      + autoWrap('<select class="input" data-inv="leverandor">' + supplierOpts + '</select>', inv.auto.leverandor) + '</div>'
      + '<div class="form-group"><label class="input-label">Fakturanummer</label>'
      + autoWrap('<input class="input" type="text" data-inv="fakturanummer" value="' + esc(inv.fakturanummer || '') + '">', inv.auto.fakturanummer, 'bm-auto--input') + '</div>'
      + dateField('fakturadato', 'Fakturadato') + dateField('forfall', 'Forfallsdato')
      + '<div class="form-group"><label class="input-label" for="bmInvDesc">Beskrivelse</label>'
      + '<textarea class="input bm-inv-desc" id="bmInvDesc" data-inv="beskrivelse">' + esc(inv.beskrivelse) + '</textarea></div>'
      + '</div></section>';
  }

  /* DESIGN: Fakturadetaljer per the user's screenshot — invoice total in the
   * head, Interntransaksjon under Leverandør, "Beskrivelse av bilaget" beside
   * Fakturabeløp; "Registrer betaling" moved to the Betaling section */
  // Atlas Avatar (initials, colour from the first letter) — same as the table
  var AV_CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅÄÖ';
  function companyAvatar(name) {
    var ini = name.split(' ').filter(function (w) { return ['AS', 'ANS', 'DA'].indexOf(w) === -1; })
      .map(function (w) { return w.charAt(0).toLocaleUpperCase(); })
      .filter(function (c) { return AV_CHARS.indexOf(c) !== -1; }).join('').slice(0, 2);
    var deg = Math.max(0, Math.round(360 / AV_CHARS.length * AV_CHARS.indexOf(name.charAt(0).toLocaleUpperCase())));
    return '<span class="bm-avatar" aria-hidden="true" style="background:hsl(' + deg + ' 37% 87%)">' + ini + '</span>';
  }

  function invoiceHtmlDesign(v, st) {
    var inv = st.invoice;
    var supplierOpts = (inv.leverandor ? '' : '<option value="" selected>Velg</option>')
      + SUPPLIERS.map(function (o) { return '<option' + (o === inv.leverandor ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('');
    function dateField(key, label) {
      return '<div class="form-group"><label class="input-label">' + label + '</label>'
        + autoWrap('<input class="input" type="date" data-inv="' + key + '" value="' + (inv[key] || '') + '">', inv.auto[key], 'bm-auto--date') + '</div>';
    }
    return '<section class="bm-section bm-section--divided" data-section="invoice">'
      // Which company the voucher is posted in (user screenshot), as avatar + name
      + '<div class="bm-section-head"><h2 class="bm-section-title">Fakturadetaljer</h2>'
      + '<span class="bm-posted-in"><span class="bm-posted-in-label">Bokføres i</span>' + companyAvatar(v.selskap)
      + '<span class="bm-posted-in-name">' + esc(v.selskap) + '</span></span></div>'
      + '<div class="bm-inv-grid">'
      + '<div class="form-group"><label class="input-label">Leverandør</label>'
      + autoWrap('<select class="input" data-inv="leverandor">' + supplierOpts + '</select>', inv.auto.leverandor)
      + '<label class="checkbox-label bm-intern"><input type="checkbox" class="checkbox-input" data-inv-intern' + (inv.intern ? ' checked' : '') + '><span class="checkbox-box"></span>Interntransaksjon</label></div>'
      + '<div class="form-group"><label class="input-label">Fakturanummer</label>'
      + autoWrap('<input class="input" type="text" data-inv="fakturanummer" value="' + esc(inv.fakturanummer || '') + '">', inv.auto.fakturanummer, 'bm-auto--input') + '</div>'
      + dateField('fakturadato', 'Fakturadato') + dateField('forfall', 'Forfallsdato')
      + '<div class="form-group"><label class="input-label" for="bmInvDesc">Beskrivelse av bilaget</label>'
      + '<textarea class="input bm-inv-desc" id="bmInvDesc" data-inv="beskrivelse">' + esc(inv.beskrivelse) + '</textarea></div>'
      + '<div class="form-group"><label class="input-label" for="bmInvBelop">Fakturabeløp</label>'
      + '<div class="bm-amount bm-amount--currency"><span class="bm-amount-prefix"><select class="bm-currency" aria-label="Valuta">'
      + CURRENCIES.map(function (c) { return '<option>' + c + '</option>'; }).join('') + '</select></span>'
      + '<input class="input" type="text" inputmode="decimal" id="bmInvBelop" data-inv-belop value="' + amountInput(v.belop) + '"></div></div>'
      + '</div></section>';
  }

  /* ── Forms for the other voucher types (user screenshots of today's
   * Avansert bilag, Tolldeklarasjon and Inntekt, rebuilt with Atlas in the
   * split view). Leverandørfaktura keeps invoiceHtml + costsHtml.
   * Rows: data-row (id) + data-f (field); header fields: data-h (key). */
  var MVA_ADV = ['0: (0%) Ingen avgiftsbehandling', '1: (25%) Fradrag inngående mva', '11: (15%) Fradrag inngående mva',
    '13: (12%) Fradrag inngående mva', '3: (25%) Utgående mva', '31: (15%) Utgående mva', '5: (0%) Fritatt for mva'];
  var MVA_TOLL = ['81: (25%) Fradrag innførsel av varer', '82: (25%) Innførsel av varer uten fradrag',
    '83: (15%) Fradrag innførsel av varer', '84: (15%) Innførsel av varer uten fradrag', '85: (0%) Innførsel av varer, fritatt'];
  var MVA_INC = ['3: (25%) Utgående mva', '31: (15%) Utgående mva', '33: (12%) Utgående mva', '5: (0%) Fritatt for mva', '6: (0%) Utenfor mva-loven'];
  var ACC_INC = ['3000 Salgsinntekt, avgiftspliktig', '3100 Salgsinntekt, avgiftsfri', '3200 Salgsinntekt, utenfor avgiftsområdet', '3400 Offentlig tilskudd'];
  var ACC_ADV = uniq(OPTIONS.konto.concat(['1500 Kundefordringer', '1920 Bankinnskudd', '2400 Leverandørgjeld', '2710 Inngående mva']).concat(ACC_INC)).sort();
  var SUBTYPES = {
    adv: ['Avskrivning', 'Korreksjon', 'Lønn', 'Periodisering'],
    inc: ['Annen inntekt', 'Kontantsalg', 'Utgående faktura']
  };
  var FORM_KEY = { 'Avansert bilag': 'adv', 'Tolldeklarasjon': 'toll', 'Inntekt': 'inc' };
  var rowSeq = 0;

  function rate(code) { var m = /\((\d+)%\)/.exec(code || ''); return m ? Number(m[1]) / 100 : 0; }
  function noDeduction(code) { return /uten fradrag/.test(code || ''); }
  function round2(n) { return Math.round(n * 100) / 100; }

  function advRow(v, prefilled) {
    if (!prefilled) return { id: ++rowSeq, debet: '', debetMva: MVA_ADV[0], kredit: '', kreditMva: MVA_ADV[0], belop: 0, auto: {} };
    return {
      id: ++rowSeq, debet: v.kostnadskonto, debetMva: v.mva === '25 %' ? MVA_ADV[1] : MVA_ADV[0],
      kredit: '2400 Leverandørgjeld', kreditMva: MVA_ADV[0], belop: v.belop,
      auto: { debet: true, debetMva: true, kredit: true, belop: true }
    };
  }
  function tollRow(v, prefilled) {
    if (!prefilled) return { id: ++rowSeq, grunnlag: 0, mva: MVA_TOLL[0], konto: '', auto: {} };
    return { id: ++rowSeq, grunnlag: v.belop, mva: MVA_TOLL[0], konto: '', auto: { grunnlag: true, mva: true } };
  }
  function incRow(v, prefilled) {
    if (!prefilled) return { id: ++rowSeq, konto: '', mva: '', belop: 0, beskrivelse: '', auto: {} };
    return {
      id: ++rowSeq, konto: ACC_INC[0], mva: MVA_INC[0], belop: v.belop, beskrivelse: seedDesc(v),
      auto: { konto: true, mva: true, belop: true, beskrivelse: DESC_AUTO && !!seedDesc(v) }
    };
  }
  var NEW_ROW = { adv: advRow, toll: tollRow, inc: incRow };

  // Seeded the first time a voucher is shown as this type; suggestions are purple
  function formState(v, st, key) {
    st.forms = st.forms || {};
    if (!st.forms[key]) {
      var lvl = autoLevel(v), none = lvl === 'none';
      var row = NEW_ROW[key](v, !none);
      // Til registrering with preset coding: account + mva filled, nothing else
      if (none && presetCoding(v)) {
        if (key === 'adv') { row.debet = v.kostnadskonto; row.debetMva = v.mva === '25 %' ? MVA_ADV[1] : MVA_ADV[0]; }
        if (key === 'inc') { row.konto = ACC_INC[0]; row.mva = MVA_INC[0]; }
        if (key === 'toll') { row.mva = MVA_TOLL[1]; row.konto = v.kostnadskonto; row.preset = true; }
      }
      // Some automation: amounts suggested, accounts left to the user
      if (lvl === 'some') {
        ['debet', 'kredit', 'konto'].forEach(function (k) { if (k in row) { row[k] = ''; row.auto[k] = false; } });
        if (key === 'inc') { row.konto = ''; row.auto.konto = false; }
      }
      var f = { rows: [row], auto: {} };
      f.dato = none ? '' : v.fakturadato; f.auto.dato = !none && !!v.fakturadato;
      if (key !== 'inc') { f.beskrivelse = seedDesc(v); f.auto.beskrivelse = DESC_AUTO && !none; }
      if (key === 'adv' || key === 'inc') f.undertype = '';
      if (key === 'inc') {
        f.kunde = lvl === 'full' ? OPTIONS.kunde[v.id % OPTIONS.kunde.length] : ''; f.auto.kunde = lvl === 'full';
        f.fakturanummer = none ? '' : (v.fakturanummer || ''); f.auto.fakturanummer = !none && !!v.fakturanummer;
        f.valuta = 'NOK';
        f.payments = [];
      }
      st.forms[key] = f;
    }
    return st.forms[key];
  }

  function optionsHtml(list, val, placeholder) {
    return (!val ? '<option value="" selected>' + (placeholder || 'Velg') + '</option>' : '')
      + list.map(function (o) { return '<option' + (o === val ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('');
  }
  function group(label, control, opts) {
    opts = opts || {};
    return '<div class="form-group' + (opts.span ? ' bm-span' : '') + '"><label class="input-label">' + label
      + (opts.required ? ' <span class="required">*</span>' : '') + '</label>' + control + '</div>';
  }
  function selCtl(attr, list, val, auto, placeholder, disabled) {
    return autoWrap('<select class="input' + (!val ? ' bm-select-empty' : '') + '" ' + attr + (disabled ? ' disabled' : '') + '>'
      + optionsHtml(list, val, placeholder) + '</select>', auto && !!val);
  }
  function txtCtl(attr, val, auto, placeholder) {
    return autoWrap('<input class="input" type="text" ' + attr + ' value="' + esc(val || '') + '"' + (placeholder ? ' placeholder="' + placeholder + '"' : '') + '>', auto && !!val, 'bm-auto--input');
  }
  function dateCtl(attr, val, auto) {
    return autoWrap('<input class="input" type="date" ' + attr + ' value="' + (val || '') + '">', auto && !!val, 'bm-auto--date');
  }
  function moneyCtl(attr, val, auto, currency) {
    return '<div class="bm-amount' + (auto ? ' bm-amount--auto' : '') + '"><span class="bm-amount-prefix">' + (currency || 'NOK')
      + (auto ? '<span class="bm-auto-icon-inline" title="Foreslått fra EHF">' + I.automated + '</span>' : '') + '</span>'
      + '<input class="input" type="text" inputmode="decimal" ' + attr + ' value="' + (val ? amountInput(val) : '') + '" placeholder="0,00"></div>';
  }
  function headSel(f, key, list, placeholder) { return selCtl('data-h="' + key + '"', list, f[key], f.auto[key], placeholder); }

  function entry(title, row, body, canCopy) {
    return '<div class="bm-entry" data-row="' + row.id + '">'
      + '<div class="bm-entry-head"><span class="bm-entry-title">' + title + '</span>'
      + (canCopy ? '<button type="button" class="icon-btn" data-action="row-copy" title="Kopier rad" aria-label="Kopier rad">' + I.copy + '</button>' : '')
      + '<button type="button" class="icon-btn" data-action="row-remove" title="Slett rad" aria-label="Slett rad">' + I.delete + '</button></div>'
      + '<div class="bm-entry-body">' + body + '</div></div>';
  }
  function rowsFoot() {
    return '<div class="bm-lines-foot"><button type="button" class="btn btn-tertiary btn-small" data-action="row-add">Ny rad' + I.add + '</button></div>';
  }
  function formSection(name, title, meta, body) {
    return '<section class="bm-section bm-section--divided" data-section="' + name + '">'
      + '<div class="bm-section-head"><h2 class="bm-section-title">' + title + '</h2>'
      + (meta ? '<div class="bm-section-meta">' + meta + '</div>' : '') + '</div>'
      + '<div class="bm-section-body">' + body + '</div></section>';
  }
  function totalLabel(text, amount) {
    return '<span class="bm-total-label">' + text + '</span><span class="bm-cost-total" data-total>' + nok(amount) + '</span>';
  }

  /* Avansert bilag: Bilagsdetaljer + Konteringer (debet/kredit per row) */
  function advTotal(f) { return round2(f.rows.reduce(function (t, r) { return t + r.belop; }, 0)); }
  function advHtml(v, f) {
    var details = '<div class="bm-inv-grid">'
      + group('Bilagsnummer', '<input class="input" type="text" readonly value="Ikke bokført ' + (303300 + v.id) + '">')
      + group('Bilagsdato', dateCtl('data-h="dato"', f.dato, f.auto.dato), { required: true })
      + group('Bilagstype', headSel(f, 'undertype', SUBTYPES.adv, 'Ikke valgt'))
      + group('Beskrivelse', txtCtl('data-h="beskrivelse"', f.beskrivelse, f.auto.beskrivelse))
      + '</div>';
    var rows = f.rows.map(function (r, i) {
      return entry('Rad ' + (i + 1), r,
        group('Debet (+)', selCtl('data-f="debet"', ACC_ADV, r.debet, r.auto.debet, 'Velg kontering'), { required: true })
        + group('Kredit (−)', selCtl('data-f="kredit"', ACC_ADV, r.kredit, r.auto.kredit, 'Velg kontering'), { required: true })
        + group('Mva-kode debet', selCtl('data-f="debetMva"', MVA_ADV, r.debetMva, r.auto.debetMva))
        + group('Mva-kode kredit', selCtl('data-f="kreditMva"', MVA_ADV, r.kreditMva, r.auto.kreditMva))
        + group('Beløp', moneyCtl('data-f="belop"', r.belop, r.auto.belop), { required: true }), true);
    }).join('');
    return formSection('adv-details', 'Bilagsdetaljer', '', details)
      + formSection('adv-rows', 'Konteringer', totalLabel('Sum', advTotal(f)),
          '<div class="bm-entries">' + rows + '</div>' + rowsFoot());
  }

  /* Tolldeklarasjon (innførsel): Detaljer + Avgiftsbehandling */
  function tollTax(r) { return round2(r.grunnlag * rate(r.mva)); }
  function tollHtml(v, f) {
    var details = '<div class="bm-inv-grid">'
      + group('Bilagsdato', dateCtl('data-h="dato"', f.dato, f.auto.dato), { required: true })
      + group('Beskrivelse', txtCtl('data-h="beskrivelse"', f.beskrivelse, f.auto.beskrivelse))
      + '</div>';
    var rows = f.rows.map(function (r, i) {
      var needsAccount = noDeduction(r.mva);
      return entry('Rad ' + (i + 1), r,
        group('Grunnlag', moneyCtl('data-f="grunnlag"', r.grunnlag, r.auto.grunnlag), { required: true })
        + group('Mva-kode', selCtl('data-f="mva"', MVA_TOLL, r.mva, r.auto.mva), { required: true })
        + '<div class="form-group"><label class="input-label">Kostnadskonto' + (needsAccount ? ' <span class="required">*</span>' : '') + '</label>'
        + selCtl('data-f="konto"', OPTIONS.konto, needsAccount ? r.konto : '', false, needsAccount ? 'Velg' : 'Ikke valgt', !needsAccount)
        + '</div>'
        + group('Avgiftsbeløp', '<input class="input bm-num" type="text" readonly data-avgift value="' + amountInput(tollTax(r)) + '">'), false);
    }).join('');
    var tax = round2(f.rows.reduce(function (t, r) { return t + tollTax(r); }, 0));
    return formSection('toll-details', 'Detaljer', '', details)
      + formSection('toll-rows', 'Avgiftsbehandling', totalLabel('Avgift', tax),
          '<p class="bm-section-note">Kostnadskonto skal kun spesifiseres på mva-koder for inngående avgift uten fradrag.</p>'
          + '<div class="bm-entries">' + rows + '</div>' + rowsFoot());
  }

  /* Inntekt: Detaljer + Inntektsføring (with mva summary) + Innbetaling */
  function incSummaryHtml(f) {
    var by = {}, order = [];
    f.rows.forEach(function (r) {
      var k = r.mva ? r.mva.split(':')[0] : '–';
      if (!by[k]) { by[k] = { eks: 0, mva: 0, inkl: 0 }; order.push(k); }
      var eks = round2(r.belop / (1 + rate(r.mva)));
      by[k].eks += eks; by[k].mva += round2(r.belop - eks); by[k].inkl += r.belop;
    });
    // Transposed (amounts as rows, mva codes as columns) so it fits the narrow pane
    var cols = order.map(function (k) { return { head: 'Kode ' + k, s: by[k] }; });
    if (cols.length > 1) {
      var tot = { eks: 0, mva: 0, inkl: 0 };
      cols.forEach(function (c) { tot.eks += c.s.eks; tot.mva += c.s.mva; tot.inkl += c.s.inkl; });
      cols.push({ head: 'Sum', s: tot, sum: true });
    }
    function tr(label, key) {
      return '<tr><td>' + label + '</td>' + cols.map(function (c) {
        return '<td class="col-num' + (c.sum ? ' bm-vat-sum' : '') + '">' + amountInput(round2(c.s[key])) + '</td>';
      }).join('') + '</tr>';
    }
    return '<div class="table-container bm-vat-summary"><table class="tx-table table-compact">'
      + '<thead><tr><th>Mva</th>' + cols.map(function (c) { return '<th class="col-num">' + c.head + '</th>'; }).join('') + '</tr></thead>'
      + '<tbody>' + tr('Ekskl. mva', 'eks') + tr('Mva-beløp', 'mva') + tr('Inkl. mva', 'inkl') + '</tbody>'
      + '</table></div>';
  }
  function incPaymentsHtml(f) {
    if (!f.payments.length) {
      return '<div class="bm-pay-empty"><p class="bm-empty-text">Ingen innbetalinger har blitt registrert.</p>'
        + '<button type="button" class="btn btn-secondary btn-small" data-action="pay-add">Ny betaling' + I.add + '</button></div>';
    }
    return '<div class="bm-entries">' + f.payments.map(function (p, i) {
      return entry('Innbetaling ' + (i + 1), p,
        group('Betalingstype', selCtl('data-f="type"', PAY_TYPES, p.type, false), { required: true })
        + group('Dato', dateCtl('data-f="dato"', p.dato, false), { required: true })
        + group('Beløp', moneyCtl('data-f="belop"', p.belop, false, f.valuta), { required: true }), false);
    }).join('') + '</div>'
      + '<div class="bm-lines-foot"><button type="button" class="btn btn-tertiary btn-small" data-action="pay-add">Ny betaling' + I.add + '</button></div>';
  }
  function incTotal(f) { return round2(f.rows.reduce(function (t, r) { return t + r.belop; }, 0)); }
  function incHtml(v, f) {
    var details = '<div class="bm-inv-grid">'
      + group('Kunde', headSel(f, 'kunde', OPTIONS.kunde), { required: true })
      + group('Bilagstype', headSel(f, 'undertype', SUBTYPES.inc, 'Ikke valgt'))
      + group('Dato', dateCtl('data-h="dato"', f.dato, f.auto.dato), { required: true })
      + group('Fakturanummer', txtCtl('data-h="fakturanummer"', f.fakturanummer, f.auto.fakturanummer))
      + group('Valuta', headSel(f, 'valuta', CURRENCIES), { required: true })
      + '</div>';
    var rows = f.rows.map(function (r, i) {
      return entry('Rad ' + (i + 1), r,
        group('Inntektskonto', selCtl('data-f="konto"', ACC_INC, r.konto, r.auto.konto), { required: true })
        + group('Mva-kode', selCtl('data-f="mva"', MVA_INC, r.mva, r.auto.mva), { required: true })
        + group('Beløp', moneyCtl('data-f="belop"', r.belop, r.auto.belop, f.valuta), { required: true })
        + group('Beskrivelse', txtCtl('data-f="beskrivelse"', r.beskrivelse, r.auto.beskrivelse), { required: true }), true);
    }).join('');
    return formSection('inc-details', 'Detaljer', '', details)
      + formSection('inc-rows', 'Inntektsføring', totalLabel('Sum', incTotal(f)),
          '<div class="bm-entries">' + rows + '</div>' + rowsFoot()
          + '<div class="bm-vat-slot">' + incSummaryHtml(f) + '</div>')
      + formSection('inc-pay', 'Innbetaling', '', '<div class="bm-inc-pay-slot">' + incPaymentsHtml(f) + '</div>');
  }

  // The type-specific part of the detail pane
  function formHtml(v, st) {
    var key = FORM_KEY[v.bilagstype];
    if (!key) {
      return invoiceHtml(v, st) + costsHtml(v, st)
        + '<div class="bm-payment-slot">' + (DESIGN ? paymentSectionDesign(st) : st.registerPay ? paymentHtml(st) : '') + '</div>';
    }
    // DESIGN: only Leverandørfaktura is designed; the other types show a placeholder (user request)
    if (DESIGN) {
      return '<section class="bm-section bm-type-placeholder" data-section="placeholder">'
        + '<div class="bm-pay-empty"><img src="assets/illustration-broken-document.svg" alt="" width="100" height="100">'
        + '<div><p class="bm-pay-empty-title">Bilagstypen er ikke en del av prototypen</p>'
        + '<p class="bm-pay-empty-text">Velg Leverandørfaktura i menyen over for å se registreringen.</p></div></div></section>';
    }
    var f = formState(v, st, key);
    return key === 'adv' ? advHtml(v, f) : key === 'toll' ? tollHtml(v, f) : incHtml(v, f);
  }

  function formErrors(v, st, key) {
    var f = formState(v, st, key), out = [];
    function need(row, field, ok, label, i) {
      if (!ok) out.push({ row: row.id, field: field, msg: 'Rad ' + (i + 1) + ': ' + label + ' må fylles ut' });
    }
    if (!f.dato) out.push({ sel: '[data-h="dato"]', msg: (key === 'inc' ? 'Dato' : 'Bilagsdato') + ' må fylles ut' });
    if (key === 'inc' && !f.kunde) out.push({ sel: '[data-h="kunde"]', msg: 'Kunde må fylles ut' });
    if (!f.rows.length) out.push({ sel: '[data-action="row-add"]', msg: 'Legg til minst én rad', target: true });
    f.rows.forEach(function (r, i) {
      if (key === 'adv') {
        need(r, 'debet', r.debet, 'Debet', i);
        need(r, 'kredit', r.kredit, 'Kredit', i);
        need(r, 'belop', r.belop, 'Beløp', i);
      }
      if (key === 'toll') {
        need(r, 'grunnlag', r.grunnlag, 'Grunnlag', i);
        if (noDeduction(r.mva)) need(r, 'konto', r.konto, 'Kostnadskonto', i);
      }
      if (key === 'inc') {
        need(r, 'konto', r.konto, 'Inntektskonto', i);
        need(r, 'mva', r.mva, 'Mva-kode', i);
        need(r, 'belop', r.belop, 'Beløp', i);
        need(r, 'beskrivelse', r.beskrivelse, 'Beskrivelse', i);
      }
    });
    return out;
  }

  function fact(label, value) {
    return '<div><div class="bm-fact-label">' + label + '</div><div class="bm-fact-value">' + value + '</div></div>';
  }

  /*
   * opts.mode: 'split' (close + open-in-queue buttons) or 'queue'
   *            (put back + delete as tertiary item actions).
   */
  window.renderVoucherDetail = function (v, opts) {
    opts = opts || {};
    var queue = opts.mode === 'queue';
    var st = detailState(v);
    var booked = getBooked().indexOf(v.id) !== -1;

    // Open-in-queue and close live in the table toolbar (Figma 3238:108957)
    var topButtons = '';

    var itemActions = queue
      ? '<button type="button" class="btn btn-tertiary btn-small" data-action="put-back">Legg tilbake</button>'
        + '<button type="button" class="btn btn-tertiary btn-small" data-action="delete">Slett' + I.delete + '</button>'
      // Split view: go on to the next voucher without posting this one (this session only)
      : (DESIGN && !FORM_KEY[v.bilagstype]) ? ''   // DESIGN: Leverandørfaktura shows only Bokfør (user screenshot)
      : '<button type="button" class="btn btn-tertiary" data-action="skip" title="Gå til neste bilag uten å bokføre dette">Hopp over</button>';

    var typeMenu = '<div class="drawer-anchor bm-type">'
      + '<button type="button" class="bm-title-btn" data-action="type-menu" aria-haspopup="listbox" aria-expanded="false" title="Bilagstype">'
      + '<span data-type-label>' + v.bilagstype + '</span>' + I.chevronDown + '</button>'
      + '<div class="drawer bm-type-menu" role="listbox" hidden>'
      + TYPES.map(function (t) {
          return '<button type="button" class="drawer-option' + (t === v.bilagstype ? ' drawer-option--selected' : '') + '" role="option" data-type="' + t + '">' + t + '</button>';
        }).join('')
      + '</div></div>';

    var facts = '' && '<div class="bm-facts">'
      + fact('Beløp', nok(v.belop)) + fact('Fakturadato', isoToNo(v.fakturadato))
      + fact('Fakturanummer', v.fakturanummer || '–') + fact('Forfallsdato', isoToNo(v.forfall))
      + '</div>'
      + '<label class="toggle-label bm-paid"><input type="checkbox" class="toggle-input" data-field="paid"' + (st.paid ? ' checked' : '') + '><span class="toggle-track"><span class="toggle-thumb"></span></span>Fakturaen er betalt</label>';

    // DESIGN: Minimer + Fullskjerm above the title (user screenshot)
    var headTools = DESIGN
      ? '<div class="bm-head-tools">'
        + '<span class="tooltip-anchor"><button type="button" class="icon-btn" data-action="panel-minimize" aria-label="Minimer">' + I.doubleRight + '</button><span class="tooltip" role="tooltip">Minimer</span></span>'
        + '<span class="tooltip-anchor"><button type="button" class="icon-btn" data-action="panel-fullscreen" aria-label="Fullskjerm">' + I.openInFull + '</button><span class="tooltip" role="tooltip" data-fs-tip>Fullskjerm</span></span>'
        + '</div>'
      : '';
    return topButtons
      + '<div class="bm-detail-head">' + headTools
      + '<a class="bm-company" href="#">' + v.selskap + '</a>'
      + '<div class="bm-title-row">'
      + '<div class="bm-title">' + typeMenu
      + '<span class="bm-saved" title="Lagret">' + I.saved + '</span>'
      // DESIGN: the save state in words next to the cloud (user request)
      + (DESIGN ? '<span class="bm-saved-label" aria-live="polite">Lagret</span>' : '') + '</div>'
      + '<div class="bm-title-actions">' + itemActions
      + '<button type="button" class="btn btn-primary" data-action="book"' + (booked ? ' disabled' : '') + '>Bokfør</button>'
      + '<div class="drawer-anchor bm-more"' + (DESIGN && !FORM_KEY[v.bilagstype] ? ' hidden' : '') + '>'
      + '<button type="button" class="icon-btn" data-action="more-menu" title="Flere valg" aria-haspopup="menu" aria-expanded="false">' + I.kebab + '</button>'
      + '<div class="drawer bm-more-menu" role="menu" hidden>'
      + '<button type="button" class="drawer-option" role="menuitem" data-action="book-other"' + (booked ? ' disabled' : '') + '>Bokfør i et annet selskap</button>'
      + '</div></div></div>'
      + '</div>'
      + '<div class="bm-statuses"><a class="bm-company bm-company--inline" href="#">' + v.selskap + '</a><span class="bm-status-list">' + statusesHtml(v, st)
      // DESIGN: a link to the comments at the bottom (user screenshot)
      + (DESIGN ? '<button type="button" class="bm-comments-link" data-action="goto-comments">Kommentarer (' + st.comments.length + ')</button>' : '')
      + '</span></div>'
      + '<div class="bm-error-slot"></div>'
      + '</div>'
      + '<div class="bm-form-slot">' + formHtml(v, st) + '</div>'
      + '<div class="bm-comments-slot">' + commentsHtml(st) + '</div>';
  };

  /* Returns an error message, or '' when the voucher can be posted */
  /* Every problem that blocks Bokfør. sel = the field (inside root) the entry links to. */
  function voucherErrors(v) {
    var st = detailState(v), out = [];
    if (FORM_KEY[v.bilagstype]) return formErrors(v, st, FORM_KEY[v.bilagstype]);
    if (!st.lines.length) out.push({ sel: '[data-action="add-cost"]', msg: 'Legg til minst én kostnad', target: true });
    st.lines.forEach(function (l, i) {
      var name = l.name || 'Kostnad ' + (i + 1);
      if (!l.konto) out.push({ line: l.id, field: 'konto', msg: name + ': Kostnadskonto må fylles ut' });
      if (!l.mva) out.push({ line: l.id, field: 'mva', msg: name + ': Mva-kode må fylles ut' });
      if (!l.amount) out.push({ line: l.id, field: 'amount', msg: name + ': Beløp inkl. mva må fylles ut' });
      if (l.periodiser) {
        if (!l.periodKonto) out.push({ line: l.id, field: 'periodKonto', msg: name + ': Periodiseringskonto må fylles ut' });
        if (!l.periodMonth) out.push({ line: l.id, field: 'periodMonth', msg: name + ': Startmåned må fylles ut' });
        if (!l.periodYear) out.push({ line: l.id, field: 'periodYear', msg: name + ': År må fylles ut' });
        if (!(Number(l.periodCount) > 0)) out.push({ line: l.id, field: 'periodCount', msg: name + ': Antall perioder må fylles ut' });
      }
    });
    if (st.registerPay && !st.payment.type) out.push({ sel: '[data-pay="type"]', msg: 'Betalingstype må fylles ut' });
    if (st.lines.length && st.lines.every(function (l) { return l.amount; }) && Math.round((v.belop - sum(st.lines)) * 100)) {
      out.push({ sel: '[data-action="toggle-all-lines"]', msg: 'Kostnadene må summere til fakturabeløpet (' + nok(v.belop) + ')', target: true });
    }
    return out;
  }

  // Kept for the "Bokfør i et annet selskap" modal: first problem as text, '' when OK
  // All blocking messages (the table explains why a batch post skipped a voucher)
  window.voucherErrorMessages = function (v) {
    return voucherErrors(v).map(function (e) { return e.msg; });
  };

  window.validateVoucher = function (v) {
    var e = voucherErrors(v);
    return e.length ? e[0].msg : '';
  };

  /* DESIGN: the first field still to fill in the panel, in reading order — an empty
   * visible field, or a required one in a closed cost line (that line is opened).
   * Falls back to the first editable field. Used by Tab from a table row. */
  window.firstOpenField = function (root, v) {
    var SEL = '.bm-form-slot input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]), .bm-form-slot select, .bm-form-slot textarea';
    function editable(el) { return !el.disabled && !el.readOnly; }
    var all = Array.prototype.filter.call(root.querySelectorAll(SEL), function (el) { return editable(el) && !el.closest('.bm-ct-tools, .bm-ct-batch'); });
    var visibleAll = all.filter(function (el) { return el.offsetParent !== null; });
    var cands = visibleAll.filter(function (el) { return !String(el.value).trim(); });
    voucherErrors(v).forEach(function (e) {
      if (e.target || !e.field) return;
      var el = fieldFor(root, e);
      if (el && editable(el) && cands.indexOf(el) === -1) cands.push(el);
    });
    cands.sort(function (a, b) { return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1; });
    var pick = cands[0];
    if (!pick) return visibleAll[0] || null;
    var line = pick.closest('[data-line]');
    if (line && !line.classList.contains('bm-line--open')) {
      var key = pick.dataset.field, id = line.dataset.line;
      line.querySelector('.bm-line-head').click();
      pick = root.querySelector('[data-line="' + id + '"] [data-field="' + key + '"]') || pick;
    }
    return pick;
  };

  function fieldFor(root, e) {
    if (e.sel) return root.querySelector(e.sel);
    if (e.row) return root.querySelector('[data-row="' + e.row + '"] [data-f="' + e.field + '"]');
    return root.querySelector('[data-line="' + e.line + '"] [data-field="' + e.field + '"]')
      // DESIGN: the cost table (cost row, else its first order line for the amount)
      || root.querySelector('[data-cg="' + e.line + '"] [data-cf="' + e.field + '"]')
      || (e.field === 'amount' ? root.querySelector('[data-cg="' + e.line + '"] [data-of="pris"]') : null);
  }

  /*
   * Renders the error summary next to Bokfør and the per-field Error markers.
   * Returns true when the voucher can be posted. focus=false re-validates live.
   */
  window.checkVoucher = function (root, v, focus) {
    var st = detailState(v);
    var errs = voucherErrors(v);
    st.showErrors = errs.length > 0;
    // Lines with errors must be open so their fields can be marked
    var reopen = false;
    errs.forEach(function (e) { if (e.line && !st.open[e.line]) { st.open[e.line] = true; reopen = true; } });
    if (reopen && root.__rerenderCosts) root.__rerenderCosts();

    root.querySelectorAll('.input-error').forEach(function (el) { el.classList.remove('input-error'); el.removeAttribute('aria-invalid'); });
    root.querySelectorAll('.bm-field-error').forEach(function (el) { el.remove(); });
    var slot = root.querySelector('.bm-error-slot');
    if (!errs.length) { slot.innerHTML = ''; return true; }

    errs.forEach(function (e, i) {
      var el = fieldFor(root, e);
      if (!el) return;
      if (!el.id) el.id = 'bm-err-' + i + '-' + Date.now();
      e.id = el.id;
      if (e.target) return;
      el.classList.add('input-error');
      el.setAttribute('aria-invalid', 'true');
      var group = el.closest('.form-group');
      if (group) {
        var msg = document.createElement('span');
        msg.className = 'input-error-msg bm-field-error';
        msg.id = el.id + '-msg';
        msg.textContent = e.msg.replace(/^.*?: /, '');
        group.appendChild(msg);
        el.setAttribute('aria-describedby', msg.id);
      }
    });
    var heading = errs.length === 1 ? '1 felt må rettes' : errs.length + ' felt må rettes';
    slot.innerHTML = '<div class="alert alert--error bm-error-summary" role="alert" tabindex="-1">'
      + I.fail.replace('<svg', '<svg class="alert-icon"')
      + '<div class="alert-message"><p class="bm-error-heading">' + heading + '</p><ul class="bm-error-list">'
      + errs.map(function (e) { return '<li><a href="#' + (e.id || '') + '" data-err-link="' + (e.id || '') + '">' + e.msg + '</a></li>'; }).join('')
      + '</ul></div></div>';
    if (focus !== false) slot.querySelector('.bm-error-summary').focus();
    return false;
  };

  // Old callers: '' clears the summary
  window.showVoucherError = function (root, msg) {
    if (!msg) root.querySelector('.bm-error-slot').innerHTML = '';
  };

  /*
   * All detail interactions: accordion, collapse, editing, add/remove lines,
   * paid toggle and voucher type. getVoucher() returns the voucher on screen.
   */
  window.bindVoucherDetail = function (root, getVoucher) {
    function ctx() { var v = getVoucher(); return { v: v, st: detailState(v) }; }
    function lineOf(el) {
      var box = el.closest('[data-line]');
      if (!box) return null;
      var c = ctx(), id = Number(box.dataset.line);
      return { box: box, line: c.st.lines.filter(function (l) { return l.id === id; })[0], c: c };
    }
    root.__rerenderCosts = function () { rerenderCosts(); };
    if (DESIGN) bindCostTable(root, ctx, function () { rerenderCosts(); }, function () { refreshTotals(); });
    function rerenderCosts() {
      var c = ctx();
      var sec = root.querySelector('[data-section="costs"]');
      var collapsed = sec.classList.contains('bm-section--collapsed');
      sec.outerHTML = costsHtml(c.v, c.st);
      root.dispatchEvent(new CustomEvent('voucherchange', { bubbles: true, detail: { what: 'lines' } }));
      if (collapsed) root.querySelector('[data-section="costs"]').classList.add('bm-section--collapsed');
    }
    function rerenderLine(r) {
      var open = r.box.classList.contains('bm-line--open');
      r.box.outerHTML = lineHtml(r.line, open);
    }
    function splitRest(c, edited) {
      var lines = c.st.lines;
      var rest = lines.filter(function (l) { return l.rest && l.auto.amount && l !== edited; })[0];
      var others = lines.filter(function (l) { return l !== rest; });
      var left = Math.round((c.v.belop - sum(others)) * 100) / 100;
      var same = c.v.belop >= 0 ? left > 0 : left < 0;   // credit notes run negative
      if (rest) {
        if (same) rest.amount = left;
        else lines.splice(lines.indexOf(rest), 1);
      } else if (same) {
        var ln = newLine(c.v, '', 0, false);
        ln.amount = left; ln.amountSet = true; ln.rest = true;
        ln.auto = { amount: true };   // a suggestion (purple) until the user changes it
        lines.push(ln);
        c.st.open[ln.id] = true;
      } else return;
      rerenderCosts();
    }
    function refreshTotals() {
      var c = ctx();
      var ct = root.querySelector('.bm-cost-total');
      if (ct) ct.textContent = nok(sum(c.st.lines));
      var cs = root.querySelector('.bm-cost-sums');   // DESIGN: sums in the foot
      if (cs) cs.innerHTML = costSumsHtml(c.st);
      root.querySelector('.bm-remaining-slot').innerHTML = remainingHtml(c.v, c.st);
    }
    function closeMenus(except) {
      root.querySelectorAll('.bm-type-menu, .bm-more-menu, .bm-fields-menu').forEach(function (m) {
        if (m === except || m.hidden) return;
        m.hidden = true;
        m.parentNode.querySelector('[aria-expanded]').setAttribute('aria-expanded', 'false');
      });
    }
    function closeTypeMenu() { closeMenus(); }
    function toggleMenu(btn) {
      var m = btn.parentNode.querySelector('.drawer');
      closeMenus(m);
      m.hidden = !m.hidden;
      btn.setAttribute('aria-expanded', String(!m.hidden));
      if (DESIGN && m.classList.contains('bm-fields-menu')) placeFloating(m, btn);
    }
    // DESIGN: the field picker floats over the panel edge instead of being cut off by it
    function placeFloating(m, btn) {
      m.classList.toggle('bm-float-menu', !m.hidden);
      if (m.hidden) { m.style.top = m.style.left = m.style.maxHeight = ''; return; }
      var r = btn.getBoundingClientRect(), w = m.offsetWidth, gap = 4;
      var left = Math.max(8, Math.min(r.right - w, window.innerWidth - w - 8));
      var below = window.innerHeight - r.bottom - gap - 8, above = r.top - gap - 8;
      var up = below < 240 && above > below;
      m.style.left = left + 'px';
      m.style.maxHeight = Math.min(520, up ? above : below) + 'px';
      m.style.top = (up ? r.top - gap - Math.min(m.scrollHeight, 520, above) : r.bottom + gap) + 'px';
    }
    if (DESIGN) {
      var refloat = function () {
        var m = root.querySelector('.bm-fields-menu.bm-float-menu');
        if (m && !m.hidden) placeFloating(m, m.parentNode.querySelector('[data-action="fields-menu"]'));
      };
      window.addEventListener('resize', refloat);
      document.addEventListener('scroll', refloat, true);
    }
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.bm-type, .bm-more, .bm-fields')) closeMenus();
    });

    // Re-render the lines but keep the "Legg til/fjern felter" drawer open on the same line
    // Field picker changed: redraw only the lines. The open menu is left as it is,
    // so it keeps its place and scroll position, and the pane does not jump.
    function rerenderLinesOnly() {
      var c = ctx(), scroller = root.closest('.bm-detail') || root, top = scroller.scrollTop;
      c.st.lines.forEach(function (l) {
        var box = root.querySelector('[data-line="' + l.id + '"]');
        if (box) box.outerHTML = lineHtml(l, box.classList.contains('bm-line--open'));
      });
      scroller.scrollTop = top;
    }
    function rerenderKeepingMenu() {
      rerenderLinesOnly();
      // Tilbakestill: the switches change too; refresh them in place
      var m = root.querySelector('.bm-fields-menu');
      if (!m) return;
      m.querySelectorAll('[data-lf]').forEach(function (t) {
        var f = lfDef(t.dataset.lf);
        if (!f.locked && !f.unavailable) t.checked = !!lineFields.on[f.key];
      });
    }

    root.addEventListener('click', function (e) {
      if (!e.target.closest('.bm-type, .bm-more, .bm-fields')) closeMenus();

      var head = e.target.closest('.bm-line-head');
      if (head) {
        var r = lineOf(head);
        var open = !r.box.classList.contains('bm-line--open');
        r.c.st.open[r.line.id] = open;
        r.box.classList.toggle('bm-line--open', open);
        head.setAttribute('aria-expanded', String(open));
        head.lastElementChild.outerHTML = open ? I.chevronUp : I.chevronDown;
        // Keep the open/close-all icon by the total in sync
        var allBtn = root.querySelector('[data-action="toggle-all-lines"]');
        if (allBtn) {
          var any = r.c.st.lines.some(function (l) { return r.c.st.open[l.id]; });
          var label = any ? 'Lukk alle kostnader' : 'Åpne alle kostnader';
          allBtn.innerHTML = any ? I.collapseAll : I.expandAll;
          allBtn.title = label;
          allBtn.setAttribute('aria-label', label);
        }
        return;
      }
      var col = e.target.closest('[data-collapse]');
      if (col) {
        var sec = col.closest('.bm-section');
        var collapsed = sec.classList.toggle('bm-section--collapsed');
        col.innerHTML = collapsed ? I.chevronDown : I.chevronUp;
        col.title = collapsed ? 'Vis' : 'Skjul';
        return;
      }
      var b = e.target.closest('[data-action]');
      var t = e.target.closest('[data-type]');
      if (t) {
        var v = getVoucher();
        v.bilagstype = t.dataset.type;
        v.type = v.bilagstype;
        root.dispatchEvent(new CustomEvent('voucherchange', { bubbles: true, detail: { what: 'type' } }));
        root.querySelector('[data-type-label]').textContent = v.bilagstype;
        root.querySelector('.bm-form-slot').innerHTML = formHtml(v, detailState(v));
        root.querySelector('.bm-status-list').innerHTML = statusesHtml(v, detailState(v));
        root.querySelector('.bm-error-slot').innerHTML = '';
        detailState(v).showErrors = false;
        root.querySelectorAll('[data-type]').forEach(function (o) { o.classList.toggle('drawer-option--selected', o === t); });
        closeTypeMenu();
        return;
      }
      if (!b) return;
      if (b.dataset.action === 'type-menu' || b.dataset.action === 'more-menu') toggleMenu(b);
      if (b.dataset.action === 'fields-menu') {
        b.parentNode.querySelector('.bm-fields-menu').innerHTML = fieldsMenuHtml();
        toggleMenu(b);
      }
      if (b.dataset.action === 'fields-reset') {
        lineFields = lfDefault();
        saveLineFields();
        rerenderKeepingMenu();
        return;
      }
      if (b.dataset.action === 'toggle-all-lines') {
        var ts = ctx().st;
        var anyOpen = ts.lines.some(function (l) { return ts.open[l.id]; });
        ts.lines.forEach(function (l) { ts.open[l.id] = !anyOpen; });
        rerenderCosts();
        return;
      }
      var ca = b.dataset.action;
      if (ca === 'toggle-comments' || ca === 'add-comment' || ca === 'cancel-comment' || ca === 'save-comment' || ca === 'delete-comment') {
        var cs = ctx().st;
        if (ca === 'toggle-comments') {
          cs.commentsOpen = !cs.commentsOpen;
          // Opening marks the comments as read
          if (cs.commentsOpen) cs.comments.forEach(function (c) { c.unread = false; });
        }
        if (ca === 'add-comment') cs.composing = true;
        if (ca === 'cancel-comment') cs.composing = false;
        if (ca === 'save-comment') {
          var text = root.querySelector('[data-comment-text]').value.trim();
          if (!text) { root.querySelector('[data-comment-text]').focus(); return; }
          cs.comments.push({ name: ME.name, initials: ME.initials, time: nowLabel(), text: text, mine: true });
          cs.composing = false;
        }
        if (ca === 'delete-comment') {
          var ci = Number(b.dataset.index), gone = cs.comments.splice(ci, 1)[0], cOwner = ctx().v;
          notify('Kommentaren er slettet', {
            undo: function () {
              var s2 = detailState(cOwner);
              s2.comments.splice(ci, 0, gone);
              if (getVoucher() === cOwner) {
                root.querySelector('.bm-comments-slot').innerHTML = commentsHtml(s2);
                root.dispatchEvent(new CustomEvent('voucherchange', { bubbles: true, detail: { what: 'comments' } }));
              }
            }
          });
        }
        root.querySelector('.bm-comments-slot').innerHTML = commentsHtml(cs);
        root.dispatchEvent(new CustomEvent('voucherchange', { bubbles: true, detail: { what: 'comments' } }));
        var ta = root.querySelector('[data-comment-text]');
        if (ta) { ta.focus(); ta.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
        else if (ca === 'toggle-comments' && cs.commentsOpen) root.querySelector('.bm-comments-slot').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }
      if (b.dataset.action === 'book-other') {
        closeMenus();
        openBookOther(root, getVoucher());
      }
      if (b.dataset.action === 'add-cost') {
        var c = ctx();
        var line = newLine(c.v, '', 0, false);
        c.st.lines.push(line);
        c.st.open[line.id] = true;
        rerenderCosts();
        var input = root.querySelector('[data-line="' + line.id + '"] [data-field="name"]');
        if (input) input.focus();
      }
      if (b.dataset.action === 'remove-line') {
        var rl = lineOf(b);
        var idx = rl.c.st.lines.indexOf(rl.line);
        var removed = rl.line, owner = rl.c.v;
        rl.c.st.lines.splice(idx, 1);
        rerenderCosts();
        notify('Kostnaden er slettet', {
          body: esc(removed.name || 'Ny kostnad') + ' · ' + nok(removed.amount),
          undo: function () {
            detailState(owner).lines.splice(idx, 0, removed);
            if (getVoucher() === owner) rerenderCosts();
          }
        });
      }
    });

    root.addEventListener('change', function (e) {
      var key = e.target.dataset.lf;
      if (!key) return;
      lineFields.on[key] = e.target.checked;
      saveLineFields();
      rerenderLinesOnly();
    });
    // Fakturadetaljer: store, mirror onto the voucher, drop the suggestion once edited
    function dropInvAuto(el, key) {
      var inv = ctx().st.invoice;
      if (!inv.auto[key]) return;
      inv.auto[key] = false;
      var wrap = el.closest('.bm-auto');
      if (wrap) { wrap.parentNode.replaceChild(el, wrap); el.focus(); }
    }
    function setInv(el) {
      var k = el.dataset.inv, c = ctx();
      c.st.invoice[k] = el.value;
      if (k === 'forfall' || k === 'fakturadato' || k === 'fakturanummer' || k === 'leverandor') c.v[k] = el.value;
      dropInvAuto(el, k);
    }
    root.addEventListener('input', function (e) { if (e.target.dataset.inv && e.target.tagName !== 'SELECT' && e.target.type !== 'date') setInv(e.target); });
    root.addEventListener('change', function (e) { if (e.target.dataset.inv) setInv(e.target); });

    // Prototype auto-save feedback: cloud with arrows while typing, then the saved cloud
    var saveTimer;
    function signalSaving(e) {
      if (!e.target.closest('input, select, textarea') || e.target.closest('.bm-fields-menu, .bm-type-menu, .bm-ct-tools, .bm-ct-batch, [data-ol-check], [data-cg-check], [data-ct-all]')) return;
      var icon = root.querySelector('.bm-saved');
      if (!icon) return;
      icon.innerHTML = I.saving;
      icon.title = 'Lagrer …';
      icon.classList.add('bm-saved--saving');
      var label = root.querySelector('.bm-saved-label');
      if (label) label.textContent = 'Lagrer …';
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () {
        icon.innerHTML = I.saved;
        icon.title = 'Lagret';
        icon.classList.remove('bm-saved--saving');
        if (label) label.textContent = 'Lagret';
        // The table reads from the same state: refresh it once typing pauses
        root.dispatchEvent(new CustomEvent('voucherchange', { bubbles: true, detail: { what: 'fields' } }));
      }, 700);
      // Live re-validation once errors are showing
      var c = ctx();
      if (c.st.showErrors) setTimeout(function () { checkVoucher(root, c.v, false); }, 0);
    }
    root.addEventListener('input', signalSaving);
    root.addEventListener('change', signalSaving);

    // Summary links jump to the field
    root.addEventListener('click', function (e) {
      var a = e.target.closest('[data-err-link]');
      if (!a) return;
      e.preventDefault();
      var el = document.getElementById(a.dataset.errLink);
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.focus(); }
    });

    root.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && e.target.closest('.bm-type, .bm-more')) { closeMenus(); e.stopPropagation(); }
    });

    /* Tab / Shift+Tab inside the registration form (both modes: a fix Thale moved
     * into Utvikling on 2026-10-19). Leaving a field can
     * redraw it (a suggestion becomes the user's own, a line or form re-renders),
     * which would drop the element focus was going to. So the pane moves focus
     * itself: commit the field first, then find the next/previous one again. */
    var FOCUSABLE = 'input:not([type="hidden"]):not([disabled]):not([readonly]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), a[href]';
    function focusables() {
      return Array.prototype.filter.call(root.querySelectorAll(FOCUSABLE), function (el) {
        return el.offsetParent !== null && !el.closest('[hidden]') && el.tabIndex !== -1;
      });
    }
    // A selector that finds the same control again after a re-render
    function keyOf(el) {
      var d = el.dataset, box;
      if (d.field && (box = el.closest('[data-line]'))) return '[data-line="' + box.dataset.line + '"] [data-field="' + d.field + '"]';
      if (d.cf && (box = el.closest('[data-cg]'))) return '[data-cg="' + box.dataset.cg + '"] [data-cf="' + d.cf + '"]';
      if (d.of && (box = el.closest('[data-ol]'))) return '[data-ol="' + box.dataset.ol + '"] [data-of="' + d.of + '"]';
      if (d.f && (box = el.closest('[data-row]'))) return '[data-row="' + box.dataset.row + '"] [data-f="' + d.f + '"]';
      if (d.action && (box = el.closest('[data-line]'))) return '[data-line="' + box.dataset.line + '"] [data-action="' + d.action + '"]';
      if (d.action && (box = el.closest('[data-row]'))) return '[data-row="' + box.dataset.row + '"] [data-action="' + d.action + '"]';
      if (d.h) return '[data-h="' + d.h + '"]';
      if (d.inv) return '[data-inv="' + d.inv + '"]';
      if (d.pay) return '[data-pay="' + d.pay + '"]';
      if (d.field) return '[data-field="' + d.field + '"]';
      if (d.action) return '[data-action="' + d.action + '"]';
      if (el.id) return '#' + el.id;
      return null;
    }
    root.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab' || e.altKey || e.ctrlKey || e.metaKey) return;
      var step = e.shiftKey ? -1 : 1;
      var list = focusables(), i = list.indexOf(document.activeElement);
      if (i === -1) return;
      if (i + step < 0 || i + step >= list.length) return;   // first/last field: leave the pane as usual
      e.preventDefault();
      var curKey = keyOf(list[i]), fallbackKey = keyOf(list[i + step]);
      document.activeElement.blur();             // fires change → may re-render or enable fields
      // Work out the order again after the change (a field may have appeared)
      var again = focusables();
      var cur = curKey ? root.querySelector(curKey) : null;
      var j = cur ? again.indexOf(cur) : -1;
      var target = j !== -1 ? again[j + step] : (fallbackKey ? root.querySelector(fallbackKey) : null);
      if (!target || !target.isConnected) target = again[Math.max(0, Math.min(i + step, again.length - 1))];
      if (target) target.focus();
    });

    /* DESIGN: Antall stepper, Interntransaksjon, Fakturabeløp and the comments link */
    root.addEventListener('click', function (e) {
      var st = e.target.closest('[data-step]');
      if (st) {
        var r = lineOf(st);
        var inp = st.parentNode.querySelector('input');
        var n = Math.max(0, (Number(inp.value) || 0) + Number(st.dataset.step));
        inp.value = n;
        if (r) r.line[st.dataset.stepField] = n;
        return;
      }
      if (e.target.closest('[data-action="order-lines"]')) {
        var oc = ctx();
        openOrderLines(oc.v, oc.st, function () { rerenderCosts(); root.dispatchEvent(new CustomEvent('voucherchange', { bubbles: true, detail: { what: 'lines' } })); }, e.target.closest('[data-action="order-lines"]'));
        return;
      }
      if (e.target.closest('[data-action="goto-comments"]')) {
        var cs = ctx().st;
        cs.commentsOpen = true;
        cs.comments.forEach(function (c) { c.unread = false; });
        var slot = root.querySelector('.bm-comments-slot');
        slot.innerHTML = commentsHtml(cs);
        slot.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    root.addEventListener('change', function (e) {
      if (e.target.matches('[data-inv-intern]')) { ctx().st.invoice.intern = e.target.checked; return; }
      if (e.target.matches('[data-inv-belop]')) {
        var c = ctx();
        c.v.belop = parseAmount(e.target.value);
        e.target.value = amountInput(c.v.belop);
        var tot = root.querySelector('.bm-inv-total');
        if (tot) tot.textContent = nok(c.v.belop);
        refreshTotals();
        root.dispatchEvent(new CustomEvent('voucherchange', { bubbles: true, detail: { what: 'fields' } }));
      }
    });

    // Live updates while typing
    root.addEventListener('input', function (e) {
      var f = e.target.dataset.field;
      var r = f && lineOf(e.target);
      if (!r) return;
      if ((f === 'name' || f === 'amount') && r.line.auto[f]) {
        r.line.auto[f] = false;
        var w = e.target.closest('.bm-auto');
        if (w) { w.parentNode.replaceChild(e.target, w); e.target.focus(); }
        var am = e.target.closest('.bm-amount--auto');
        if (am) {
          am.classList.remove('bm-amount--auto');
          var ic = am.querySelector('.bm-auto-icon-inline');
          if (ic) ic.remove();
        }
      }
      if (f === 'antall') r.line.antall = e.target.value;
      if (f === 'periodCount') r.line.periodCount = e.target.value;
      if (f === 'paslag' || f === 'videreRabatt') r.line[f] = parseAmount(e.target.value);
      if (f === 'viderePris' || f === 'eksMva') r.line[f] = parseAmount(e.target.value);
      if (f === 'name') {
        r.line.name = e.target.value;
        updateLineHead(r);
      }
      if (f === 'amount') {
        r.line.amount = parseAmount(e.target.value);
        r.line.amountSet = e.target.value.trim() !== '';
        r.box.querySelector('.bm-line-amount').textContent = nok(r.line.amount);
        refreshTotals();
      }
    });

    // Payment fields: store the value; editing a suggestion makes it the user's own
    function dropAuto(el, key) {
      var p = ctx().st.payment;
      if (!p.auto[key]) return;
      p.auto[key] = false;
      var wrap = el.closest('.bm-auto');
      if (wrap) { wrap.parentNode.replaceChild(el, wrap); el.focus(); }
      var amount = el.closest('.bm-amount');
      if (amount) {
        amount.classList.remove('bm-amount--auto');
        var icon = amount.querySelector('.bm-auto-icon-inline');
        if (icon) icon.remove();
      }
    }
    root.addEventListener('input', function (e) {
      var k = e.target.dataset.pay;
      if (!k) return;
      var p = ctx().st.payment;
      p[k] = k === 'belop' ? parseAmount(e.target.value) : e.target.value;
      if (k === 'belop' || k === 'kid' || k === 'konto') dropAuto(e.target, k);
    });

    root.addEventListener('change', function (e) {
      var k = e.target.dataset.pay;
      if (k) {
        var p = ctx().st.payment;
        if (k === 'belop') { e.target.value = amountInput(p.belop); return; }
        p[k] = e.target.value;
        if (k === 'dato' || k === 'type' || k === 'til') dropAuto(e.target, k);
        return;
      }
      var f = e.target.dataset.field;
      if (!f) return;
      if (f === 'registerPay') {
        var c = ctx();
        c.st.registerPay = e.target.checked;
        var slot = root.querySelector('.bm-payment-slot');
        slot.innerHTML = DESIGN ? paymentSectionDesign(c.st) : c.st.registerPay ? paymentHtml(c.st) : '';
        if (c.st.registerPay) slot.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }
      var r = lineOf(e.target);
      if (!r) return;
      if (f === 'amount') {
        e.target.value = amountInput(r.line.amount);
        // DESIGN: what is left of the invoice amount lands on a new cost line of its
        // own (user request) — kept up to date while it is still the suggested rest,
        // removed when nothing is left. The new line is open so it can be coded.
        if (DESIGN && r.line.amountSet) splitRest(r.c, r.line);
        return;
      }
      if (f === 'fakturerbar') {
        r.line.fakturerbar = e.target.checked;
        if (!r.line.fakturerbar) { r.line.paslag = 0; r.line.viderePris = 0; r.line.videreMva = ''; r.line.videreRabatt = 0; }
        rerenderLine(r);
        if (r.line.fakturerbar) {
          var pIn = root.querySelector('[data-line="' + r.line.id + '"] [data-field="paslag"]');
          if (pIn) pIn.focus();
        }
        return;
      }
      if (f === 'paslag' || f === 'videreRabatt') { e.target.value = r.line[f] ? amountInput(r.line[f]) : ''; return; }
      if (f === 'name' || f === 'antall') return;
      if (f === 'periodiser') {
        r.line.periodiser = e.target.checked;
        rerenderLine(r);
        if (r.line.periodiser) {
          var pk = root.querySelector('[data-line="' + r.line.id + '"] [data-field="periodKonto"]');
          if (pk) pk.focus();
        }
        return;
      }
      if (f === 'currency') { r.line.currency = e.target.value; return; }
      if (f === 'viderePris' || f === 'eksMva') { e.target.value = r.line[f] ? amountInput(r.line[f]) : ''; return; }
      r.line[f] = e.target.value;
      // The closed line shows account and mva code
      if (f === 'konto' || f === 'mva') updateLineHead(r);
      if (f === 'konto' || f === 'mva') root.dispatchEvent(new CustomEvent('voucherchange', { bubbles: true, detail: { what: 'accounts' } }));
      if (DESIGN && f === 'mva') refreshTotals();
      if (DESIGN && f === 'konto') { rerenderLine(r); return; }
      // Fakturerbar needs a project: re-render so the checkbox enables/disables
      // (supplier invoice lines only)
      if (f === 'prosjekt') {
        if (!r.line.prosjekt) { r.line.fakturerbar = false; r.line.paslag = 0; }
        r.line.auto.prosjekt = false;
        rerenderLine(r);
        return;
      }
      // First real choice: drop the empty "Velg" option
      if (e.target.classList.contains('bm-select-empty') && e.target.value) {
        e.target.classList.remove('bm-select-empty');
        var blank = e.target.querySelector('option[value=""]');
        if (blank) blank.remove();
      }
      // A user choice replaces the automation suggestion
      if (r.line.auto[f]) {
        r.line.auto[f] = false;
        var wrap = e.target.closest('.bm-auto');
        wrap.parentNode.replaceChild(e.target, wrap);
        e.target.focus();
      }
    });

    /* ── Avansert bilag / Tolldeklarasjon / Inntekt ── */
    function form() {
      if (!getVoucher()) return null;   // the pane was closed by the same click
      var c = ctx(), key = FORM_KEY[c.v.bilagstype];
      return key ? { v: c.v, st: c.st, key: key, f: formState(c.v, c.st, key) } : null;
    }
    function rowOf(el) {
      var box = el.closest('[data-row]'), fm = form();
      if (!box || !fm) return null;
      var id = Number(box.dataset.row);
      var list = fm.f.rows.some(function (r) { return r.id === id; }) ? fm.f.rows : (fm.f.payments || []);
      return { box: box, fm: fm, list: list, row: list.filter(function (r) { return r.id === id; })[0] };
    }
    function rerenderForm() {
      var c = ctx();
      root.querySelector('.bm-form-slot').innerHTML = formHtml(c.v, c.st);
      root.querySelector('.bm-status-list').innerHTML = statusesHtml(c.v, c.st);
    }
    // Editing a suggestion makes it the user's own (no longer purple)
    function unwrapAuto(el, auto, key) {
      if (!auto || !auto[key]) return;
      auto[key] = false;
      var w = el.closest('.bm-auto');
      if (w) { w.parentNode.replaceChild(el, w); el.focus(); }
      var am = el.closest('.bm-amount--auto');
      if (am) {
        am.classList.remove('bm-amount--auto');
        var ic = am.querySelector('.bm-auto-icon-inline');
        if (ic) ic.remove();
      }
    }
    var MONEY = { belop: true, grunnlag: true };
    function refreshDerived(fm, r) {
      var total = root.querySelector('[data-total]');
      if (fm.key === 'adv' && total) total.textContent = nok(advTotal(fm.f));
      if (fm.key === 'inc') {
        if (total) total.textContent = nok(incTotal(fm.f));
        root.querySelector('.bm-vat-slot').innerHTML = incSummaryHtml(fm.f);
      }
      if (fm.key === 'toll') {
        if (r) {
          var cell = root.querySelector('[data-row="' + r.id + '"] [data-avgift]');
          if (cell) cell.value = amountInput(tollTax(r));
        }
        if (total) total.textContent = nok(round2(fm.f.rows.reduce(function (t, x) { return t + tollTax(x); }, 0)));
      }
    }

    root.addEventListener('input', function (e) {
      var fm = form();
      if (!fm) return;
      var h = e.target.dataset.h;
      if (h && e.target.tagName !== 'SELECT' && e.target.type !== 'date') {
        fm.f[h] = e.target.value;
        unwrapAuto(e.target, fm.f.auto, h);
        return;
      }
      var k = e.target.dataset.f, r = k && rowOf(e.target);
      if (!r || e.target.tagName === 'SELECT' || e.target.type === 'date') return;
      r.row[k] = MONEY[k] ? parseAmount(e.target.value) : e.target.value;
      unwrapAuto(e.target, r.row.auto, k);
      refreshDerived(r.fm, r.row);
    });

    root.addEventListener('change', function (e) {
      var fm = form();
      if (!fm) return;
      var h = e.target.dataset.h;
      if (h) {
        fm.f[h] = e.target.value;
        unwrapAuto(e.target, fm.f.auto, h);
        if (h === 'valuta') rerenderForm();
        return;
      }
      var k = e.target.dataset.f, r = k && rowOf(e.target);
      if (!r) return;
      if (MONEY[k]) { e.target.value = r.row[k] ? amountInput(r.row[k]) : ''; return; }
      r.row[k] = e.target.value;
      if (e.target.classList.contains('bm-select-empty') && e.target.value) {
        e.target.classList.remove('bm-select-empty');
        var blank = e.target.querySelector('option[value=""]');
        if (blank) blank.remove();
      }
      unwrapAuto(e.target, r.row.auto, k);
      // Toll: the code decides whether Kostnadskonto is needed
      if (r.fm.key === 'toll' && k === 'mva') {
        if (!noDeduction(r.row.mva)) r.row.konto = '';
        rerenderForm();
        var m = root.querySelector('[data-row="' + r.row.id + '"] [data-f="mva"]');
        if (m) m.focus();
        return;
      }
      refreshDerived(r.fm, r.row);
    });

    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-action]');
      var fm = b && form();
      if (!fm) return;
      var a = b.dataset.action;
      if (a === 'row-add') {
        var nr = NEW_ROW[fm.key](fm.v, false);
        fm.f.rows.push(nr);
        rerenderForm();
        var first = root.querySelector('[data-row="' + nr.id + '"] [data-f]');
        if (first) first.focus();
      }
      if (a === 'pay-add') {
        var p = { id: ++rowSeq, type: PAY_TYPES[0], dato: fm.f.dato, belop: incTotal(fm.f), auto: {} };
        fm.f.payments.push(p);
        rerenderForm();
        var pIn = root.querySelector('[data-row="' + p.id + '"] [data-f="belop"]');
        if (pIn) pIn.focus();
      }
      if (a === 'row-copy') {
        var rc = rowOf(b);
        var copy = JSON.parse(JSON.stringify(rc.row));
        copy.id = ++rowSeq; copy.auto = {};
        rc.list.splice(rc.list.indexOf(rc.row) + 1, 0, copy);
        rerenderForm();
      }
      if (a === 'row-remove') {
        var rr = rowOf(b), idx = rr.list.indexOf(rr.row), gone = rr.row, list = rr.list, owner = fm.v;
        list.splice(idx, 1);
        rerenderForm();
        notify(list === fm.f.payments ? 'Innbetalingen er slettet' : 'Raden er slettet', {
          undo: function () {
            list.splice(idx, 0, gone);
            if (getVoucher() === owner) rerenderForm();
          }
        });
      }
    });
  };

  /* ── Workspace ("Viser x selskap") + company tree picker ─────
   * The workspace is the set of companies you focus on. The company filter
   * in the table only offers companies inside the workspace. */
  var WS_KEY = 'konsern-v2-workspace';
  var wsListeners = [];

  function getWorkspace() {
    try {
      var saved = JSON.parse(localStorage.getItem(WS_KEY));
      if (Array.isArray(saved)) {
        var valid = saved.filter(function (n) { return UNITS.indexOf(n) !== -1; });
        // A choice saved in the other group size ("Stort konsern") matches nothing here: start from everything again
        if (saved.length && !valid.length) return UNITS.slice();
        return valid;
      }
    } catch (e) {}
    return UNITS.slice();
  }

  function setWorkspace(list) {
    try { localStorage.setItem(WS_KEY, JSON.stringify(list)); } catch (e) {}
    wsListeners.forEach(function (fn) { fn(list); });
  }

  function subtree(node) {
    var out = node.group ? [] : [node.name];
    (node.children || []).forEach(function (c) { out = out.concat(subtree(c)); });
    return out;
  }

  /* Restrict the tree to `allowed`; nodes outside it hand their children up */
  function pruneTree(nodes, allowed) {
    var out = [];
    nodes.forEach(function (n) {
      var kids = pruneTree(n.children || [], allowed);
      if (n.group) { if (kids.length) out.push({ name: n.name, group: true, children: kids }); }
      else if (allowed.indexOf(n.name) !== -1) out.push({ name: n.name, children: kids });
      else out = out.concat(kids);
    });
    return out;
  }

  function nodeState(node, selected) {
    var names = subtree(node);
    if (!names.length) return 'off';
    var on = names.filter(function (n) { return selected.indexOf(n) !== -1; }).length;
    return on === 0 ? 'off' : on === names.length ? 'on' : 'mixed';
  }

  /*
   * Tree of checkboxes. opts.query filters by name (matches keep their
   * ancestors); opts.variant 'left' (workspace) or 'right' (table filter).
   */
  function treeHtml(nodes, selected, opts, depth) {
    depth = depth || 0;
    var q = (opts.query || '').toLowerCase();
    return nodes.map(function (n) {
      var kids = treeHtml(n.children || [], selected, opts, depth + 1);
      var match = !q || n.name.toLowerCase().indexOf(q) !== -1;
      if (!match && !kids) return '';
      var st = nodeState(n, selected);
      var hasKids = (n.children || []).length > 0;
      var box = '<input type="checkbox" class="checkbox-input" data-node="' + n.name + '"'
        + (st === 'on' ? ' checked' : '') + (st === 'mixed' ? ' data-mixed' : '') + '><span class="checkbox-box"></span>';
      // opts.counts: vouchers per company; a group shows the sum of its companies
      var count = '';
      if (opts.counts) {
        var total = subtree(n).reduce(function (t, name) { return t + (opts.counts[name] || 0); }, 0);
        count = ' <span class="bm-tree-count">(' + total + ')</span>';
      }
      var label = '<span class="bm-tree-name">' + n.name + count + '</span>';
      return '<label class="checkbox-label bm-tree-row bm-tree-row--' + opts.variant
        + (hasKids && opts.variant === 'right' ? ' bm-tree-row--group' : '')
        + (st !== 'off' ? ' bm-tree-row--on' : '') + '" data-depth="' + Math.min(depth, 4) + '">'
        + (opts.variant === 'right' ? label + box : box + label) + '</label>' + kids;
    }).join('');
  }

  // Native indeterminate state can only be set from JS
  function applyMixed(root) {
    root.querySelectorAll('input[data-mixed]').forEach(function (i) { i.indeterminate = true; });
  }

  function toggleNode(name, selected, scope) {
    var node = (function find(nodes) {
      for (var i = 0; i < nodes.length; i++) {
        if (nodes[i].name === name) return nodes[i];
        var f = find(nodes[i].children || []);
        if (f) return f;
      }
    })(scope);
    var names = subtree(node);
    var allOn = names.every(function (n) { return selected.indexOf(n) !== -1; });
    if (allOn) return selected.filter(function (n) { return names.indexOf(n) === -1; });
    return selected.concat(names.filter(function (n) { return selected.indexOf(n) === -1; }));
  }

  function searchBox(placeholder) {
    return '<div class="input-search-wrap bm-tree-search"><input class="input" type="search" placeholder="' + placeholder + '" data-tree-search>'
      + '<span class="input-search-icon">' + I.search + '</span></div>';
  }

  // "8 av 115 selskap" (user screenshot)
  function wsLabel(list) { return list.length + ' av ' + UNITS.length + ' selskap'; }

  /* Two-column picker for a large group (user screenshot) */
  /* Workspace panel for the big groups: two columns that walk the tree one
   * level at a time (Team → Selskap, or Gren → Team → Portefølje → Selskap).
   * path = names from the top down to the row whose children are shown right. */
  function findNode(name, nodes) {
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].name === name) return nodes[i];
      var f = findNode(name, nodes[i].children || []);
      if (f) return f;
    }
    return null;
  }
  function groupRow(t, ws, active) {
    var st = nodeState(t, ws);
    return '<div class="bm-team' + (active ? ' bm-team--active' : '') + '" data-team="' + t.name + '">'
      + '<label class="checkbox-label bm-team-check"><input type="checkbox" class="checkbox-input" data-node="' + t.name + '"'
      + (st === 'on' ? ' checked' : '') + (st === 'mixed' ? ' data-mixed' : '') + '><span class="checkbox-box"></span>'
      + '<span class="bm-tree-name">' + t.name + ' (' + subtree(t).length + ')</span></label>'
      + '<button type="button" class="icon-btn bm-team-open" data-open-team="' + t.name + '" title="Vis innholdet i ' + t.name + '">' + I.chevronRight + '</button>'
      + '</div>';
  }
  // Miller columns (user request): up to three levels side by side, e.g.
  // Gren | Team | Portefølje, then Team | Portefølje | Selskap one step deeper
  var WS_COLS = 3;
  function largePanelHtml(ws, path, query) {
    var q = (query || '').toLowerCase();
    if (q) {
      var hits = [];
      (function walk(ns, parentName) {
        ns.forEach(function (n) {
          if (!(n.children || []).length && n.name.toLowerCase().indexOf(q) !== -1) hits.push({ c: n, t: parentName });
          walk(n.children || [], n.name);
        });
      })(COMPANY_TREE, '');
      return '<div class="bm-ws-col">' + searchBox('Søk i konsernet')
        + '<div class="bm-team-list">' + (hits.length ? hits.map(function (h) { return companyRow(h.c.name, ws, h.t); }).join('') : '<p class="bm-tree-empty">Ingen selskap funnet</p>') + '</div></div>';
    }
    // levels[i] = the rows of level i; path[i] is the open row in that level
    var levels = [COMPANY_TREE];
    path.forEach(function (name) {
      var n = findNode(name, COMPANY_TREE);
      if (n && (n.children || []).length) levels.push(n.children);
    });
    var first = Math.max(0, levels.length - WS_COLS);
    return levels.slice(first).map(function (rows, i) {
      var level = first + i;
      var head = '';
      if (i === 0 && first > 0) head = '<div class="bm-ws-col-head"><button type="button" class="icon-btn" data-up-level title="Tilbake">' + I.chevronLeft + '</button><span>' + path[first - 1] + '</span></div>';
      else if (level > 0) head = '<div class="bm-ws-col-head"><span>' + path[level - 1] + '</span></div>';
      return '<div class="bm-ws-col' + (i > 0 ? ' bm-ws-col--sub' : '') + '" data-level="' + level + '">'
        + (i === 0 ? searchBox('Søk i konsernet') : '') + head
        + '<div class="bm-team-list">' + rows.map(function (t) {
            return (t.children || []).length ? groupRow(t, ws, t.name === path[level]) : companyRow(t.name, ws);
          }).join('') + '</div></div>';
    }).join('');
  }
  function companyRow(name, ws, teamName) {
    return '<label class="checkbox-label bm-tree-row bm-tree-row--left"><input type="checkbox" class="checkbox-input" data-node="' + name + '"'
      + (ws.indexOf(name) !== -1 ? ' checked' : '') + '><span class="checkbox-box"></span>'
      + '<span class="bm-tree-name">' + name + (teamName ? '<span class="bm-team-hint"> · ' + teamName + '</span>' : '') + '</span></label>';
  }

  /* "Stort konsern" switch at the far right of the topbar */
  /* Prototype variant switch next to "Stort konsern" (user request):
   * "Kø" = selected vouchers can go into a work queue, "Ingen kø" = today */
  var QUEUE_KEY = 'konsern-v2-ko';
  var QUEUE_MODE = (function () { try { return localStorage.getItem(QUEUE_KEY) === '1'; } catch (e) { return false; } })();
  function mountModeSwitch() {
    return;   // removed from the topbar (user request, 2026-12-15)
    var right = document.querySelector('.topbar-right');
    if (!right || document.querySelector('.bm-mode')) return;
    var sw = document.createElement('div');
    sw.className = 'switcher bm-mode bm-large';
    sw.setAttribute('role', 'group');
    sw.setAttribute('aria-label', 'Modus');
    sw.innerHTML = [['dev', 'Utvikling'], ['design', 'Design']].map(function (o) {
      var on = (o[0] === 'design') === DESIGN;
      return '<button type="button" class="switcher-btn' + (on ? ' switcher-btn--active' : '') + '" data-mode="' + o[0] + '" aria-pressed="' + on + '">' + o[1] + '</button>';
    }).join('');
    right.appendChild(sw);   // far right of the topbar (user request)
    sw.addEventListener('click', function (e) {
      var b = e.target.closest('[data-mode]');
      if (!b || (b.dataset.mode === 'design') === DESIGN) return;
      try { localStorage.setItem(MODE_KEY, b.dataset.mode); } catch (err) {}
      location.reload();
    });
  }

  /* DESIGN: "Nullstill" in the topbar puts the prototype back to how it starts —
   * bookings, comments, filters, column choices, widths — e.g. between test users.
   * The mode, group size and queue choices are kept. Two steps, no browser dialog
   * (the artifact viewer blocks confirm()). */
  function mountResetButton() {
    var right = document.querySelector('.topbar-right');
    if (!DESIGN || !right || document.querySelector('.bm-reset')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-tertiary btn-small bm-reset';
    btn.textContent = 'Nullstill';
    btn.title = 'Start prototypen på nytt';
    right.appendChild(btn);
    var armed = 0;
    btn.addEventListener('click', function () {
      if (!armed) {
        btn.textContent = 'Klikk igjen for å nullstille';
        armed = setTimeout(function () { armed = 0; btn.textContent = 'Nullstill'; }, 4000);
        return;
      }
      var keep = [MODE_KEY, LARGE_KEY, QUEUE_KEY];
      try {
        Object.keys(localStorage).forEach(function (k) {
          if (k.indexOf('konsern-v2') === 0 && keep.indexOf(k) === -1) localStorage.removeItem(k);
        });
        sessionStorage.clear();
      } catch (err) {}
      location.href = location.pathname;   // also drops #bilag=
    });
  }

  function mountQueueToggle() {
    return;   // removed from the topbar (user request, 2026-12-15)
    var right = document.querySelector('.topbar-right');
    if (!right || document.querySelector('.bm-queue-toggle')) return;
    var l = document.createElement('label');
    l.className = 'toggle-label bm-large bm-queue-toggle';
    l.innerHTML = '<input type="checkbox" class="toggle-input"' + (QUEUE_MODE ? ' checked' : '') + '>'
      + '<span class="toggle-track"><span class="toggle-thumb"></span></span><span data-queue-label>' + (QUEUE_MODE ? 'Kø' : 'Ingen kø') + '</span>';
    right.insertBefore(l, right.querySelector('.bm-large'));
    l.querySelector('input').addEventListener('change', function (e) {
      QUEUE_MODE = e.target.checked;
      try { localStorage.setItem(QUEUE_KEY, QUEUE_MODE ? '1' : '0'); } catch (err) {}
      l.querySelector('[data-queue-label]').textContent = QUEUE_MODE ? 'Kø' : 'Ingen kø';
      window.dispatchEvent(new CustomEvent('kv2-queuemode', { detail: QUEUE_MODE }));
    });
  }

  // Group size switcher in the topbar (user request): Kjempestort / Stort / Lite
  function mountLargeToggle() {
    return;   // removed from the topbar (user request, 2026-12-15)
    var right = document.querySelector('.topbar-right');
    if (!right || document.querySelector('.bm-size')) return;
    var sw = document.createElement('div');
    sw.className = 'switcher bm-size bm-large';
    sw.setAttribute('role', 'group');
    sw.setAttribute('aria-label', 'Konsernstørrelse');
    sw.innerHTML = [['huge', 'Kjempestort konsern'], ['large', 'Stort konsern'], ['small', 'Lite konsern']].map(function (o) {
      return '<button type="button" class="switcher-btn' + (o[0] === SIZE ? ' switcher-btn--active' : '') + '" data-size="' + o[0] + '" aria-pressed="' + (o[0] === SIZE) + '">' + o[1] + '</button>';
    }).join('');
    right.appendChild(sw);
    sw.addEventListener('click', function (e) {
      var b = e.target.closest('[data-size]');
      if (!b || b.dataset.size === SIZE) return;
      try {
        localStorage.setItem(LARGE_KEY, b.dataset.size === 'huge' ? '2' : b.dataset.size === 'large' ? '1' : '0');
        // A different group: start again with every company in the workspace
        localStorage.removeItem(WS_KEY);
        localStorage.removeItem(STORE_KEY);
      } catch (err) {}
      location.hash = '';
      location.reload();
    });
  }


  /* Topbar button next to the company name (rendered by spacesuit.js) */
  function mountWorkspace() {
    var company = document.querySelector('.topbar-company');
    // spacesuit.js builds the topbar on DOMContentLoaded — wait for it
    if (!company && document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', mountWorkspace, { once: true });
      return;
    }
    if (!company || document.querySelector('.bm-ws')) return;
    mountResetButton();
    mountLargeToggle();
    mountQueueToggle();
    mountModeSwitch();   // last: far right in the topbar
    var wrap = document.createElement('div');
    wrap.className = 'drawer-anchor bm-ws';
    wrap.innerHTML = '<button type="button" class="bm-ws-btn" aria-haspopup="dialog" aria-expanded="false">'
      + '<span data-ws-label></span>' + I.chevronDown + '</button>'
      + '<div class="drawer bm-tree-panel bm-ws-panel' + (LARGE ? ' bm-ws-panel--large' : '') + '" role="dialog" aria-label="Velg selskap å arbeide med" hidden>'
      + (LARGE ? '<div class="bm-ws-large" data-large></div>'
        : searchBox('Søk etter selskap') + '<div class="bm-tree" data-tree></div>')
      + '</div>';
    company.insertAdjacentElement('afterend', wrap);

    var btn = wrap.querySelector('.bm-ws-btn');
    var panel = wrap.querySelector('.bm-ws-panel');
    var tree = wrap.querySelector('[data-tree]') || wrap.querySelector('[data-large]');
    var largeBox = wrap.querySelector('[data-large]');
    var search = wrap.querySelector('[data-tree-search]') || { value: '', focus: function () {} };
    var path = [], largeQuery = '';
    var ws = getWorkspace();

    function render() {
      wrap.querySelector('[data-ws-label]').textContent = wsLabel(ws);
      if (largeBox) {
        largeBox.innerHTML = largePanelHtml(ws, path, largeQuery);
        largeBox.classList.toggle('bm-ws-large--open', !!(path.length || largeQuery));
        var s2 = largeBox.querySelector('[data-tree-search]');
        s2.value = largeQuery;
        applyMixed(largeBox);
        return;
      }
      tree.innerHTML = treeHtml(COMPANY_TREE, ws, { variant: 'left', query: search.value }) || '<p class="bm-tree-empty">Ingen selskap funnet</p>';
      applyMixed(tree);
    }
    if (largeBox) {
      largeBox.addEventListener('input', function (e) {
        if (!e.target.matches('[data-tree-search]')) return;
        largeQuery = e.target.value;
        var pos = e.target.selectionStart;
        render();
        var s3 = largeBox.querySelector('[data-tree-search]');
        s3.focus(); s3.setSelectionRange(pos, pos);
      });
      largeBox.addEventListener('click', function (e) {
        // A row in the right column opens one level deeper; one on the left
        // replaces the highlighted row at that level
        // Opening a row cuts the path at that row's level (Finder-style columns)
        function openRow(name, el) {
          var col = el.closest('[data-level]');
          var level = col ? Number(col.dataset.level) : path.length;
          path = path.slice(0, level).concat(name);
          largeQuery = '';
          render();
        }
        var o = e.target.closest('[data-open-team]');
        if (o) { openRow(o.dataset.openTeam, o); return; }
        if (e.target.closest('[data-close-team]')) { path = path.slice(0, -1); render(); return; }
        if (e.target.closest('[data-up-level]')) { path = path.slice(0, -1); render(); return; }
        var row = e.target.closest('.bm-team');
        if (row && !e.target.closest('.bm-team-check')) openRow(row.dataset.team, row);
      });
    }
    function commit(list) { ws = list; render(); setWorkspace(ws); }

    btn.addEventListener('click', function () {
      panel.hidden = !panel.hidden;
      btn.setAttribute('aria-expanded', String(!panel.hidden));
      if (!panel.hidden) {
        search.value = ''; largeQuery = ''; path = []; render();
        (wrap.querySelector('[data-tree-search]') || search).focus();
      }
    });
    if (!largeBox) search.addEventListener('input', render);
    tree.addEventListener('change', function (e) {
      if (e.target.dataset.node) commit(toggleNode(e.target.dataset.node, ws, COMPANY_TREE));
    });
    document.addEventListener('click', function (e) {
      if (!e.target.isConnected) return;
      if (!panel.hidden && !wrap.contains(e.target)) { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
    });
    // Another tab changed the workspace
    window.addEventListener('storage', function (e) {
      if (e.key === WS_KEY) { ws = getWorkspace(); render(); wsListeners.forEach(function (fn) { fn(ws); }); }
    });
    // A page may set the workspace itself (e.g. "Velg alle selskap" on an empty tree): keep the picker in step
    wsListeners.push(function (list) { ws = list; render(); });
    render();
  }

  /*
   * Company filter in the table toolbar (screenshot: "Northstar Automation +1").
   * Options = workspace companies only. onChange(selected) — empty = all in workspace.
   */

  /*
   * Nested company picker: two columns that drill down level by level
   * (Portefølje → Team → selskap). The left column holds the level you came
   * from, the right one the children of the highlighted row. Checkboxes pick a
   * whole branch; the name or the chevron opens it.
   */
  function mountNestedFilter(anchor, onChange, opts) {
    var placeholder = (opts && opts.placeholder) || 'Selskap';
    // opts.single: pick exactly one company (e.g. "Last opp"); groups only navigate
    var single = !!(opts && opts.single);
    var selected = [];
    var path = []; // names of the rows opened so far
    anchor.classList.add('drawer-anchor', 'bm-cf');
    anchor.innerHTML = '<button type="button" class="input bm-cf-btn" aria-haspopup="dialog" aria-expanded="false">'
      + '<span class="bm-cf-label" data-cf-label></span>' + I.chevronDown + '</button>'
      + '<div class="drawer bm-nested-panel" role="dialog" aria-label="Filtrer på selskap" hidden></div>';
    var btn = anchor.querySelector('.bm-cf-btn');
    var panel = anchor.querySelector('.bm-nested-panel');
    var query = '';

    function scope() { return pruneTree(COMPANY_TREE, getWorkspace()); }
    function find(name, nodes) {
      for (var i = 0; i < nodes.length; i++) {
        if (nodes[i].name === name) return nodes[i];
        var f = find(name, nodes[i].children || []);
        if (f) return f;
      }
      return null;
    }
    // A team whose companies are all selected reads as the team (like the flat filter)
    function tokens() {
      var out = [];
      (function walk(nodes) {
        nodes.forEach(function (n) {
          var names = subtree(n);
          if (n.group && names.length && names.every(function (x) { return selected.indexOf(x) !== -1; })) out.push(n.name);
          else {
            if (!n.group && selected.indexOf(n.name) !== -1) out.push(n.name);
            walk(n.children || []);
          }
        });
      })(scope());
      return out;
    }
    function label() {
      var t = tokens();
      if (!t.length) return placeholder;
      return t[0] + (t.length > 1 ? ' +' + (t.length - 1) : '');
    }
    var counts = null;   // vouchers per company, refreshed each time the panel renders
    function row(n, active, hint) {
      var st = nodeState(n, selected);
      var kids = (n.children || []).length > 0;
      var control = single
        ? (n.group ? '' : '<label class="radio-label"><input type="radio" class="radio-input" name="' + anchor.id + '-pick" data-pick="' + n.name + '"'
            + (selected[0] === n.name ? ' checked' : '') + '><span class="radio-circle"></span></label>')
        : '<label class="checkbox-label"><input type="checkbox" class="checkbox-input" data-node="' + n.name + '"'
          + (st === 'on' ? ' checked' : '') + (st === 'mixed' ? ' data-mixed' : '') + '><span class="checkbox-box"></span></label>';
      return '<div class="bm-team' + (active ? ' bm-team--active' : '') + '" data-nest-row="' + n.name + '" data-has-kids="' + kids + '">'
        + control
        + '<span class="bm-tree-name">' + n.name
        + (counts ? ' <span class="bm-tree-count">(' + subtree(n).reduce(function (t, x) { return t + (counts[x] || 0); }, 0) + ')</span>' : '')
        + (hint ? '<span class="bm-team-hint"> · ' + hint + '</span>' : '') + '</span>'
        + (kids ? '<span class="bm-team-open">' + I.chevronRight + '</span>' : '')
        + '</div>';
    }
    function head(title) {
      return '<div class="bm-ws-col-head"><button type="button" class="icon-btn" data-nest-back title="Tilbake">' + I.chevronLeft + '</button><span>' + title + '</span></div>';
    }
    function searchHits(nodes, q, parent, out) {
      nodes.forEach(function (n) {
        if (!n.group && n.name.toLowerCase().indexOf(q) !== -1) out.push({ n: n, parent: parent });
        searchHits(n.children || [], q, n.name, out);
      });
      return out;
    }
    function render() {
      counts = opts && opts.counts ? opts.counts() : null;
      btn.querySelector('[data-cf-label]').textContent = label();
      var tree = scope();
      var left, right = '';
      if (!getWorkspace().length) {
        left = '<p class="bm-tree-empty">Ingen selskap i arbeidsområdet. Velg selskap øverst på siden.</p>';
      } else if (query) {
        var hits = searchHits(tree, query.toLowerCase(), '', []);
        left = '<div class="bm-team-list">' + (hits.length ? hits.map(function (h) { return row({ name: h.n.name, children: [] , _n: h.n }, false, h.parent); }).join('') : '<p class="bm-tree-empty">Ingen selskap funnet</p>') + '</div>';
      } else {
        var nodes = path.map(function (name) { return find(name, tree); });
        if (nodes.indexOf(null) !== -1) { path = []; nodes = []; }
        var current = nodes[nodes.length - 1];
        var parent = nodes.length >= 2 ? nodes[nodes.length - 2] : null;
        var leftList = parent ? parent.children : tree;
        left = (parent ? head(parent.name) : '')
          + '<div class="bm-team-list">' + leftList.map(function (n) { return row(n, current && n.name === current.name); }).join('') + '</div>';
        if (current && (current.children || []).length) {
          right = '<div class="bm-ws-col bm-nested-right">' + head(current.name)
            + '<div class="bm-team-list">' + current.children.map(function (n) { return row(n, false); }).join('') + '</div></div>';
        }
      }
      panel.innerHTML = '<div class="bm-ws-col">' + searchBox('Søk i konsernet') + left + '</div>' + right;
      var s = panel.querySelector('[data-tree-search]');
      s.value = query;
      applyMixed(panel);
      if (query) { s.focus(); s.setSelectionRange(query.length, query.length); }
    }
    function commit(list) {
      selected = UNITS.filter(function (n) { return list.indexOf(n) !== -1; });
      render();
      onChange(selected.slice());
    }
    function setOpen(open) {
      panel.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
    }
    // Two columns are wide: open towards the left when there is no room on the right
    function place() {
      panel.style.left = ''; panel.style.right = '';
      var room = window.innerWidth - anchor.getBoundingClientRect().left;
      var wide = 2 * 280 + 2;   // two fixed columns (.bm-ws-col)
      if (room < wide) { panel.style.left = 'auto'; panel.style.right = '0'; }
    }

    btn.addEventListener('click', function () {
      var willOpen = panel.hidden;
      if (willOpen) { query = ''; path = []; render(); }
      setOpen(willOpen);
      if (willOpen) place();
    });
    panel.addEventListener('input', function (e) {
      if (e.target.matches('[data-tree-search]')) { query = e.target.value; render(); }
    });
    panel.addEventListener('change', function (e) {
      if (e.target.dataset.node) commit(toggleNode(e.target.dataset.node, selected, scope()));
      if (e.target.dataset.pick) { commit([e.target.dataset.pick]); setOpen(false); btn.focus(); }
    });
    panel.addEventListener('click', function (e) {
      if (e.target.closest('[data-nest-back]')) { path = path.slice(0, -1); render(); return; }
      if (e.target.closest('.checkbox-label, .radio-label')) return; // the checkbox / radio itself
      var r = e.target.closest('[data-nest-row]');
      if (!r) return;
      var name = r.getAttribute('data-nest-row');
      if (r.getAttribute('data-has-kids') === 'true') {
        // A row in the right column opens one level deeper; one in the left replaces the highlighted row
        var inRight = !!r.closest('.bm-nested-right');
        path = inRight || path.length === 0 ? path.concat(name) : path.slice(0, -1).concat(name);
        render();
      } else if (single) {
        commit([name]); setOpen(false); btn.focus();
      } else {
        commit(toggleNode(name, selected, scope()));
      }
    });
    document.addEventListener('click', function (e) {
      if (!e.target.isConnected) return;
      if (!panel.hidden && !anchor.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) { setOpen(false); btn.focus(); }
    });
    wsListeners.push(function (ws) {
      path = [];
      commit(selected.filter(function (n) { return ws.indexOf(n) !== -1; }));
    });
    render();
    return {
      clear: function () { commit([]); },
      set: function (list) { commit(list || []); },
      value: function () { return selected.slice(); }
    };
  }

  function mountCompanyFilter(anchor, onChange, opts) {
    var placeholder = (opts && opts.placeholder) || 'Selskap';
    var selected = [];
    anchor.classList.add('drawer-anchor', 'bm-cf');
    anchor.innerHTML = '<button type="button" class="input bm-cf-btn" aria-haspopup="dialog" aria-expanded="false">'
      + '<span class="bm-cf-label" data-cf-label></span>' + I.chevronDown + '</button>'
      + '<div class="drawer bm-tree-panel bm-cf-panel" role="dialog" aria-label="Filtrer på selskap" hidden>'
      + searchBox('Søk etter selskap')
      + '<div class="bm-cf-selected" data-cf-selected></div>'
      + '<div class="bm-tree" data-tree></div></div>';
    var btn = anchor.querySelector('.bm-cf-btn');
    var panel = anchor.querySelector('.bm-cf-panel');
    var tree = anchor.querySelector('[data-tree]');
    var search = anchor.querySelector('[data-tree-search]');
    var chips = anchor.querySelector('[data-cf-selected]');

    function scope() { return pruneTree(COMPANY_TREE, getWorkspace()); }
    // A team whose companies are all selected is shown as the team, not as each company
    function tokens() {
      var out = [];
      (function walk(nodes) {
        nodes.forEach(function (n) {
          var names = subtree(n);
          if (n.group && names.length && names.every(function (x) { return selected.indexOf(x) !== -1; })) {
            out.push({ name: n.name, names: names });
          } else {
            if (!n.group && selected.indexOf(n.name) !== -1) out.push({ name: n.name, names: [n.name] });
            walk(n.children || []);
          }
        });
      })(scope());
      return out;
    }
    function label() {
      var t = tokens();
      if (!t.length) return placeholder;
      return t[0].name + (t.length > 1 ? ' +' + (t.length - 1) : '');
    }
    function render() {
      anchor.querySelector('[data-cf-label]').textContent = label();
      chips.innerHTML = selected.length
        ? '<div class="bm-cf-selected-head"><span>Valgt</span><button type="button" class="btn btn-tertiary btn-small" data-cf-clear>Fjern alle</button></div>'
          + '<div class="bm-cf-chips">' + tokens().map(function (t) {
            return '<span class="chip bm-cf-chip">' + t.name + '<button type="button" class="bm-cf-chip-x" data-cf-remove="' + t.name + '" aria-label="Fjern ' + t.name + '">' + I.close + '</button></span>';
          }).join('') + '</div>'
        : '';
      var ws = getWorkspace();
      tree.innerHTML = ws.length
        ? (treeHtml(scope(), selected, { variant: 'right', query: search.value, counts: opts && opts.counts ? opts.counts() : null }) || '<p class="bm-tree-empty">Ingen selskap funnet</p>')
        : '<p class="bm-tree-empty">Ingen selskap i arbeidsområdet. Velg selskap øverst på siden.</p>';
      applyMixed(tree);
    }
    function commit(list) {
      // Keep the order of the konsern structure
      selected = UNITS.filter(function (n) { return list.indexOf(n) !== -1; });
      render();
      onChange(selected.slice());
    }

    btn.addEventListener('click', function () {
      panel.hidden = !panel.hidden;
      btn.setAttribute('aria-expanded', String(!panel.hidden));
      if (!panel.hidden) { search.value = ''; render(); search.focus(); }
    });
    search.addEventListener('input', render);
    tree.addEventListener('change', function (e) {
      if (e.target.dataset.node) commit(toggleNode(e.target.dataset.node, selected, scope()));
    });
    chips.addEventListener('click', function (e) {
      var x = e.target.closest('[data-cf-remove]');
      // Removing a team chip removes all of its companies
      if (x) {
        var t = tokens().filter(function (t) { return t.name === x.dataset.cfRemove; })[0];
        var gone = t ? t.names : [x.dataset.cfRemove];
        commit(selected.filter(function (n) { return gone.indexOf(n) === -1; }));
      }
      if (e.target.closest('[data-cf-clear]')) commit([]);
    });
    document.addEventListener('click', function (e) {
      if (!e.target.isConnected) return;
      if (!panel.hidden && !anchor.contains(e.target)) { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
    });
    // Workspace changed: drop filter choices that fell outside it
    wsListeners.push(function (ws) {
      commit(selected.filter(function (n) { return ws.indexOf(n) !== -1; }));
    });
    render();
    return { clear: function () { commit([]); } };
  }

  /* ── "Bokfør i et annet selskap" (system .modal) ───────────── */
  var bookOtherModal;
  function openBookOther(root, v) {
    if (!bookOtherModal) {
      bookOtherModal = document.createElement('div');
      bookOtherModal.className = 'modal-backdrop';
      bookOtherModal.hidden = true;
      bookOtherModal.innerHTML =
        '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="bookOtherTitle">'
        + '<div class="modal-header"><p class="modal-title" id="bookOtherTitle">Bokfør i et annet selskap</p>'
        + '<p class="modal-subtitle" data-bo-sub></p></div>'
        + '<button class="modal-close" type="button" aria-label="Lukk" data-bo-close>' + I.close + '</button>'
        + '<div class="modal-body">'
        + '<div class="form-group"><label class="input-label" for="bookOtherSelect">Selskap <span class="required">*</span></label>'
        + '<select class="input" id="bookOtherSelect"></select></div>'
        + '<div data-bo-error></div>'
        + '</div>'
        + '<div class="modal-footer">'
        + '<button class="btn btn-primary" type="button" data-bo-confirm>Bokfør</button>'
        + '<button class="btn btn-secondary" type="button" data-bo-close>Avbryt</button>'
        + '</div></div>';
      document.body.appendChild(bookOtherModal);
      bookOtherModal.addEventListener('click', function (e) {
        if (e.target === bookOtherModal || e.target.closest('[data-bo-close]')) bookOtherModal.hidden = true;
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !bookOtherModal.hidden) { bookOtherModal.hidden = true; e.stopImmediatePropagation(); }
      }, true);
    }
    var sel = bookOtherModal.querySelector('#bookOtherSelect');
    sel.innerHTML = '<option value="">Velg selskap</option>' + UNITS.filter(function (u) { return u !== v.selskap; })
      .map(function (u) { return '<option>' + u + '</option>'; }).join('');
    bookOtherModal.querySelector('[data-bo-sub]').textContent = v.leverandor + ' · ' + nok(v.belop) + ' · registrert på ' + v.selskap;
    bookOtherModal.querySelector('[data-bo-error]').innerHTML = '';
    bookOtherModal.querySelector('[data-bo-confirm]').onclick = function () {
      // Problems in the voucher itself are shown in the panel, by the fields
      if (sel.value && validateVoucher(v)) {
        bookOtherModal.hidden = true;
        checkVoucher(root, v);
        return;
      }
      var msg = !sel.value ? 'Velg hvilket selskap bilaget skal bokføres i.' : '';
      if (msg) {
        bookOtherModal.querySelector('[data-bo-error]').innerHTML =
          '<div class="alert alert--error">' + I.info.replace('<svg', '<svg class="alert-icon"') + '<p class="alert-message">' + msg + '</p></div>';
        return;
      }
      v.selskap = sel.value;
      bookOtherModal.hidden = true;
      // Hand over to the page's normal Bokfør flow (toast + next voucher)
      root.querySelector('[data-action="book"]').click();
    };
    bookOtherModal.hidden = false;
    sel.focus();
  }

  /* ── Generated invoice documents (one per voucher, for user tests) ──
   * Built from the voucher's own data so the document matches the list and
   * the suggested fields. Fictional, and marked as example data. */
  function docNo(n) {
    return n.toLocaleString('nb-NO', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/ /g, ' ');
  }

  function invoiceDocHtml(v) {
    var rate = parseFloat(v.mva) / 100 || 0;
    var lines = seedLines(v);
    if (!lines.length) lines = [[v.beskrivelse, v.belop]];
    var title = v.doc === 'Kreditnota' ? 'KREDITNOTA' : v.doc === 'Kvittering' ? 'KVITTERING' : 'FAKTURA';
    var rows = lines.map(function (l) {
      var inkl = l[1], eks = Math.round(inkl / (1 + rate) * 100) / 100;
      return '<tr><td>' + esc(l[0]) + '</td><td class="bm-doc-num">' + docNo(eks) + '</td><td class="bm-doc-num">' + (v.mva || '–') + '</td><td class="bm-doc-num">' + docNo(inkl) + '</td></tr>';
    }).join('');
    var total = v.belop, net = Math.round(total / (1 + rate) * 100) / 100, vat = Math.round((total - net) * 100) / 100;
    var orgnr = String(900000000 + (v.base || v.id) * 7919137 % 99999999).slice(0, 9).replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
    return '<article class="bm-pdf-page bm-doc" aria-label="' + title.toLowerCase() + ' ' + esc(v.fakturanummer || '') + '">'
      + '<header class="bm-doc-head"><div><p class="bm-doc-supplier">' + esc(v.leverandor) + '</p>'
      + '<p class="bm-doc-muted">Org.nr. ' + orgnr + ' MVA<br>' + esc(v.avsender || '') + '</p></div>'
      + '<div class="bm-doc-meta"><h3 class="bm-doc-title">' + title + '</h3>'
      + '<dl><dt>Fakturanr.</dt><dd>' + esc(v.fakturanummer || '–') + '</dd>'
      + '<dt>Fakturadato</dt><dd>' + isoToNo(v.fakturadato) + '</dd>'
      + '<dt>Forfallsdato</dt><dd>' + isoToNo(v.forfall) + '</dd></dl></div></header>'
      + '<section class="bm-doc-to"><p class="bm-doc-muted">Faktureres til</p><p>' + esc(v.selskap) + '</p>'
      + (v.kjopersRef ? '<p class="bm-doc-muted">Deres ref.: ' + esc(v.kjopersRef) + '</p>' : '') + '</section>'
      + '<table class="bm-doc-lines"><thead><tr><th>Beskrivelse</th><th class="bm-doc-num">Beløp ekskl. mva</th><th class="bm-doc-num">Mva</th><th class="bm-doc-num">Beløp</th></tr></thead>'
      + '<tbody>' + rows + '</tbody></table>'
      + '<dl class="bm-doc-sum"><dt>Sum ekskl. mva</dt><dd>' + docNo(net) + '</dd><dt>Mva ' + (v.mva || '') + '</dt><dd>' + docNo(vat) + '</dd>'
      + '<dt class="bm-doc-total">Å betale (NOK)</dt><dd class="bm-doc-total">' + docNo(total) + '</dd></dl>'
      + '<section class="bm-doc-pay"><p><span class="bm-doc-muted">Kontonummer</span> ' + (v.bankkonto || '–') + '</p>'
      + '<p><span class="bm-doc-muted">KID</span> ' + (v.kid || '–') + '</p>'
      + '<p><span class="bm-doc-muted">Betalingsfrist</span> ' + isoToNo(v.forfall) + '</p></section>'
      + '<footer class="bm-doc-foot">Eksempeldata for brukertest · Side 1 av 1</footer>'
      + '</article>';
  }

  /* Show this voucher's document in a viewer built by renderPdfViewer */
  window.showVoucherPdf = function (el, v) {
    if (!el || !v) return;
    var name = (v.doc === 'Kreditnota' ? 'Kreditnota ' : v.doc === 'Kvittering' ? 'Kvittering ' : 'Faktura ') + (v.fakturanummer || v.id) + '.pdf';
    el.querySelector('[data-pdf-name]').textContent = name;
    el.querySelector('[data-pdf-pages]').textContent = '1 side';
    var body = el.querySelector('[data-pdf-body]');
    body.innerHTML = invoiceDocHtml(v);
    body.scrollTop = 0;
    if (el.__pdfRefresh) el.__pdfRefresh();
  };

  /* ── PDF viewer (packages/pdf toolbar: left / center / right) ── */
  window.renderPdfViewer = function (el, onClose) {
    el.innerHTML =
      '<div class="bm-pdf-header">'
      + '<div class="bm-pdf-title"><span class="bm-pdf-filename" data-pdf-name>Faktura.pdf</span>'
      + '<button type="button" class="icon-btn" data-pdf="close" title="Skjul vedlegg">' + I.close + '</button></div>'
      + '<div class="bm-pdf-toolbar">'
      + '<div class="bm-pdf-group"><button type="button" class="icon-btn" data-pdf="prev" title="Forrige side">' + I.chevronLeft + '</button>'
      + '<span class="bm-pdf-pages" data-pdf-pages>1 side</span>'
      + '<button type="button" class="icon-btn" data-pdf="next" title="Neste side">' + I.chevronRight + '</button></div>'
      + '<div class="bm-pdf-group bm-pdf-group--center">'
      + '<button type="button" class="icon-btn" data-pdf="fit-page" title="Tilpass side">' + I.fitPage + '</button>'
      + '<button type="button" class="icon-btn" data-pdf="fit-width" title="Tilpass bredde">' + I.fitWidth + '</button>'
      + '<button type="button" class="icon-btn" data-pdf="zoom-in" title="Zoom inn">' + I.zoomIn + '</button>'
      + '<button type="button" class="icon-btn" data-pdf="zoom-out" title="Zoom ut">' + I.zoomOut + '</button></div>'
      + '<div class="bm-pdf-group bm-pdf-group--right">'
      + '<button type="button" class="icon-btn" data-pdf="rotate" title="Roter">' + I.rotate + '</button>'
      + '<button type="button" class="icon-btn" title="Last ned">' + I.download + '</button>'
      + '<button type="button" class="icon-btn" data-pdf="print" title="Skriv ut">' + I.print + '</button></div>'
      + '</div></div>'
      + '<div class="bm-pdf-body" data-pdf-body></div>';

    var zoom = 1, rot = 0, page = 0;
    var pages = el.querySelectorAll('.bm-pdf-page');
    // showVoucherPdf replaces the pages; keep the zoom/rotation working on the new ones
    el.__pdfRefresh = function () { pages = el.querySelectorAll('.bm-pdf-page'); page = 0; apply(); };
    var body = el.querySelector('.bm-pdf-body');
    function apply() {
      pages.forEach(function (p) { p.style.transform = 'scale(' + zoom + ') rotate(' + rot + 'deg)'; });
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pdf]');
      if (!b) return;
      var a = b.getAttribute('data-pdf');
      if (a === 'close') onClose && onClose();
      if (a === 'zoom-in') zoom = Math.min(2, zoom + 0.1);
      if (a === 'zoom-out') zoom = Math.max(0.5, zoom - 0.1);
      if (a === 'fit-page' || a === 'fit-width') zoom = 1;
      if (a === 'rotate') rot = (rot + 90) % 360;
      if (a === 'print') window.print();
      if (a === 'prev' || a === 'next') {
        page = Math.max(0, Math.min(pages.length - 1, page + (a === 'next' ? 1 : -1)));
        // Header floats over the pages, so stop just below it
        var headerH = el.querySelector('.bm-pdf-header').offsetHeight;
        body.scrollTo({ top: pages[page].offsetTop - headerH - 8, behavior: 'smooth' });
      }
      apply();
    });
  };

  /* ── Toast ─────────────────────────────────────────────────── */
  /*
   * Toast (Figma "Toast" 1581:27405): top centre, stacks downwards, closes by
   * itself. opts.body = second line, opts.undo = function → shows "Angre".
   */
  window.notify = function (title, opts) {
    opts = opts || {};
    var stack = document.querySelector('.bm-toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.className = 'bm-toast-stack';
      stack.setAttribute('aria-live', 'polite');
      document.body.appendChild(stack);
    }
    var t = document.createElement('div');
    t.className = 'bm-toast';
    t.setAttribute('role', 'status');
    t.innerHTML = (opts.icon || I.approved).replace('<svg', '<svg class="bm-toast-icon"')
      + '<div class="bm-toast-text"><p class="bm-toast-title">' + title + '</p>'
      + (opts.body ? '<p class="bm-toast-body">' + opts.body + '</p>' : '') + '</div>'
      + (opts.undo ? '<button type="button" class="btn btn-tertiary btn-small" data-toast-undo>Angre</button>' : '')
      + '<button type="button" class="icon-btn bm-toast-close" data-toast-close title="Lukk">' + I.close + '</button>';
    stack.appendChild(t);
    var timer = setTimeout(close, opts.undo ? 8000 : 4000);
    function close() { clearTimeout(timer); t.remove(); }
    t.querySelector('[data-toast-close]').addEventListener('click', close);
    var undo = t.querySelector('[data-toast-undo]');
    if (undo) undo.addEventListener('click', function () { close(); opts.undo(); });
    // Pause while the pointer is on it, so "Angre" is reachable
    t.addEventListener('mouseenter', function () { clearTimeout(timer); });
    t.addEventListener('mouseleave', function () { timer = setTimeout(close, 3000); });
  };

  /* Visningsvalg columns (Figma 3217:94311, side screenshot). Selskap is fixed.
   * compact: shown while the detail pane is open. on: visible by default. */
  // Default order (user list); everything after Avdeling is opt-in via Visningsvalg
  var COLUMNS = [
    { key: 'leverandor',           label: 'Leverandør', on: true, compact: true },
    { key: 'belop',                label: 'Beløp', on: true, compact: true, num: true },
    { key: 'kostnadskonto',        label: 'Kostnadskonto', on: true },
    { key: 'mva',                  label: 'Mva', on: true },
    { key: 'beskrivelse',          label: 'Beskrivelse', on: true, compact: true },
    { key: 'forfall',              label: 'Forfallsdato', on: true, compact: true },
    { key: 'fakturadato',          label: 'Fakturadato', on: true },
    { key: 'fakturanummer',        label: 'Fakturanummer', on: true },
    { key: 'type',                 label: 'Type', on: true },
    { key: 'prosjekt',             label: 'Prosjekt', on: true },
    { key: 'avdeling',             label: 'Avdeling', on: true },
    // Payment
    { key: 'betaling',             label: 'Betaling' },
    { key: 'bankkonto',            label: 'Bankkontonummer' },
    { key: 'kid',                  label: 'KID' },
    // Receipt
    { key: 'mottatt',              label: 'Mottatt' },
    { key: 'avsender',             label: 'Avsender' },
    { key: 'lastetOppAv',          label: 'Lastet opp av' },
    // References
    { key: 'deresKontakt',         label: 'Deres kontakt' },
    { key: 'kjopersRef',           label: 'Kjøpers ref.' },
    { key: 'selgersRef',           label: 'Selgers ref.' },
    { key: 'kjopersBestillingsnr', label: 'Kjøpers bestillingsnr.' },
    { key: 'kundensOrdrenr',       label: 'Kundens ordrenr.' },
    { key: 'grossist',             label: 'Grossist' }
  ];
  // DESIGN: column order from the user's screenshot — Selskap, Leverandør,
  // Beskrivelse, Beløp, Forfallsdato, Kostnadskonto, Mva — then Fakturadato, Type
  // and the rest in their usual order
  if (DESIGN) {
    var DESIGN_ORDER = ['leverandor', 'beskrivelse', 'belop', 'forfall', 'kostnadskonto', 'mva', 'fakturadato', 'type'];
    COLUMNS.sort(function (a, b) {
      var ia = DESIGN_ORDER.indexOf(a.key), ib = DESIGN_ORDER.indexOf(b.key);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
    // Only these are shown by default (user screenshot); the rest via Visningsvalg
    var DESIGN_ON = ['leverandor', 'beskrivelse', 'belop', 'forfall', 'kostnadskonto', 'mva'];
    COLUMNS.forEach(function (c) { c.on = DESIGN_ON.indexOf(c.key) !== -1; });
  }

  /* What a table cell shows: the same values as the detail pane, so a voucher
   * without automation is empty in both places. '' / null → "–". */
  // Account + mva per row of whatever form the voucher type uses (table columns)
  function codingRows(v) {
    var st = detailState(v), k = FORM_KEY[v.bilagstype];
    if (!k) return st.lines.map(function (l) { return { konto: l.konto, mva: l.mva }; });
    var f = formState(v, st, k);
    return f.rows.map(function (r) {
      if (k === 'adv') return { konto: r.debet, mva: r.debet ? r.debetMva.replace(/^.*\((\d+)%\).*$/, '$1 %') : '' };
      if (k === 'toll') return { konto: noDeduction(r.mva) ? r.konto : '', mva: r.grunnlag || r.preset ? r.mva.replace(/^.*\((\d+)%\).*$/, '$1 %') : '' };
      return { konto: r.konto, mva: r.mva ? r.mva.replace(/^.*\((\d+)%\).*$/, '$1 %') : '' };
    });
  }
  function firstOf(lines, key) { return uniq(lines.map(function (l) { return l[key]; }))[0] || ''; }
  // DESIGN: write a value edited in the table back to the same state the detail reads
  function setCellValue(v, key, val) {
    var st = detailState(v), k = FORM_KEY[v.bilagstype];
    if (key !== 'beskrivelse') return;
    if (!k) { st.invoice.beskrivelse = val; if (st.invoice.auto) st.invoice.auto.beskrivelse = false; return; }
    var f = formState(v, st, k);
    if (k === 'inc') { if (f.rows[0]) f.rows[0].beskrivelse = val; }
    else f.beskrivelse = val;
  }

  function cellValue(v, key) {
    var st = detailState(v), k = FORM_KEY[v.bilagstype], none = autoLevel(v) === 'none';
    if (!k) {
      var inv = st.invoice;
      if (key === 'leverandor' || key === 'fakturanummer' || key === 'fakturadato' || key === 'forfall' || key === 'beskrivelse') return inv[key] || '';
      if (key === 'belop') return st.lines.length ? sum(st.lines) : null;
      if (key === 'avdeling' || key === 'prosjekt') return firstOf(st.lines, key);
      if (key === 'kid') return st.payment.kid;
      if (key === 'bankkonto') return st.payment.konto;
      return v[key];
    }
    var f = formState(v, st, k);
    if (key === 'fakturadato') return f.dato || '';
    if (key === 'forfall') return '';                      // these voucher types have no due date
    if (key === 'beskrivelse') return k === 'inc' ? ((f.rows[0] && f.rows[0].beskrivelse) || '') : (f.beskrivelse || '');
    if (key === 'fakturanummer') return k === 'inc' ? f.fakturanummer : (none ? '' : v.fakturanummer);
    if (key === 'leverandor') return k === 'inc' ? (f.kunde || '') : (none ? '' : v.leverandor);
    if (key === 'belop') {
      var total = k === 'adv' ? advTotal(f) : k === 'inc' ? incTotal(f) : round2(f.rows.reduce(function (t, r) { return t + r.grunnlag; }, 0));
      return total ? total : null;
    }
    if (key === 'avdeling' || key === 'prosjekt' || key === 'kid' || key === 'bankkonto') return none ? '' : v[key];
    return v[key];
  }

  /* DESIGN: "Last opp" — fictional files the upload picker offers. Each one
   * becomes a new voucher ("Ikke startet") in the chosen company. */
  var UPLOAD_FILES = [
    { file: 'Faktura_Lysverket_Nord_okt2026.pdf', size: '182 kB', leverandor: 'Lysverket Nord AS', beskrivelse: 'Strøm oktober 2026', belop: 7412.50, fakturadato: '2026-10-15', forfall: '2026-10-29', fakturanummer: 'LN-88231' },
    { file: 'Kvittering_kontorrekvisita_1710.pdf', size: '96 kB', leverandor: 'Kontorkompaniet Nordvik AS', beskrivelse: 'Kontorrekvisita', belop: 1286, fakturadato: '2026-10-17', forfall: '2026-10-31', fakturanummer: 'KK-20261017' },
    { file: 'Faktura_Fjordbyen_Parkering_2026-10.pdf', size: '124 kB', leverandor: 'Fjordbyen Parkering AS', beskrivelse: 'Parkering oktober', belop: 2350, fakturadato: '2026-10-12', forfall: '2026-10-26', fakturanummer: 'FP-5521' },
    { file: 'Husleie_Havneparken_Q4.pdf', size: '211 kB', leverandor: 'Havneparken Eiendom AS', beskrivelse: 'Husleie 4. kvartal 2026', belop: 96000, fakturadato: '2026-10-01', forfall: '2026-11-01', fakturanummer: 'HE-2026-Q4' }
  ];
  function addUpload(f, selskap) {
    var id = VOUCHERS.reduce(function (m, v) { return Math.max(m, v.id); }, 0) + 1;
    var v = {
      id: id, uploaded: true, file: f.file, selskap: selskap,
      beskrivelse: f.beskrivelse, leverandor: f.leverandor, belop: f.belop,
      fakturadato: f.fakturadato, forfall: f.forfall, fakturanummer: f.fakturanummer,
      doc: 'Faktura', bilagstype: 'Leverandørfaktura', type: 'Leverandørfaktura',
      mva: '25 %', kostnadskonto: '', avdeling: '', prosjekt: '',
      betaling: 'Ikke betalt', fraKunde: true, lastetOppAv: ME.name, mottatt: '2026-10-19',
      avsender: '', kjopersRef: ''
    };
    v.bankkonto = '1503.' + String(10 + id * 7).slice(-2) + '.' + String(10000 + id * 3137).slice(-5);
    v.kid = String(9800000000 + id * 731911).slice(0, 10);
    VOUCHERS.push(v);
    if (SUPPLIERS.indexOf(f.leverandor) === -1) { SUPPLIERS.push(f.leverandor); SUPPLIERS.sort(); }
    return v;
  }

  window.KV2 = {
    columns: COLUMNS,
    uploadFiles: UPLOAD_FILES,
    addUpload: addUpload,
    queueMode: function () { return QUEUE_MODE; },
    design: DESIGN,
    cellValue: cellValue,
    // Distinct cost accounts on the voucher's lines (table: first one + "+N")
    autoLevel: autoLevel,
    accounts: function (v) { return uniq(codingRows(v).map(function (r) { return r.konto; })); },
    // Distinct mva codes on the lines (same "+N" treatment)
    vatCodes: function (v) { return uniq(codingRows(v).map(function (r) { return r.mva; })); },
    setCellValue: setCellValue,
    // DESIGN: ansvarlig regnskapsfører per selskap (placeholder people), for the filter
    ansvarlige: ANSVARLIGE,
    ansvarlig: ansvarlig,
    commentInfo: function (v) {
      var c = detailState(v).comments;
      return { count: c.length, unread: c.some(function (x) { return x.unread; }) };
    },
    // DESIGN: the comment modal in the table works on the same comments as the detail
    comments: function (v) { return detailState(v).comments; },
    addComment: function (v, text) { detailState(v).comments.push({ name: ME.name, initials: ME.initials, time: nowLabel(), text: text, mine: true }); },
    commentsHtml: function (v) { return commentsHtml(detailState(v)); },
    // Open the comments row (and mark as read) before the detail renders
    showComments: function (v) {
      var st = detailState(v);
      st.commentsOpen = true;
      st.comments.forEach(function (c) { c.unread = false; });
    },
    units: UNITS,
    tree: COMPANY_TREE,
    pruneTree: pruneTree,
    large: LARGE,
    getWorkspace: getWorkspace,
    setWorkspace: setWorkspace,
    onWorkspaceChange: function (fn) { wsListeners.push(fn); },
    mountWorkspace: mountWorkspace,
    mountCompanyFilter: mountCompanyFilter,
    mountNestedFilter: mountNestedFilter,
    vouchers: VOUCHERS,
    byId: function (id) { return VOUCHERS.filter(function (v) { return v.id === id; })[0]; },
    nok: nok,
    getBooked: getBooked,
    book: book,
    unbook: unbook,
    resetBooked: function () { setBooked([]); },
    storeKey: STORE_KEY
  };
})();
