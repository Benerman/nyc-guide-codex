(function () {
  'use strict';

  var T = window.TRIP;
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('nyc26:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('nyc26:' + k, JSON.stringify(v)); } catch (e) { /* storage full or blocked */ } }
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function homeName() { return store.get('home', '') || 'your Brooklyn station'; }
  function fill(s) { return esc(s).replace(/\{home\}/g, '<strong>' + esc(homeName()) + '</strong>'); }
  function enc(s) { return encodeURIComponent(s); }

  var GF_LABEL = { safe: 'GF: celiac-friendly (reported)', ask: 'GF: options, ask about celiac prep', none: 'GF: bring your own' };
  var KIND_LABEL = { booked: 'Booked', plan: 'Planned', optional: 'Optional', meal: 'Meal' };
  var MODE_LABEL = { walk: 'Walk', subway: 'Subway', taxi: 'Taxi' };

  /* ------------------------------------------------------------ time helpers */
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function toMinutes(t) {
    var m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(t || '');
    if (!m) return null;
    var h = +m[1] % 12 + (m[3].toUpperCase() === 'PM' ? 12 : 0);
    return h * 60 + +m[2];
  }

  /* ------------------------------------------------------------ maps */
  // Midtown: schematic street grid. x = avenue position, y = street number.
  var AVES = [['9th', 0], ['8th', 3.5], ['7th', 7], ['6th', 10.5], ['', 12.25], ['5th', 14], ['Mad', 15.6], ['Park', 17.2], ['Lex', 18.8], ['3rd', 20.4]];
  var MIDTOWN = {
    x0: -1.2, x1: 21.8, s0: 30, s1: 60,
    streets: [34, 42, 47, 50, 57, 59],
    broadway: [[12.2, 30], [10.5, 34], [8.6, 40], [7, 45], [5.6, 52], [3.6, 59], [3.4, 60]],
    park: [[10.5, 40], [13.3, 42]],
    pins: [
      { l: 'R', x: 13, s: 49.5, t: 'Rockefeller Center (stops 1-4, 6, 8)', big: true },
      { l: '5', x: 1.7, s: 50, t: 'Don Antonio' },
      { l: '7', x: 7.1, s: 47, t: 'Times Square: M&M\'s, Disney' },
      { l: '9', x: 11.9, s: 41, t: 'Bryant Park' },
      { l: '10', x: 8.8, s: 31, t: 'Friedman\'s' },
      { l: '11', x: 9.3, s: 34.6, t: 'Macy\'s' },
      { l: 'T', x: 14.3, s: 57, t: 'Tiffany (optional)', opt: true },
      { l: 'B', x: 19.6, s: 59.4, t: 'Bloomingdale\'s (optional)', opt: true }
    ],
    stations: [
      { x: 10.5, s: 48.5, t: '47-50 Sts', side: 'l' },
      { x: 10.5, s: 34.2, t: '34 St-Herald Sq', side: 'r' },
      { x: 10.5, s: 42.1, t: '42 St-Bryant Pk', side: 'l' }
    ]
  };
  // Rockefeller Center close-up (same grid, zoomed).
  var ROCK = {
    x0: 9.4, x1: 16.4, s0: 47.3, s1: 51.7,
    pins: [
      { l: '1', x: 14.95, s: 50.5, t: 'St. Patrick\'s' },
      { l: 'S', x: 14.9, s: 49.4, t: 'Saks', opt: true },
      { l: '2', x: 11.5, s: 49.6, t: 'FAO Schwarz' },
      { l: '3', x: 12.25, s: 48.1, t: 'Nintendo NY' },
      { l: '4', x: 13.6, s: 51.1, t: 'LEGO' },
      { l: '6', x: 12.85, s: 49.55, t: 'Rink + tree' },
      { l: '8', x: 13.65, s: 49.55, t: 'Channel Gardens' }
    ]
  };

  function midtownSVG() {
    var M = MIDTOWN, W = 340;
    var k = W / (M.x1 - M.x0), H = Math.round((M.s1 - M.s0) * k * 0.62);
    var ks = H / (M.s1 - M.s0);
    function X(x) { return ((x - M.x0) * k).toFixed(1); }
    function Y(s) { return ((M.s1 - s) * ks).toFixed(1); }
    var o = ['<svg viewBox="0 0 ' + W + ' ' + H + '" class="map" role="img" aria-label="Midtown route map">'];
    for (var s = M.s0; s <= M.s1; s++) o.push('<line class="st-minor" x1="0" x2="' + W + '" y1="' + Y(s) + '" y2="' + Y(s) + '"/>');
    o.push('<rect class="park" x="' + X(M.park[0][0]) + '" y="' + Y(M.park[1][1]) + '" width="' + (X(M.park[1][0]) - X(M.park[0][0])).toFixed(1) + '" height="' + (Y(M.park[0][1]) - Y(M.park[1][1])).toFixed(1) + '"/>');
    o.push('<rect class="park" x="' + X(3.5) + '" y="0" width="' + (X(20.4) - X(3.5)).toFixed(1) + '" height="' + Y(59.6) + '"/>');
    o.push('<text class="lbl park-lbl" x="' + X(12) + '" y="' + (Y(59.6) / 2 + 4).toFixed(1) + '">Central Park</text>');
    M.streets.forEach(function (s) {
      o.push('<line class="st-major" x1="0" x2="' + W + '" y1="' + Y(s) + '" y2="' + Y(s) + '"/>');
      o.push('<text class="lbl" x="3" y="' + (Y(s) - 3) + '">' + s + ' St</text>');
    });
    AVES.forEach(function (a) {
      o.push('<line class="ave" x1="' + X(a[1]) + '" x2="' + X(a[1]) + '" y1="0" y2="' + H + '"/>');
      o.push('<text class="lbl ave-lbl" x="' + X(a[1]) + '" y="' + (H - 4) + '">' + a[0] + '</text>');
    });
    o.push('<polyline class="bway" points="' + M.broadway.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' ') + '"/>');
    o.push('<text class="lbl bway-lbl" x="' + X(5.2) + '" y="' + Y(54) + '" transform="rotate(-62 ' + X(5.2) + ' ' + Y(54) + ')">Broadway</text>');
    M.stations.forEach(function (st) {
      o.push('<rect class="station" x="' + (X(st.x) - 4) + '" y="' + (Y(st.s) - 4) + '" width="8" height="8" rx="2"/>');
      var right = st.side === 'r';
      o.push('<text class="lbl station-lbl" x="' + (+X(st.x) + (right ? 7 : -7)) + '" y="' + (+Y(st.s) + 3) + '" text-anchor="' + (right ? 'start' : 'end') + '">' + esc(st.t) + '</text>');
    });
    M.pins.forEach(function (p) { o.push(pin(X(p.x), Y(p.s), p)); });
    o.push('</svg>');
    return o.join('');
  }

  function rockSVG() {
    var R = ROCK, W = 340;
    var k = W / (R.x1 - R.x0), H = Math.round((R.s1 - R.s0) * k * 0.55);
    var ks = H / (R.s1 - R.s0);
    function X(x) { return ((x - R.x0) * k).toFixed(1); }
    function Y(s) { return ((R.s1 - s) * ks).toFixed(1); }
    var o = ['<svg viewBox="0 0 ' + W + ' ' + H + '" class="map" role="img" aria-label="Rockefeller Center close-up">'];
    o.push('<rect class="plaza" x="' + X(11.2) + '" y="' + Y(50) + '" width="' + (X(14) - X(11.2)).toFixed(1) + '" height="' + (Y(49) - Y(50)).toFixed(1) + '"/>');
    [48, 49, 50, 51].forEach(function (s) {
      o.push('<line class="st-major" x1="0" x2="' + W + '" y1="' + Y(s) + '" y2="' + Y(s) + '"/>');
      o.push('<text class="lbl" x="3" y="' + (Y(s) - 3) + '">' + s + ' St</text>');
    });
    [['6th Ave', 10.5], ['Rockefeller Plaza', 12.25], ['5th Ave', 14]].forEach(function (a) {
      o.push('<line class="ave" x1="' + X(a[1]) + '" x2="' + X(a[1]) + '" y1="0" y2="' + H + '"/>');
      o.push('<text class="lbl ave-lbl" x="' + X(a[1]) + '" y="' + (H - 4) + '">' + a[0] + '</text>');
    });
    o.push('<rect class="station" x="' + (X(10.5) - 4) + '" y="' + (Y(48.5) - 4) + '" width="8" height="8" rx="2"/>');
    o.push('<text class="lbl station-lbl" x="' + (X(10.5) - 7) + '" y="' + (+Y(48.5) + 3) + '" text-anchor="end">47-50 Sts</text>');
    R.pins.forEach(function (p) { o.push(pin(X(p.x), Y(p.s), p)); });
    o.push('</svg>');
    return o.join('');
  }

  // Downtown: lat/lng rotated 29 degrees so the Manhattan grid runs up the page.
  // Coordinates geocoded from OpenStreetMap (Nominatim), Dec 2026.
  var DOWNTOWN = {
    pins: [
      { l: '1', ll: [40.72796, -74.00035], t: 'PopUp Bagels' },
      { l: 'G', ll: [40.72770, -74.00110], t: 'Senza Gluten bakery', opt: true },
      { l: '2', ll: [40.73123, -73.99710], t: 'Washington Sq' },
      { l: '3', ll: [40.72386, -73.99792], t: 'Museum of Ice Cream' },
      { l: '4', ll: [40.72272, -73.99615], t: 'Rubirosa' },
      { l: '5', ll: [40.72504, -73.99915], t: 'SoHo shops' },
      { l: '6', ll: [40.73100, -74.00303], t: 'Bleecker St' },
      { l: 'M', ll: [40.73589, -74.00500], t: 'Magnolia', opt: true },
      { l: '7', ll: [40.74205, -74.00490], t: 'Chelsea Market' },
      { l: '8', ll: [40.74106, -73.98964], t: 'Flatiron' },
      { l: '9', ll: [40.74215, -73.98986], t: 'Eataly' }
    ],
    lines: [
      { t: 'Broadway', p: [[40.72020, -74.00130], [40.72386, -73.99792], [40.72667, -73.99528], [40.73044, -73.99233], [40.73560, -73.99080], [40.74106, -73.98964], [40.74400, -73.98880]] },
      { t: '5th Ave', p: [[40.73207, -73.99623], [40.73524, -73.99443], [40.74215, -73.98986], [40.74450, -73.98820]] },
      { t: '6th Ave', lp: [40.73420, -73.99880], p: [[40.72300, -74.00460], [40.72657, -74.00310], [40.73164, -74.00099], [40.73633, -73.99717], [40.74230, -73.99245], [40.74450, -73.99080]] },
      { t: 'Hudson St', lp: [40.73900, -74.00590], p: [[40.72900, -74.00700], [40.73300, -74.00624], [40.74205, -74.00490], [40.74586, -74.00141]] },
      { t: 'Houston St', lp: [40.72900, -74.00560], p: [[40.72900, -74.00600], [40.72852, -74.00339], [40.72739, -74.00020], [40.72436, -73.99299]] },
      { t: 'Bleecker St', lp: [40.73330, -74.00330], p: [[40.73589, -74.00500], [40.73100, -74.00303], [40.72880, -73.99990], [40.72573, -73.99435]] },
      { t: '14th St', p: [[40.74120, -74.00700], [40.74058, -74.00498], [40.73734, -73.99719], [40.73545, -73.99316]] },
      { t: '23rd St', p: [[40.74620, -74.00150], [40.74529, -73.99888], [40.74286, -73.99317], [40.74106, -73.98964]] },
      { t: 'Prince St', lp: [40.72640, -74.00330], p: [[40.72659, -74.00285], [40.72504, -73.99915], [40.72275, -73.99444]] }
    ],
    parks: [{ t: 'Wash. Sq Park', c: [40.73080, -73.99730], r: 120 }, { t: 'Madison Sq Park', c: [40.74220, -73.98797], r: 100 }],
    stations: [{ ll: [40.73164, -74.00099], t: 'W 4 St' }, { ll: [40.72430, -73.99770], t: 'Prince St', side: 'r' }]
  };

  function downtownSVG() {
    var D = DOWNTOWN, lat0 = 40.733, lng0 = -73.998, rot = 29 * Math.PI / 180;
    var cosLat = Math.cos(lat0 * Math.PI / 180);
    function proj(ll) {
      var x = (ll[1] - lng0) * cosLat * 111320, y = (ll[0] - lat0) * 110540;
      return [x * Math.cos(rot) - y * Math.sin(rot), x * Math.sin(rot) + y * Math.cos(rot)];
    }
    var pts = D.pins.map(function (p) { return proj(p.ll); });
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    var pad = 140;
    var minX = Math.min.apply(null, xs) - pad, maxX = Math.max.apply(null, xs) + pad;
    var minY = Math.min.apply(null, ys) - pad, maxY = Math.max.apply(null, ys) + pad;
    var W = 340, k = W / (maxX - minX), H = Math.round((maxY - minY) * k);
    function XY(ll) { var p = proj(ll); return [((p[0] - minX) * k).toFixed(1), ((maxY - p[1]) * k).toFixed(1)]; }
    var o = ['<svg viewBox="0 0 ' + W + ' ' + H + '" class="map" role="img" aria-label="Downtown route map">'];
    D.parks.forEach(function (pk) {
      var c = XY(pk.c);
      o.push('<circle class="park" cx="' + c[0] + '" cy="' + c[1] + '" r="' + (pk.r * k).toFixed(1) + '"/>');
    });
    D.lines.forEach(function (ln) {
      var p = ln.p.map(XY);
      o.push('<polyline class="' + (ln.t === 'Broadway' ? 'bway' : 'ave') + '" points="' + p.map(function (q) { return q.join(','); }).join(' ') + '"/>');
      var mid = ln.lp ? XY(ln.lp) : p[Math.floor((p.length - 1) / 2)];
      o.push('<text class="lbl" x="' + (+mid[0] + 4) + '" y="' + (+mid[1] - 4) + '">' + esc(ln.t) + '</text>');
    });
    D.stations.forEach(function (st) {
      var c = XY(st.ll);
      o.push('<rect class="station" x="' + (c[0] - 4) + '" y="' + (c[1] - 4) + '" width="8" height="8" rx="2"/>');
      var right = st.side === 'r';
      o.push('<text class="lbl station-lbl" x="' + (+c[0] + (right ? 7 : -7)) + '" y="' + (+c[1] + 3) + '" text-anchor="' + (right ? 'start' : 'end') + '">' + esc(st.t) + '</text>');
    });
    D.pins.forEach(function (p) { var c = XY(p.ll); o.push(pin(c[0], c[1], p)); });
    o.push('</svg>');
    return o.join('');
  }

  function pin(x, y, p) {
    var r = p.big ? 11 : 9;
    return '<g class="pin' + (p.opt ? ' opt' : '') + '"><title>' + esc(p.t) + '</title>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>' +
      '<text x="' + x + '" y="' + (+y + 3.5) + '">' + esc(p.l) + '</text></g>';
  }

  function legend(pins) {
    return '<ul class="legend">' + pins.map(function (p) {
      return '<li><span class="dot' + (p.opt ? ' opt' : '') + '">' + esc(p.l) + '</span>' + esc(p.t) + '</li>';
    }).join('') + '<li><span class="sq"></span>Subway station</li></ul>';
  }

  function mapBlock(kind) {
    var inner;
    if (kind === 'midtown') {
      inner = midtownSVG() + legend(MIDTOWN.pins) + '<h4>Rockefeller Center close-up</h4>' + rockSVG() + legend(ROCK.pins);
    } else if (kind === 'downtown') {
      inner = downtownSVG() + legend(DOWNTOWN.pins);
    } else return '';
    return '<details class="mapbox" open><summary>Route map (schematic, works offline)</summary>' + inner +
      '<p class="fine">Positions are approximate. Use the Directions buttons for turn-by-turn when you have signal.</p></details>';
  }

  /* ------------------------------------------------------------ render */
  function mapsLinks(s) {
    var q = s.name + ', ' + s.addr;
    return '<a class="btn" href="https://www.google.com/maps/dir/?api=1&destination=' + enc(q) + '&travelmode=transit" target="_blank" rel="noopener">Directions</a>' +
      '<a class="btn" href="https://maps.apple.com/?q=' + enc(s.name) + '&address=' + enc(s.addr) + '" target="_blank" rel="noopener">Apple Maps</a>';
  }

  function stopCard(day, s, i) {
    var id = day.id + '-' + i;
    var done = store.get('done:' + id, false);
    var h = [];
    if (s.leg) {
      h.push('<div class="leg leg-' + s.leg.mode + '"><span class="mode">' + MODE_LABEL[s.leg.mode] + '</span><span>' + fill(s.leg.text) + '</span></div>');
    }
    h.push('<article class="stop kind-' + s.kind + (done ? ' done' : '') + '" id="' + id + '" data-min="' + (toMinutes(s.time) == null ? '' : toMinutes(s.time)) + '">');
    h.push('<div class="stop-head"><span class="time">' + esc(s.time) + '</span>' +
      '<span class="badge b-' + s.kind + '">' + KIND_LABEL[s.kind] + '</span>' +
      (s.pin ? '<span class="pinref">Map ' + esc(s.pin) + '</span>' : '') + '</div>');
    h.push('<h3>' + esc(s.name) + '</h3>');
    if (s.addr) h.push('<p class="addr"><button type="button" class="copy" data-copy="' + esc(s.addr) + '" aria-label="Copy address">' + esc(s.addr) + '</button></p>');
    var meta = [];
    if (s.hours) meta.push('<div><dt>Hours</dt><dd>' + esc(s.hours) + '</dd></div>');
    if (s.dur) meta.push('<div><dt>Time</dt><dd>' + esc(s.dur) + '</dd></div>');
    if (meta.length) h.push('<dl class="meta">' + meta.join('') + '</dl>');
    if (s.about) h.push('<p>' + fill(s.about) + '</p>');
    if (s.gf) h.push('<div class="gf gf-' + s.gf.level + '"><strong>' + GF_LABEL[s.gf.level] + '.</strong> ' + esc(s.gf.text) + '</div>');
    if (s.menu) h.push('<details class="menu"><summary>Menu highlights</summary><ul>' + s.menu.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></details>');
    if (s.backup) h.push('<p class="backup">' + esc(s.backup) + '</p>');
    var acts = [];
    if (s.addr) acts.push(mapsLinks(s));
    (s.links || []).forEach(function (l) { acts.push('<a class="btn ghost" href="' + esc(l.u) + '" target="_blank" rel="noopener">' + esc(l.t) + '</a>'); });
    h.push('<div class="actions">' + acts.join('') +
      '<label class="donebox"><input type="checkbox" data-done="' + id + '"' + (done ? ' checked' : '') + '> Done</label></div>');
    h.push('</article>');
    if (s.home) h.push('<div class="leg leg-subway home"><span class="mode">Home</span><span>' + fill(s.home) + '</span></div>');
    return h.join('');
  }

  function dayPanel(day) {
    var h = ['<section class="panel" id="panel-' + day.id + '" role="tabpanel" hidden>'];
    h.push('<div class="day-head"><p class="kicker">' + esc(new Date(day.date + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })) + '</p>');
    h.push('<h2>' + esc(day.title) + '</h2><p>' + esc(day.intro) + '</p>');
    if (day.anchors.length) {
      h.push('<ul class="anchors">' + day.anchors.map(function (a) { return '<li><span>' + esc(a.time) + '</span>' + esc(a.what) + '</li>'; }).join('') + '</ul>');
    }
    h.push('<p class="meet"><strong>If separated, meet at:</strong> ' + esc(day.meet) + '</p></div>');
    if (day.map) h.push(mapBlock(day.map));
    h.push('<div class="timeline">' + day.stops.map(function (s, i) { return stopCard(day, s, i); }).join('') + '</div>');
    if (day.extras.length) {
      h.push('<details class="extras" open><summary>Nearby if you have time</summary><ul>' + day.extras.map(function (x) {
        var q = x.name + ', ' + x.addr;
        return '<li><strong>' + esc(x.name) + '</strong><button type="button" class="copy small" data-copy="' + esc(x.addr) + '">' + esc(x.addr) + '</button><span>' + esc(x.note) + '</span>' +
          '<a href="https://www.google.com/maps/search/?api=1&query=' + enc(q) + '" target="_blank" rel="noopener">Map</a></li>';
      }).join('') + '</ul></details>');
    }
    h.push('</section>');
    return h.join('');
  }

  function infoPanel() {
    var ck = store.get('checklist', {});
    var h = ['<section class="panel" id="panel-info" role="tabpanel" hidden>'];
    h.push('<div class="day-head"><p class="kicker">Before and during the trip</p><h2>Trip info</h2></div>');

    h.push('<div class="card"><h3>Your Brooklyn station</h3><p>Saved only on this phone. Subway directions from home use it. Leave it blank to keep the hotel off the page.</p>' +
      '<form id="homeform" class="homeform"><input id="homeinput" type="text" placeholder="e.g. Jay St-MetroTech (A C F R)" value="' + esc(store.get('home', '')) + '"><button class="btn" type="submit">Save</button></form></div>');

    h.push('<div class="card"><h3>To-do before the trip</h3><ul class="checklist">' + T.checklist.map(function (c, i) {
      return '<li><label><input type="checkbox" data-check="' + i + '"' + (ck[i] ? ' checked' : '') + '> ' + esc(c) + '</label></li>';
    }).join('') + '</ul></div>');

    h.push('<div class="card"><h3>Who is coming</h3><ul>' + T.group.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul></div>');

    h.push('<div class="card"><h3>Subway basics</h3><ul>' +
      '<li>Fare is <strong>$3.00</strong> per ride. Tap a contactless card or phone wallet on the OMNY reader. MetroCards are being phased out; use OMNY.</li>' +
      '<li>Each rider taps separately. After <strong>12 paid rides in 7 days</strong> on the same card or phone, the rest of that week is free, so give each teen their own card or phone.</li>' +
      '<li>Up to 3 kids under 44 inches ride free with a paying adult. Most 7-year-olds are taller than that and pay.</li>' +
      '<li>Check the sign before you tap: some stations have separate Uptown and Downtown entrances.</li>' +
      '<li>The B and W trains run weekdays only. Monday and Tuesday are weekdays.</li>' +
      '<li><strong>If someone gets left on the platform or the train:</strong> riders on the train get off at the next station and wait on the platform. Whoever was left behind takes the next train one stop and meets them there.</li>' +
      '<li>Count heads before every train. Board through the same door.</li>' +
      '</ul><div class="actions"><a class="btn ghost" href="https://www.mta.info" target="_blank" rel="noopener">MTA service status</a></div></div>');

    h.push('<div class="card"><h3>Gluten-free cheat sheet</h3><p>Planned around celiac-level care. Always say "celiac, please use separate prep" when ordering. Ratings come from celiac review sites (Find Me Gluten Free, Atly), not the restaurants themselves.</p><ul class="gflist">' +
      T.gfSpots.map(function (g) {
        return '<li class="gf-' + g.level + '"><strong>' + esc(g.name) + '</strong> <span class="tag">' + (g.level === 'safe' ? 'Celiac-friendly' : 'Ask first') + '</span><br><span class="where">' + esc(g.where) + '</span><br>' + esc(g.note) + '</li>';
      }).join('') +
      '</ul><p><strong>No safe GF food at:</strong> PopUp Bagels, Museum of Ice Cream treats, Bryant Park market stalls, Joe\'s Pizza, Magnolia Bakery. Carry GF snacks.</p>' +
      '<div class="actions"><a class="btn ghost" href="https://www.findmeglutenfree.com" target="_blank" rel="noopener">Find Me Gluten Free</a></div></div>');

    h.push('<div class="card"><h3>Weather and what to wear</h3><ul>' +
      '<li>Typical late December: highs around 40-45&deg;F, lows around 30&deg;F. Wind between tall buildings makes it feel colder.</li>' +
      '<li>Sunset is about 4:32 PM. The lights are on from dusk.</li>' +
      '<li>Layers, hats and gloves (gloves are a must for skating), and broken-in walking shoes. Monday is 4-5 miles on foot.</li>' +
      '<li>Bring a phone battery pack. Cold drains batteries fast.</li></ul></div>');

    h.push('<div class="card"><h3>Using this guide offline</h3><ol>' +
      '<li>Open this page once on each phone while on Wi-Fi. The badge at the top reads "Saved for offline" when it is ready.</li>' +
      '<li><strong>iPhone:</strong> in Safari, tap Share, then Add to Home Screen. <strong>Android:</strong> in Chrome, tap the three-dot menu, then Add to Home screen (or Install app).</li>' +
      '<li>Open it from the home screen icon. Everything except the Directions, Apple Maps and website buttons works with no signal.</li>' +
      '<li>For maps with no signal: in Google Maps, download an offline area covering Manhattan and Brooklyn before you go.</li>' +
      '<li>Your Done checkmarks and to-do list are saved on each phone separately.</li></ol></div>');

    h.push('<div class="card"><h3>Emergencies</h3><ul><li>Emergency: <strong>911</strong>. City info and non-emergencies: <strong>311</strong>.</li>' +
      '<li>Lost child: tell a store employee or police officer right away. Kids should carry a paper card with two parent phone numbers (not saved on this site).</li></ul></div>');

    h.push('<p class="fine">Hours, prices and GF details were checked on ' + esc(T.checked) + ' and can change. Confirm bookings and holiday hours the day before.</p>');
    h.push('</section>');
    return h.join('');
  }

  var TABS = T.days.map(function (d) { return { id: d.id, label: d.tab }; }).concat([{ id: 'info', label: 'Info' }]);

  function render() {
    document.getElementById('trip-title').textContent = T.title;
    document.getElementById('trip-dates').textContent = T.dates;
    document.getElementById('tabs').innerHTML = TABS.map(function (t) {
      return '<button type="button" role="tab" id="tab-' + t.id + '" aria-controls="panel-' + t.id + '" data-tab="' + t.id + '">' + esc(t.label) + '</button>';
    }).join('');
    document.getElementById('main').innerHTML = T.days.map(dayPanel).join('') + infoPanel();
  }

  function show(id, push) {
    if (!TABS.some(function (t) { return t.id === id; })) id = 'mon';
    TABS.forEach(function (t) {
      var on = t.id === id;
      document.getElementById('tab-' + t.id).setAttribute('aria-selected', on);
      document.getElementById('panel-' + t.id).hidden = !on;
    });
    store.set('tab', id);
    if (push) history.replaceState(null, '', '#' + id);
    window.scrollTo(0, 0);
    markNow();
  }

  function markNow() {
    document.querySelectorAll('.stop.now').forEach(function (el) { el.classList.remove('now'); });
    var day = T.days.filter(function (d) { return d.date === todayISO(); })[0];
    if (!day) return;
    var d = new Date(), mins = d.getHours() * 60 + d.getMinutes(), cur = null;
    document.querySelectorAll('#panel-' + day.id + ' .stop').forEach(function (el) {
      var m = el.getAttribute('data-min');
      if (m !== '' && +m <= mins) cur = el;
    });
    if (cur) cur.classList.add('now');
  }

  function initialTab() {
    var h = location.hash.replace('#', '');
    if (h) return h;
    var today = T.days.filter(function (d) { return d.date === todayISO(); })[0];
    if (today) return today.id;
    return store.get('tab', 'mon');
  }

  /* ------------------------------------------------------------ events */
  document.addEventListener('click', function (e) {
    var tab = e.target.closest('[data-tab]');
    if (tab) { show(tab.getAttribute('data-tab'), true); return; }
    var cp = e.target.closest('[data-copy]');
    if (cp) {
      var text = cp.getAttribute('data-copy');
      var ok = function () { cp.classList.add('copied'); setTimeout(function () { cp.classList.remove('copied'); }, 1200); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(ok, function () {});
    }
  });
  document.addEventListener('change', function (e) {
    var d = e.target.getAttribute('data-done');
    if (d) {
      store.set('done:' + d, e.target.checked);
      document.getElementById(d).classList.toggle('done', e.target.checked);
    }
    var c = e.target.getAttribute('data-check');
    if (c !== null) {
      var ck = store.get('checklist', {});
      ck[c] = e.target.checked;
      store.set('checklist', ck);
    }
  });
  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'homeform') return;
    e.preventDefault();
    store.set('home', document.getElementById('homeinput').value.trim());
    var tab = store.get('tab', 'info');
    render();
    show(tab, false);
  });
  document.addEventListener('keydown', function (e) {
    var t = e.target.closest && e.target.closest('[role=tab]');
    if (!t || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
    var i = TABS.findIndex(function (x) { return x.id === t.getAttribute('data-tab'); });
    var n = TABS[(i + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length];
    show(n.id, true);
    document.getElementById('tab-' + n.id).focus();
  });
  window.addEventListener('hashchange', function () { show(location.hash.replace('#', ''), false); });

  /* ------------------------------------------------------------ offline */
  var statusEl = document.getElementById('status');
  function setStatus() {
    var cached = !!(navigator.serviceWorker && navigator.serviceWorker.controller);
    if (!navigator.onLine) { statusEl.textContent = 'Offline: saved copy'; statusEl.className = 'status off'; }
    else if (cached) { statusEl.textContent = 'Saved for offline'; statusEl.className = 'status ok'; }
    else { statusEl.textContent = 'Saving for offline...'; statusEl.className = 'status'; }
  }
  window.addEventListener('online', setStatus);
  window.addEventListener('offline', setStatus);

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      reg.addEventListener('updatefound', function () {
        var nw = reg.installing;
        nw.addEventListener('statechange', function () {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) document.getElementById('update').hidden = false;
        });
      });
      return navigator.serviceWorker.ready;
    }).then(setStatus, function () { statusEl.textContent = 'Offline save unavailable'; });
    navigator.serviceWorker.addEventListener('controllerchange', setStatus);
    document.getElementById('reload').addEventListener('click', function () { location.reload(); });
  } else {
    statusEl.textContent = location.protocol === 'file:' ? 'Local file' : 'Offline save unavailable';
  }

  render();
  show(initialTab(), false);
  setStatus();
  setInterval(markNow, 60000);
})();
