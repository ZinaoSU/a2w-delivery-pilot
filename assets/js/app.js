(function () {
  'use strict';
  var U = window.UI, N = window.NEEDS, S = window.STEPS, SRC = window.SOURCES, AP = window.APPENDIX;
  var params = new URLSearchParams(location.search);
  var lang = params.get('lang') || (function () { try { return localStorage.getItem('a2w-lang'); } catch (e) { return null; } })() || 'zh';
  if (lang !== 'en') lang = 'zh';
  var T = function () { return U[lang]; };
  var L = function (o) { return o == null ? '' : (typeof o === 'string' ? o : (o[lang] || o.zh)); };
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var srcLinks = function (keys) {
    if (!keys || !keys.length) return '';
    return '<span class="src">' + keys.map(function (k) {
      var s = SRC[k]; return '<a href="' + s[lang] + '" target="_blank" rel="noopener">' + esc(L(s.label)) + ' ↗</a>';
    }).join('') + '</span>';
  };
  var SECTIONS = ['overview', 'needs', 'walkthrough', 'day', 'next'];

  /* ---------- static text ---------- */
  function renderText() {
    var t = T();
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = t.docTitle;
    document.querySelectorAll('[data-t]').forEach(function (el) { el.textContent = t[el.dataset.t]; });
    document.querySelectorAll('[data-h]').forEach(function (el) { el.innerHTML = t[el.dataset.h]; });
    $('#langBtn').textContent = t.langBtn;
    $('#navlist').innerHTML = t.nav.map(function (n, i) {
      return '<li><a href="#' + SECTIONS[i] + '" data-sec="' + SECTIONS[i] + '"><i>0' + (i + 1) + '</i>' + esc(n) + '</a></li>';
    }).join('');
    $('#heroSpecs').innerHTML = t.heroSpecs.map(function (s) { return '<div><strong>' + esc(s[0]) + '</strong><span>' + esc(s[1]) + '</span></div>'; }).join('');
    markNav();
  }

  /* ---------- needs ---------- */
  function renderNeeds() {
    var t = T();
    $('#cards').innerHTML = N.map(function (c) {
      var pics = c.img ? '<div class="pics">' + c.img.map(function (p) { return '<img src="assets/img/' + p + '.jpg" alt="" loading="lazy">'; }).join('') + '</div>' : '';
      return '<article class="card" id="need-' + c.id + '">' +
        '<div class="no-">0' + c.no + '</div><h3>' + esc(L(c.title)) + '</h3><p class="need">' + esc(L(c.need)) + '</p>' +
        '<div class="big"><strong>' + esc(c.big.v) + '</strong><span>' + esc(L(c.big.l)) + '</span></div>' + pics +
        '<ul class="specs">' + c.specs.map(function (s) { return '<li>' + esc(L(s)) + '</li>'; }).join('') + '</ul>' +
        '<div class="plan"><b>' + esc(t.planT) + '</b>' + esc(L(c.plan)) + '</div>' +
        '<div class="card-src">' + srcLinks(c.src) + '</div>' +
        '</article>';
    }).join('');
  }
  function flashCard(id) {
    var c = document.getElementById('need-' + id); if (!c) return;
    c.scrollIntoView({ behavior: 'smooth', block: 'center' });
    c.classList.add('flash'); setTimeout(function () { c.classList.remove('flash'); }, 2200);
  }

  /* ---------- walkthrough ---------- */
  var PTS = [[150, 455], [150, 330], [205, 305], [330, 305], [450, 305], [530, 305], [605, 240], [700, 222], [790, 210], [862, 196], [905, 300], [905, 448], [520, 470], [150, 462]];
  var cur = 0, pos = 0, playing = false, timer = null, anim = null;
  function rainDrops() {
    var out = '', seed = 7;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    for (var k = 0; k < 70; k++) {
      var x = Math.round(rnd() * 1040), y = Math.round(rnd() * 560);
      [y, y - 560].forEach(function (yy) { out += '<line x1="' + x + '" y1="' + yy + '" x2="' + (x - 6) + '" y2="' + (yy + 18) + '"/>'; });
    }
    return out;
  }
  function mapSVG() {
    var m = T().mapLabels;
    var road = PTS.map(function (p) { return p.join(','); }).join(' ');
    return '<svg viewBox="0 0 1000 560" role="img" aria-label="' + esc(T().s3t) + '">' +
      '<defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,.04)"/></pattern>' +
      '<linearGradient id="g1" x1="0" x2="1"><stop offset="0" stop-color="#76e9ff"/><stop offset="1" stop-color="#7dacff"/></linearGradient>' +
      '<style>.lbl{fill:#aeb6c4;font-size:17px;font-family:inherit}.lbl.b{fill:#fff;font-weight:700}.wave{fill:none;stroke:#76e9ff;stroke-width:2;opacity:0}.wave.on{animation:wv 1.6s ease-out infinite}.rain{opacity:0;transition:opacity .6s}.rain.on{opacity:1}.rain .drops{animation:rn .8s linear infinite}@keyframes rn{from{transform:translateY(0)}to{transform:translateY(560px)}}@media (prefers-reduced-motion:reduce){.rain .drops{animation:none}}@keyframes wv{0%{opacity:.9;stroke-dashoffset:0}100%{opacity:0;stroke-dashoffset:-60}}</style></defs>' +
      '<rect width="1000" height="560" fill="url(#grid)"/>' +
      '<rect x="60" y="165" width="190" height="112" rx="10" fill="#1b2230" stroke="#33405a"/><text class="lbl b" x="78" y="200">' + esc(m.canteen) + '</text>' +
      '<rect x="830" y="52" width="140" height="122" rx="10" fill="#1b2230" stroke="#33405a"/><text class="lbl b" x="846" y="86">' + esc(m.dorm) + '</text>' +
      '<rect x="70" y="420" width="160" height="92" rx="10" fill="#22201a" stroke="#5a4a22"/><text class="lbl b" x="86" y="500">' + esc(m.charge) + '</text>' +
      '<polyline points="' + road + '" fill="none" stroke="#1d2431" stroke-width="30" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<polyline points="' + road + '" fill="none" stroke="#2b3444" stroke-width="2" stroke-dasharray="8 10"/>' +
      '<g><path d="M628 196q40-34 92-30t88 10q26 14 18 46t-64 42q-62 10-104-6t-30-62z" fill="rgba(74,160,92,.28)" stroke="rgba(120,205,130,.55)" stroke-width="1.5"/>' +
      '<g stroke="#7fcf8a" stroke-width="2" stroke-linecap="round" fill="none">' + [[650, 250], [668, 188], [742, 182], [772, 244], [800, 196], [700, 256]].map(function (g) { return '<path d="M' + g[0] + ' ' + g[1] + 'l-4-10M' + g[0] + ' ' + g[1] + 'l0-12M' + g[0] + ' ' + g[1] + 'l4-10"/>'; }).join('') + '</g>' +
      '<text class="lbl" x="700" y="290" style="fill:#8fd99a">' + esc(m.grass) + '</text></g>' +
      '<polyline id="trail" points="" fill="none" stroke="url(#g1)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<line x1="450" y1="280" x2="450" y2="330" stroke="#c7cdd8" stroke-width="5"/><text class="lbl" x="428" y="356">' + esc(m.curb) + '</text>' +
      '<g fill="#3a4558"><rect x="574" y="250" width="16" height="44"/><rect x="590" y="240" width="16" height="44"/><rect x="606" y="230" width="16" height="44"/></g><text class="lbl" x="575" y="322">' + esc(m.steps) + '</text>' +
      '<text class="lbl" x="296" y="344">' + esc(m.sidewalk) + '</text>' +
      '<g transform="translate(470,66)"><path d="M-46 18a24 24 0 0 1 8-44 34 34 0 0 1 64 6 22 22 0 0 1 4 38z" fill="#1b2230" stroke="#5a63d8"/><text class="lbl b" x="-80" y="48" style="fill:#aab0ff">' + esc(m.cloud) + '</text></g>' +
      '<path id="wave" class="wave" d="" stroke-dasharray="6 8"/>' +
      '<g id="rain" class="rain"><rect width="1000" height="560" fill="rgba(40,70,110,.18)"/><g class="drops" stroke="#9fd2ff" stroke-width="1.6" stroke-linecap="round" opacity=".55">' + rainDrops() + '</g>' +
      '<g transform="translate(30,30)"><rect width="150" height="36" rx="18" fill="rgba(10,20,35,.8)" stroke="#76e9ff"/><text class="lbl b" x="75" y="24" text-anchor="middle" style="font-size:15px">' + esc(m.rain) + '</text></g></g>' +
      '<g id="dog"><circle r="26" fill="rgba(118,233,255,.15)"><animate attributeName="r" values="18;30;18" dur="2s" repeatCount="indefinite"/></circle><circle r="15" fill="url(#g1)" stroke="#fff" stroke-width="2"/><path d="M-7 3h14M-5 3v4M5 3v4M-6 -1h12v4h-12z" stroke="#0a1830" stroke-width="2" fill="none"/></g>' +
      '</svg><div class="mnote">' + esc(T().mapNote) + '</div>';
  }
  function placeDog(p) {
    var i = Math.floor(p), f = p - i, a = PTS[i], b = PTS[Math.min(i + 1, PTS.length - 1)];
    var x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f;
    var dog = $('#dog'); if (dog) dog.setAttribute('transform', 'translate(' + x + ',' + y + ')');
    var trail = PTS.slice(0, i + 1).concat([[x, y]]).map(function (q) { return q.join(','); }).join(' ');
    var tr = $('#trail'); if (tr) tr.setAttribute('points', trail);
    var w = $('#wave'); if (w) w.setAttribute('d', 'M470 90 Q ' + ((470 + x) / 2) + ' ' + (Math.min(y, 90) - 10) + ' ' + x + ' ' + (y - 18));
  }
  function moveTo(target, done) {
    cancelAnimationFrame(anim);
    if (target <= pos) { pos = target; placeDog(pos); if (done) done(); return; }
    var last = null;
    (function frame(ts) {
      if (last == null) last = ts;
      var dt = (ts - last) / 1000; last = ts;
      var i = Math.floor(pos), a = PTS[i], b = PTS[Math.min(i + 1, PTS.length - 1)];
      var seg = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      pos = Math.min(target, pos + dt * 240 / seg);
      placeDog(pos);
      if (pos < target) anim = requestAnimationFrame(frame); else if (done) done();
    })(performance.now());
  }
  function renderStep(animate) {
    var t = T(), s = S[cur];
    $('#stepPanel').innerHTML = '<div class="step-anim" style="display:flex;flex-direction:column;gap:16px;flex:1">' +
      '<div class="step-n">' + (cur + 1) + ' / ' + S.length + '</div>' +
      '<h3>' + esc(L(s.t)) + '</h3><p class="d">' + esc(L(s.d)) + '</p>' +
      '<dl class="kv"><dt>' + esc(t.who) + '</dt><dd><div class="roles">' + s.roles.map(function (r) { return '<span class="role ' + r + '">' + esc(t.roles[r]) + '</span>'; }).join('') + '</div></dd>' +
      '<dt>' + esc(t.how) + '</dt><dd class="cap-v">' + esc(L(s.how)) + '</dd></dl>' +
      '<div class="controls"><button type="button" data-a="prev"' + (cur === 0 ? ' disabled' : '') + '>← ' + esc(t.prev) + '</button>' +
      '<button type="button" class="primary" data-a="play">' + (playing ? '❚❚ ' + esc(t.pause) : '▶ ' + esc(t.play)) + '</button>' +
      '<button type="button" data-a="next"' + (cur === S.length - 1 ? ' disabled' : '') + '>' + esc(t.next) + ' →</button></div></div>';
    $('#dots').innerHTML = S.map(function (x, i) { return '<button type="button" aria-label="' + (i + 1) + '" data-i="' + i + '" class="' + (i === cur ? 'on' : '') + '"></button>'; }).join('');
    $('#wave').classList.toggle('on', !!s.wave);
    $('#rain').classList.toggle('on', !!s.rain);
    if (animate) moveTo(s.target, scheduleNext); else { pos = s.target; placeDog(pos); }
  }
  function go(i, animate) { clearTimeout(timer); cur = (i + S.length) % S.length; if (cur === 0) pos = 0; renderStep(animate); }
  function scheduleNext() { clearTimeout(timer); if (playing) timer = setTimeout(function () { go(cur + 1, true); }, 3500); }
  function setPlaying(p) { playing = p; renderStep(false); if (p) scheduleNext(); else clearTimeout(timer); }
  $('#stepPanel').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a === 'next') { setPlaying(false); go(cur + 1, true); }
    if (b.dataset.a === 'prev') { setPlaying(false); go(cur - 1, false); }
    if (b.dataset.a === 'play') { if (playing) setPlaying(false); else { playing = true; if (cur === S.length - 1) go(0, true); else go(cur + 1, true); } }
  });
  $('#dots').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; setPlaying(false); var i = +b.dataset.i; go(i, i > cur); });
  function renderDemo() { $('#map').innerHTML = mapSVG(); renderStep(false); }

  /* ---------- full day ---------- */
  function renderDay() {
    var t = T();
    $('#stats').innerHTML = t.s4stats.map(function (s) { return '<div class="stat"><strong>' + esc(s.v) + (s.u ? '<small>' + esc(s.u) + '</small>' : '') + '</strong><p>' + esc(s.t) + '</p></div>'; }).join('');
    var marks = [1.5, 3, 4.5, 6, 7.5].map(function (h) { return '<div class="mark" style="left:' + (h / 8 * 100) + '%"><span>' + esc(t.swap) + '</span></div>'; }).join('');
    var b = '', segs = [['walk', 1.5], ['chg', .6], ['walk', 1.5], ['chg', .6], ['walk', 1.5], ['chg', .6], ['walk', 1.1]];
    segs.forEach(function (s) { b += '<div class="seg ' + s[0] + '" style="width:' + (s[1] / 7.4 * 100) + '%">' + esc(s[0] === 'walk' ? t.walk : t.charging) + '</div>'; });
    var axis = ''; for (var h = 0; h <= 8; h += 2) axis += '<span>' + h + ' h</span>';
    $('#lanes').innerHTML = '<div class="lane" style="margin-top:0"><div class="lane-h"><b>' + esc(t.laneA) + '</b><span>' + esc(t.laneAn) + '</span></div><div class="bar"><div class="seg walk full" style="width:100%">' + esc(t.walk) + ' · 8 h</div>' + marks + '</div></div>' +
      '<div class="lane" style="margin-top:44px"><div class="lane-h"><b>' + esc(t.laneB) + '</b><span>' + esc(t.laneBn) + '</span></div><div class="bar">' + b + '</div></div>' +
      '<div class="axis">' + axis + '</div><p class="tl-note">' + esc(t.tlNote) + '</p>';
  }

  /* ---------- delivery ---------- */
  function renderNext() {
    var t = T();
    $('#timeline').innerHTML = '<h3>' + esc(t.tlT) + '</h3>' +
      '<div class="phases">' + t.phases.map(function (p, i) { return '<div class="phase"><i>0' + (i + 1) + '</i><b>' + esc(p.t) + '</b><span>' + esc(p.d) + '</span></div>'; }).join('') + '</div>';
    $('#certBox').innerHTML = '<h3>' + esc(t.certT) + '</h3><div class="assure">' + t.certs.map(function (c) {
      return '<div class="as"><strong class="grad">' + esc(c.v) + '</strong><b>' + esc(c.t) + '</b><p>' + c.d + '</p>' + srcLinks(c.src) + '</div>';
    }).join('') + '</div>';
    var ct = t.contact, ic = {
      user: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/><path d="M4 21a8 8 0 0 1 16 0"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
      phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'
    };
    var item = function (icon, label, val, href) {
      return '<div class="ct-item"><svg viewBox="0 0 24 24" aria-hidden="true">' + ic[icon] + '</svg><span>' + esc(label) + '</span>' +
        (href ? '<a href="' + href + '">' + esc(val) + '</a>' : '<strong>' + esc(val) + '</strong>') + '</div>';
    };
    $('#contact').innerHTML = '<div class="ct-head"><h3>' + esc(t.contactT) + '</h3><p>' + esc(t.contactS) + '</p></div><div class="ct-items">' +
      item('user', t.contactL[0], ct.name) +
      item('mail', t.contactL[1], ct.email, 'mailto:' + ct.email) +
      item('phone', t.contactL[2], ct.phone, 'tel:' + ct.phone.replace(/\s/g, '')) + '</div>';
  }

  /* ---------- appendix ---------- */
  function renderAppendix() {
    var t = T(), src = SRC.site_a2w;
    var tbl = function (g) {
      return '<table><thead><tr><th colspan="2">' + esc(L(g.g)) + '</th></tr></thead><tbody>' +
        g.rows.map(function (r) { return '<tr><td>' + esc(L(r[0])) + '</td><td>' + esc(L(r[1])) + '</td></tr>'; }).join('') + '</tbody></table>';
    };
    $('#appendix').innerHTML = '<h3>' + esc(t.appendixT) + '</h3><div class="appx-grid">' +
      [[0, 2], [1, 3]].map(function (col) { return '<div>' + col.map(function (i) { return tbl(AP[i]); }).join('') + '</div>'; }).join('') + '</div>' +
      '<p class="appx-src">' + esc(t.appendixSrc) + ' · <a href="' + L(src) + '" target="_blank" rel="noopener">' + esc(L(src).replace(/^https:\/\//, '').replace(/\/$/, '')) + '</a><br>' + esc(t.appendixNote) + '</p>';
  }


  /* ---------- nav ---------- */
  var active = 'overview';
  function markNav() { document.querySelectorAll('#navlist a').forEach(function (a) { a.classList.toggle('on', a.dataset.sec === active); }); }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { active = e.target.tagName === 'FOOTER' ? 'next' : e.target.id; markNav(); } });
  }, { rootMargin: '-45% 0px -50% 0px' });
  SECTIONS.forEach(function (id) { io.observe(document.getElementById(id)); });
  io.observe(document.querySelector('footer'));

  /* ---------- 3D ---------- */
  var scripts = {};
  function loadScript(src) {
    if (!scripts[src]) scripts[src] = new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    return scripts[src];
  }
  function webglOK() { try { var c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; } }
  function b64(s) { var bin = atob(s), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u.buffer; }
  function buildModel(m, upSign) {
    var T3 = window.THREE, root = new T3.Group();
    m.groups.forEach(function (g) {
      var q = new Uint16Array(b64(g.p)), ib = b64(g.i), idx = g.i32 ? new Uint32Array(ib) : new Uint16Array(ib);
      var pos = new Float32Array(q.length);
      for (var i = 0; i < q.length; i++) pos[i] = q[i] * g.s[i % 3] + g.o[i % 3];
      var geo = new T3.BufferGeometry();
      geo.setAttribute('position', new T3.BufferAttribute(pos, 3)); geo.setIndex(new T3.BufferAttribute(idx, 1)); geo.computeVertexNormals();
      var tire = g.c[0] > .9 && g.c[2] < .1;
      var col = tire ? new T3.Color().setRGB(0.09, 0.095, 0.1, T3.SRGBColorSpace) : new T3.Color().setRGB(g.c[0] * 0.86, g.c[1] * 0.86, g.c[2] * 0.86, T3.SRGBColorSpace);
      root.add(new T3.Mesh(geo, new T3.MeshStandardMaterial({ color: col, metalness: tire ? 0.05 : 0.7, roughness: tire ? 0.85 : 0.34 })));
    });
    root.rotation.x = upSign > 0 ? -Math.PI / 2 : Math.PI / 2;
    var wrap = new T3.Group(); wrap.add(root); wrap.updateMatrixWorld(true);
    var box = new T3.Box3().setFromObject(wrap), c = box.getCenter(new T3.Vector3());
    root.position.set(-c.x, -box.min.y, -c.z);
    wrap.updateMatrixWorld(true);
    wrap.userData.box = new T3.Box3().setFromObject(wrap);
    return wrap;
  }
  function makeViewer(el, opt) {
    var T3 = window.THREE;
    var msg = el.querySelector('.msg'); if (msg) msg.remove();
    var r = new T3.WebGLRenderer({ antialias: true, alpha: true });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    r.outputColorSpace = T3.SRGBColorSpace; r.toneMapping = T3.ACESFilmicToneMapping; r.toneMappingExposure = 0.95;
    el.appendChild(r.domElement);
    var scene = new T3.Scene();
    var pm = new T3.PMREMGenerator(r); scene.environment = pm.fromScene(new window.RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55;
    scene.add(new T3.HemisphereLight(0xdfe8ff, 0x1a1c22, 0.6));
    var dl = new T3.DirectionalLight(0xffffff, 1.6); dl.position.set(600, 1400, 900); scene.add(dl);
    var rim = new T3.DirectionalLight(0x7dacff, 1.2); rim.position.set(-900, 500, -700); scene.add(rim);
    var disc = new T3.Mesh(new T3.CircleGeometry(opt.floor || 700, 64), new T3.MeshBasicMaterial({ color: 0x7dacff, transparent: true, opacity: 0.06 }));
    disc.rotation.x = -Math.PI / 2; scene.add(disc);
    var cam = new T3.PerspectiveCamera(32, 1, 10, 20000);
    var ctl = new window.OrbitControls(cam, r.domElement);
    ctl.enableDamping = true; ctl.autoRotate = true; ctl.autoRotateSpeed = 0.8; ctl.enablePan = false;
    ctl.maxPolarAngle = Math.PI * 0.49; ctl.minDistance = opt.minDist || 500; ctl.maxDistance = 6000;
    ctl.addEventListener('start', function () { ctl.autoRotate = false; });
    var hsEls = [], hsPts = [];
    function size() { var w = el.clientWidth, h = el.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    if (window.ResizeObserver) new ResizeObserver(size).observe(el); else window.addEventListener('resize', size);
    function setModel(obj, hs) {
      scene.add(obj);
      var b = obj.userData.box, sz = b.getSize(new T3.Vector3());
      ctl.target.set(0, sz.y * (opt.targetY || 0.42), 0);
      var d = sz.length() * (opt.dist || 1.7); cam.position.set(d * 0.62, sz.y * 0.9 + d * 0.22, d * 0.72);
      hsPts = (hs || []).map(function (f) { return new T3.Vector3(b.min.x + f[0] * sz.x, b.min.y + f[1] * sz.y, b.min.z + f[2] * sz.z); });
    }
    var v = new T3.Vector3(), visible = true;
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(el);
    (function loop() {
      requestAnimationFrame(loop);
      if (!visible) return;
      ctl.update(); r.render(scene, cam);
      var w = el.clientWidth, h = el.clientHeight;
      hsEls.forEach(function (e, i) {
        if (!hsPts[i]) { e.style.display = 'none'; return; }
        v.copy(hsPts[i]).project(cam);
        e.style.display = 'flex';
        e.style.left = ((v.x + 1) / 2 * w) + 'px'; e.style.top = ((1 - v.y) / 2 * h) + 'px';
      });
    })();
    size();
    return { setModel: setModel, setHotspots: function (els) { hsEls = els; } };
  }

  /* 热点位置：按整机包围盒的比例（x 朝前，y 朝上） */
  var DOG_HS = [[0.88, 0.86, 0.5], [0.45, 1.0, 0.5], [0.45, 0.68, 0.5], [0.84, 0.13, 0.97]];
  var hsOn = -1;
  function renderViewerSide() {
    $('#hsList').innerHTML = T().hs.map(function (h, i) { return '<li><button type="button" data-i="' + i + '" class="' + (i === hsOn ? 'on' : '') + '"><i>' + (i + 1) + '</i><span>' + esc(h.t) + '<small>' + esc(h.d) + '</small></span></button></li>'; }).join('');
  }
  function pickHotspot(i) {
    hsOn = i; renderViewerSide();
    document.querySelectorAll('#dogViewer .hs').forEach(function (e, k) { e.classList.toggle('on', k === i); });
    flashCard(T().hs[i].card);
  }
  $('#hsList').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) pickHotspot(+b.dataset.i); });
  function noGL(el) {
    var m = el.querySelector('.msg'); if (!m) { m = document.createElement('div'); m.className = 'msg'; el.appendChild(m); }
    m.dataset.t = 'viewerFail'; m.textContent = T().viewerFail; el.classList.add('nogl');
  }
  function initDog() {
    var el = $('#dogViewer');
    if (!webglOK()) { noGL(el); return; }
    loadScript('assets/js/three.bundle.js').then(function () { return loadScript('assets/models/a2w_std.js'); }).then(function () {
      var v = makeViewer(el, { dist: 1.55, floor: 650, targetY: 0.45 });
      v.setHotspots([0, 1, 2, 3].map(function (i) {
        var b = document.createElement('button'); b.className = 'hs'; b.type = 'button'; b.textContent = i + 1;
        b.addEventListener('click', function () { pickHotspot(i); }); el.appendChild(b); return b;
      }));
      v.setModel(buildModel(window.__A2W_MODELS.std, -1), DOG_HS);
    }).catch(function () { noGL(el); });
  }
  function initPad() {
    var el = $('#padViewer');
    if (!webglOK()) { noGL(el); return; }
    loadScript('assets/js/three.bundle.js').then(function () { return loadScript('assets/models/pad.js'); }).then(function () {
      var v = makeViewer(el, { dist: 1.35, floor: 420, targetY: 0.2, minDist: 300 });
      v.setModel(buildModel(window.__A2W_MODELS.pad, 1), []);
    }).catch(function () { noGL(el); });
  }
  function lazy(el, fn) {
    var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { o.disconnect(); fn(); } }, { rootMargin: '300px' });
    o.observe(el);
  }

  /* ---------- language ---------- */
  function renderAll() { renderText(); renderNeeds(); renderViewerSide(); renderDemo(); renderDay(); renderNext(); renderAppendix(); }
  $('#langBtn').addEventListener('click', function () {
    lang = lang === 'zh' ? 'en' : 'zh';
    try { localStorage.setItem('a2w-lang', lang); } catch (e) {}
    var u = new URL(location.href); u.searchParams.set('lang', lang); history.replaceState(null, '', u);
    renderAll();
  });

  renderAll();
  lazy($('#dogViewer'), initDog);
  lazy($('#padViewer'), initPad);

  // 仿真视频：进入视口才播放，离开就暂停
  var sim = $('#simVid');
  if (sim && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { var p = sim.play(); if (p && p.catch) p.catch(function () {}); }
      else sim.pause();
    }, { threshold: 0.35 }).observe(sim);
  }
})();
