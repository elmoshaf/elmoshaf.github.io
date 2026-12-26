(function () {
  'use strict';

  var D = window.QURAN_DATA;
  if (!D) { document.body.innerHTML = '<p style="padding:24px;text-align:center">محتاج تفتح الصفحة تاني</p>'; return; }
  /* رابط جروب التحديثات — اتغيّر من هنا بس */
  var TG_URL = 'https://t.me/+Uvyw88ZmtQRjMWQ0';

  var SUR = D.surahs, TXT = D.texts, PAGES = D.pages, JUZ = D.juzs;
  var BASMALA = D.basmala, TOTAL = D.totalPages;
  var ARD = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return ARD[+d]; }); }

  /* ================= القرّاء ================= */
  var RECITERS = {
    alafasy:    { name: 'مشاري العفاسي',       qid: 7, ayah: ['https://cdn.islamic.network/quran/audio/128/', 'ar.alafasy'],            surah: 'mishaari_raashid_al_3afaasee' },
    sudais:     { name: 'عبد الرحمن السديس',   qid: 3, ayah: ['https://cdn.islamic.network/quran/audio/64/',  'ar.abdurrahmaansudais'],    surah: 'abdurrahmaan_as-sudays' },
    dosari:     { name: 'ياسر الدوسري',        ea: 'Yasser_Ad-Dussary_128kbps', surahMp3: 'https://cdn.mp3quran.net/audio/yasser-dosari/r1/' },
    husary:     { name: 'محمود خليل الحصري',   qid: 6, ayah: ['https://cdn.islamic.network/quran/audio/128/', 'ar.husary'],                 surah: 'mahmood_khaleel_al-husaree' },
    minshawi:   { name: 'محمد صديق المنشاوي',  qid: 9, ayah: ['https://cdn.islamic.network/quran/audio/128/', 'ar.minshawi'],               surah: 'muhammad_siddeeq_al-minshaawee' },
    abdulbasit: { name: 'عبد الباسط عبد الصمد', qid: 2, ayah: ['https://cdn.islamic.network/quran/audio/64/',  'ar.abdulbasitmurattal'],    surah: 'abdul_basit_murattal' },
    maher:      { name: 'ماهر المعيقلي',       qid: 0, ayah: ['https://cdn.islamic.network/quran/audio/64/',  'ar.mahermuaiqly'],          surah: 'maher_256' },
    ajmi:       { name: 'أحمد بن علي العجمي',  qid: 0, ayah: ['https://cdn.islamic.network/quran/audio/128/', 'ar.ahmedajamy'],            surah: 'ahmed_ibn_3ali_al-3ajamy' },
    shatri:     { name: 'أبو بكر الشاطري',     qid: 4, ayah: ['https://cdn.islamic.network/quran/audio/128/', 'ar.shaatree'],              surah: 'abu_bakr_ash-shaatree' },
    basfar:     { name: 'عبدالله بصفر',        qid: 0, ayah: ['https://cdn.islamic.network/quran/audio/64/',  'ar.abdullahbasfar'],        surah: 'abdullaah_basfar' },
    jibreel:    { name: 'محمد جبريل',          qid: 0, ayah: ['https://cdn.islamic.network/quran/audio/128/', 'ar.muhammadjibreel'],       surah: 'muhammad_jibreel/complete' }
  };

  var RSHORT = {
    alafasy: 'العفاسي', sudais: 'السديس', husary: 'الحصري', minshawi: 'المنشاوي',
    abdulbasit: 'عبد الباسط', maher: 'المعيقلي', ajmi: 'العجمي', shatri: 'الشاطري',
    basfar: 'بصفر', jibreel: 'جبريل', dosari: 'الدوسري'
  };
  function rMono(k) { return (RSHORT[k] || RECITERS[k].name).replace(/^ال/, '').charAt(0); }
  var RIMG = {
    alafasy: 'alafasy.jpg', sudais: 'sudais.png', husary: 'husary.jpg', minshawi: 'minshawi.jpg',
    abdulbasit: 'abdulbasit.png', maher: 'maher.jpg', ajmi: 'ajmi.png',
    jibreel: 'jibreel.jpg', dosari: 'dosari.jpg'
  };

  /* ================= فهرس الآيات ================= */
  function surahIdxOf(g) {
    var lo = 0, hi = SUR.length - 1;
    while (lo < hi) { var mid = (lo + hi + 1) >> 1; if (SUR[mid][5] <= g) lo = mid; else hi = mid - 1; }
    return lo;
  }
  function ayahOf(g) { var s = surahIdxOf(g); return g - SUR[s][5] + 1; }
  var pageStart = {}, pageLen = {};
  for (var i = 0; i < PAGES.length; i++) {
    var p = PAGES[i];
    if (!pageStart[p]) pageStart[p] = i + 1;
    pageLen[p] = (pageLen[p] || 0) + 1;
  }
  function surahPage(n) { return PAGES[SUR[n - 1][5] - 1]; }
  var juzFirstPage = {};
  for (var _g = 1; _g <= PAGES.length; _g++) {
    var _j = JUZ[_g - 1];
    if (_j && !juzFirstPage[_j]) juzFirstPage[_j] = PAGES[_g - 1];
  }
  function juzList() {
    var out = [];
    for (var j = 1; j <= 30; j++) out.push({ n: j, page: juzFirstPage[j] || 1 });
    return out;
  }

  /* ================= تخزين ================= */
  function get(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var S = {
    tab: 'moshaf',
    page: Math.min(TOTAL, Math.max(1, parseInt(get('moshaf.page', '1'), 10) || 1)),
    theme: get('moshaf.theme', 'light'),
    reciter: get('moshaf.reciter', 'alafasy'),
    fdelta: parseInt(get('moshaf.fdelta', '0'), 10) || 0,
    blind: get('moshaf.blind', '0') === '1',
    range: get('moshaf.range', 'page'),
    hl: get('moshaf.hl', 'word'),
    speed: parseFloat(get('moshaf.speed', '1')) || 1,
    rep: (function () { var n = parseInt(get('moshaf.rep', '1'), 10); return isNaN(n) ? 1 : n; })(),
    mode: 'ayah',
    playing: false,
    queue: [], pos: 0, aRep: 0, rRep: 0,
    ayahRep: 1, rangeRep: 1, gap: 0, session: false,
    surahNo: 1, surahRep: 0
  };
  if (!RECITERS[S.reciter]) S.reciter = 'alafasy';

  /* ================= عناصر ================= */
  function $(id) { return document.getElementById(id); }
  var el = {
    menuBtn: $('menuBtn'), topTitle: $('topTitle'), themeBtn: $('themeBtn'), installBtn: $('installBtn'),
    tabMoshaf: $('tabMoshaf'), tabPrayer: $('tabPrayer'), tabQibla: $('tabQibla'),
    viewIndex: $('viewIndex'), viewReader: $('viewReader'), viewSurahs: $('viewSurahs'), topSub: $('topSub'),
    search: $('search'), surahList: $('surahList'), continueCard: $('continueCard'),
    mushaf: $('mushaf'), pageInput: $('pageInput'), pageInfo: $('pageInfo'),
    prevPage: $('prevPage'), nextPage: $('nextPage'),
    playBtn: $('playBtn'), pTitle: $('pTitle'), pSub: $('pSub'), memBtn: $('memBtn'), player: $('player'),
    sheet: $('sheet'), backdrop: $('backdrop'), sheetClose: $('sheetClose'),
    rangeSeg: $('rangeSeg'), blindToggle: $('blindToggle'), reciterSel: $('reciterSel'),
    fontMinus: $('fontMinus'), fontPlus: $('fontPlus'), oFont: $('oFont'),
    startMem: $('startMem'), playSurah: $('playSurah'),
    reciterBtn: $('reciterBtn'), reciterName: $('reciterName'), reciterSheet: $('reciterSheet'),
    reciterClose: $('reciterClose'), reciterList: $('reciterList'),
    offlineBar: $('offlineBar'), bottomNav: $('bottomNav'),
    pLoc: $('pLoc'), pDate: $('pDate'), pNextName: $('pNextName'), pNextIn: $('pNextIn'),
    pList: $('pList'), locBtn: $('locBtn'), methodSel: $('methodSel'),
    notifBtn: $('notifBtn'),
    qNeedle: $('qsNeedle'), qDeg: $('qsAngle'), qHint: $('qsHint'), compassBtn: $('qsEnable')
  };

  /* ================= مظهر ================= */
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', S.theme);
    el.themeBtn.classList.toggle('is-dark', S.theme === 'dark');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', S.theme === 'dark' ? '#071310' : '#F8F4EA');
  }
  function applyFont() {
    S.fdelta = Math.max(-6, Math.min(14, S.fdelta));
    document.documentElement.style.setProperty('--fdelta', S.fdelta + 'px');
    el.oFont.textContent = ar(S.fdelta > 0 ? '+' + S.fdelta : S.fdelta);
    set('moshaf.fdelta', S.fdelta);
    if (document.body.classList.contains('reading') && el.mushaf && el.mushaf.firstChild) fitSheet(el.mushaf);
  }
  function applyBlind() {
    document.documentElement.classList.toggle('blind', !!S.blind);
    el.blindToggle.setAttribute('aria-pressed', S.blind ? 'true' : 'false');
    el.blindToggle.textContent = S.blind ? 'النص مخفي' : 'النص ظاهر';
    set('moshaf.blind', S.blind ? '1' : '0');
  }

  /* ================= الفهرس ================= */
  function norm(t) { return String(t).replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED\uFEFF\u0610-\u061A]/g, ''); }
  var QTAB = 'surah';
  var FAV = (function () {
    try { var a = JSON.parse(get('moshaf.fav', '[]')); return Object.prototype.toString.call(a) === '[object Array]' ? a : []; }
    catch (e) { return []; }
  })();
  function saveFav() { set('moshaf.fav', JSON.stringify(FAV)); }
  function curSurahNo() { return surahIdxOf(pageStart[S.page] || 1) + 1; }
  var STAR = '<svg viewBox="0 0 24 24"><path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.6 9.7l5.8-.8z"/></svg>';
  var ORN = '<svg class="sn-orn" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2.5 24.6 9.2 32.6 6.4 30.4 14.6 37.5 20 30.4 25.4 32.6 33.6 24.6 30.8 20 37.5 15.4 30.8 7.4 33.6 9.6 25.4 2.5 20 9.6 14.6 7.4 6.4 15.4 9.2z"/></svg>';

  function surahRowHTML(s) {
    var n = s[0], page = PAGES[s[5] - 1] || 1;
    var cur = n === curSurahNo(), fav = FAV.indexOf(n) >= 0;
    return '<li class="srow' + (cur ? ' current' : '') + '" data-n="' + n + '">' +
      '<span class="snum">' + ORN + '<span class="sn-txt">' + ar(n) + '</span></span>' +
      '<span class="sname">سورة ' + s[1] + '<em>' + (s[3] === 'Meccan' ? 'مكية' : 'مدنية') + ' · ' + ar(s[4]) + ' آية</em></span>' +
      '<span class="spage">' + ar(page) + '</span>' +
      '<button class="sfav' + (fav ? ' on' : '') + '" data-fav="' + n + '" aria-label="أضف للمفضلة">' + STAR + '</button>' +
      '</li>';
  }

  function renderIndex() {
    var q = norm(((el.search && el.search.value) || '').trim());
    var html = '', k, s;
    if (QTAB === 'juz') {
      var curJ = JUZ[(pageStart[S.page] || 1) - 1] || 1;
      html = juzList().map(function (j) {
        return '<li class="jrow' + (j.n === curJ ? ' current' : '') + '" data-page="' + j.page + '">' +
          '<span class="snum">' + ORN + '<span class="sn-txt">' + ar(j.n) + '</span></span>' +
          '<span class="sname">الجزء ' + ar(j.n) + '<em>يبدأ من صفحة ' + ar(j.page) + '</em></span>' +
          '<span class="spage">' + ar(j.page) + '</span></li>';
      }).join('');
    } else if (QTAB === 'fav') {
      var favRows = [];
      for (k = 0; k < SUR.length; k++) if (FAV.indexOf(SUR[k][0]) >= 0) favRows.push(surahRowHTML(SUR[k]));
      html = favRows.length ? favRows.join('')
        : '<li class="empty">مفيش سور في المفضلة — دوس النجمة اللي جنب أي سورة وهتلاقيها هنا</li>';
    } else {
      var out = [], lastJ = 0;
      for (k = 0; k < SUR.length; k++) {
        s = SUR[k];
        if (q && !(norm(s[1]).indexOf(q) >= 0 || String(s[0]) === q || s[2].toLowerCase().indexOf(q.toLowerCase()) >= 0)) continue;
        var jj = JUZ[s[5] - 1] || 1;
        if (jj !== lastJ) { out.push('<li class="jgroup">جزء ' + ar(jj) + '</li>'); lastJ = jj; }
        out.push(surahRowHTML(s));
      }
      html = out.join('') || '<li class="empty">مفيش سورة بالاسم ده</li>';
    }
    el.surahList.innerHTML = html;
    el.continueCard.hidden = false;
    var g0 = pageStart[S.page] || 1, si0 = surahIdxOf(g0);
    var cl = document.getElementById('continueLabel'), cs = document.getElementById('continueSub'),
        cb = document.getElementById('continueBadge'), sp = document.getElementById('svcReadPage');
    if (cl) cl.textContent = 'سورة ' + SUR[si0][1];
    if (cs) cs.textContent = S.page > 1
      ? ('صفحة ' + S.page + ' من ' + TOTAL + ' · الجزء ' + (JUZ[g0 - 1] || 1))
      : 'ابدأ من أول المصحف';
    if (cb) cb.textContent = 'صفحة ' + S.page + ' من ' + TOTAL;
    if (sp) sp.textContent = TOTAL + ' صفحة';
  }

  /* ---------- صفحة واحدة بعرض الشاشة (تقليب مصحف) ---------- */
  var pagerEl = document.getElementById('pager');
  var FLIP = 260, flipping = false, lastNav = 0;

  function pageHTML(p) {
    var start = (pageStart[p] || 1) - 1, len = pageLen[p] || 0;
    var html = '';
    for (var k = 0; k < len; k++) {
      var idx = start + k, g = idx + 1, si = surahIdxOf(g), a = ayahOf(g);
      if (a === 1) {
        html += '<div class="shead"><div class="sname">سورة ' + SUR[si][1] + '</div>' +
                '<div class="sinfo">' + (SUR[si][3] === 'Meccan' ? 'مكية' : 'مدنية') + ' • ' + ar(SUR[si][4]) + ' آيات</div></div>';
        if (si !== 0 && si !== 8) html += '<div class="basmala">' + BASMALA + '</div>';
      }
      html += '<span class="aya" id="a' + g + '" data-g="' + g + '">' +
              TXT[idx].split(/\s+/).filter(Boolean).map(function (w, wi) {
                return '<span class="w" data-w="' + (wi + 1) + '">' + w + '</span>';
              }).join(' ') +
              '<span class="anum">' + ar(a) + '</span> </span>';
    }
    return html;
  }

  function setQfs(node, px) { node.style.setProperty('--qfs', px.toFixed(2) + 'px'); }

  /* الصفحة تملأ الإطار: حجم خط موحّد + تباعد سطور يتمدد لآخر الصفحة */
  function fitSheet(node) {
    var base = (26 + (S.fdelta || 0)) * (window.innerWidth >= 740 ? 1.3 : 1);
    var C = node.clientHeight;
    node.style.lineHeight = '';
    setQfs(node, base);
    if (node.scrollHeight > C + 1) {
      var lo = 10, hi = base;
      for (var i = 0; i < 9; i++) {
        var mid = (lo + hi) / 2;
        setQfs(node, mid);
        if (node.scrollHeight <= C + 1) lo = mid; else hi = mid;
      }
      setQfs(node, lo);
    }
    var cs = getComputedStyle(node);
    var pad = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
    var last = node.lastElementChild;
    var used = last ? (last.getBoundingClientRect().bottom - node.getBoundingClientRect().top) : node.scrollHeight;
    var avail = C - pad + (parseFloat(cs.paddingTop) || 0);
    if (used > 0 && used < avail - 8) {
      var lh = Math.min(2.75, 2.06 * (avail - 4) / used);
      if (lh > 2.1) {
        node.style.lineHeight = lh.toFixed(2);
        for (var k = 0; k < 4 && node.scrollHeight > C + 1; k++) {
          lh = 2.06 + (lh - 2.06) * 0.6;
          node.style.lineHeight = lh.toFixed(2);
        }
      }
    }
  }

  function setReaderHead(p) {
    var si = surahIdxOf(pageStart[p] || 1);
    var rd = document.getElementById('rdSurah');
    if (rd) rd.textContent = 'سورة ' + SUR[si][1];
    setTop('سورة ' + SUR[si][1], 'صفحة ' + p + ' من ' + TOTAL);
  }

  function updateChrome(p) {
    if (el.pageInput) el.pageInput.value = p;
    if (el.pageInfo) el.pageInfo.textContent = 'صفحة ' + p + ' من ' + TOTAL;
    if (el.prevPage) el.prevPage.disabled = p <= 1;
    if (el.nextPage) el.nextPage.disabled = p >= TOTAL;
  }

  function layoutPager() {
    if (!pagerEl || el.viewReader.hidden) return;
    var top = pagerEl.getBoundingClientRect().top;
    var nav = document.getElementById('bottomNav');
    var navH = nav ? nav.getBoundingClientRect().height : 66;
    var pl = document.getElementById('player');
    var plH = (pl && !pl.hidden) ? pl.getBoundingClientRect().height + 8 : 0;
    var foot = document.querySelector('.pfoot');
    var footH = foot ? foot.getBoundingClientRect().height : 0;
    var h = window.innerHeight - top - navH - plH - footH - 8;
    pagerEl.style.height = Math.max(250, Math.round(h)) + 'px';
  }

  function afterPage() {
    window.scrollTo(0, 0);
    updatePlayer();
    layoutPager();
  }

  function renderPage(p, dir, instant) {
    p = Math.min(TOTAL, Math.max(1, p | 0));
    var prev = S.page;
    S.page = p; set('moshaf.page', p);
    updateChrome(p);
    setReaderHead(p);
    var html = pageHTML(p);
    if (!dir) dir = p > prev ? 'next' : (p < prev ? 'prev' : null);
    if (!dir || !pagerEl || instant || flipping) {
      el.mushaf.innerHTML = html;
      fitSheet(el.mushaf);
      afterPage();
      return;
    }
    flipping = true;
    var sign = dir === 'next' ? -1 : 1;
    var next = document.createElement('article');
    next.className = 'mushaf sheet';
    next.innerHTML = html;
    next.style.transform = 'translate3d(' + (sign * 100) + '%,0,0)';
    pagerEl.appendChild(next);
    fitSheet(next);
    var q = next.style.getPropertyValue('--qfs');
    el.mushaf.getBoundingClientRect();
    next.style.transition = 'transform ' + FLIP + 'ms var(--ease)';
    el.mushaf.style.transition = 'transform ' + FLIP + 'ms var(--ease)';
    next.style.transform = 'translate3d(0,0,0)';
    el.mushaf.style.transform = 'translate3d(' + (-sign * 100) + '%,0,0)';
    setTimeout(function () {
      el.mushaf.innerHTML = html;
      if (q) el.mushaf.style.setProperty('--qfs', q);
      el.mushaf.style.transition = 'none';
      el.mushaf.style.transform = '';
      if (next.parentNode) next.parentNode.removeChild(next);
      flipping = false;
      afterPage();
    }, FLIP + 12);
  }

  function setTop(t, sub) {
    if (el.topTitle) el.topTitle.textContent = t;
    if (el.topSub && sub) el.topSub.textContent = sub;
  }
  function hideViews() {
    document.body.classList.remove('reading');
    var sb0 = document.getElementById('searchBtn');
    if (sb0) sb0.hidden = true;
    el.viewIndex.hidden = true; el.viewReader.hidden = true;
    var vr = document.getElementById('viewReciters'), vd = document.getElementById('viewReciterDetail');
    if (vr) vr.hidden = true;
    if (vd) vd.hidden = true;
    if (el.viewSurahs) el.viewSurahs.hidden = true;
  }
  function showIndex() {
    hideViews();
    el.viewIndex.hidden = false;
    if (window.__homeTop) window.__homeTop(); else setTop('صدقة جارية', 'النص العثماني');
    renderIndex(); window.scrollTo(0, 0);
  }
  function showSurahs() {
    hideViews();
    if (el.viewSurahs) el.viewSurahs.hidden = false;
    var sb = document.getElementById('searchBtn');
    if (sb) sb.hidden = false;
    setTop('القرآن', '١١٤ سورة · ٣٠ جزءًا');
    renderIndex(); window.scrollTo(0, 0);
  }

  /* ---------- صفحة القرّاء ---------- */
  function openReciters() {
    hideViews();
    document.getElementById('viewReciters').hidden = false;
    setTop('القرّاء', 'أحد عشر قارئًا · المصحف كامل');
    renderReciterGrid();
    window.scrollTo(0, 0);
  }
  function renderReciterGrid() {
    var g = document.getElementById('reciterGrid');
    var html = '';
    Object.keys(RECITERS).forEach(function (k) {
      var r = RECITERS[k];
      var on = k === S.reciter;
      html += '<button class="rec-card' + (on ? ' on' : '') + '" data-k="' + k + '">' +
        (RIMG[k]
          ? '<img class="rec-card-img" src="./reciters/' + RIMG[k] + '" alt="" loading="lazy">'
          : '<span class="rec-card-img rec-card-mono">' + rMono(r.key || k) + '</span>') +
        '<span class="rec-card-name">' + r.name + '</span>' +
        '<span class="rec-card-sub">١١٤ سورة · مرتل</span>' +
        (on ? '<span class="rec-card-badge">الحالي</span>' : '') +
        '</button>';
    });
    g.innerHTML = html;
  }
  function openReciterDetail(key) {
    var r = RECITERS[key];
    if (!r) return;
    hideViews();
    document.getElementById('viewReciterDetail').hidden = false;
    document.getElementById('rdName').textContent = r.name;
    setTop(r.name, '١١٤ سورة · مرتل');
    var cover = document.getElementById('rdCover');
    cover.innerHTML = (RIMG[key]
      ? '<img class="rd-img" src="./reciters/' + RIMG[key] + '" alt="">'
      : '<span class="rd-img rec-card-mono">' + rMono(r.key || k) + '</span>') +
      '<div class="rd-meta"><div class="rd-name">' + r.name + '</div>' +
      '<div class="rd-sub">١١٤ سورة · مرتل</div>' +
      '<button class="rd-pick" data-k="' + key + '">' + (key === S.reciter ? 'مختار للقراءة' : 'اختره للقراءة') + '</button></div>';
    var list = '';
    for (var i = 0; i < SUR.length; i++) {
      list += '<li class="srow rd-row" data-n="' + SUR[i][0] + '">' +
        '<span class="snum"><svg class="sn-orn" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2.5 24.6 9.2 32.6 6.4 30.4 14.6 37.5 20 30.4 25.4 32.6 33.6 24.6 30.8 20 37.5 15.4 30.8 7.4 33.6 9.6 25.4 2.5 20 9.6 14.6 7.4 6.4 15.4 9.2z"/></svg><span class="sn-txt">' + ar(SUR[i][0]) + '</span></span>' +
        '<span class="sname">سورة ' + SUR[i][1] + '</span>' +
        '<span class="smeta">' + ar(SUR[i][4]) + ' آية</span></li>';
    }
    document.getElementById('rdList').innerHTML = list;
    window.scrollTo(0, 0);
  }
  function showReader(p) {
    lastNav = Date.now();
    hideViews();
    el.viewReader.hidden = false;
    document.body.classList.add('reading');
    renderPage(p, null, true);
    layoutPager();
    var si = surahIdxOf(pageStart[S.page] || 1);
    setTop('سورة ' + SUR[si][1], 'صفحة ' + S.page + ' من ' + TOTAL);
  }

  /* ================= الصوت ================= */
  var audio = new Audio();
  audio.preload = 'auto';
  /* ---------- صوت واحد بس في الصفحة ---------- */
  var MEDIA = [];
  function mediaRegister(el, onStop) { MEDIA.push({ el: el, onStop: onStop || function () {} }); }
  function mediaPauseOthers(keep) {
    for (var i = 0; i < MEDIA.length; i++) {
      var m = MEDIA[i];
      if (m.el === keep) continue;
      var wasPlaying = !m.el.paused;
      if (wasPlaying) { try { m.el.pause(); } catch (e) {} }
      if (wasPlaying || m.el.currentTime > 0) { try { m.onStop(); } catch (e) {} }
    }
  }
  mediaRegister(audio, function () { if (S.playing) { S.playing = false; if (typeof stopTicker === 'function') stopTicker(); updatePlayer(); } });
  try { window.__audio = audio; window.__media = MEDIA; } catch (e) {}
  function pad3(n) { return ('00' + n).slice(-3); }
  function ayahURL(g) {
    var r = RECITERS[S.reciter];
    if (r.ea) {
      var si = surahIdxOf(g);
      return 'https://everyayah.com/data/' + r.ea + '/' + pad3(si + 1) + pad3(g - SUR[si][5] + 1) + '.mp3';
    }
    return r.ayah[0] + r.ayah[1] + '/' + g + '.mp3';
  }
  function surahURL(n) {
    var r = RECITERS[S.reciter];
    if (r.surahMp3) return r.surahMp3 + pad3(n) + '.mp3';
    return 'https://download.quranicaudio.com/quran/' + r.surah + '/' + pad3(n) + '.mp3';
  }

  function highlight(g) {
    var old = el.mushaf.querySelector('.aya.playing');
    if (old) old.classList.remove('playing');
    var node = $('a' + g);
    if (!node && !flipping && Date.now() - lastNav > 5000) {
      var pg = PAGES[g - 1];
      if (pg && pg !== S.page) { renderPage(pg, null, true); node = $('a' + g); }
    }
    if (node) node.classList.add('playing');
  }
  function highlightWord(g, idx) {
    var node = $('a' + g);
    if (!node) return;
    var cur = node.querySelector('.w.on');
    if (cur && +cur.getAttribute('data-w') === idx) return;
    if (cur) cur.classList.remove('on');
    if (!idx) return;
    var w = node.querySelector('.w[data-w="' + idx + '"]');
    if (w) w.classList.add('on');
  }
  function clearWords() {
    var all = el.mushaf.querySelectorAll('.w.on');
    for (var i = 0; i < all.length; i++) all[i].classList.remove('on');
  }

  /* ---------- تلاوة متزامنة كلمة بكلمة ---------- */
  var T = { key: '', data: null, timer: null, endG: 0, curG: 0 };
  function loadTimings(qid, ch) {
    if (!qid) return Promise.reject(new Error('no qid'));
    var key = qid + ':' + ch;
    if (T.key === key && T.data) return Promise.resolve(T.data);
    return fetch('https://api.qurancdn.com/api/qdc/audio/reciters/' + qid + '/audio_files?chapter=' + ch + '&segments=true')
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var f = (j.audio_files || [])[0];
        if (!f || !f.verse_timings) throw new Error('no timings');
        T.key = key; T.data = f;
        return f;
      });
  }
  function startTicker() {
    stopTicker();
    T.timer = setInterval(tickTimed, 90);
  }
  function stopTicker() { if (T.timer) { clearInterval(T.timer); T.timer = null; } }
  function tickTimed() {
    if (!S.playing || S.mode !== 'timed' || !T.data) return;
    var ms = audio.currentTime * 1000;
    var vts = T.data.verse_timings, cur = null;
    for (var i = 0; i < vts.length; i++) {
      if (ms >= vts[i].timestamp_from && ms < vts[i].timestamp_to) { cur = vts[i]; break; }
    }
    if (!cur) return;
    var parts = cur.verse_key.split(':');
    var g = SUR[+parts[0] - 1][5] + (+parts[1]) - 1;
    T.curG = g;
    if (g > T.endG) { stopTimed(); return; }
    highlight(g);
    if (S.hl === 'word' && cur.segments && cur.segments.length) {
      var idx = 0;
      for (var k = 0; k < cur.segments.length; k++) {
        var seg = cur.segments[k];
        if (ms >= seg[1] && ms < seg[2]) { idx = seg[0]; break; }
        if (ms >= seg[2]) idx = seg[0];
      }
      highlightWord(g, idx);
    }
    updatePlayer();
  }
  function stopTimed() {
    stopTicker();
    try { audio.pause(); } catch (e) {}
    S.playing = false; S.mode = 'ayah'; clearWords();
    updatePlayer();
  }
  function startTimed(gStart) {
    var si = surahIdxOf(gStart), ch = si + 1, qid = RECITERS[S.reciter].qid;
    if (!qid) return false;
    var startPage = S.page;
    loadTimings(qid, ch).then(function (f) {
      var pageEnd = (pageStart[startPage] || 1) + (pageLen[startPage] || 1) - 1;
      var surEnd = SUR[si][5] + SUR[si][4] - 1;
      T.endG = Math.min(pageEnd, surEnd);
      var vk = ch + ':' + ayahOf(gStart), vt = null;
      for (var i = 0; i < f.verse_timings.length; i++) {
        if (f.verse_timings[i].verse_key === vk) { vt = f.verse_timings[i]; break; }
      }
      audio.src = f.audio_url;
      applySpeed();
      try { audio.currentTime = vt ? vt.timestamp_from / 1000 : 0; } catch (e) {}
      S.mode = 'timed'; S.playing = true; S.session = false;
      mediaPauseOthers(audio);
      var p = audio.play();
      if (p && p.catch) p.catch(function () { S.playing = false; updatePlayer(); });
      startTicker();
      highlight(gStart);
      updatePlayer();
    }).catch(function () {
      startPlayback(pageListFor(startPage), {});
    });
    return true;
  }
  function pageListFor(p) {
    var start = (pageStart[p] || 1) - 1, len = pageLen[p] || 0, list = [];
    for (var k = 0; k < len; k++) list.push(start + k + 1);
    return list;
  }

  function playCurrent() {
    var g = S.queue[S.pos];
    if (!g) { stopAudio(); return; }
    audio.src = ayahURL(g);
    applySpeed();
    S.playing = true;
    mediaPauseOthers(audio);
    var pr = audio.play();
    if (pr && pr.catch) pr.catch(function () { S.playing = false; updatePlayer(); });
    highlight(g);
    updatePlayer();
  }

  function startPlayback(list, opts) {
    if (!list || !list.length) return;
    opts = opts || {};
    S.mode = 'ayah';
    S.queue = list.slice();
    S.pos = 0; S.aRep = 0; S.rRep = 0;
    S.session = !!opts.session;
    S.ayahRep = opts.ayahRep || 1;
    S.rangeRep = opts.rangeRep || 1;
    S.gap = opts.gap || 0;
    playCurrent();
  }

  function startSurahAudio(key, surahNo) {
    if (key) { S.reciter = key; set('moshaf.reciter', key); updateReciterLabel(); }
    var si = surahNo ? surahNo - 1 : surahIdxOf(pageStart[S.page] || 1);
    S.mode = 'surah';
    S.surahNo = si + 1;
    S.surahRep = 0;
    S.rangeRep = M.rangeRep;
    S.queue = []; S.session = false;
    audio.src = surahURL(S.surahNo);
    applySpeed();
    S.playing = true;
    mediaPauseOthers(audio);
    var pr = audio.play();
    if (pr && pr.catch) pr.catch(function () { S.playing = false; updatePlayer(); });
    updatePlayer();
  }

  function stopAudio() { audio.pause(); S.playing = false; updatePlayer(); }
  function syncSurahButtons() {
    var btns = document.querySelectorAll('.splay');
    for (var i = 0; i < btns.length; i++) {
      var n = parseInt(btns[i].getAttribute('data-play'), 10);
      var on = S.playing && S.mode === 'surah' && S.surahNo === n;
      btns[i].classList.toggle('on', !!on);
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }
  function togglePlay() {
    if (S.playing) {
      if (S.mode === 'timed') { audio.pause(); S.playing = false; stopTicker(); }
      else { audio.pause(); S.playing = false; }
      updatePlayer(); return;
    }
    if (S.mode === 'timed' && audio.src) {
      mediaPauseOthers(audio);
      audio.play().then(function () { S.playing = true; startTicker(); updatePlayer(); }).catch(function () {});
      return;
    }
    if (audio.src && (S.queue.length || S.mode === 'surah')) {
      mediaPauseOthers(audio);
      audio.play().then(function () { S.playing = true; updatePlayer(); }).catch(function () {});
      return;
    }
    var first = pageStart[S.page] || 1;
    if (S.hl === 'word' && RECITERS[S.reciter].qid && startTimed(first)) return;
    startPlayback(pageListFor(S.page), {});
  }

  var timer = null;
  function later(fn) { clearTimeout(timer); timer = setTimeout(function () { if (S.playing) fn(); }, Math.max(0, S.gap) * 1000); }

  audio.addEventListener('ended', function () {
    if (!S.playing) return;
    if (S.mode === 'timed') { stopTimed(); return; }
    if (S.mode === 'surah') {
      S.surahRep++;
      if (S.surahRep < Math.max(1, S.rangeRep)) { audio.currentTime = 0; audio.play(); return; }
      S.playing = false; updatePlayer(); return;
    }
    if (S.rep && S.rep !== 1) {
      S.loopN = (S.loopN || 0) + 1;
      if (S.rep === 0 || S.loopN < S.rep) { try { audio.currentTime = 0; audio.play(); } catch (e) {} return; }
    }
    S.loopN = 0;
    S.aRep++;
    if (S.aRep < S.ayahRep) { later(playCurrent); return; }
    S.aRep = 0;
    S.pos++;
    if (S.pos < S.queue.length) { later(playCurrent); return; }
    S.pos = 0; S.rRep++;
    if (S.rRep < S.rangeRep) { later(playCurrent); return; }
    S.playing = false; S.session = false; updatePlayer();
  });
  audio.addEventListener('error', function () {
    if (!S.playing || S.mode === 'surah') return;
    setTimeout(function () {
      if (!S.playing) return;
      S.pos++;
      if (S.pos < S.queue.length) playCurrent(); else { S.playing = false; updatePlayer(); }
    }, 500);
  });

  function playerHasMedia() {
    return !!(audio.src && (S.playing || audio.currentTime > 0 || S.mode === 'surah' || S.mode === 'timed' || (S.queue && S.queue.length)));
  }
  function updatePlayerVisibility() {
    if (!el.player) return;
    var show = !S.playerClosed && playerHasMedia();
    el.player.hidden = !show;
    document.body.classList.toggle('player-hidden', !show);
    if (typeof layoutPager === 'function') layoutPager();
  }
  function updatePlayer() {
    if (S.playing) S.playerClosed = false;
    try { syncPlayerBtns(); } catch (e) {}
    el.playBtn.classList.toggle('playing', !!S.playing);
    syncSurahButtons();
    updatePlayerVisibility();
    var th = document.getElementById('pThumb');
    if (th && th.getAttribute('data-r') !== S.reciter) {
      th.setAttribute('data-r', S.reciter);
      var f = RIMG[S.reciter];
      th.innerHTML = f ? '<img src="./reciters/' + f + '" alt="">' : '<span>' + rMono(S.reciter) + '</span>';
    }
    if (S.mode === 'timed') {
      var cg = T.curG || 0;
      if (!cg) { el.pTitle.textContent = 'تلاوة متزامنة'; el.pSub.textContent = RECITERS[S.reciter].name; return; }
      var csi = surahIdxOf(cg);
      el.pTitle.textContent = 'سورة ' + SUR[csi][1] + ' • آية ' + ar(ayahOf(cg));
      el.pSub.textContent = RECITERS[S.reciter].name + ' • تظليل كلمة بكلمة';
      return;
    }
    if (S.mode === 'surah') {
      el.pTitle.textContent = 'سورة ' + SUR[S.surahNo - 1][1] + ' • كاملة';
      el.pSub.textContent = RECITERS[S.reciter].name + (S.rangeRep > 1 ? ' • دورة ' + ar(Math.min(S.surahRep + 1, S.rangeRep)) + '/' + ar(S.rangeRep) : '');
      return;
    }
    var g = S.queue[S.pos];
    if (!g) { el.pTitle.textContent = 'اضغط على أي آية عشان تسمعها'; el.pSub.textContent = ''; return; }
    var si = surahIdxOf(g);
    el.pTitle.textContent = 'سورة ' + SUR[si][1] + ' • آية ' + ar(ayahOf(g));
    var bits = [];
    if (S.session) {
      bits.push('آية ' + ar(S.pos + 1) + ' من ' + ar(S.queue.length));
      if (S.ayahRep > 1) bits.push('تكرار ' + ar(Math.min(S.aRep + 1, S.ayahRep)) + '/' + ar(S.ayahRep));
      if (S.rangeRep > 1) bits.push('دورة ' + ar(Math.min(S.rRep + 1, S.rangeRep)) + '/' + ar(S.rangeRep));
    } else bits.push(RECITERS[S.reciter].name);
    el.pSub.textContent = bits.join(' • ');
  }

  /* ================= الحفظ ================= */
  var M = { ayahRep: 3, rangeRep: 2, gap: 1 };
  var M_MIN = { ayahRep: 1, rangeRep: 1, gap: 0 };
  var M_MAX = { ayahRep: 10, rangeRep: 10, gap: 5 };
  var OUT = { ayahRep: 'oAyahRep', rangeRep: 'oRangeRep', gap: 'oGap' };
  function paintM() { for (var k in M) $(OUT[k]).textContent = ar(M[k]); }
  Array.prototype.forEach.call(document.querySelectorAll('.stepper[data-for]'), function (st) {
    var key = st.getAttribute('data-for');
    st.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var d = parseInt(b.getAttribute('data-step'), 10);
      M[key] = Math.max(M_MIN[key], Math.min(M_MAX[key], M[key] + d));
      paintM();
    });
  });
  function openSheet() { el.sheet.hidden = false; el.backdrop.hidden = false; paintM(); }
  function closeSheet() { el.sheet.hidden = true; el.backdrop.hidden = true; }

  /* ---------- اختيار القارئ ---------- */
  function updateReciterLabel() {
    var names = document.querySelectorAll('.reciter-name');
    for (var i = 0; i < names.length; i++) names[i].textContent = RECITERS[S.reciter].name;
    if (el.reciterSel) el.reciterSel.value = S.reciter;
  }
  function renderReciterList() {
    var html = '';
    Object.keys(RECITERS).forEach(function (k) {
      var on = k === S.reciter;
      html += '<button class="rc-row' + (on ? ' on' : '') + '" data-k="' + k + '">' +
        (RIMG[k]
          ? '<img class="rc-photo" src="./reciters/' + RIMG[k] + '" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement(\'span\'),{className:\'rc-av\',textContent:\'' + rMono(k) + '\'}))">'
          : '<span class="rc-av">' + rMono(k) + '</span>') +
        '<span class="rc-name">' + RECITERS[k].name + '</span>' +
        (on ? '<svg class="ic rc-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 6.5"/></svg>' : '') +
        '</button>';
    });
    el.reciterList.innerHTML = html;
  }
  function openReciter() { openReciters(); }
  function closeReciter() {
    el.reciterSheet.hidden = true;
    if (el.sheet.hidden) el.backdrop.hidden = true;
  }
  function chooseReciter(k) {
    if (!RECITERS[k]) return;
    S.reciter = k; set('moshaf.reciter', k);
    updateReciterLabel();
    try { document.dispatchEvent(new CustomEvent('moshaf:reciter', { detail: { key: k } })); } catch (e) {}
    closeReciter();
    if (S.playing) { if (S.mode === 'surah') startSurahAudio(); else playCurrent(); }
    else updatePlayer();
  }

  function rangeList() {
    if (S.range === 'surah') {
      var si = surahIdxOf(pageStart[S.page] || 1);
      var first = SUR[si][5], count = SUR[si][4], out = [];
      for (var k = 0; k < count; k++) out.push(first + k);
      return out;
    }
    var start = (pageStart[S.page] || 1) - 1, len = pageLen[S.page] || 0, list = [];
    for (var j = 0; j < len; j++) list.push(start + j + 1);
    return list;
  }

  /* ================= التبويبات ================= */
  function showTab(name) {
    S.tab = name;
    var tabs = { moshaf: el.tabMoshaf, adhkar: document.getElementById('tabAdhkar'), prayer: el.tabPrayer, qibla: el.tabQibla, tools: document.getElementById('tabTools') };
    Object.keys(tabs).forEach(function (k) { if (tabs[k]) tabs[k].hidden = k !== name; });
    updatePlayerVisibility();
    el.menuBtn.style.visibility = name === 'moshaf' ? 'visible' : 'hidden';
    Array.prototype.forEach.call(el.bottomNav.children, function (b) {
      b.classList.toggle('on', b.getAttribute('data-tab') === name);
    });
    if (name === 'moshaf') {
      if (!el.viewReader.hidden) setReaderHead(S.page);
      else if (el.viewSurahs && !el.viewSurahs.hidden) setTop('القرآن', '١١٤ سورة · ٣٠ جزءًا');
      else if (window.__homeTop) window.__homeTop();
      else setTop('صدقة جارية', 'النص العثماني');
    }
    if (name === 'adhkar') setTop('الأذكار', 'من القرآن والسنة');
    if (name === 'prayer') {
      setTop('مواقيت الصلاة', 'مواقيت اليوم');
      refreshPrayer();
      renderNotifCard();
      if (!P.geoAsked) { P.geoAsked = true; set('moshaf.geoAsked', '1'); maybeAutoLocate(); }
    }
    if (name === 'qibla') {
      setTop('القبلة', 'اتجاه الكعبة');
      updateQiblaUI();
      mapTiles();
      if (!P.geoAsked) { P.geoAsked = true; set('moshaf.geoAsked', '1'); maybeAutoLocate(); }
    }
    document.body.classList.remove('no-player');
    document.body.setAttribute('data-tab', name);
    window.scrollTo(0, 0);
  }

  /* ================= المواقيت ================= */
  var CITIES = [
    ['موقعي الحالي', null, null],
    ['الإسكندرية', 31.2001, 29.9187], ['القاهرة', 30.0444, 31.2357], ['الجيزة', 30.0131, 31.2089],
    ['طنطا', 30.7865, 31.0004], ['المنصورة', 31.0409, 31.3785], ['الزقازيق', 30.5877, 31.5020],
    ['بورسعيد', 31.2653, 32.3019], ['الإسماعيلية', 30.5965, 32.2715], ['دمياط', 31.4165, 31.8133],
    ['الفيوم', 29.3084, 30.8428], ['بني سويف', 29.0661, 31.0994], ['المنيا', 28.1099, 30.7503],
    ['أسيوط', 27.1809, 31.1837], ['سوهاج', 26.5591, 31.6957], ['الأقصر', 25.6872, 32.6396],
    ['أسوان', 24.0889, 32.8998], ['الغردقة', 27.2579, 33.8116], ['شرم الشيخ', 27.9158, 34.3300],
    ['مرسى مطروح', 31.3543, 27.2373]
  ];
  var METHODS = [
    ['Egyptian', 'الهيئة المصرية العامة للمساحة'],
    ['MuslimWorldLeague', 'رابطة العالم الإسلامي'],
    ['UmmAlQura', 'أم القرى — مكة والمدينة'],
    ['Karachi', 'جامعة العلوم الإسلامية — كراتشي'],
    ['NorthAmerica', 'ISNA — أمريكا الشمالية'],
    ['Dubai', 'دبي'],
    ['Kuwait', 'الكويت'],
    ['Qatar', 'قطر'],
    ['Turkey', 'تركيا'],
    ['MoonsightingCommittee', 'لجنة رؤية الهلال']
  ];
  var P = {
    lat: parseFloat(get('moshaf.lat', '31.2001')),
    lng: parseFloat(get('moshaf.lng', '29.9187')),
    place: get('moshaf.place', 'الإسكندرية'),
    method: get('moshaf.method', 'Egyptian'),
    adhan: get('moshaf.adhan', '0') === '1',
    notif: get('moshaf.notif', '0') === '1',
    track: get('moshaf.adhanTrack', 'haram_maghrib'),
    methodAuto: get('moshaf.methodAuto', '1') === '1',
    geoAsked: get('moshaf.geoAsked', '0') === '1',
    off: (function () { try { return JSON.parse(get('moshaf.off', '{}')) || {}; } catch (e) { return {}; } })(),
    adhanOn: (function () {
      var d = { fajr: 1, dhuhr: 1, asr: 1, maghrib: 1, isha: 1 };
      try { var o = JSON.parse(get('moshaf.adhanOn', '{}')) || {}; for (var k in o) if (k in d) d[k] = o[k] ? 1 : 0; } catch (e) {}
      return d;
    })()
  };
  var COUNTRY_METHOD = { EG: 'Egyptian', SA: 'UmmAlQura', AE: 'Dubai', KW: 'Kuwait', QA: 'Qatar', TR: 'Turkey', PK: 'Karachi', IN: 'Karachi', BD: 'Karachi', AF: 'Karachi', US: 'NorthAmerica', CA: 'NorthAmerica' };
  var PRAYERS = [['fajr', 'الفجر'], ['dhuhr', 'الظهر'], ['asr', 'العصر'], ['maghrib', 'المغرب'], ['isha', 'العشاء']];
  var OFFS = [['fajr', 'الفجر'], ['sunrise', 'الشروق'], ['dhuhr', 'الظهر'], ['asr', 'العصر'], ['maghrib', 'المغرب'], ['isha', 'العشاء']];
  var prayerTimer = null, lastFired = get('moshaf.fired', '');
  var adhanAudio = new Audio('./adhan.mp3');
  mediaRegister(adhanAudio, function () { playingKey = null; syncTryBtn(); renderAdhanList(); });
  try { window.__adhanAudio = adhanAudio; } catch (e) {}
  adhanAudio.preload = 'none';

  /* ---------- نغمات الأذان ---------- */
  var ALL_TRACKS = window.ADHAN_TRACKS || [];
  function trackSrc(t) { return t.stream || t.file || ''; }
  var TRACKS = ALL_TRACKS.filter(function (t) { return t.playable !== false; });
  var TRACK_MAP = {};
  TRACKS.forEach(function (t) { TRACK_MAP[t.key] = t; });
  if (!TRACK_MAP[P.track]) P.track = (TRACKS[0] && TRACKS[0].key) || '';
  function currentTrack() { return TRACK_MAP[P.track] || TRACKS[0]; }
  function setTrack(key) {
    if (!TRACK_MAP[key]) return;
    P.track = key; set('moshaf.adhanTrack', key);
    var t = currentTrack();
    adhanAudio.src = trackSrc(t);
    var lbl = document.getElementById('adhanTrackName');
    if (lbl) lbl.textContent = t.label;
  }
  var playingKey = null;
  var IC_PAUSE = '<svg class="ic rc-pause" viewBox="0 0 24 24"><path d="M9.5 6.5v11M14.5 6.5v11"/></svg>';
  function syncTryBtn() {
    var b = document.getElementById('tryAdhan');
    if (b) b.textContent = playingKey ? 'إيقاف الأذان' : 'جرّب الأذان';
  }
  function adhanPlay(t) {
    if (!t) return;
    var src = trackSrc(t);
    try {
      if (adhanAudio.src.indexOf(src) === -1) adhanAudio.src = src;
      adhanAudio.currentTime = 0;
      mediaPauseOthers(adhanAudio);
      adhanAudio.play().catch(function () {});
      playingKey = t.key;
    } catch (e) {}
    renderAdhanList(); syncTryBtn();
  }
  function adhanStop() {
    try { adhanAudio.pause(); adhanAudio.currentTime = 0; } catch (e) {}
    playingKey = null; renderAdhanList(); syncTryBtn();
  }
  adhanAudio.addEventListener('ended', function () { playingKey = null; renderAdhanList(); syncTryBtn(); });
  var IC_WAVE = '<svg viewBox="0 0 24 24" class="ic"><path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/></svg>';
  var IC_EXT = '<svg viewBox="0 0 24 24" class="ic"><path d="M14 5h5v5M19 5l-7.6 7.6"/></svg>';
  var IC_PERSON = '<svg viewBox="0 0 24 24" class="ic"><circle cx="12" cy="8.4" r="3.3"/><path d="M5.8 19.4c1.15-3.3 3.5-4.9 6.2-4.9s5.05 1.6 6.2 4.9"/></svg>';
  function adhanCard(t) {
    var playable = t.playable !== false;
    var on = playable && t.key === P.track;
    var title = t.who || t.mosque || t.label;
    var sub = [];
    if (t.who && t.mosque) sub.push(t.mosque);
    if (t.place) sub.push(t.place);
    if (!t.who && !t.mosque) sub.push('تسجيل مفتوح');
    var meta = playable
      ? ('المصدر: ' + t.srcName + (t.license ? ' · ' + t.license : ''))
      : ('اسمع على المصدر · ' + t.srcName);
    var icon = playable
      ? (playingKey === t.key ? IC_PAUSE
        : (on ? '<svg class="ic rc-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 6.5"/></svg>'
             : '<svg class="ic rc-play" viewBox="0 0 24 24"><path d="M9 6.5v11L18 12z"/></svg>'))
      : '<svg class="ic rc-out" viewBox="0 0 24 24"><path d="M13.5 5H19v5.5M19 5l-7 7M17.5 14v3.7c0 .99-.81 1.8-1.8 1.8H6.3c-.99 0-1.8-.81-1.8-1.8V8.3c0-.99.81-1.8 1.8-1.8H10"/></svg>';
    var inner = '<span class="rc-av' + (playable ? ' rc-av-wave' : ' rc-av-ext') + '">' + (playable ? IC_WAVE : IC_PERSON) + '</span>' +
      '<span class="rc-name">' + title +
      '<em class="rc-sub">' + sub.join(' · ') + '</em>' +
      '<em class="rc-lic' + (playable ? '' : ' rc-lic-link') + '">' + meta + '</em></span>' + icon;
    return playable
      ? '<button class="rc-row' + (on ? ' on' : '') + '" data-a="' + t.key + '">' + inner + '</button>'
      : '<a class="rc-row rc-row-ext" href="' + t.srcUrl + '" target="_blank" rel="noopener">' + inner + '</a>';
  }
  function renderAdhanList() {
    var named = [], hosted = [];
    ALL_TRACKS.forEach(function (t) { (t.hosted === false ? named : hosted).push(t); });
    var html = '';
    if (named.length) html += '<div class="rc-head"><span>مؤذنون معروفون</span><em>استماع من المصدر الرسمي</em></div>' + named.map(adhanCard).join('');
    if (hosted.length) html += '<div class="rc-head"><span>تسجيلات مرخّصة</span><em>تُشغَّل داخل التطبيق</em></div>' + hosted.map(adhanCard).join('');
    var list = document.getElementById('adhanList');
    if (list) list.innerHTML = html;
  }
  if (P.track && TRACK_MAP[P.track]) setTrack(P.track);
  function openAdhanPicker() {
    renderAdhanList();
    document.getElementById('adhanSheet').hidden = false;
    el.backdrop.hidden = false;
  }
  function closeAdhanPicker() {
    document.getElementById('adhanSheet').hidden = true;
    adhanAudio.pause(); adhanAudio.currentTime = 0;
    playingKey = null; syncTryBtn();
    if (el.sheet.hidden && document.getElementById('reciterSheet').hidden) el.backdrop.hidden = true;
  }

  function fmtTime(d) {
    if (!d || typeof d.getHours !== 'function') return '—';
    var h = d.getHours(), m = d.getMinutes();
    var suffix = h < 12 ? 'ص' : 'م';
    var h12 = h % 12; if (h12 === 0) h12 = 12;
    return ar(h12) + ':' + (m < 10 ? '٠' + ar(m) : ar(m)) + ' ' + suffix;
  }
  function timesFor(now) {
    if (!window.adhan || !isFinite(P.lat) || !isFinite(P.lng)) return null;
    var params;
    try { params = adhan.CalculationMethod[P.method] ? adhan.CalculationMethod[P.method]() : adhan.CalculationMethod.Egyptian(); }
    catch (e) { params = adhan.CalculationMethod.Egyptian(); }
    params.madhab = adhan.Madhab.Shafi;
    return new adhan.PrayerTimes(new adhan.Coordinates(P.lat, P.lng), now, params);
  }
  function adj(d, k) {
    var off = parseInt(P.off[k] || 0, 10) || 0;
    return new Date(d.getTime() + off * 60000);
  }
  function methodLabel(key) {
    for (var i = 0; i < METHODS.length; i++) if (METHODS[i][0] === key) return METHODS[i][1];
    return key;
  }
  /* أيقونات المواقيت */
  var PICONS = {
    fajr: '<circle cx="12" cy="14.6" r="3.7" fill="url(#gDawn)" stroke="none"/><path d="M3.2 17.8h17.6" stroke="url(#gDawn)"/><path d="M6.4 11.4 5 10M12 9.4V7.4M17.6 11.4 19 10" stroke="url(#gDawn)"/>',
    sunrise: '<circle cx="12" cy="12.4" r="3.9" fill="url(#gSun)" stroke="none"/><path d="M3.4 16.6h17.2" stroke="url(#gDawn)"/><path d="M12 3.6v2.2M5.6 6.2 7.1 7.7M18.4 6.2 16.9 7.7M3 12.4h2.2M18.8 12.4H21" stroke="url(#gSun)"/>',
    dhuhr: '<circle cx="12" cy="12" r="4.3" fill="url(#gSun)" stroke="none"/><path d="M12 2.6v2.6M12 18.8v2.6M2.6 12h2.6M18.8 12h2.6M5.4 5.4 7.2 7.2M16.8 16.8l1.8 1.8M18.6 5.4 16.8 7.2M7.2 16.8 5.4 18.6" stroke="url(#gSun)"/>',
    asr: '<circle cx="12" cy="12" r="4.1" fill="url(#gSun)" stroke="none"/><path d="M12 3.4v2.2M4.2 12H2.4M21.6 12h-1.8M6 6 4.8 4.8M18 6l1.2-1.2" stroke="url(#gSun)"/><path d="M6.6 19.6c2.4-1.4 4.4 1 6.8-.4s3.8.6 5.2-.2" stroke="url(#gDusk)"/>',
    maghrib: '<circle cx="12" cy="13.4" r="3.9" fill="url(#gDusk)" stroke="none"/><path d="M3.2 16.4h17.6" stroke="url(#gDusk)"/><path d="M6.4 10.2 5 8.8M12 8.2V6.2M17.6 10.2 19 8.8" stroke="url(#gDusk)"/><path d="M6.4 20.2c2.6-1.2 4.6.8 7-.4s3.6.6 5-.2" stroke="url(#gNight)"/>',
    isha: '<path d="M20 15.2A7.6 7.6 0 0 1 10.4 4.6a7.6 7.6 0 1 0 9.6 10.6z" fill="url(#gNight)" stroke="none"/><path d="M17.4 4.2l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z" fill="url(#gNight)" stroke="none" opacity=".9"/>'
  };
  function pIcon(key) {
    var d = PICONS[key];
    return d ? '<i class="p-ic" data-p="' + key + '"><svg viewBox="0 0 24 24">' + d + '</svg></i>' : '';
  }

  function renderHomePrayer(rows, nextName, nextTime) {
    var hn = document.getElementById('homePrayerNext');
    if (!hn) return;
    hn.textContent = nextName;
    var hi = document.getElementById('homePrayerIn');
    if (hi) hi.textContent = el.pNextIn.textContent;
    var ht = document.getElementById('homePrayerTime');
    if (ht) ht.textContent = fmtTime(nextTime);
    var hp = document.getElementById('homePrayerPlace');
    if (hp) hp.textContent = P.place || '';
    if (window.__homePray) { window.__homePray(rows, nextName, nextTime); return; }
    var row = document.getElementById('homePrayerRow');
    if (row) row.innerHTML = rows.filter(function (r) { return r[2] !== 'sunrise'; }).map(function (r) {
      return '<li' + (r[0] === nextName ? ' class="on"' : '') + '><span>' + r[0] + '</span><b>' + fmtTime(r[1]) + '</b></li>';
    }).join('');
  }
  function refreshPrayer() {
    if (!el.pDate) return;
    var now = new Date();
    var pt = timesFor(now);
    el.pDate.textContent = now.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' });
    el.pLoc.textContent = P.place || 'موقعك';
    var cn = document.getElementById('cityNow');
    if (cn) cn.textContent = P.place || '—';
    var mn = document.getElementById('pMethodNote');
    if (mn) mn.textContent = 'طريقة الحساب: ' + methodLabel(P.method) + (P.methodAuto ? ' · تلقائي' : '');
    if (!pt) { el.pNextName.textContent = '—'; el.pNextIn.textContent = 'حدّد موقعك الأول'; el.pList.innerHTML = ''; return; }
    var rows = [
      ['الفجر', adj(pt.fajr, 'fajr'), 'fajr'],
      ['الشروق', adj(pt.sunrise, 'sunrise'), 'sunrise'],
      ['الظهر', adj(pt.dhuhr, 'dhuhr'), 'dhuhr'],
      ['العصر', adj(pt.asr, 'asr'), 'asr'],
      ['المغرب', adj(pt.maghrib, 'maghrib'), 'maghrib'],
      ['العشاء', adj(pt.isha, 'isha'), 'isha']
    ];
    var nextName = 'الفجر', nextTime = null;
    for (var i = 0; i < rows.length; i++) {
      if (rows[i][2] === 'sunrise') continue;
      if (rows[i][1] > now) { nextName = rows[i][0]; nextTime = rows[i][1]; break; }
    }
    if (!nextTime) { nextName = 'الفجر'; nextTime = new Date(rows[0][1].getTime() + 86400000); }
    el.pNextName.textContent = nextName;
    var diff = Math.max(0, Math.round((nextTime - now) / 1000));
    el.pNextIn.textContent = 'بعد ' + ar(Math.floor(diff / 3600)) + ' س ' + ar(Math.floor((diff % 3600) / 60)) + ' د';
    var npName = document.getElementById('npName'), npTime = document.getElementById('npTime');
    if (npName) npName.textContent = nextName;
    if (npTime) npTime.textContent = fmtTime(nextTime);
    el.pList.innerHTML = rows.map(function (r) {
      var active = r[0] === nextName ? ' class="on"' : '';
      var on = !!P.adhanOn[r[2]];
      return '<li' + active + '>' + pIcon(r[2]) +
        '<span class="p-n">' + r[0] + '</span>' +
        (on ? '<svg class="p-spk" viewBox="0 0 24 24"><path d="M5 9.6h3.2L13 6v12L8.2 14.4H5z"/><path d="M16.4 9.2a4 4 0 0 1 0 5.6"/></svg>' : '') +
        '<span class="p-t">' + fmtTime(r[1]) + '</span></li>';
    }).join('');
    renderHomePrayer(rows, nextName, nextTime);
    checkAdhan(rows);
    clearTimeout(prayerTimer);
    prayerTimer = setTimeout(refreshPrayer, 20000);
  }

  function checkAdhan(rows) {
    var now = new Date(), today = now.toDateString();
    for (var i = 0; i < rows.length; i++) {
      var pk = rows[i][2], t = rows[i][1], delta = now - t;
      if (pk === 'sunrise') continue;
      if (delta >= 0 && delta < 45000) {
        var key = today + '|' + rows[i][0];
        if (lastFired === key) continue;
        lastFired = key; set('moshaf.fired', key);
        if (P.adhanOn[pk]) { try { adhanAudio.currentTime = 0; mediaPauseOthers(adhanAudio); adhanAudio.play().catch(function () {}); } catch (e) {} }
        if (P.notif && 'Notification' in window && Notification.permission === 'granted') {
          try { new Notification('حان الآن وقت صلاة ' + rows[i][0], { body: fmtTime(t), icon: './icons/icon-192.png' }); } catch (e) {}
        }
      }
    }
  }

  function setPlace(lat, lng, label) {
    P.lat = lat; P.lng = lng; P.place = label || P.place;
    set('moshaf.lat', lat); set('moshaf.lng', lng); set('moshaf.place', P.place);
    refreshPrayer(); updateQiblaUI();
  }
  function geocode(lat, lng) {
    fetch('https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' + lat + '&longitude=' + lng + '&localityLanguage=ar')
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var name = j.city || j.locality || j.principalSubdivision || '';
        if (name) { P.place = name; set('moshaf.place', name); el.pLoc.textContent = name; }
        var code = (j.countryCode || '').toUpperCase();
        if (P.methodAuto && code && COUNTRY_METHOD[code] && COUNTRY_METHOD[code] !== P.method) {
          P.method = COUNTRY_METHOD[code];
          set('moshaf.method', P.method);
          if (el.methodSel) el.methodSel.value = P.method;
        }
        var cn = document.getElementById('cityNow');
        if (cn) cn.textContent = P.place || '—';
        refreshPrayer();
      }).catch(function () { refreshPrayer(); });
  }
  function useGeo() {
    if (!navigator.geolocation) { el.pLoc.textContent = 'الجهاز مش بيدعم تحديد الموقع'; return; }
    el.pLoc.textContent = 'بيحدد موقعك…';
    navigator.geolocation.getCurrentPosition(function (pos) {
      P.geoAsked = true; set('moshaf.geoAsked', '1');
      geoNote('');
      setPlace(pos.coords.latitude, pos.coords.longitude, 'موقعك الحالي');
      geocode(pos.coords.latitude, pos.coords.longitude);
    }, function (err) {
      if (err && err.code === 1) { fallbackNearest(); return; }
      el.pLoc.textContent = P.place || 'مش قادر أحدد موقعك — اختار مدينة';
      geoNote('مش قادر أحدد موقعك دلوقتي — المواقيت محسوبة على آخر مدينة محفوظة.');
      refreshPrayer();
    }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 600000 });
  }

  /* ================= القبلة ================= */
  var KAABA = { lat: 21.422487, lng: 39.826206 };
  var qBearing = 136, qDist = 0;
  var qE = {
    root: $('qsRoot'), map: $('qsMap'), zoom: $('qsZoom'), refresh: $('qsRefresh'),
    aim: $('qsAim'), kb: $('qsKb'), angle: $('qsAngle'), dist: $('qsDist'), skin: $('qsSkin'),
    comp: $('qsComp'), rose: $('qsRose'), ticks: $('qsTicks'), needle: $('qsNeedle'),
    dn: $('qsDN'), lvl: $('qsLvl'), hint: $('qsHint'), enable: $('qsEnable'), note: $('qsNote'),
    noS: $('qsNoSensor'), calib: $('qsCalib'), mapBtn: $('qsMapBtn')
  };
  function kmTo(a1, o1, a2, o2) {
    var R = 6371, r = Math.PI / 180;
    var dA = (a2 - a1) * r, dO = (o2 - o1) * r;
    var h = Math.sin(dA / 2) * Math.sin(dA / 2) +
      Math.cos(a1 * r) * Math.cos(a2 * r) * Math.sin(dO / 2) * Math.sin(dO / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  function arNum(n) { return ar(n).replace('.', '٫'); }

  function updateQiblaUI() {
    if (!window.adhan || !isFinite(P.lat)) return;
    qBearing = adhan.Qibla(new adhan.Coordinates(P.lat, P.lng));
    qDist = kmTo(P.lat, P.lng, KAABA.lat, KAABA.lng);
    if (qE.angle) qE.angle.textContent = ar(Math.round(qBearing)) + '°';
    if (qE.dist) qE.dist.textContent = arNum(qDist.toFixed(1)) + ' كم';
    if (qE.aim) qE.aim.style.transform = 'rotate(' + qBearing.toFixed(1) + 'deg)';
    if (qE.kb) qE.kb.style.transform = 'translateX(-50%) rotate(' + (-qBearing).toFixed(1) + 'deg)';
    if (qE.mapBtn) qE.mapBtn.href = 'https://www.google.com/maps/dir/?api=1&origin=' + P.lat.toFixed(4) + ',' + P.lng.toFixed(4) + '&destination=21.4225,39.8262';
    var qt = document.getElementById('qiblaTileDeg');
    if (qt) qt.textContent = ar(Math.round(qBearing)) + '°';
    paintQibla();
  }

  /* ================= البوصلة: تنعيم دائري + منطقة ميتة ================= */
  var compassOn = false, sensorSeen = false, hasAbs = false, noSensorShown = false;
  var hSin = null, hCos = null, shownH = 0, rawH = null, tiltB = 0, tiltG = 0, rafId = null;
  var accBad = false, absBad = false;
  var EMA = 0.2, DEADBAND = 2;

  function shortestDelta(from, to) { return ((to - from + 540) % 360) - 180; }

  /* خريطة حقيقية: بلاطات OpenStreetMap حوالين موقعك */
  var tilesFor = '';
  function mapTiles() {
    var box = document.getElementById('qsTiles');
    if (!box || !isFinite(P.lat) || !isFinite(P.lng)) return;
    var key = P.lat.toFixed(3) + ',' + P.lng.toFixed(3);
    if (tilesFor === key) return;
    tilesFor = key;
    var z = 15, n = Math.pow(2, z);
    var x = (P.lng + 180) / 360 * n;
    var latR = P.lat * Math.PI / 180;
    var y = (1 - Math.log(Math.tan(latR) + 1 / Math.cos(latR)) / Math.PI) / 2 * n;
    var xi = Math.floor(x), yi = Math.floor(y), html = '';
    for (var dy = 0; dy < 2; dy++) {
      for (var dx = -1; dx <= 1; dx++) {
        var tx = ((xi + dx) % n + n) % n, ty = yi + dy;
        if (ty < 0 || ty >= n) continue;
        html += '<img data-t="' + tx + '" src="https://tile.openstreetmap.org/' + z + '/' + tx + '/' + ty + '.png" ' +
          'style="left:' + ((dx + 1) * 100) + '%;top:' + (dy * 100) + '%" alt="" loading="lazy" ' +
          'onload="this.parentNode.parentNode.classList.add(\'hasmap\')" onerror="this.remove()">';
      }
    }
    box.innerHTML = html;
  }

  function paintQibla() {
    if (!qE.comp) return;
    var nb = (qBearing - shownH + 360) % 360;
    qE.comp.style.setProperty('--h', shownH.toFixed(2) + 'deg');
    qE.comp.style.setProperty('--nb', nb.toFixed(2) + 'deg');
    var near = Math.abs(shortestDelta(0, nb)) < 6;
    qE.comp.classList.toggle('ok', near && sensorSeen && !accBad && !absBad);
    qE.comp.classList.toggle('lowacc', accBad || absBad);
    var flat = Math.max(Math.abs(tiltB), Math.abs(tiltG)) < 4;
    if (qE.lvl) {
      qE.lvl.classList.toggle('flat', flat);
      var dot = qE.lvl.firstElementChild;
      if (dot) dot.style.transform = 'translate(' + Math.max(-9, Math.min(9, tiltG * 0.7)).toFixed(1) + 'px,' +
        Math.max(-9, Math.min(9, tiltB * 0.7)).toFixed(1) + 'px)';
    }
    if (!qE.hint) return;
    if (noSensorShown) qE.hint.textContent = '';
    else if (!compassOn || !sensorSeen) qE.hint.textContent = 'بندوّر على حساس البوصلة…';
    else if (accBad || absBad) qE.hint.textContent = 'حرّك الموبايل على شكل ٨ كام مرة عشان البوصلة تظبط';
    else if (!flat) qE.hint.textContent = 'حط الموبايل على سطح مستوي';
    else if (near) qE.hint.textContent = 'أنت في اتجاه القبلة';
    else qE.hint.textContent = 'لف الموبايل لحد ما السهم يطلع فوق';
  }

  /* تنعيم على sin/cos مش على الزاوية نفسها (مشان مايقفزش عند ٠/٣٦٠) */
  function feedHeading(h) {
    rawH = h;
    var r = h * Math.PI / 180, sn = Math.sin(r), cs = Math.cos(r);
    if (hSin === null) { hSin = sn; hCos = cs; shownH = (h + 360) % 360; return; }
    hSin += (sn - hSin) * EMA;
    hCos += (cs - hCos) * EMA;
    var sm = (Math.atan2(hSin, hCos) * 180 / Math.PI + 360) % 360;
    if (Math.abs(shortestDelta(shownH, sm)) >= DEADBAND) shownH = sm;
  }

  function onOrient(e) {
    var abs = (e.type === 'deviceorientationabsolute') || e.absolute === true;
    if (abs) { hasAbs = true; absBad = false; }
    var h = null;
    var wk = (typeof e.webkitCompassHeading === 'number' && !isNaN(e.webkitCompassHeading));
    if (wk) h = e.webkitCompassHeading;
    else if (typeof e.alpha === 'number' && e.alpha !== null) h = (360 - e.alpha) % 360;
    if (typeof e.webkitCompassAccuracy === 'number') {
      var a = e.webkitCompassAccuracy;
      accBad = (a < 0 || a > 25);
    } else if (!wk && e.absolute === false && !hasAbs) absBad = true;
    if (typeof e.beta === 'number') tiltB = e.beta;
    if (typeof e.gamma === 'number') tiltG = e.gamma;
    if (typeof e.alpha === 'number' || wk) {
      sensorSeen = true;
      if (noSensorShown) {
        noSensorShown = false;
        if (qE.noS) qE.noS.hidden = true;
        if (qE.comp) qE.comp.classList.remove('nosensor');
      }
    }
    if (h !== null && !absBad) feedHeading(h);
    if (!rafId) rafId = requestAnimationFrame(function () { rafId = null; paintQibla(); });
  }

  var checkTimer = null;
  function scheduleSensorCheck() {
    if (checkTimer) clearTimeout(checkTimer);
    checkTimer = setTimeout(checkSensor, 2000);
  }
  function checkSensor() {
    checkTimer = null;
    if (sensorSeen) { if (qE.noS) qE.noS.hidden = true; noSensorShown = false; paintQibla(); return; }
    noSensorShown = true;
    if (qE.noS) qE.noS.hidden = false;
    if (qE.comp) qE.comp.classList.add('nosensor');
    paintQibla();
  }

  function attachCompass() {
    if (compassOn) return;
    window.addEventListener('deviceorientationabsolute', onOrient, true);
    window.addEventListener('deviceorientation', onOrient, true);
    compassOn = true;
    if (qE.enable) qE.enable.hidden = true;
    if (qE.note) { qE.note.hidden = true; qE.note.textContent = ''; }
    paintQibla();
  }

  function recalibrate() {
    hSin = null; hCos = null; rawH = null; shownH = 0; accBad = false; absBad = false; noSensorShown = false;
    if (qE.noS) qE.noS.hidden = true;
    if (qE.comp) qE.comp.classList.remove('nosensor');
    if (qE.note) { qE.note.hidden = true; qE.note.textContent = ''; }
    paintQibla();
    if (!compassOn) startCompass(); else scheduleSensorCheck();
  }

  function qPermNeeded() {
    return typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function';
  }
  function qPermNote() {
    if (qE.enable) qE.enable.hidden = false;
    if (qE.note) {
      qE.note.hidden = false;
      qE.note.textContent = 'البوصلة محتاجة إذن الحركة — اضغط «فعّل البوصلة».';
    }
  }
  function startCompass() {
    if (compassOn) return;
    if (!('DeviceOrientationEvent' in window)) {
      noSensorShown = true;
      if (qE.noS) qE.noS.hidden = false;
      if (qE.enable) qE.enable.hidden = true;
      if (qE.hint) qE.hint.textContent = '';
      return;
    }
    attachCompass();
    if (qPermNeeded()) {
      var fbT = setTimeout(function () { scheduleSensorCheck(); }, 2500);
      try {
        DeviceOrientationEvent.requestPermission().then(function (st) {
          clearTimeout(fbT);
          if (st === 'granted') scheduleSensorCheck(); else qPermNote();
        }).catch(function () { clearTimeout(fbT); qPermNote(); });
      } catch (e) { clearTimeout(fbT); scheduleSensorCheck(); }
    } else {
      scheduleSensorCheck();
    }
  }
  var QSKINS = ['gold', 'night', 'ivory'];
  var qSkin = QSKINS.indexOf(get('moshaf.qskin', 'gold'));
  if (qSkin < 0) qSkin = 0;
  function applyQSkin() { if (qE.root) qE.root.setAttribute('data-skin', QSKINS[qSkin]); }
  function paintDayNight() {
    if (!qE.dn) return;
    var h = new Date().getHours();
    var night = !(h >= 5 && h < 18);
    qE.dn.classList.toggle('night', night);
    var t = document.getElementById('qsDNText');
    if (t) t.textContent = night ? 'ليل' : 'نهار';
  }
  (function qiblaInit() {
    if (qE.ticks && !qE.ticks.childElementCount) {
      var buf = [];
      for (var d = 0; d < 360; d += 5) {
        buf.push('<i class="' + (d % 30 === 0 ? 'maj' : '') + '" style="transform:rotate(' + d + 'deg)"></i>');
      }
      qE.ticks.innerHTML = buf.join('');
    }
    applyQSkin(); paintDayNight();
    if (qE.skin) qE.skin.addEventListener('click', function () {
      qSkin = (qSkin + 1) % QSKINS.length; set('moshaf.qskin', QSKINS[qSkin]); applyQSkin();
    });
    if (qE.zoom) qE.zoom.addEventListener('click', function () { qE.map.classList.toggle('big'); });
    if (qE.refresh) qE.refresh.addEventListener('click', function () {
      qE.refresh.classList.add('spin');
      setTimeout(function () { qE.refresh.classList.remove('spin'); }, 1000);
      useGeo();
    });
    if (qE.enable) qE.enable.addEventListener('click', startCompass);
    if (qE.calib) qE.calib.addEventListener('click', recalibrate);
    if (qPermNeeded()) qPermNote(); else setTimeout(startCompass, 500);
  })();

  /* ================= ربط الأحداث ================= */
  el.menuBtn.addEventListener('click', showSurahs);
  el.continueCard.addEventListener('click', function () { showReader(S.page); });
  var npt = document.getElementById('nextPrayerTile');
  if (npt) npt.addEventListener('click', function () { showTab('prayer'); });
  var qbt = document.getElementById('qiblaTile');
  if (qbt) qbt.addEventListener('click', function () { showTab('qibla'); });
  el.themeBtn.addEventListener('click', function () {
    S.theme = S.theme === 'dark' ? 'light' : 'dark'; set('moshaf.theme', S.theme); applyTheme();
  });
  el.search.addEventListener('input', renderIndex);
  el.surahList.addEventListener('click', function (e) {
    var fb = e.target.closest('.sfav');
    if (fb) {
      e.stopPropagation();
      var fn = parseInt(fb.getAttribute('data-fav'), 10);
      var fi = FAV.indexOf(fn);
      if (fi >= 0) FAV.splice(fi, 1); else FAV.push(fn);
      saveFav();
      fb.classList.toggle('on', FAV.indexOf(fn) >= 0);
      if (QTAB === 'fav') renderIndex();
      return;
    }
    var jr = e.target.closest('.jrow');
    if (jr) { showTab('moshaf'); showReader(parseInt(jr.getAttribute('data-page'), 10)); return; }
    var pb = e.target.closest('.splay');
    if (pb) {
      e.stopPropagation();
      var pn = parseInt(pb.getAttribute('data-play'), 10);
      if (S.playing && S.mode === 'surah' && S.surahNo === pn) { audio.pause(); S.playing = false; updatePlayer(); return; }
      startSurahAudio(null, pn);
      return;
    }
    var row = e.target.closest('.srow'); if (!row) return;
    showReader(surahPage(parseInt(row.getAttribute('data-n'), 10)));
  });
  var surahTabs = document.getElementById('surahTabs');
  if (surahTabs) surahTabs.addEventListener('click', function (e) {
    var b = e.target.closest('[data-qtab]'); if (!b) return;
    QTAB = b.getAttribute('data-qtab');
    Array.prototype.forEach.call(surahTabs.children, function (x) { x.classList.toggle('on', x === b); });
    renderIndex(); window.scrollTo(0, 0);
  });
  var searchBtn = document.getElementById('searchBtn');
  var searchWrap = document.getElementById('surahSearchWrap');
  if (searchBtn && searchWrap) searchBtn.addEventListener('click', function () {
    searchWrap.hidden = !searchWrap.hidden;
    if (!searchWrap.hidden && el.search) el.search.focus();
  });
  if (el.prevPage) el.prevPage.addEventListener('click', function () { lastNav = Date.now(); renderPage(S.page - 1); });
  if (el.nextPage) el.nextPage.addEventListener('click', function () { lastNav = Date.now(); renderPage(S.page + 1); });
  if (el.pageInput) el.pageInput.addEventListener('change', function () {
    var v = parseInt(el.pageInput.value, 10);
    if (!v || v < 1 || v > TOTAL) { el.pageInput.value = S.page; return; }
    lastNav = Date.now(); renderPage(v);
  });
  var rdBack = document.getElementById('rdBack');
  if (rdBack) rdBack.addEventListener('click', function () { showIndex(); });
  var pOpenRec = document.getElementById('pOpenReciters');
  if (pOpenRec) pOpenRec.addEventListener('click', function () { if (typeof closeP === 'function') closeP(); openReciters(); });
  var pThumbEl = document.getElementById('pThumb');
  if (pThumbEl) pThumbEl.addEventListener('click', function () { openReciters(); });
  /* ================= مؤقت المشغل ================= */
  var pEl = document.getElementById('pElapsed'), pDur = document.getElementById('pDur'),
      pBar = document.getElementById('pBar'), pFill = document.getElementById('pFill'),
      pDot = document.getElementById('pDot'), pPanelBtn = document.getElementById('pPanelBtn'),
      pSheet = document.getElementById('pSheet'), speedSeg = document.getElementById('speedSeg'),
      repSeg = document.getElementById('repSeg'), sleepSeg = document.getElementById('sleepSeg');
  var pPanelIcon = pPanelBtn ? pPanelBtn.innerHTML : '';
  /* ---------- تقديم/تأخير بالسحب على شريط التقدم ---------- */
  if (pBar) {
    var seekTo = function (clientX) {
      var d = audio.duration;
      if (!isFinite(d) || d <= 0) return;
      var r = pBar.getBoundingClientRect();
      var frac = Math.min(1, Math.max(0, (r.right - clientX) / r.width));
      try { audio.currentTime = frac * d; } catch (e) {}
      tickUI();
    };
    pBar.addEventListener('click', function (e) { seekTo(e.clientX); });
    pBar.addEventListener('touchstart', function (e) { if (e.touches[0]) seekTo(e.touches[0].clientX); }, { passive: true });
    pBar.addEventListener('touchmove', function (e) { if (e.touches[0]) seekTo(e.touches[0].clientX); }, { passive: true });
  }
  var sleepAt = 0;
  function fmtDur(sec) {
    sec = Math.max(0, Math.floor(sec));
    var m = Math.floor(sec / 60), x = sec % 60;
    return ar(m) + ':' + (x < 10 ? '٠' + ar(x) : ar(x));
  }
  function applySpeed() { try { audio.playbackRate = S.speed; } catch (e) {} }
  /* ===== أزرار المشغل الجديدة ===== */
  var SPEEDS = [0.75, 1, 1.25, 1.5, 2];
  var sleepTimer = null, sleepUntil = 0;
  function syncPlayerBtns() {
    var sp = document.getElementById('pSpeed');
    if (sp) sp.textContent = (S.speed === 1 ? '1.0' : String(S.speed)) + 'x';
    var sl = document.getElementById('pSleep');
    if (sl) {
      if (sleepUntil) {
        var m = Math.max(0, Math.round((sleepUntil - Date.now()) / 60000));
        sl.classList.add('on');
        sl.setAttribute('title', 'النوم: ' + ar(m) + ' د');
      } else sl.classList.remove('on');
    }
    var fav = document.getElementById('pFav');
    if (fav) {
      var sn = S.mode === 'surah' ? S.surahNo : (S.queue[S.pos] ? surahIdxOf(S.queue[S.pos]) + 1 : 0);
      fav.classList.toggle('on', !!sn && FAV.indexOf(sn) >= 0);
    }
  }
  function stepTrack(dir) {
    if (S.mode === 'surah' && S.surahNo) {
      var n = S.surahNo + dir;
      if (n < 1) n = 1; if (n > 114) n = 114;
      startSurahAudio(null, n);
      return;
    }
    if (S.queue && S.queue.length) {
      var p = S.pos + dir;
      if (p < 0) p = 0; if (p >= S.queue.length) p = S.queue.length - 1;
      S.pos = p; playCurrent();
    }
  }
  function setSleep(min) {
    if (sleepTimer) { clearTimeout(sleepTimer); sleepTimer = null; }
    if (!min) { sleepUntil = 0; syncPlayerBtns(); toast('اتلغى مؤقت النوم'); return; }
    sleepUntil = Date.now() + min * 60000;
    sleepTimer = setTimeout(function () {
      if (S.playing) togglePlay();
      sleepUntil = 0; sleepTimer = null; syncPlayerBtns(); toast('وقف التشغيل — مؤقت النوم');
    }, min * 60000);
    syncPlayerBtns();
    toast('هيوقف بعد ' + ar(min) + ' دقيقة');
  }
  (function wirePlayer() {
    var prev = document.getElementById('pPrev'), next = document.getElementById('pNext'),
        sp = document.getElementById('pSpeed'), fav = document.getElementById('pFav'),
        slp = document.getElementById('pSleep'), menu = document.getElementById('pSleepMenu');
    if (prev) prev.addEventListener('click', function () { stepTrack(-1); });
    if (next) next.addEventListener('click', function () { stepTrack(1); });
    if (sp) sp.addEventListener('click', function () {
      var i = SPEEDS.indexOf(S.speed); i = (i + 1) % SPEEDS.length;
      S.speed = SPEEDS[i]; set('moshaf.speed', S.speed); applySpeed(); syncPlayerBtns();
    });
    if (fav) fav.addEventListener('click', function () {
      var sn = S.mode === 'surah' ? S.surahNo : (S.queue[S.pos] ? surahIdxOf(S.queue[S.pos]) + 1 : 0);
      if (!sn) return;
      var i = FAV.indexOf(sn);
      if (i >= 0) FAV.splice(i, 1); else FAV.push(sn);
      saveFav(); syncPlayerBtns();
      toast(i >= 0 ? 'اتشالت من المفضلة' : 'اتضافت للمفضلة');
    });
    if (slp && menu) slp.addEventListener('click', function (e) { e.stopPropagation(); menu.hidden = !menu.hidden; });
    if (menu) menu.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sleep]'); if (!b) return;
      setSleep(parseInt(b.getAttribute('data-sleep'), 10) || 0);
      menu.hidden = true;
    });
    document.addEventListener('click', function (e) {
      if (menu && !menu.hidden && !e.target.closest('#pSleepMenu') && !e.target.closest('#pSleep')) menu.hidden = true;
    });
  })();
  function paintP() {
    if (speedSeg) Array.prototype.forEach.call(speedSeg.children, function (b) {
      b.classList.toggle('on', parseFloat(b.getAttribute('data-speed')) === S.speed);
    });
    if (repSeg) Array.prototype.forEach.call(repSeg.children, function (b) {
      b.classList.toggle('on', parseInt(b.getAttribute('data-rep'), 10) === S.rep);
    });
    if (sleepSeg) Array.prototype.forEach.call(sleepSeg.children, function (b) {
      var m = parseInt(b.getAttribute('data-min'), 10);
      b.classList.toggle('on', m === 0 ? !sleepAt : (!!sleepAt && Math.abs((sleepAt - Date.now()) / 60000 - m) < 1));
    });
  }
  function tickUI() {
    var t = audio.currentTime || 0, d = audio.duration;
    if (pEl) pEl.textContent = fmtDur(t);
    if (pDur) {
      if (isFinite(d) && d > 0) {
        pDur.textContent = ' / ' + fmtDur(d);
        if (pBar) pBar.hidden = false;
        if (pFill) pFill.style.width = Math.min(100, (t / d) * 100) + '%';
      } else {
        pDur.textContent = '';
        if (pBar) pBar.hidden = true;
      }
    }
    if (sleepAt) {
      var left = sleepAt - Date.now();
      if (left <= 0) {
        sleepAt = 0;
        if (S.playing) { try { audio.pause(); } catch (e) {} S.playing = false; updatePlayer(); }
        paintP();
      }
      if (pPanelBtn) {
        pPanelBtn.classList.add('on');
        pPanelBtn.innerHTML = fmtDur(left > 0 ? left / 1000 : 0);
      }
    } else if (pPanelBtn && pPanelBtn.classList.contains('on')) {
      pPanelBtn.classList.remove('on');
      pPanelBtn.innerHTML = pPanelIcon;
    }
  }
  setInterval(tickUI, 500);
  applySpeed();
  paintP();
  function openP() { pSheet.hidden = false; el.backdrop.hidden = false; paintP(); }
  function closeP() { pSheet.hidden = true; if (el.sheet.hidden) el.backdrop.hidden = true; }
  if (pPanelBtn) pPanelBtn.addEventListener('click', openP);
  var pCloseBtn = document.getElementById('pClose');
  if (pCloseBtn) pCloseBtn.addEventListener('click', function () {
    S.playerClosed = true;
    try { audio.pause(); } catch (e) {}
    S.playing = false;
    updatePlayer();
  });
  var pClose = document.getElementById('pSheetClose');
  if (pClose) pClose.addEventListener('click', closeP);
  if (speedSeg) speedSeg.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    S.speed = parseFloat(b.getAttribute('data-speed')) || 1;
    set('moshaf.speed', String(S.speed));
    applySpeed(); paintP();
  });
  if (repSeg) repSeg.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    S.rep = parseInt(b.getAttribute('data-rep'), 10) || 0;
    S.loopN = 0;
    set('moshaf.rep', String(S.rep));
    paintP();
  });
  if (sleepSeg) sleepSeg.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var m = parseInt(b.getAttribute('data-min'), 10) || 0;
    sleepAt = m ? Date.now() + m * 60000 : 0;
    paintP(); tickUI();
  });

  el.playBtn.addEventListener('click', togglePlay);
  el.memBtn.addEventListener('click', openSheet);
  el.sheetClose.addEventListener('click', closeSheet);
  el.backdrop.addEventListener('click', function () { closeSheet(); closeReciter(); if (typeof closeP === 'function') closeP(); });
  var gridEl = document.getElementById('reciterGrid');
  if (gridEl) gridEl.addEventListener('click', function (e) {
    var c = e.target.closest('.rec-card'); if (!c) return;
    openReciterDetail(c.getAttribute('data-k'));
  });
  var recBack = document.getElementById('recBack');
  if (recBack) recBack.addEventListener('click', showIndex);
  var recDetailBack = document.getElementById('recDetailBack');
  if (recDetailBack) recDetailBack.addEventListener('click', openReciters);
  var rdCover = document.getElementById('rdCover');
  if (rdCover) rdCover.addEventListener('click', function (e) {
    var b = e.target.closest('.rd-pick'); if (!b) return;
    chooseReciter(b.getAttribute('data-k'));
    openReciterDetail(b.getAttribute('data-k'));
  });
  var rdList = document.getElementById('rdList');
  if (rdList) rdList.addEventListener('click', function (e) {
    var row = e.target.closest('.rd-row'); if (!row) return;
    var n = parseInt(row.getAttribute('data-n'), 10);
    var currentKey = document.getElementById('rdName').textContent;
    var key = null;
    Object.keys(RECITERS).forEach(function (k) { if (RECITERS[k].name === currentKey) key = k; });
    startSurahAudio(key, n);
  });

  if (el.reciterBtn) el.reciterBtn.addEventListener('click', openReciter);
  var reciterBtnHome = document.getElementById('reciterBtnHome');
  if (reciterBtnHome) reciterBtnHome.addEventListener('click', openReciter);
  if (el.reciterClose) el.reciterClose.addEventListener('click', closeReciter);
  if (el.reciterList) el.reciterList.addEventListener('click', function (e) {
    var row = e.target.closest('.rc-row'); if (!row) return;
    chooseReciter(row.getAttribute('data-k'));
  });
  el.rangeSeg.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    S.range = b.getAttribute('data-range'); set('moshaf.range', S.range);
    Array.prototype.forEach.call(el.rangeSeg.children, function (x) { x.classList.toggle('on', x === b); });
  });
  el.blindToggle.addEventListener('click', function () { S.blind = !S.blind; applyBlind(); });
  var hlSeg = document.getElementById('hlSeg');
  function paintHl() {
    if (!hlSeg) return;
    Array.prototype.forEach.call(hlSeg.children, function (b) {
      b.classList.toggle('on', b.getAttribute('data-hl') === S.hl);
    });
  }
  if (hlSeg) hlSeg.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    S.hl = b.getAttribute('data-hl'); set('moshaf.hl', S.hl);
    paintHl();
    if (S.mode === 'timed') stopTimed();
    clearWords();
    if (S.hl === 'off') { var pl = el.mushaf.querySelector('.aya.playing'); if (pl) pl.classList.remove('playing'); }
  });
  paintHl();
  el.fontPlus.addEventListener('click', function () { S.fdelta += 1; applyFont(); });
  el.fontMinus.addEventListener('click', function () { S.fdelta -= 1; applyFont(); });
  el.startMem.addEventListener('click', function () {
    closeSheet();
    startPlayback(rangeList(), { session: true, ayahRep: M.ayahRep, rangeRep: M.rangeRep, gap: M.gap });
  });
  el.playSurah.addEventListener('click', function () { closeSheet(); startSurahAudio(); });

  el.mushaf.addEventListener('click', function (e) {
    if (Date.now() - lastDrag < 320) return;
    var a = e.target.closest('.aya'); if (!a) return;
    var g = parseInt(a.getAttribute('data-g'), 10);
    if (S.blind) a.classList.add('reveal');
    if (S.hl === 'word' && RECITERS[S.reciter].qid && startTimed(g)) return;
    var start = (pageStart[S.page] || 1) - 1, len = pageLen[S.page] || 0, list = [];
    for (var k = g - 1; k < start + len; k++) list.push(k + 1);
    startPlayback(list, {});
  });

  Object.keys(RECITERS).forEach(function (k) {
    var o = document.createElement('option');
    o.value = k; o.textContent = RECITERS[k].name;
    if (k === S.reciter) o.selected = true;
    el.reciterSel.appendChild(o);
  });
  el.reciterSel.addEventListener('change', function () {
    chooseReciter(el.reciterSel.value);
  });

  el.bottomNav.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    showTab(b.getAttribute('data-tab'));
  });

  // المواقيت
  var tryTimer = null;
  function saveOff() { set('moshaf.off', JSON.stringify(P.off)); }
  function saveAdhanOn() { set('moshaf.adhanOn', JSON.stringify(P.adhanOn)); }
  function renderAdhanOn() {
    var box = document.getElementById('adhanOnList');
    if (!box) return;
    box.innerHTML = PRAYERS.map(function (p) {
      var on = !!P.adhanOn[p[0]];
      return '<div class="aon-row"><span class="aon-n">' + p[1] + '</span>' +
        '<button class="switch' + (on ? ' on' : '') + '" data-p="' + p[0] + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        (on ? 'شغال' : 'مقفول') + '</button></div>';
    }).join('');
  }
  function renderOffsets() {
    var box = document.getElementById('offList');
    if (!box) return;
    box.innerHTML = OFFS.map(function (o) {
      var v = parseInt(P.off[o[0]] || 0, 10) || 0;
      var txt = v === 0 ? '٠' : (v > 0 ? '+' + ar(v) : '−' + ar(-v));
      return '<div class="off-row"><span class="off-n">' + o[1] + '</span>' +
        '<button class="off-b" data-p="' + o[0] + '" data-d="-1" aria-label="ناقص دقيقة">−</button>' +
        '<span class="off-v" data-v="' + o[0] + '">' + txt + '</span>' +
        '<button class="off-b" data-p="' + o[0] + '" data-d="1" aria-label="زائد دقيقة">+</button></div>';
    }).join('');
  }
  function geoNote(txt) {
    var g = document.getElementById('pGeoNote');
    if (!g) return;
    g.textContent = txt || '';
    g.hidden = !txt;
  }
  function nearestCity() {
    var best = null, bd = 1e9;
    for (var i = 1; i < CITIES.length; i++) {
      var c = CITIES[i]; if (c[1] === null) continue;
      var d = Math.pow(c[1] - P.lat, 2) + Math.pow((c[2] - P.lng) * Math.cos(P.lat * Math.PI / 180), 2);
      if (d < bd) { bd = d; best = c; }
    }
    return best;
  }
  function fallbackNearest() {
    var c = nearestCity();
    if (c) { P.place = c[0]; set('moshaf.place', c[0]); }
    refreshPrayer();
    geoNote('إذن الموقع مقفول — دي أقرب مدينة لآخر موقع محفوظ عندك. اسمح بالموقع من إعدادات المتصفح عشان تظبط لوحدها.');
  }
  function maybeAutoLocate() {
    if (!navigator.geolocation) { geoNote('الجهاز مش بيدعم تحديد الموقع — اختار مدينتك من الإعدادات المتقدمة.'); return; }
    var run = function () { useGeo(); };
    if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions.query({ name: 'geolocation' }).then(function (st) {
        if (st.state === 'denied') fallbackNearest(); else run();
      }).catch(run);
    } else run();
  }
  function renderCityResults(q) {
    var box = document.getElementById('cityResults');
    if (!box) return;
    q = (q || '').trim();
    var list = CITIES.filter(function (c) { return c[1] !== null && (!q || c[0].indexOf(q) > -1); }).slice(0, 8);
    if (!list.length) { box.hidden = true; box.innerHTML = ''; return; }
    box.innerHTML = list.map(function (c) {
      return '<button class="city-res-i" data-lat="' + c[1] + '" data-lng="' + c[2] + '" data-name="' + c[0] + '">' + c[0] + '</button>';
    }).join('');
    box.hidden = false;
  }
  el.methodSel.innerHTML = METHODS.map(function (m) {
    return '<option value="' + m[0] + '"' + (m[0] === P.method ? ' selected' : '') + '>' + m[1] + '</option>';
  }).join('');
  el.methodSel.addEventListener('change', function () {
    P.method = el.methodSel.value; P.methodAuto = false;
    set('moshaf.method', P.method); set('moshaf.methodAuto', '0');
    refreshPrayer();
  });
  el.locBtn.addEventListener('click', function () { geoNote(''); useGeo(); });
  var geoBtn2 = document.getElementById('geoBtn');
  if (geoBtn2) geoBtn2.addEventListener('click', function () { geoNote(''); useGeo(); });
  var citySearch = document.getElementById('citySearch');
  if (citySearch) {
    citySearch.addEventListener('input', function () { renderCityResults(citySearch.value); });
    citySearch.addEventListener('focus', function () { renderCityResults(citySearch.value); });
  }
  var cityResults = document.getElementById('cityResults');
  if (cityResults) cityResults.addEventListener('click', function (e) {
    var b = e.target.closest('.city-res-i'); if (!b) return;
    setPlace(parseFloat(b.getAttribute('data-lat')), parseFloat(b.getAttribute('data-lng')), b.getAttribute('data-name'));
    cityResults.hidden = true;
    if (citySearch) citySearch.value = '';
    geoNote('');
  });
  var adhanOnList = document.getElementById('adhanOnList');
  if (adhanOnList) adhanOnList.addEventListener('click', function (e) {
    var b = e.target.closest('.switch'); if (!b) return;
    var k = b.getAttribute('data-p');
    var turnOn = !P.adhanOn[k];
    var apply = function () { P.adhanOn[k] = turnOn ? 1 : 0; saveAdhanOn(); renderAdhanOn(); };
    if (turnOn && notifPerm() === 'default' && !isWebView()) {
      askNotif(function (perm) { if (perm === 'granted') apply(); else renderAdhanOn(); });
    } else apply();
  });
  var offList = document.getElementById('offList');
  if (offList) offList.addEventListener('click', function (e) {
    var b = e.target.closest('.off-b'); if (!b) return;
    var k = b.getAttribute('data-p'), d = parseInt(b.getAttribute('data-d'), 10);
    var v = (parseInt(P.off[k] || 0, 10) || 0) + d;
    if (v > 30) v = 30; if (v < -30) v = -30;
    P.off[k] = v; saveOff(); renderOffsets(); refreshPrayer();
  });
  var tryBtn = document.getElementById('tryAdhan');
  if (tryBtn) tryBtn.addEventListener('click', function () {
    if (playingKey && !adhanAudio.paused) { adhanStop(); return; }
    adhanPlay(currentTrack());
  });
  /* ============ الأذونات: أقل عدد ممكن، وكل واحد في وقته ============ */
  function isWebView() {
    try {
      if (window.Capacitor) return true;
      if (location.protocol === 'file:') return true;
      var ua = navigator.userAgent || '';
      return /(^|;|\s)wv\)/i.test(ua) || /WebView/i.test(ua);
    } catch (e) { return false; }
  }
  function notifPerm() { return ('Notification' in window) ? Notification.permission : 'unsupported'; }
  function syncNotifBtn() {
    if (!el.notifBtn) return;
    var perm = notifPerm();
    if (perm === 'unsupported') { el.notifBtn.textContent = 'مش مدعوم'; return; }
    if (perm === 'granted') {
      el.notifBtn.setAttribute('aria-pressed', P.notif ? 'true' : 'false');
      el.notifBtn.textContent = P.notif ? 'مفعّلة' : 'مقفولة';
    } else if (perm === 'denied') el.notifBtn.textContent = 'مرفوضة';
    else el.notifBtn.textContent = 'مقفولة';
  }
  function renderNotifCard() {
    var card = document.getElementById('notifCard');
    if (!card) return;
    var t = document.getElementById('ncTitle'), m = document.getElementById('ncMsg'), go = document.getElementById('notifAllow');
    var perm = notifPerm(), apk = isWebView();
    var show = function (title, msg, btn) {
      card.hidden = false;
      if (t) t.textContent = title;
      if (m) { m.textContent = msg || ''; m.hidden = !msg; }
      if (go) go.hidden = !btn;
    };
    if (perm === 'granted') { card.hidden = true; return; }
    if (perm === 'unsupported') { show('جهازك مش بيدعم الإشعارات', 'الأذان هيشتغل صوت والتطبيق مفتوح بس.', false); return; }
    if (apk) { show('الإشعارات جوه التطبيق لسه مش شغالة', 'استعمل نسخة المتصفح عشان يوصلك تنبيه الأذان.', false); return; }
    if (perm === 'denied') { show('الإشعارات مقفولة', 'فعّلها من إعدادات المتصفح أو الجهاز، وبعدها ارجع هنا.', false); return; }
    show('عشان تسمع الأذان في وقته', 'محتاجين إذن الإشعارات — بنطلبه مرة واحدة بس.', true);
  }
  function askNotif(done) {
    if (!('Notification' in window)) { if (done) done('unsupported'); return; }
    try {
      Notification.requestPermission().then(function (perm) {
        if (perm === 'granted') { P.notif = true; set('moshaf.notif', '1'); }
        renderNotifCard(); syncNotifBtn();
        if (done) done(perm);
      }).catch(function () { renderNotifCard(); syncNotifBtn(); if (done) done(notifPerm()); });
    } catch (e) { renderNotifCard(); syncNotifBtn(); if (done) done(notifPerm()); }
  }
  var notifAllowBtn = document.getElementById('notifAllow');
  if (notifAllowBtn) notifAllowBtn.addEventListener('click', function () { askNotif(); });

  el.notifBtn.addEventListener('click', function () {
    var perm = notifPerm();
    if (perm === 'unsupported') { syncNotifBtn(); return; }
    if (perm === 'granted') {
      P.notif = !P.notif; set('moshaf.notif', P.notif ? '1' : '0'); syncNotifBtn(); return;
    }
    if (perm === 'denied') { syncNotifBtn(); return; }
    askNotif();
  });
  el.compassBtn.addEventListener('click', startCompass);

  var adhanPickBtn = document.getElementById('adhanPickBtn');
  if (adhanPickBtn) adhanPickBtn.addEventListener('click', openAdhanPicker);
  var adhanClose = document.getElementById('adhanClose');
  if (adhanClose) adhanClose.addEventListener('click', closeAdhanPicker);
  var adhanList = document.getElementById('adhanList');
  if (adhanList) adhanList.addEventListener('click', function (e) {
    var row = e.target.closest('.rc-row'); if (!row) return;
    if (row.tagName === 'A') return;
    var k = row.getAttribute('data-a');
    if (playingKey === k && !adhanAudio.paused) { adhanStop(); return; }
    setTrack(k);
    adhanPlay(TRACK_MAP[k]);
  });

  // keyboard
  document.addEventListener('keydown', function (e) {
    if (S.tab !== 'moshaf' || el.viewReader.hidden) return;
    if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'ArrowLeft') { lastNav = Date.now(); renderPage(S.page + 1); }
    if (e.key === 'ArrowRight') { lastNav = Date.now(); renderPage(S.page - 1); }
    if (e.key === ' ') { e.preventDefault(); togglePlay(); }
  });

  // تقليب بالسحب
  var dg = null, lastDrag = 0;
  function makeGhost(dir) {
    var p = S.page + (dir === 'next' ? 1 : -1);
    if (p < 1 || p > TOTAL) return null;
    var s = document.createElement('article');
    s.className = 'mushaf sheet ghost';
    s.innerHTML = pageHTML(p);
    s.style.transform = 'translate3d(' + (dir === 'next' ? -100 : 100) + '%,0,0)';
    pagerEl.appendChild(s);
    fitSheet(s);
    return s;
  }
  function snapBack(ghost, dir) {
    var sign = dir === 'next' ? -1 : 1;
    ghost.style.transition = 'transform .2s var(--ease)';
    el.mushaf.style.transition = 'transform .2s var(--ease)';
    ghost.style.transform = 'translate3d(' + (sign * 100) + '%,0,0)';
    el.mushaf.style.transform = 'translate3d(0,0,0)';
    setTimeout(function () {
      if (ghost.parentNode) ghost.parentNode.removeChild(ghost);
      el.mushaf.style.transition = '';
      el.mushaf.style.transform = '';
    }, 215);
  }
  function commitFlip(ghost, dir) {
    var sign = dir === 'next' ? -1 : 1;
    flipping = true;
    var html = ghost.innerHTML, q = ghost.style.getPropertyValue('--qfs');
    ghost.style.transition = 'transform ' + FLIP + 'ms var(--ease)';
    el.mushaf.style.transition = 'transform ' + FLIP + 'ms var(--ease)';
    ghost.style.transform = 'translate3d(0,0,0)';
    el.mushaf.style.transform = 'translate3d(' + (-sign * 100) + '%,0,0)';
    setTimeout(function () {
      S.page = Math.min(TOTAL, Math.max(1, S.page + (dir === 'next' ? 1 : -1)));
      set('moshaf.page', S.page);
      updateChrome(S.page);
      setReaderHead(S.page);
      el.mushaf.innerHTML = html;
      if (q) el.mushaf.style.setProperty('--qfs', q);
      el.mushaf.style.transition = 'none';
      el.mushaf.style.transform = '';
      if (ghost.parentNode) ghost.parentNode.removeChild(ghost);
      flipping = false;
      afterPage();
    }, FLIP + 12);
  }
  if (pagerEl) {
    pagerEl.addEventListener('pointerdown', function (e) {
      if (flipping || (e.pointerType === 'mouse' && e.button !== 0)) return;
      dg = { x: e.clientX, y: e.clientY, t: Date.now(), axis: null, ghost: null, dir: null, id: e.pointerId };
    });
    pagerEl.addEventListener('pointermove', function (e) {
      if (!dg) return;
      var dx = e.clientX - dg.x, dy = e.clientY - dg.y;
      if (!dg.axis) {
        if (Math.abs(dx) < 7 && Math.abs(dy) < 7) return;
        if (Math.abs(dx) > Math.abs(dy)) { dg.axis = 'x'; try { pagerEl.setPointerCapture(dg.id); } catch (er) {} }
        else { dg.axis = 'y'; dg = null; return; }
      }
      if (dg.axis !== 'x') return;
      dg.dir = dx > 0 ? 'next' : 'prev';
      if (!dg.ghost) {
        var g = makeGhost(dg.dir);
        if (!g) { dg.dir = null; return; }
        dg.ghost = g;
        el.mushaf.style.transition = 'none';
        g.style.transition = 'none';
      }
      var lim = pagerEl.clientWidth * 0.92;
      var d = Math.max(-lim, Math.min(lim, dx));
      var sign = dg.dir === 'next' ? -1 : 1;
      el.mushaf.style.transform = 'translate3d(' + d + 'px,0,0)';
      dg.ghost.style.transform = 'translate3d(calc(' + (sign * 100) + '% + ' + d + 'px),0,0)';
      dg.lastX = d; dg.lastT = Date.now();
    });
    function endDrag() {
      if (!dg) return;
      var d = dg.lastX || 0, ghost = dg.ghost, dir = dg.dir, id = dg.id;
      dg = null;
      if (Math.abs(d) > 6) lastDrag = Date.now();
      try { pagerEl.releasePointerCapture(id); } catch (er) {}
      if (!ghost || !dir) { el.mushaf.style.transition = ''; el.mushaf.style.transform = ''; return; }
      var far = Math.abs(d) > pagerEl.clientWidth * 0.2;
      var fast = Math.abs(d) > 22 && Math.abs(d) / Math.max(1, Date.now() - (dg && dg.t || 0)) > 0;
      if (far) { lastNav = Date.now(); commitFlip(ghost, dir); } else snapBack(ghost, dir);
    }
    pagerEl.addEventListener('pointerup', endDrag);
    pagerEl.addEventListener('pointercancel', endDrag);
    pagerEl.addEventListener('pointerleave', endDrag);
  }
  var tapPrev = document.getElementById('tapPrev'), tapNext = document.getElementById('tapNext');
  function tapFlip(d) {
    if (Date.now() - lastDrag < 320) return;
    lastNav = Date.now();
    renderPage(S.page + d);
  }
  if (tapPrev) tapPrev.addEventListener('click', function () { tapFlip(-1); });
  if (tapNext) tapNext.addEventListener('click', function () { tapFlip(1); });
  window.addEventListener('resize', function () { layoutPager(); });

  function netState() { el.offlineBar.hidden = navigator.onLine !== false; }
  window.addEventListener('online', netState);
  window.addEventListener('offline', netState);

  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferred = e; el.installBtn.hidden = false;
  });
  el.installBtn.addEventListener('click', function () {
    if (!deferred) return;
    deferred.prompt();
    deferred.userChoice.then(function () { deferred = null; el.installBtn.hidden = true; });
  });
  window.addEventListener('appinstalled', function () { el.installBtn.hidden = true; });

  /* ---------- رسالة الترحيب (مرة في كل جلسة) ---------- */
  (function welcomeOnce() {
    var w = document.getElementById('welcome');
    if (!w) return;
    var seen = false;
    try { seen = sessionStorage.getItem('sj.welcome') === '1'; } catch (e) {}
    if (seen) return;
    try { sessionStorage.setItem('sj.welcome', '1'); } catch (e) {}
    function hide() {
      w.classList.remove('on');
      setTimeout(function () { w.hidden = true; }, 340);
    }
    function show() {
      w.hidden = false;
      requestAnimationFrame(function () { w.classList.add('on'); });
      var t = setTimeout(hide, 2400);
      w.addEventListener('click', function () { clearTimeout(t); hide(); });
    }
    if (window.__splashEnd) window.__splashEnd(show);
    else setTimeout(show, 420);
  })();

  /* ---------- لينك جروب التحديثات ---------- */
  window.__tgUrl = TG_URL;
  (function bindTelegram() {
    ['wcJoin', 'tgCard'].forEach(function (id) {
      var a = document.getElementById(id);
      if (a) a.setAttribute('href', TG_URL);
    });
  })();

  /* ================= تشغيل ================= */
  applyTheme(); applyFont(); applyBlind(); paintM(); netState();
  updateReciterLabel();
  setTrack(P.track);
  Array.prototype.forEach.call(el.rangeSeg.children, function (b) {
    b.classList.toggle('on', b.getAttribute('data-range') === S.range);
  });
  renderAdhanOn();
  renderOffsets();
  if (P.notif && 'Notification' in window && Notification.permission === 'granted') {
    el.notifBtn.setAttribute('aria-pressed', 'true'); el.notifBtn.textContent = 'مفعّلة';
  }
  syncNotifBtn(); renderNotifCard();
  renderIndex();
  showIndex();
  showTab('moshaf');
  updateQiblaUI();
  refreshPrayer();
  if (window.__splashReady) window.__splashReady();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(function (reg) {
        try { reg.update(); } catch (e) {}
      }).catch(function () {});
    });
    var swReloaded = false, hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (swReloaded || !hadController) return;
      swReloaded = true;
      location.reload();
    });
  }

  /* واجهة للوحدات التانية (الرئيسية) */
  window.__app = {
    state: function () {
      return { page: S.page, tab: S.tab, reciter: S.reciter, reciterName: RECITERS[S.reciter].name, playing: S.playing, theme: S.theme };
    },
    reciters: function () {
      return Object.keys(RECITERS).map(function (k) { return { key: k, name: RECITERS[k].name, img: RIMG[k] || '' }; });
    },
    showTab: showTab, showIndex: showIndex, showSurahs: showSurahs, setTop: setTop,
    openReciters: openReciters, openReciterDetail: openReciterDetail,
    showReader: showReader, renderPage: renderPage, chooseReciter: chooseReciter,
    startSurahAudio: startSurahAudio,
    fontStep: function (d) { S.fdelta += d; applyFont(); },
    surahFilter: function (f) { S.sfilter = f; renderIndex(); },
    juzList: juzList,
    goPage: function (p) { showTab('moshaf'); showReader(p); },
    openAtAyah: function (g) { showTab('moshaf'); showReader(PAGES[g - 1] || 1); },
    playAyah: function (g) { showTab('moshaf'); showReader(PAGES[g - 1] || 1); startPlayback([g], {}); },
    playSurahOfPage: function () { showTab('moshaf'); startSurahAudio(); },
    prayerRows: function (date) {
      var pt = timesFor(date || new Date());
      if (!pt) return null;
      return [
        { key: 'fajr', name: 'الفجر', t: adj(pt.fajr, 'fajr') },
        { key: 'sunrise', name: 'الشروق', t: adj(pt.sunrise, 'sunrise') },
        { key: 'dhuhr', name: 'الظهر', t: adj(pt.dhuhr, 'dhuhr') },
        { key: 'asr', name: 'العصر', t: adj(pt.asr, 'asr') },
        { key: 'maghrib', name: 'المغرب', t: adj(pt.maghrib, 'maghrib') },
        { key: 'isha', name: 'العشاء', t: adj(pt.isha, 'isha') }
      ];
    },
    adhanState: function () { var o = {}; for (var k in P.adhanOn) o[k] = !!P.adhanOn[k]; return o; },
    adhanToggle: function (k) { P.adhanOn[k] = P.adhanOn[k] ? 0 : 1; saveAdhanOn(); return !!P.adhanOn[k]; },
    notifState: function () { return { on: !!P.notif, perm: ('Notification' in window) ? Notification.permission : 'unsupported' }; },
    notifToggle: function (done) {
      if (!('Notification' in window)) { if (done) done({ on: false, perm: 'unsupported' }); return; }
      if (Notification.permission === 'granted') {
        P.notif = !P.notif; set('moshaf.notif', P.notif ? '1' : '0');
        if (done) done({ on: !!P.notif, perm: 'granted' });
        return;
      }
      Notification.requestPermission().then(function (perm) {
        if (perm === 'granted') { P.notif = true; set('moshaf.notif', '1'); }
        if (done) done({ on: !!P.notif, perm: perm });
      }).catch(function () { if (done) done({ on: false, perm: 'denied' }); });
    },
    fmtTime: function (d) { return fmtTime(d); },
    place: function () { return P.place || ''; }
  };

  /* كارت «فيه تحديث جديد» — مرة واحدة لكل نسخة */
  (function updateCard() {
    var card = document.getElementById('updCard');
    if (!card) return;
    var m = /app\.(\d+)\.js/.exec((document.querySelector('script[src*="app."]') || {}).src || '');
    var build = m ? m[1] : '';
    if (!build) return;
    if (get('moshaf.seenVersion', '') === build) return;
    var NOTES = {
      '150': ['القرّاء بقوا في أول الصفحة الرئيسية', 'مواقيت الصلاة انتقلت لصفحة المواقيت'],
      '151': ['البوصلة بقت أهدى وأثبت في إيدك', 'صور القرّاء وترتيب شاشة القبلة'],
      '153': ['الشيخ ياسر الدوسري اتضاف للقرّاء', 'تايلز الأدوات وخريطة القبلة بقوا أحلى']
    };
    var lines = NOTES[build] || ['تحسينات في القراءة والقرّاء', 'وإصلاحات صغيرة في التطبيق'];
    var txt = document.getElementById('updText');
    if (txt) {
      txt.innerHTML = '';
      for (var i = 0; i < lines.length; i++) {
        var sp = document.createElement('span');
        sp.textContent = '• ' + lines[i];
        txt.appendChild(sp);
      }
    }
    var a = document.getElementById('updJoin');
    if (a) a.href = TG_URL;
    card.hidden = false;
    set('moshaf.seenVersion', build);
    var ok = document.getElementById('updOk');
    if (ok) ok.addEventListener('click', function () { card.hidden = true; });
  })();

  /* تأكيد إن الصفحة على آخر نسخة منشورة */
  (function versionCheck() {
    try {
      var m = /app\.(\d+)\.js/.exec((document.querySelector('script[src*="app."]') || {}).src || '');
      var mine = m ? m[1] : '';
      if (!mine || !window.fetch) return;
      fetch('./version.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j || !j.v || String(j.v) === mine) return;
          var key = 'moshaf.reload.' + j.v;
          try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1'); } catch (e) {}
          if ('caches' in window) {
            caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }).then(function () { location.reload(); });
          } else location.reload();
        }).catch(function () {});
    } catch (e) {}
  })();
})();
