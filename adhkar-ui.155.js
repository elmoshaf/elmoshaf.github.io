(function () {
  'use strict';
  var A = window.ADHKAR;
  if (!A) return;
  var DUAS = window.DUAS || { cats: [], tasbih: null };
  var ARD = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return ARD[+d]; }); }
  function $(id) { return document.getElementById(id); }
  function get(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var home = $('adhkarHome'), view = $('adhkarView');
  var secWrap = $('adhkarSections'), itemsWrap = $('adItems');
  var adTitle = $('adTitle'), adSub = $('adSub'), adBack = $('adBack'), adReset = $('adReset');
  var current = null;

  function dayKey() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }

  function loadCounts(id) {
    var raw = get('adhkar.' + id, '');
    if (!raw) return {};
    try {
      var o = JSON.parse(raw);
      if (o.day !== dayKey()) return {};
      return o.counts || {};
    } catch (e) { return {}; }
  }
  function saveCounts(id, counts) {
    set('adhkar.' + id, JSON.stringify({ day: dayKey(), counts: counts }));
  }

  function renderHome() {
    var html = '';
    A.sections.forEach(function (s) {
      var c = loadCounts(s.id);
      var done = s.items.filter(function (it, i) { return (c[i] || 0) >= it.n; }).length;
      html += '<button class="ad-card" data-sec="' + s.id + '">' +
        '<div class="ad-card-t">' + s.title + '</div>' +
        '<div class="ad-card-s">' + s.sub + '</div>' +
        '<div class="ad-card-p"><span>' + ar(done) + ' من ' + ar(s.items.length) + '</span><span class="ad-dot">' + (done === s.items.length ? '<svg viewBox="0 0 24 24" class="ic"><path d="m5 12.5 4.5 4.5L19 6.5"/></svg>' : '') + '</span></div>' +
        '</button>';
    });
    html += '<button class="ad-card" data-sec="duas">' +
      '<div class="ad-card-t">الأدعية</div>' +
      '<div class="ad-card-s">من القرآن والسنة · مع المصدر وزر نسخ</div>' +
      '<div class="ad-card-p"><span>' + ar(DUAS.cats.length) + ' أقسام · ' + ar(DUAS.cats.reduce(function (a, c) { return a + c.items.length; }, 0)) + ' دعاء</span><span class="ad-dot"><svg viewBox="0 0 24 24" class="ic"><path d="M5 5h9l5 5v9H5z"/><path d="M14 5v5h5"/></svg></span></div>' +
      '</button>';
    html += '<button class="ad-card gold" data-sec="names">' +
      '<div class="ad-card-t">أسماء الله الحسنى</div>' +
      '<div class="ad-card-s">٩٩ اسمًا — من رواها وأحصاها</div>' +
      '<div class="ad-card-p"><span>افتح القائمة</span><span class="ad-dot"><svg viewBox="0 0 24 24" class="ic"><path d="M12 4 4 12l8 8 8-8z"/><path d="M12 8.5 8.5 12l3.5 3.5 3.5-3.5z"/></svg></span></div>' +
      '</button>';
    secWrap.innerHTML = html;
  }

  function openSection(id) {
    current = id;
    home.hidden = true; view.hidden = false;
    if (adReset) adReset.style.visibility = (id === 'names' || id === 'duas') ? 'hidden' : 'visible';
    window.scrollTo(0, 0);
    if (id === 'names') { renderNames(); return; }
    if (id === 'duas') { renderDuas('all', ''); return; }
    var s = A.sections.filter(function (x) { return x.id === id; })[0];
    adTitle.textContent = s.title;
    adSub.textContent = s.sub;
    renderItems(s);
  }

  function renderItems(s) {
    var counts = loadCounts(s.id);
    var html = '';
    s.items.forEach(function (it, i) {
      var c = counts[i] || 0;
      var done = c >= it.n;
      html += '<div class="dhikr' + (done ? ' done' : '') + '" data-i="' + i + '">' +
        '<div class="dhikr-text">' + it.t + '</div>' +
        (it.note ? '<div class="dhikr-note">' + it.note + '</div>' : '') +
        '<div class="dhikr-foot">' +
          '<span class="dhikr-ref">' + it.r + '</span>' +
          '<span class="dhikr-count' + (done ? ' ok' : '') + '">' + ar(c) + ' من ' + ar(it.n) + '</span>' +
        '</div>' +
        '<button class="dhikr-tap" aria-label="عدّ">اضغط للعدّ</button>' +
      '</div>';
    });
    itemsWrap.innerHTML = html;
  }

  function renderNames() {
    adTitle.textContent = 'أسماء الله الحسنى';
    adSub.textContent = '٩٩ اسمًا';
    var html = '<p class="hint" style="margin-bottom:12px">' + A.namesRef + '</p><div class="names-grid">';
    A.names.forEach(function (n) {
      html += '<div class="name-chip"><span class="name-n">' + ar(n.n) + '</span><span class="name-t">' + n.t + '</span></div>';
    });
    html += '</div>';
    itemsWrap.innerHTML = html;
  }

  /* ---------- الأدعية ---------- */
  var duaCat = 'all', duaQ = '';
  function norm(t) {
    return t.replace(/[\u064B-\u0652\u0670\u06D6-\u06ED]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ة/g, 'ه');
  }
  function tasbihCount() { var v = parseInt(get('duas.tasbih', '0'), 10); return isNaN(v) ? 0 : v; }
  function renderDuas(cat, q) {
    duaCat = cat; duaQ = q || '';
    adTitle.textContent = 'الأدعية';
    adSub.textContent = 'من القرآن والسنة · بالمصدر';
    var html = '<div class="dua-search"><input id="duaQ" type="search" placeholder="ابحث في الأدعية" value="' + duaQ.replace(/"/g, '&quot;') + '"><svg viewBox="0 0 24 24" class="ic"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg></div>';
    html += '<div class="cat-chips"><button data-cat="all" class="' + (cat === 'all' ? 'on' : '') + '">الكل</button>';
    DUAS.cats.forEach(function (c) {
      html += '<button data-cat="' + c.id + '" class="' + (cat === c.id ? 'on' : '') + '">' + c.title.replace('أدعية ', '') + '</button>';
    });
    html += '</div>';
    if (DUAS.tasbih) {
      html += '<div class="tasbih" id="tasbihCard"><div class="tasbih-t">' + DUAS.tasbih.t + '</div>' +
        '<div class="tasbih-r">' + DUAS.tasbih.r + '</div>' +
        '<div class="tasbih-b"><span class="tasbih-n" id="tasbihN">' + ar(tasbihCount()) + '</span>' +
        '<button class="tasbih-btn" id="tasbihTap">سبّح</button>' +
        '<button class="tasbih-reset" id="tasbihReset">تصفير</button></div></div>';
    }
    var nq = norm(duaQ.trim());
    var shown = 0;
    DUAS.cats.forEach(function (c) {
      if (cat !== 'all' && cat !== c.id) return;
      var items = c.items.filter(function (it) { return !nq || norm(it.t).indexOf(nq) >= 0 || norm(it.r).indexOf(nq) >= 0; });
      if (!items.length) return;
      html += '<div class="dua-cat-t">' + c.title + '</div>';
      items.forEach(function (it) {
        shown++;
        html += '<div class="dua-card"><div class="dua-text">' + it.t + '</div>' +
          '<div class="dua-foot"><span class="dua-ref">' + it.r + '</span>' +
          '<button class="dua-copy" data-copy="' + encodeURIComponent(it.t + ' — ' + it.r) + '">' +
          '<svg viewBox="0 0 24 24" class="ic"><rect x="8.5" y="8.5" width="10" height="10" rx="2"/><path d="M15.5 5.5H7a2 2 0 0 0-2 2V16"/></svg>نسخ</button></div></div>';
      });
    });
    if (!shown) html += '<p class="hint" style="padding:18px 4px">مفيش نتايج للبحث ده.</p>';
    itemsWrap.innerHTML = html;
  }

  itemsWrap.addEventListener('click', function (e) {
    var cp = e.target.closest('.dua-copy');
    if (cp) {
      var txt = decodeURIComponent(cp.getAttribute('data-copy'));
      var done = function () { cp.classList.add('ok'); cp.innerHTML = 'اتنسخ'; setTimeout(function () { cp.classList.remove('ok'); cp.innerHTML = '<svg viewBox="0 0 24 24" class="ic"><rect x="8.5" y="8.5" width="10" height="10" rx="2"/><path d="M15.5 5.5H7a2 2 0 0 0-2 2V16"/></svg>نسخ'; }, 1400); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done);
      else { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (er) {} document.body.removeChild(ta); done(); }
      return;
    }
    var chip = e.target.closest('[data-cat]');
    if (chip) { renderDuas(chip.getAttribute('data-cat'), duaQ); return; }
    if (e.target.closest('#tasbihTap')) {
      var n = tasbihCount() + 1; set('duas.tasbih', String(n));
      var el = document.getElementById('tasbihN'); if (el) el.textContent = ar(n);
      if (navigator.vibrate) navigator.vibrate(12);
      return;
    }
    if (e.target.closest('#tasbihReset')) {
      set('duas.tasbih', '0');
      var e2 = document.getElementById('tasbihN'); if (e2) e2.textContent = ar(0);
      return;
    }
  });
  itemsWrap.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'duaQ') {
      var v = e.target.value;
      clearTimeout(window.__duaT);
      window.__duaT = setTimeout(function () { renderDuas(duaCat, v); var i = document.getElementById('duaQ'); if (i) { i.focus(); i.setSelectionRange(v.length, v.length); } }, 220);
    }
  });

  itemsWrap.addEventListener('click', function (e) {
    var card = e.target.closest('.dhikr');
    if (!card || !current || current === 'names' || current === 'duas') return;
    var i = +card.getAttribute('data-i');
    var s = A.sections.filter(function (x) { return x.id === current; })[0];
    var counts = loadCounts(current);
    var c = counts[i] || 0;
    var target = s.items[i].n;
    if (c >= target) { c = 0; } else { c = Math.min(target, c + 1); }
    counts[i] = c;
    saveCounts(current, counts);
    var btn = card.querySelector('.dhikr-count');
    btn.textContent = ar(c) + ' من ' + ar(target);
    var done = c >= target;
    card.classList.toggle('done', done);
    btn.classList.toggle('ok', done);
    if (done && navigator.vibrate) navigator.vibrate(25);
  });

  secWrap.addEventListener('click', function (e) {
    var b = e.target.closest('.ad-card');
    if (b) openSection(b.getAttribute('data-sec'));
  });
  adBack.addEventListener('click', function () {
    current = null; view.hidden = true; home.hidden = false; renderHome(); window.scrollTo(0, 0);
  });
  adReset.addEventListener('click', function () {
    if (!current || current === 'names' || current === 'duas') return;
    saveCounts(current, {});
    var s = A.sections.filter(function (x) { return x.id === current; })[0];
    renderItems(s);
  });

  renderHome();
  window.__adhkarShow = function () { if (current) openSection(current); else renderHome(); };
  window.__adhkarOpen = function (id) { openSection(id); };
})();
