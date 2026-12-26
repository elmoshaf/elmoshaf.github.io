/* ============================================================
   الرئيسية — آية اليوم، الخدمات، الاستماع، الأذكار
   ============================================================ */
(function () {
  'use strict';
  var D = window.QURAN_DATA;
  if (!D) return;
  var SUR = D.surahs, TXT = D.texts, PAGES = D.pages;
  var ARD = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return ARD[+d]; }); }
  function $(id) { return document.getElementById(id); }
  function app() { return window.__app || null; }

  /* ---------- آيات اليوم (آيات مشهورة، تُختار بحسب اليوم) ---------- */
  var AYAT = [
    [2, 255], [2, 286], [2, 152], [2, 186], [2, 216],
    [3, 8], [3, 139], [3, 173], [4, 103],
    [6, 162], [7, 55], [7, 180],
    [13, 28], [14, 7], [14, 40],
    [16, 97], [17, 80], [18, 10],
    [20, 114], [24, 35], [25, 74], [29, 69],
    [33, 41], [39, 53], [40, 60],
    [50, 16], [55, 13], [57, 4], [59, 22], [65, 3], [94, 6], [112, 1]
  ];
  function dayIndex(len) {
    var d = new Date();
    var start = new Date(d.getFullYear(), 0, 0);
    var n = Math.floor((d - start) / 86400000);
    return ((n % len) + len) % len;
  }
  var curG = 0;
  function renderAyah() {
    var pair = AYAT[dayIndex(AYAT.length)];
    var si = pair[0] - 1, aya = pair[1];
    var g = SUR[si][5] + aya - 1;
    curG = g;
    var t = $('ayahText'), r = $('ayahRef');
    if (t) t.textContent = TXT[g - 1] || '';
    if (r) r.textContent = 'سورة ' + SUR[si][1] + ' · آية ' + ar(aya);
  }

  /* ---------- التاريخ الهجري + المواقيت + الشبكة ---------- */
  var dayOffset = 0;
  var HJM = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة',
    'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
  function hijri(d) {
    try {
      var p = d.toLocaleDateString('ar-SA-u-ca-islamic', { day: 'numeric', month: 'long', year: 'numeric' });
      return p.replace(/\s*هـ\s*$/, '').replace(/[\u200f\u200e]/g, '');
    } catch (e) { return ''; }
  }
  function greg(d) {
    try { return d.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) { return ''; }
  }
  function selDate() { var d = new Date(); d.setDate(d.getDate() + dayOffset); return d; }

  function renderHijri() {
    var d = selDate();
    var h = $('hjDate'), sub = $('hjSub');
    if (h) h.textContent = hijri(d) + ' هـ';
    if (sub) sub.textContent = dayOffset === 0 ? 'اليوم · ' + greg(d) : greg(d);
    window.__homeTop = function () {
      var t = $('topTitle'), s2 = $('topSub');
      if (t) t.textContent = 'السلام عليكم';
      if (s2) s2.textContent = hijri(d) + ' هـ';
    };
    if (window.__homeTop) window.__homeTop();
  }

  var PIC = {
    fajr: '<path d="M4 18.4h16"/><path d="M7 18.4a5 5 0 0 1 10 0"/><path d="M12 5.6v2.2M5.6 9l1.5 1.5M18.4 9l-1.5 1.5"/>',
    sunrise: '<path d="M4 19h16"/><path d="M7.6 15a4.4 4.4 0 0 1 8.8 0"/><path d="M12 4v3M5 7.5l2 2M19 7.5l-2 2"/>',
    dhuhr: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>',
    asr: '<circle cx="12" cy="12" r="4.2"/><path d="M12 3.4v1.8M12 18.8v1.8M3.4 12h1.8M18.8 12h1.8M6 6l1.3 1.3M16.7 16.7 18 18M18 6l-1.3 1.3M7.3 16.7 6 18"/>',
    maghrib: '<path d="M4 18.6h16"/><path d="M7.6 18.6a4.4 4.4 0 0 1 8.8 0"/><path d="M12 4.4v3.4M5.4 8.2l1.9 1.9M18.6 8.2l-1.9 1.9"/>',
    isha: '<path d="M19.6 15.4A7.6 7.6 0 0 1 9.3 5.1a7.6 7.6 0 1 0 10.3 10.3z"/><path d="M17.4 4.4v2.6M16.1 5.7h2.6"/>'
  };
  var SPK = '<svg class="a-on" viewBox="0 0 24 24"><path d="M4.6 9.4h3.2L12 6v12l-4.2-3.4H4.6z"/><path d="M15.4 9.2a4 4 0 0 1 0 5.6"/></svg>' +
    '<svg class="a-off" viewBox="0 0 24 24"><path d="M4.6 9.4h3.2L12 6v12l-4.2-3.4H4.6z"/><path d="m15.6 10 3.4 4M19 10l-3.4 4"/></svg>';

  function renderRows(rows, nextName) {
    var box = $('homePrayerRow');
    if (!box) return;
    var A = app();
    if (!rows) { box.innerHTML = '<li><span class="pl-n">حدّد موقعك الأول</span></li>'; return; }
    var st = A ? A.adhanState() : {};
    var now = new Date();
    box.innerHTML = rows.map(function (r) {
      var isNext = dayOffset === 0 && r.name === nextName;
      var on = r.key === 'sunrise' ? '' : (st[r.key] ? ' on' : '');
      var tog = r.key === 'sunrise'
        ? '<span class="pl-a" style="visibility:hidden"></span>'
        : '<button class="pl-a' + on + '" data-adhan="' + r.key + '" aria-label="أذان ' + r.name + '">' + SPK + '</button>';
      return '<li' + (isNext ? ' class="on"' : '') + '><span class="pl-ic"><svg viewBox="0 0 24 24">' + PIC[r.key] + '</svg></span>' +
        '<span class="pl-n">' + r.name + '</span><span class="pl-t">' + (A ? A.fmtTime(r.t) : '') + '</span>' + tog + '</li>';
    }).join('');
    if (dayOffset !== 0) {
      var hn = $('homePrayerNext'), hi = $('homePrayerIn'), ht = $('homePrayerTime');
      var nm = selDate().toLocaleDateString('ar-EG', { weekday: 'long' });
      if (hn) hn.textContent = nm;
      if (hi) hi.textContent = 'مواقيت محسوبة';
      if (ht) ht.textContent = '—';
    }
  }

  window.__homePray = function (rows, nextName) {
    if (dayOffset === 0) renderRows(rows, nextName);
    else {
      var A = app();
      renderRows(A ? A.prayerRows(selDate()) : null, '');
    }
  };

  function refreshHomePray() {
    var A = app(); if (!A) return;
    var rows = A.prayerRows(selDate());
    var now = new Date(), nextName = '';
    if (rows) {
      for (var i = 0; i < rows.length; i++) {
        if (rows[i].key === 'sunrise') continue;
        if (dayOffset === 0 && rows[i].t > now) { nextName = rows[i].name; break; }
      }
    }
    renderRows(rows, nextName);
  }

  var toastT2 = null;
  function toast(msg) {
    var el = document.querySelector('.mini-toast');
    if (!el) { el = document.createElement('div'); el.className = 'mini-toast'; document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(toastT2);
    toastT2 = setTimeout(function () { el.classList.remove('on'); }, 1600);
  }

  /* ---------- القارئ الحالي ---------- */
  function paintReciter(key) {
    var A = app(); if (!A) return;
    var list = A.reciters();
    var strip = $('recStrip');
    if (!strip) return;
    var SHORT = {
      alafasy: 'العفاسي', sudais: 'السديس', husary: 'الحصري', minshawi: 'المنشاوي',
      abdulbasit: 'عبد الباسط', maher: 'المعيقلي', ajmi: 'العجمي', shatri: 'الشاطري',
      basfar: 'بصفر', jibreel: 'جبريل'
    };
    strip.innerHTML = list.map(function (r) {
      var on = r.key === key ? ' on' : '';
      var inner = r.img
        ? '<img src="./reciters/' + r.img + '" alt="" loading="lazy">'
        : '<span class="rc-av">' + (SHORT[r.key] || r.name).replace(/^ال/, '').charAt(0) + '</span>';
      return '<button class="rc-card' + on + '" data-k="' + r.key + '">' +
        '<span class="rc-photo">' + inner + '</span>' +
        '<b>' + (SHORT[r.key] || r.name) + '</b></button>';
    }).join('');
  }

  /* ---------- الأذكار ---------- */
  var ADH_IC = {
    morning: '<path d="M12 5.2v2.4M12 16.4v2.4M5.2 12h2.4M16.4 12h2.4M7.2 7.2l1.7 1.7M15.1 15.1l1.7 1.7M16.8 7.2l-1.7 1.7M8.9 15.1l-1.7 1.7"/><circle cx="12" cy="12" r="3.4"/>',
    evening: '<path d="M19.5 14.8A7.6 7.6 0 0 1 9.2 4.5a7.6 7.6 0 1 0 10.3 10.3z"/>',
    duas: '<path d="M7 21v-6.2M7 14.8V8.2a1.5 1.5 0 0 1 3 0v4.6M10 12.8V6.6a1.5 1.5 0 0 1 3 0v6.2M13 12.8V7.8a1.5 1.5 0 0 1 3 0V14M16 11.4a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-2.4"/>',
    names: '<path d="M12 3.6l1.9 5.5 5.5 1.9-5.5 1.9L12 18.4l-1.9-5.5L4.6 11l5.5-1.9z"/>'
  };
  function renderAdhkar() {
    var box = $('adhRow');
    if (!box) return;
    var A = window.ADHKAR;
    var items = [];
    if (A && A.sections) {
      A.sections.forEach(function (s) {
        if (s.id === 'morning' || s.id === 'evening') {
          items.push({ id: s.id, t: s.title.replace('أذكار ', ''), s: ar(s.items.length) + ' ذكر', ic: ADH_IC[s.id] });
        }
      });
    }
    items.push({ id: 'duas', t: 'الأدعية', s: 'من القرآن والسنة', ic: ADH_IC.duas });
    items.push({ id: 'names', t: 'أسماء الله', s: '٩٩ اسمًا', ic: ADH_IC.names });
    box.innerHTML = items.slice(0, 4).map(function (it) {
      return '<button class="adh-i" data-adh="' + it.id + '">' +
        '<span class="adh-ic"><svg viewBox="0 0 24 24" class="ic">' + it.ic + '</svg></span>' +
        '<span class="adh-t"><b>' + it.t + '</b><em>' + it.s + '</em></span>' +
        '</button>';
    }).join('');
  }

  /* ---------- الأجزاء ---------- */
  function openJuz() {
    var grid = $('juzGrid'), A = app();
    if (!grid || !A) return;
    var list = A.juzList();
    var cur = document.getElementById('pageInput') ? parseInt(document.getElementById('pageInput').value, 10) : 1;
    var active = 1;
    for (var i = 0; i < list.length; i++) if (list[i].page <= cur) active = list[i].n;
    grid.innerHTML = list.map(function (j) {
      return '<button class="juz-chip' + (j.n === active ? ' on' : '') + '" data-page="' + j.page + '">' +
        '<b>' + j.n + '</b><em>صفحة ' + j.page + '</em></button>';
    }).join('');
    $('juzSheet').hidden = false;
    $('backdrop').hidden = false;
  }
  function closeJuz() {
    var s = $('juzSheet');
    if (s) s.hidden = true;
    var bd = $('backdrop');
    if (bd && $('reciterSheet').hidden && $('sheet').hidden && $('pSheet').hidden && $('adhanSheet').hidden) bd.hidden = true;
  }

  /* ---------- إشعار حجم الخط ---------- */
  var toastT = null;
  function fontToast() {
    var el = $('fontToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'fontToast';
      el.className = 'font-toast';
      document.body.appendChild(el);
    }
    var delta = 0;
    try { delta = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--fdelta'), 10) || 0; } catch (e) {}
    el.textContent = 'حجم الخط ' + (delta >= 0 ? '+' : '−') + ar(Math.abs(delta));
    el.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { el.classList.remove('on'); }, 1100);
  }

  /* ---------- الأحداث ---------- */
  function wire() {
    var A = app();

    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t.closest) return;

      var g8 = t.closest('[data-g8]');
      if (g8 && A) {
        var gk = g8.getAttribute('data-g8');
        if (gk === 'surahs') { A.showSurahs(); return; }
        if (gk === 'adhkar') { A.showTab('adhkar'); if (window.__adhkarShow) window.__adhkarShow(); return; }
        if (gk === 'duas') { A.showTab('adhkar'); if (window.__adhkarOpen) window.__adhkarOpen('duas'); return; }
        if (window.__tools) window.__tools.open(gk);
        return;
      }

      var ad = t.closest('[data-adhan]');
      if (ad && A) {
        var nowOn = A.adhanToggle(ad.getAttribute('data-adhan'));
        ad.classList.toggle('on', nowOn);
        return;
      }

      if (t.closest('#supportLink')) {
        e.preventDefault();
        if (window.__tgUrl) window.open(window.__tgUrl, '_blank', 'noopener');
        return;
      }

      if (t.closest('#reciterBtnHome') && A) { A.openReciters(); return; }

      var svc = t.closest('[data-svc]');
      if (svc && A) {
        var k = svc.getAttribute('data-svc');
        if (k === 'read') A.showReader(A.state().page);
        else if (k === 'surahs') A.showSurahs();
        else if (k === 'reciters') A.openReciters();
        else if (k === 'adhkar') { A.showTab('adhkar'); if (window.__adhkarShow) window.__adhkarShow(); }
        else if (k === 'duas') { A.showTab('adhkar'); if (window.__adhkarOpen) window.__adhkarOpen('duas'); }
        return;
      }

      var adh = t.closest('[data-adh]');
      if (adh && A) {
        A.showTab('adhkar');
        if (window.__adhkarOpen) window.__adhkarOpen(adh.getAttribute('data-adh'));
        return;
      }

      var chip = t.closest('.rc-card');
      if (chip && A) {
        var rk = chip.getAttribute('data-k');
        A.chooseReciter(rk);
        Array.prototype.forEach.call(document.querySelectorAll('#recStrip .rc-card'), function (c) {
          c.classList.toggle('on', c.getAttribute('data-k') === rk);
        });
        if (A.openReciterDetail) A.openReciterDetail(rk);
        return;
      }

      if (t.closest('#surahsBack') && A) { A.showIndex(); return; }

      var f = t.closest('#surahFilters .chip');
      if (f && A) {
        var btns = document.querySelectorAll('#surahFilters .chip');
        for (var i = 0; i < btns.length; i++) btns[i].classList.toggle('on', btns[i] === f);
        A.surahFilter(f.getAttribute('data-f'));
        return;
      }

      if (t.closest('#rtFontPlus') && A) { A.fontStep(1); fontToast(); return; }
      if (t.closest('#rtFontMinus') && A) { A.fontStep(-1); fontToast(); return; }
      if (t.closest('#rtBack') && A) { A.showSurahs(); return; }
      if (t.closest('#rtJuz')) { openJuz(); return; }
      if (t.closest('#juzClose')) { closeJuz(); return; }
      var jz = t.closest('.juz-chip');
      if (jz && A) { closeJuz(); A.goPage(parseInt(jz.getAttribute('data-page'), 10)); return; }

      if (t.closest('#homePrayerCard') && A) { A.showTab('prayer'); return; }
      if (t.closest('#listenPlay') && A) { A.playSurahOfPage(); return; }

      if (t.closest('#ayahListen') && A && curG) { A.playAyah(curG); return; }
      var card = t.closest('#ayahCard');
      if (card && A && curG) { A.openAtAyah(curG); return; }
    });

    document.addEventListener('keydown', function (e) {
      var card = document.activeElement;
      if (!card) return;
      if ((card.id === 'ayahCard' || card.id === 'homePrayerCard') && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault(); card.click();
      }
    });

    document.addEventListener('moshaf:reciter', function (e) {
      paintReciter(e.detail && e.detail.key);
    });
  }

  function init() {
    var hj = { prev: $('hjPrev'), next: $('hjNext') };
    if (hj.prev) hj.prev.addEventListener('click', function () { if (dayOffset > -7) { dayOffset--; renderHijri(); refreshHomePray(); } });
    if (hj.next) hj.next.addEventListener('click', function () { if (dayOffset < 7) { dayOffset++; renderHijri(); refreshHomePray(); } });
    var bell = $('homeNotif');
    if (bell) bell.addEventListener('click', function () {
      var A = app(); if (!A) return;
      A.notifToggle(function (st) {
        bell.classList.toggle('on', !!st.on);
        toast(st.perm === 'denied' ? 'الإشعارات مرفوضة من إعدادات الموقع' : (st.on ? 'تنبيهات الصلاة اتفعّلت' : 'تنبيهات الصلاة اتقفلت'));
      });
    });
    if (bell && app()) bell.classList.toggle('on', !!app().notifState().on);
    renderHijri();
    refreshHomePray();
    renderAyah();
    renderAdhkar();
    var st = app() ? app().state() : null;
    paintReciter(st ? st.reciter : 'alafasy');
    wire();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
