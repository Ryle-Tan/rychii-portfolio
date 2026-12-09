(function () {
  var $ = function (n) { return document.querySelector('[data-ref="' + n + '"]'); };
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var el = {
    sleep: $('sleepRef'), contact: document.getElementById('contact'), hero: $('heroRef'), macObj: $('macObj'), camObj: $('camObj'), macImg: $('macImg'), macBlur: $('macBlur'), camBlur: $('camBlur'), macScr: document.querySelector('.layer.mac .scr'), afMac: $('afMac'), afCam: $('afCam'),
    hitMac: $('hitMac'), hitCam: $('hitCam'), ruler: $('rulerRef'),
    lines: $('linesRef'), exp: $('expRef'), rows: $('rowsRef'), zoom: $('zoomRef'), zimg: $('zimgRef'), zcam: $('zcamRef'),
    ztext: $('ztextRef'), on: $('onRef'), loader: $('loader'), desk: $('deskLayer'), glare: $('glare')
  };

  /* ---------- projects: folders and the preview pane ---------- */
  var L = function (label, href) { return { label: label, href: href, kind: 'live' }; };
  var G = function (href, label) { return { label: label || 'Code on GitHub', href: href, kind: 'gh' }; };
  var R = function (label, href) { return { label: label, href: href, kind: 'doc' }; };
  var ICON = { live: 'external', gh: 'github', doc: 'doc' };
  var LOGO = { 'Node.js': ['nodedotjs', '#8CC84B'], PostgreSQL: ['postgresql', '#7DA7E3'], Netlify: ['netlify', '#32E6E2'], React: ['react', '#61DAFB'], Supabase: ['supabase', '#3FCF8E'], Vite: ['vite', '#B28CFF'], Tailwind: ['tailwindcss', '#38BDF8'], Python: ['python', '#6FA8DC'] };
  var CHEV = function (d) { return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'; };
  var projects = {
    'cyb-tracker': { name: 'CYB Project Tracker', alt: 'CYB Project Tracker', shots: 2, blurb: 'A Trello-style board for the Crusader Yearbook team, with a calendar, project views and a color for each department.',
      facts: [['Problem', "Staff kept losing track of deadlines, and the two departments weren't in sync."], ['My part', "Built it on my own as the team's Computer Systems Officer."], ['Result', 'About 30 staff use it for their daily work.']],
      tags: ['React', 'Supabase'], links: [L('Visit the site', 'https://cyb-tracker.vercel.app'), G('https://github.com/Ryle-Tan/cyb-tracker')], note: 'Staff log in with their school account, so visitors only see the sign-in page.' },
    'docrequest': { name: 'DocRequest', alt: 'DocRequest', shots: 4, blurb: 'My capstone: a paperless way to request documents from the Xavier University Registrar and track each one until release.',
      facts: [['Problem', 'Requests run on paper forms and spreadsheets, so students never know where their document is.'], ['My part', 'One of four on the team, working on the request flow and the prototype screens.'], ['Result', 'Passed the proposal defense in December 2026. The build is in progress.']],
      tags: ['Capstone', 'In progress'], links: [] },
    'dti-budget': { name: 'DTI budget system', alt: 'DTI annual work plan and budget system', shots: 4, blurb: 'An annual work plan and budget system for the DTI Region X RAPID Growth Project.',
      facts: [['Problem', 'Budget plans lived in shared spreadsheets, which made errors easy and reviews slow.'], ['My part', 'Developer and database: entry forms, review and approval, accounts and CSV, Excel and PDF exports.'], ['Result', 'Handed over to DTI Region X for internal use.']],
      tags: ['React', 'Vite', 'Tailwind', 'Supabase'], links: [G('https://github.com/2502-XU-ITCC15-1A/Group2-DTI-AWPB')] },
    'goodneighbor': { name: 'GoodNeighbor', alt: 'GoodNeighbor', shots: 3, blurb: 'Find and join health volunteering in Northern Mindanao: blood drives, medical missions and health screenings.',
      facts: [['Problem', 'There was no single place to find health initiatives that need volunteers.'], ['My part', 'Worked on the front end, back end and database in a team of four.'], ['Result', 'Live, with a map view, sign-ups and an admin dashboard.']],
      tags: ['React', 'Node.js', 'PostgreSQL'], links: [L('See it live', 'https://goodneighborv2.onrender.com'), G('https://github.com/louizabeatricelim/goodneighborV2')] },
    'holidex': { name: 'Holidex', alt: 'Holidex', shots: 3, blurb: 'Every public holiday, for every country, starting from a map.',
      facts: [['Problem', 'Class challenge: build a full-stack app on a free public holiday API.'], ['My part', 'Solo. A map country picker, a countdown to the next holiday, and photos through a serverless proxy that hides the API key.'], ['Result', 'Live on Netlify.']],
      tags: ['React', 'Vite', 'Tailwind', 'Netlify'], links: [L('See it live', 'https://holidex-tan.netlify.app/?country=US&year=2026'), G('https://github.com/Ryle-Tan/holidex')] },
    'playmatch': { name: 'PlayMatch', alt: 'PlayMatch', shots: 3, blurb: 'Swipe through video games, keep the ones you like, and get your gamer personality.',
      facts: [['Problem', 'Class challenge: make something different with the RAWG video game API.'], ['My part', 'Solo. Swipe cards, filters, a saved match list and a personality result.'], ['Result', 'Live on Netlify.']],
      tags: ['React', 'Vite', 'Netlify'], links: [L('See it live', 'https://playmatchapp.netlify.app/'), G('https://github.com/Ryle-Tan/PlayMatch')] },
    'qa-audit': { name: 'QA audit: my old resume site', alt: 'QA audit report', shots: 3, blurb: 'A manual QA and usability audit I ran on my previous online resume, written up like a client report.',
      facts: [['Problem', 'I wanted an honest outside look at the site before using it for freelance work.'], ['My part', 'Ran 10 checks on navigation, layout, accessibility, privacy and metadata, and wrote each finding with steps and a fix.'], ['Result', '5 checks passed. 3 medium and 2 low findings, each with a fix.']],
      tags: ['Manual QA', 'Accessibility', 'WCAG 2.2'], links: [R('Read the report (PDF)', 'qa-audit.pdf')] },
    'more': { name: 'More on GitHub', alt: '', shots: 0, blurb: '', facts: [], tags: [], links: [], home: 'https://github.com/Ryle-Tan' }
  };
  var pv = $('pv'), flip = false;
  function icon(name) { var i = document.createElement('i'); i.className = 'lg'; i.setAttribute('aria-hidden', 'true'); i.style.setProperty('--i', 'url(icons/' + name + '.svg)'); return i; }
  function show(key) {
    var p = projects[key];
    var shot = $('pvShot'); shot.replaceChildren(); shot.classList.toggle('empty', !p.shots);
    if (p.shots) {
      var big = document.createElement('a'); big.className = 'big'; big.target = '_blank'; big.rel = 'noopener';
      var im = document.createElement('img'); im.decoding = 'async'; big.appendChild(im); shot.appendChild(big);
      var count = document.createElement('span'); count.className = 'count'; count.setAttribute('aria-hidden', 'true');
      var cur = 1;
      var pick = function (n) {
        cur = (n - 1 + p.shots) % p.shots + 1;
        var src = 'shots/' + key + '-' + cur + '.webp';
        im.src = src; im.alt = p.alt + ', screenshot ' + cur + ' of ' + p.shots; big.href = src;
        big.setAttribute('aria-label', 'Open ' + im.alt + ' full size');
        count.textContent = cur + ' / ' + p.shots;
        var nx = new Image(); nx.src = 'shots/' + key + '-' + (cur % p.shots + 1) + '.webp';
      };
      if (p.shots > 1) {
        [['prev', -1, 'Previous screenshot', 'M15 5l-7 7 7 7'], ['next', 1, 'Next screenshot', 'M9 5l7 7-7 7']].forEach(function (d) {
          var b = document.createElement('button'); b.type = 'button'; b.className = 'arr ' + d[0]; b.setAttribute('aria-label', d[2]); b.innerHTML = CHEV(d[3]);
          b.addEventListener('click', function () { pick(cur + d[1]); }); shot.appendChild(b);
        });
        shot.appendChild(count);
      }
      pick(1);
    } else {
      var gh = document.createElement('a'); gh.className = 'ghbox'; gh.href = p.home; gh.target = '_blank'; gh.rel = 'noopener';
      gh.setAttribute('aria-label', 'All my code on GitHub (opens in a new tab)'); gh.appendChild(icon('github')); shot.appendChild(gh);
    }
    var facts = $('pvFacts'); facts.replaceChildren();
    p.facts.forEach(function (f) { var dt = document.createElement('dt'); dt.textContent = f[0]; var dd = document.createElement('dd'); dd.textContent = f[1]; facts.appendChild(dt); facts.appendChild(dd); });
    facts.hidden = !p.facts.length;
    var note = $('pvNote'); note.textContent = p.note || ''; note.hidden = !p.note;
    $('pvName').textContent = p.name;
    $('pvBlurb').textContent = p.blurb; $('pvBlurb').hidden = !p.blurb;
    var tags = $('pvTags'); tags.replaceChildren();
    p.tags.forEach(function (t) {
      var s = document.createElement('span'); s.className = 't';
      var k = LOGO[t];
      if (k) { var i = icon(k[0]); i.style.color = k[1]; s.appendChild(i); }
      s.appendChild(document.createTextNode(t)); tags.appendChild(s);
    });
    tags.hidden = !p.tags.length;
    var links = $('pvLinks'); links.replaceChildren();
    p.links.forEach(function (l) {
      var a = document.createElement('a'); a.className = 'ib'; a.href = l.href;
      var ext = /^https?:/.test(l.href);
      a.target = '_blank'; if (ext) a.rel = 'noopener';
      a.setAttribute('aria-label', l.label + ' (opens in a new tab)'); a.dataset.tip = l.label;
      a.appendChild(icon(ICON[l.kind])); links.appendChild(a);
    });
    document.querySelectorAll('.fold').forEach(function (b) {
      var on = b.dataset.folder === key;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    pv.scrollTop = 0;
    flip = !flip; pv.className = 'pv ' + (flip ? 'b' : 'a') + (p.shots ? '' : ' solo');
  }
  document.querySelectorAll('.fold').forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.folder); if (window.innerWidth < 1001) requestAnimationFrame(function () { var dk = el.desk; var to = Math.min(dk.scrollHeight - dk.clientHeight, dk.scrollTop + document.querySelector('.folders').getBoundingClientRect().bottom - dk.getBoundingClientRect().top - 12); dk.scrollTo({ top: to, behavior: reduce ? 'auto' : 'smooth' }); }); }); });
  show('cyb-tracker');

  /* ---------- the laptop screen: a terminal warped onto the screen corners ---------- */
  var Q0 = [0.4353, 0.214, 0.7828, 0.059, 0.4366, 0.615, 0.7703, 0.7945]; // TL, TR, BL, BR as fractions of the render
  var cx = (Q0[0] + Q0[2] + Q0[4] + Q0[6]) / 4, cy = (Q0[1] + Q0[3] + Q0[5] + Q0[7]) / 4;
  var Q = Q0.map(function (v, i) { return i % 2 ? cy + (v - cy) * 1.018 : cx + (v - cx) * 1.018; });
  function adj(m) { return [m[4]*m[8]-m[5]*m[7], m[2]*m[7]-m[1]*m[8], m[1]*m[5]-m[2]*m[4], m[5]*m[6]-m[3]*m[8], m[0]*m[8]-m[2]*m[6], m[2]*m[3]-m[0]*m[5], m[3]*m[7]-m[4]*m[6], m[1]*m[6]-m[0]*m[7], m[0]*m[4]-m[1]*m[3]]; }
  function mul(a, b) { var c = []; for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) { var t = 0; for (var k = 0; k < 3; k++) t += a[3*i+k] * b[3*k+j]; c[3*i+j] = t; } return c; }
  function mulv(m, v) { return [m[0]*v[0]+m[1]*v[1]+m[2]*v[2], m[3]*v[0]+m[4]*v[1]+m[5]*v[2], m[6]*v[0]+m[7]*v[1]+m[8]*v[2]]; }
  function basis(p) { var m = [p[0], p[2], p[4], p[1], p[3], p[5], 1, 1, 1]; var v = mulv(adj(m), [p[6], p[7], 1]); return mul(m, [v[0], 0, 0, 0, v[1], 0, 0, 0, v[2]]); }
  function fitScreens() {
    document.querySelectorAll('[data-screen]').forEach(function (sc) {
      var box = sc.parentElement, W = box.clientWidth, H = box.clientHeight;
      if (!W || !H) return;
      var d = [Q[0]*W, Q[1]*H, Q[2]*W, Q[3]*H, Q[4]*W, Q[5]*H, Q[6]*W, Q[7]*H];
      var t = mul(basis(d), adj(basis([0, 0, 800, 0, 0, 520, 800, 520])));
      for (var i = 0; i < 9; i++) t[i] = t[i] / t[8];
      sc.style.transform = 'matrix3d(' + [t[0], t[3], 0, t[6], t[1], t[4], 0, t[7], 0, 0, 1, 0, t[2], t[5], 0, t[8]].join(',') + ')';
    });
  }
  fitScreens();
  addEventListener('resize', fitScreens);

  /* ---------- hero: scroll (or pointing) pulls focus ---------- */
  var focus = 0, target = 0, hover = null, fraf = 0;
  function paint(f) {
    var mb = 1 - f, cb = f;
    var ms = Math.min(1, 2 * (1 - mb)).toFixed(3), cs = Math.min(1, 2 * (1 - cb)).toFixed(3);
    el.macImg.style.opacity = ms; if (el.macScr) el.macScr.style.opacity = ms; el.macBlur.style.opacity = Math.min(1, 2 * mb).toFixed(3);
    el.camObj.style.opacity = cs; el.camBlur.style.opacity = Math.min(1, 2 * cb).toFixed(3);
    el.afCam.style.opacity = clamp(1 - f * 2).toFixed(3);
    el.afMac.style.opacity = clamp(f * 2 - 1).toFixed(3);
  }
  function focusLoop() {
    if (fraf) return;
    var step = function () {
      fraf = 0;
      var d = target - focus;
      focus += d * 0.075;
      if (Math.abs(d) < 0.002) focus = target;
      paint(focus);
      if (focus !== target) fraf = requestAnimationFrame(step);
    };
    fraf = requestAnimationFrame(step);
  }

  /* ---------- hero: the interest word fades in letter by letter ---------- */
  (function () {
    var rot = $('rot'); if (!rot || reduce) return;
    var words = ['frontend', 'QA automation', 'Linux', 'networking', 'videography'], w = 0;
    function show(word) {
      rot.replaceChildren();
      word.split('').forEach(function (c, i) { var e = document.createElement('i'); e.textContent = c; e.style.animationDelay = (i * 45) + 'ms'; rot.appendChild(e); });
      rot.classList.remove('out');
    }
    show(words[0]);
    setInterval(function () {
      rot.classList.add('out');
      setTimeout(function () { w = (w + 1) % words.length; show(words[w]); }, 380);
    }, 2800);
  })();

  if (reduce) {
    el.macBlur.style.opacity = '0'; el.camBlur.style.opacity = '0';
    el.desk.classList.add('ready');
    return;
  }

  [[el.hitCam, 'cam'], [el.hitMac, 'mac']].forEach(function (pair) {
    var scene = pair[0].parentNode;
    var on = function () { hover = pair[1]; scene.classList.add('h-' + pair[1]); tick(); };
    var off = function () { hover = null; scene.classList.remove('h-' + pair[1]); tick(); };
    pair[0].addEventListener('pointerenter', on); pair[0].addEventListener('pointerleave', off);
    pair[0].addEventListener('focus', on); pair[0].addEventListener('blur', off);
  });

  /* ---------- everything scroll-driven runs on one tick ---------- */
  var act = -1;
  var rows = el.rows.children, embs = document.querySelectorAll('.emb'), pins = document.querySelectorAll('.pins');
  function setAct(i) {
    if (i === act) return;
    act = i;
    for (var k = 0; k < 4; k++) {
      rows[k].classList.toggle('on', k === i);
      embs[k].classList.toggle('on', k === i);
      pins[k].classList.toggle('on', k === i);
    }
  }
  var bar = document.querySelector('.bar'), navA = bar ? bar.querySelectorAll('nav a') : [], lastY = window.scrollY, cur = '';
  var secs = ['about', 'experience', 'projects', 'contact'].map(function (id) { return document.getElementById(id); });
  function navTick(vh) {
    var y = window.scrollY;
    if (bar) {
      if (y > lastY + 6 && y > 240) bar.classList.add('away');
      else if (y < lastY - 6 || y < 240) bar.classList.remove('away');
    }
    lastY = y;
    var now = '';
    secs.forEach(function (s) { if (s && s.getBoundingClientRect().top < vh * 0.45) now = s.id; });
    if (now !== cur) {
      cur = now;
      for (var n = 0; n < navA.length; n++) {
        var is = navA[n].getAttribute('href') === '#' + cur;
        navA[n].classList.toggle('cur', is);
        if (is) navA[n].setAttribute('aria-current', 'location'); else navA[n].removeAttribute('aria-current');
      }
    }
  }
  function tick() {
    var vh = window.innerHeight || 900, mid = vh / 2;
    navTick(vh);
    var hr = el.hero.getBoundingClientRect();
    var f = clamp(-hr.top / 520);
    target = hover === 'cam' ? 0 : hover === 'mac' ? 1 : f;
    focusLoop();

    var kids = el.lines.children;
    for (var i = 0; i < kids.length; i++) {
      var r = kids[i].getBoundingClientRect();
      var d = Math.abs(r.top + r.height / 2 - mid * 1.05) / vh;
      var b = Math.max(0, d - 0.18) * 22;
      kids[i].style.filter = 'blur(' + Math.min(b, 2).toFixed(2) + 'px)';
      kids[i].style.opacity = Math.max(0.7, 1 - Math.max(0, d - 0.18) * 1.6).toFixed(3);
    }

    var best = 0, bestD = 9;
    for (var j = 0; j < rows.length; j++) {
      var rr = rows[j].getBoundingClientRect();
      var dd = Math.abs(rr.top + rr.height / 2 - mid) / vh;
      if (dd < bestD) { bestD = dd; best = j; }
      var bb = Math.max(0, dd - 0.16) * 18;
      rows[j].style.filter = 'blur(' + Math.min(bb, 2).toFixed(2) + 'px)';
      rows[j].style.opacity = Math.max(0.7, 1 - Math.max(0, dd - 0.16) * 1.6).toFixed(3);
    }
    if (rows[best]) { rows[best].style.filter = 'none'; rows[best].style.opacity = '1'; }
    var er = el.exp.getBoundingClientRect();
    setAct(er.top < vh * 0.6 && er.bottom > vh * 0.4 ? best : -1);

    var z = el.zoom.getBoundingClientRect();
    var D = zoomLen(), sc = Math.max(0, Math.min(D, -z.top));
    var slide = clamp(sc / 140), zz = clamp((sc - 420) / 600);
    el.zimg.style.transform = 'translate3d(0,' + ((1 - slide) * 6).toFixed(2) + '%,0) scale(' + (1 + Math.pow(zz, 2.4) * (window.innerWidth < 700 ? 1.0 : 7)).toFixed(3) + ')';
    var c = clamp(sc / 700);
    el.zcam.style.transform = 'translate3d(' + (-c * 22).toFixed(2) + '%,' + (c * 30).toFixed(2) + '%,0) scale(' + (1 + c * 0.5).toFixed(3) + ')';
    el.zcam.style.opacity = (1 - c).toFixed(3);
    el.ztext.style.opacity = (1 - clamp((sc - 420) / 180)).toFixed(3);
    el.on.style.opacity = clamp((sc - 900) / 140).toFixed(3);
    if (sc >= 1060 && -z.top <= D + 40 && !booting && !jumping) { boot(); lockAt(deskY()); }
    else if (sc < 980) unboot();
  }
  /* the zoom section: its scroll length, and where the desktop sits */
  function zoomLen() { return el.zoom.offsetHeight - Math.min(window.innerHeight || 900, el.zoom.querySelector('.pin').offsetHeight); }
  function deskY() { return el.zoom.offsetTop + zoomLen(); }
  function contactY() { return el.contact.offsetTop; }
  var booting = false, bootT = 0, locked = false, lockY = 0, jumping = false, moving = false, quietUntil = 0;
  function hush(ms) { quietUntil = Math.max(quietUntil, Date.now() + ms); }
  function jumpTo(y) { jumping = true; window.scrollTo({ top: y, behavior: 'instant' }); tick(); jumping = false; }
  function lockAt(y) {
    locked = true; lockY = y; jumpTo(y);
  }
  function boot() {
    if (booting) return;
    booting = true;
    el.loader.classList.add('go');
    bootT = setTimeout(function () {
      el.loader.classList.add('done');
      bootT = setTimeout(function () { el.desk.classList.add('ready'); locked = false; hush(700); }, 350);
    }, 1550);
  }
  function unboot() {
    if (!booting) return;
    booting = false; clearTimeout(bootT); locked = false;
    el.loader.classList.remove('go', 'done');
    el.desk.classList.remove('ready');
  }
  /* a dark cut between two places: fade to black, jump, fade back */
  function cut(y, after) {
    if (moving) return;
    moving = true;
    el.sleep.classList.add('on');
    setTimeout(function () {
      jumpTo(y);
      if (after) after();
      requestAnimationFrame(function () { el.sleep.classList.remove('on'); });
      setTimeout(function () { moving = false; hush(500); }, 450);
    }, 460);
  }
  function toContact() {
    cut(contactY(), function () {
      el.contact.classList.remove('enter'); void el.contact.offsetWidth; el.contact.classList.add('enter');
      el.contact.focus({ preventScroll: true });
    });
  }
  function toDesk() { cut(deskY(), function () { if (!booting) boot(); }); }

  /* the desktop is a stop: one push past it plays the cut to contact, and back */
  function canScroll(t, dir) {
    var stop = t && t.closest ? t.closest('.desk-layer') : null;
    if (!stop) return false;
    for (var box = t.nodeType === 1 ? t : t.parentElement; box; box = box.parentElement) {
      var oy = getComputedStyle(box).overflowY;
      if ((oy === 'auto' || oy === 'scroll') && box.scrollHeight > box.clientHeight + 1) {
        if (dir > 0 ? box.scrollTop + box.clientHeight < box.scrollHeight - 1 : box.scrollTop > 0) return true;
      }
      if (box === stop) break;
    }
    return false;
  }
  function gate(dir, t) {
    if (moving || locked) return true;
    var y0 = window.scrollY;
    if (Date.now() < quietUntil && y0 >= deskY() - 4) { hush(220); return true; }
    var y = window.scrollY, dy = deskY(), cy = contactY();
    if (dir > 0 && y >= dy - 4 && y < cy - 4 && el.desk.classList.contains('ready')) {
      if (canScroll(t, 1)) return false;
      toContact(); return true;
    }
    if (dir < 0 && y > dy + 4 && y <= cy + 4) {
      toDesk(); return true;
    }
    return false;
  }
  addEventListener('wheel', function (e) {
    if (Math.abs(e.deltaY) < 2) return;
    if (gate(e.deltaY > 0 ? 1 : -1, e.target)) e.preventDefault();
  }, { passive: false });
  var ty0 = null, fired = false;
  addEventListener('touchstart', function (e) { ty0 = e.touches[0].clientY; fired = false; }, { passive: true });
  addEventListener('touchmove', function (e) {
    if (ty0 === null) return;
    var d = ty0 - e.touches[0].clientY;
    if (moving || locked) { e.preventDefault(); return; }
    if (fired) { e.preventDefault(); return; }
    if (Math.abs(d) > 12 && gate(d > 0 ? 1 : -1, e.target)) { fired = true; e.preventDefault(); }
  }, { passive: false });
  addEventListener('keydown', function (e) {
    var t = e.target;
    if (t && (t.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(t.tagName))) return;
    var k = e.key, dir = 0;
    if (k === 'PageDown' || k === 'ArrowDown' || (k === ' ' && !e.shiftKey)) dir = 1;
    if (k === 'PageUp' || k === 'ArrowUp' || (k === ' ' && e.shiftKey)) dir = -1;
    if (dir && gate(dir, t)) e.preventDefault();
  });

  /* an eased scroll: slow start, quick middle, soft landing. Any wheel, touch or key stops it. */
  var graf = 0;
  function glide(y) {
    cancelAnimationFrame(graf);
    var y0 = window.scrollY, d = y - y0;
    if (Math.abs(d) < 2) return;
    var ms = Math.min(1400, Math.max(700, Math.abs(d) * 0.55)), t0 = 0;
    var ease = function (p) { return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
    var stop = function () { cancelAnimationFrame(graf); graf = 0; off(); };
    var off = function () { removeEventListener('wheel', stop); removeEventListener('touchstart', stop); removeEventListener('keydown', stop); };
    addEventListener('wheel', stop, { passive: true }); addEventListener('touchstart', stop, { passive: true }); addEventListener('keydown', stop);
    var step = function (now) {
      if (!t0) t0 = now;
      var p = Math.min(1, (now - t0) / ms);
      window.scrollTo({ top: y0 + d * ease(p), behavior: 'instant' });
      if (p < 1) graf = requestAnimationFrame(step); else { graf = 0; off(); }
    };
    graf = requestAnimationFrame(step);
  }

  /* links inside the page cut straight to their place instead of scrolling through the zoom */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    var id = a.getAttribute('href').slice(1), t = id && document.getElementById(id);
    if (!t) return;
    e.preventDefault();
    var y = id === 'projects' ? deskY() : id === 'top' ? 0 : t.getBoundingClientRect().top + window.scrollY;
    /* above the projects zoom (hero, about, experience) a plain smooth scroll reads better than the dark cut */
    var zTop = el.zoom.offsetTop;
    if (id !== 'projects' && id !== 'contact' && y < zTop && window.scrollY < zTop) {
      if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
      t.focus({ preventScroll: true });
      glide(y);
      history.replaceState(null, '', '#' + id);
      return;
    }
    cut(y, function () {
      if (id === 'projects') { if (!booting) boot(); locked = true; lockY = y; }
      if (id === 'contact') { el.contact.classList.remove('enter'); void el.contact.offsetWidth; el.contact.classList.add('enter'); }
      if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
      t.focus({ preventScroll: true });
      history.replaceState(null, '', '#' + id);
    });
  });
  var sraf = 0;
  var onScroll = function () {
    if (locked && !jumping && Math.abs(window.scrollY - lockY) > 1) window.scrollTo({ top: lockY, behavior: 'instant' });
    if (!sraf) sraf = requestAnimationFrame(function () { sraf = 0; tick(); });
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  tick();

  /* ---------- background grid bends around the pointer ---------- */
  (function () {
    if (!fine) return;
    var hosts = ['.hpin', '.about', '.xbg', '.pin', '.contact'].map(function (q) { return document.querySelector(q); }).filter(Boolean);
    if (!hosts.length || !window.IntersectionObserver) return;
    document.documentElement.classList.add('fxgrid');
    var G = 36, R = 100, dpr = Math.min(2, window.devicePixelRatio || 1), items = [];
    hosts.forEach(function (h) {
      var c = document.createElement('canvas'); c.className = 'gridfx'; c.setAttribute('aria-hidden', 'true');
      h.insertBefore(c, h.firstChild); items.push({ h: h, c: c, g: c.getContext('2d'), w: 0, hh: 0, vis: false });
    });
    function size() {
      items.forEach(function (it) {
        var r = it.c.getBoundingClientRect(); it.w = r.width; it.hh = r.height;
        it.c.width = Math.round(r.width * dpr); it.c.height = Math.round(r.height * dpr); it.g.setTransform(dpr, 0, 0, dpr, 0, 0);
      });
    }
    var tx = -1e4, ty = -1e4, mx = -1e4, my = -1e4, on = 0, ton = 0, raf = 0;
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { items.forEach(function (it) { if (it.c === e.target) it.vis = e.isIntersecting; }); }); kick();
    });
    items.forEach(function (it) { io.observe(it.c); });
    addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; if (mx < -9e3) { mx = tx; my = ty; } ton = 1; kick(); }, { passive: true });
    document.documentElement.addEventListener('pointerleave', function () { ton = 0; kick(); });
    var scrollOnly = false;
    addEventListener('scroll', function () { if (!raf) { scrollOnly = true; kick(); } }, { passive: true });
    addEventListener('resize', function () { size(); kick(); });
    function draw(it) {
      var g = it.g, w = it.w, h = it.hh, r = it.c.getBoundingClientRect();
      g.clearRect(0, 0, w, h);
      var cx = mx - r.left, cy = my - r.top, oy = 0;
      if (it.h.classList.contains('xbg')) { var er = it.h.parentNode.getBoundingClientRect(); oy = (((er.top - r.top) % G) + G) % G; }
      var near = on > 0.01 && cx > -R * 2 && cx < w + R * 2 && cy > -R * 2 && cy < h + R * 2;
      if (near) {
        var gr = g.createRadialGradient(cx, cy, 0, cx, cy, R * 1.5);
        gr.addColorStop(0, 'rgba(170,190,255,' + (0.035 + 0.03 * on).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(170,190,255,.035)');
        g.strokeStyle = gr;
      } else g.strokeStyle = 'rgba(170,190,255,.035)';
      g.lineWidth = 1; g.beginPath();
      function wp(px, py) { var dx = px - cx, dy = py - cy, f = Math.exp(-(dx * dx + dy * dy) / (R * R)) * 0.07 * on; return [px + dx * f, py + dy * f]; }
      var x, y, p;
      for (x = 0.5; x <= w; x += G) {
        if (near && Math.abs(x - cx) < R * 2.2) {
          for (y = 0; y <= h; y += 8) { p = wp(x, y); if (y) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }
        } else { g.moveTo(x, 0); g.lineTo(x, h); }
      }
      for (y = oy + 0.5; y <= h; y += G) {
        if (near && Math.abs(y - cy) < R * 2.2) {
          for (x = 0; x <= w; x += 8) { p = wp(x, y); if (x) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }
        } else { g.moveTo(0, y); g.lineTo(w, y); }
      }
      g.stroke();
    }
    function frame() {
      raf = 0;
      mx += (tx - mx) * 0.14; my += (ty - my) * 0.14; on += (ton - on) * 0.08;
      var so = scrollOnly && on < 0.01; scrollOnly = false;
      items.forEach(function (it) { if (it.vis && (!so || it.h.classList.contains('xbg'))) draw(it); });
      if (Math.abs(tx - mx) > 0.3 || Math.abs(ty - my) > 0.3 || Math.abs(ton - on) > 0.01) kick();
    }
    size(); kick();
  })();
})();
