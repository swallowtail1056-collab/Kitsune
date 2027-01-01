/* KitsuneChess 解説ページの多言語化（日本語・英語のほかの言語）
   翻訳は i18n/<ページ名>.json にあり、選ばれたときだけ読み込む。日本語・英語はページの中の文章をそのまま使う。 */
(function () {
  // アプリの中では、画面の下のバナー広告を出したまま、解説と「次へ」の箱を広告のすぐ上に上げる（広告がボタンに重ならないように）
  // 広告の番号は match.html の KC_BANNER_UNIT と同じ。変えるときは両方変える
  (function () {
    var UNIT = 'ca-app-pub-1034556404852942/4015831196';
    function plugin() {
      try {
        var C = window.Capacitor;
        if (!C || typeof C.isNativePlatform !== 'function' || !C.isNativePlatform() || !C.Plugins) return null;
        return C.Plugins.AdMob || null;
      } catch (e) { return null; }
    }
    function lift(h) {
      try { document.documentElement.style.setProperty('--kc-ad', (h > 0 ? h : 0) + 'px'); } catch (e) {}
    }
    try {
      var st = document.createElement('style');
      st.textContent = '.bottom-panel{bottom:var(--kc-ad,0px) !important;}.app-container{margin-bottom:var(--kc-ad,0px);}';
      document.head.appendChild(st);
    } catch (e) {}
    var A = plugin();
    function start() {
      if (!A) return;
      lift(0);
      // ホーム画面から残ってきた広告は高さが分からないので、いったん消して出しなおし、高さを受け取る
      try {
        var p = A.removeBanner ? A.removeBanner() : null;
        Promise.resolve(p).catch(function () {}).then(function () {
          return A.showBanner({ adId: UNIT, adSize: 'ADAPTIVE_BANNER', position: 'BOTTOM_CENTER', margin: 0, isTesting: false });
        }).catch(function () { lift(0); });
      } catch (e) { lift(0); }
    }
    if (A) {
      try {
        A.addListener('bannerAdSizeChanged', function (s) { lift((s && s.height) || 0); });
        A.addListener('bannerAdFailedToLoad', function () { lift(0); });
      } catch (e) {}
      start();
      window.addEventListener('pageshow', function (e) { if (e.persisted) start(); });
    }
  })();
  // 解説の文章を、ジーンの画像の下まで回りこませて広く使う（スクロールは文章の箱ごと）
  try {
    var cs = document.createElement('style');
    cs.textContent = '.commentary-row{display:block;max-height:11em;overflow-y:auto;margin-bottom:12px;}'
      + '.commentary-row::after{content:"";display:block;clear:both;}'
      + '.commentary-row .fox-avatar{float:left;margin:2px 12px 4px 0;}'
      + '.commentary-row .commentary-text{max-height:none;overflow:visible;margin:0;line-height:1.65;}'
      + 'html.kc-rtl .commentary-row .fox-avatar{float:right;margin:2px 0 4px 12px;}';
    document.head.appendChild(cs);
    document.addEventListener('DOMContentLoaded', function () {
      var row = document.querySelector('.commentary-row'), ct = document.getElementById('commentaryText');
      if (!row || !ct) return;
      // 手が変わったら先頭に戻す
      new MutationObserver(function () { row.scrollTop = 0; }).observe(ct, { childList: true });
      // 「もっと詳しく」を開いたら、その部分が見えるところまで動かす
      ct.addEventListener('toggle', function (e) {
        var d = e.target; if (!d || !d.open) return;
        row.scrollTop += d.getBoundingClientRect().top - row.getBoundingClientRect().top;
      }, true);
    });
  } catch (e) {}
  var PAGE = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
  // 翻訳があるページと言語
  var AVAIL = {
    sicilian: ['de', 'fr', 'es', 'pt', 'pl', 'it', 'ru', 'tr', 'id', 'ar'],
    queens_gambit: ['de', 'fr', 'es', 'pt', 'pl', 'it', 'ru', 'tr', 'id', 'ar'],
    ruy_lopez: ['de', 'fr', 'es', 'pt', 'pl', 'it', 'ru', 'tr', 'id', 'ar'],
    french: ['de', 'fr', 'es', 'pt', 'pl', 'it', 'ru', 'tr', 'id', 'ar'],
    caro_kann: ['de', 'fr', 'es', 'pt', 'pl', 'it', 'ru', 'tr', 'id', 'ar'],
    kings_indian: ['de', 'fr', 'es', 'pt', 'pl', 'it', 'ru', 'tr', 'id', 'ar'],
    italian: ['de', 'fr', 'es', 'pt', 'pl', 'it', 'ru', 'tr', 'id', 'ar'],
    english: ['de', 'fr', 'es', 'pt', 'pl', 'it', 'ru', 'tr', 'id', 'ar']
  };
  var NAMES = { ja: '日本語', en: 'English', de: 'Deutsch', fr: 'Français', es: 'Español', pt: 'Português', pl: 'Polski', it: 'Italiano', ru: 'Русский', tr: 'Türkçe', id: 'Bahasa Indonesia', ar: 'العربية' };
  var UI = {
    de: { back: '← Zurück zur Liste', home: '🏠 Start', prev: '← Zurück', next: 'Weiter →', more: '💡 Mehr erfahren', share: '🦊 Auf 𝕏 teilen', shareMsg: '🦊 Ich habe gerade {n} auf KitsuneChess gelernt! Dort wird Zug für Zug erklärt, warum jeder Zug gespielt wird.', cta: '⚔️ Probier es in einer echten Partie aus' },
    fr: { back: '← Retour à la liste', home: '🏠 Accueil', prev: '← Préc.', next: 'Suiv. →', more: '💡 En savoir plus', share: '🦊 Partager sur 𝕏', shareMsg: '🦊 Je viens d\u2019apprendre {n} sur KitsuneChess ! Chaque coup y est expliqué, pas à pas.', cta: '⚔️ Essaie-la dans une vraie partie' },
    es: { back: '← Volver a la lista', home: '🏠 Inicio', prev: '← Anterior', next: 'Siguiente →', more: '💡 ¿Quieres saber más?', share: '🦊 Compartir en 𝕏', shareMsg: '🦊 ¡Acabo de aprender {n} en KitsuneChess! Explica por qué se juega cada jugada, paso a paso.', cta: '⚔️ Pruébala en una partida real' },
    pt: { back: '← Voltar à lista', home: '🏠 Início', prev: '← Anterior', next: 'Próximo →', more: '💡 Quer saber mais?', share: '🦊 Compartilhar no 𝕏', shareMsg: '🦊 Acabei de aprender {n} no KitsuneChess! Ele explica por que cada lance é jogado, passo a passo.', cta: '⚔️ Experimente numa partida de verdade' },
    pl: { back: '← Powrót do listy', home: '🏠 Strona główna', prev: '← Wstecz', next: 'Dalej →', more: '💡 Chcesz wiedzieć więcej?', share: '🦊 Udostępnij na 𝕏', shareMsg: '🦊 Właśnie poznałem(-am) {n} na KitsuneChess! Każdy ruch jest tam wyjaśniony krok po kroku.', cta: '⚔️ Wypróbuj w prawdziwej partii' },
    it: { back: '← Torna all\u2019elenco', home: '🏠 Home', prev: '← Indietro', next: 'Avanti →', more: '💡 Vuoi saperne di più?', share: '🦊 Condividi su 𝕏', shareMsg: '🦊 Ho appena studiato {n} su KitsuneChess! Spiega mossa per mossa perché si gioca ogni mossa.', cta: '⚔️ Provala in una partita vera' },
    ru: { back: '← К списку', home: '🏠 Главная', prev: '← Назад', next: 'Далее →', more: '💡 Узнать больше', share: '🦊 Поделиться в 𝕏', shareMsg: '🦊 Я только что изучил(а) {n} на KitsuneChess! Там шаг за шагом объясняется, зачем делается каждый ход.', cta: '⚔️ Попробуй в настоящей партии' },
    tr: { back: '← Listeye dön', home: '🏠 Ana sayfa', prev: '← Geri', next: 'İleri →', more: '💡 Daha fazlasını öğren', share: '🦊 𝕏\u2019te paylaş', shareMsg: '🦊 KitsuneChess\u2019te {n} öğrendim! Her hamlenin neden oynandığını adım adım anlatıyor.', cta: '⚔️ Gerçek bir oyunda dene' },
    id: { back: '← Kembali ke daftar', home: '🏠 Beranda', prev: '← Sebelumnya', next: 'Berikutnya →', more: '💡 Ingin tahu lebih banyak?', share: '🦊 Bagikan di 𝕏', shareMsg: '🦊 Aku baru saja belajar {n} di KitsuneChess! Setiap langkah dijelaskan satu per satu.', cta: '⚔️ Coba di permainan sungguhan' },
    ar: { back: '→ العودة إلى القائمة', home: '🏠 الرئيسية', prev: '→ السابق', next: 'التالي ←', more: '💡 هل تريد معرفة المزيد؟', share: '🦊 شارك على 𝕏', shareMsg: '🦊 تعلّمت للتو {n} على KitsuneChess! يشرح الموقع سبب كل نقلة خطوة بخطوة.', cta: '⚔️ جرّبها في مباراة حقيقية' }
  };
  var langs = ['ja', 'en'].concat(AVAIL[PAGE] || []);
  if (langs.length <= 2) return; // まだ翻訳がないページは、今までどおり日本語⇔英語の切り替えだけ
  // アラビア語は文章だけ右から左に（盤は左右反転させない）
  try {
    var rs = document.createElement('style');
    rs.textContent = 'html.kc-rtl .opening-title, html.kc-rtl .opening-intro p, html.kc-rtl #commentaryText, html.kc-rtl #moveLabel { direction: rtl; unicode-bidi: plaintext; text-align: right; }';
    document.head.appendChild(rs);
  } catch (e) {}
  function rtl(l) { try { document.documentElement.classList.toggle('kc-rtl', l === 'ar'); } catch (e) {} }
  var data = null, extra = null;
  var origUpdate = window.updateLanguageDisplay, origRender = window.renderStep;
  if (typeof origUpdate !== 'function' || typeof origRender !== 'function') return;

  function store(l) { try { localStorage.setItem('kcUiLang', l); } catch (e) {} }
  function stored() { try { return localStorage.getItem('kcUiLang'); } catch (e) { return null; } }

  function load(cb) {
    if (data) return cb();
    fetch('i18n/' + PAGE + '.json').then(function (r) { return r.json(); }).then(function (j) {
      data = j;
      // 各手の文章を LESSON_STEPS に入れる（step.de, step.deMore, moveLabel.de）
      Object.keys(j).forEach(function (l) {
        (j[l].steps || []).forEach(function (s, i) {
          var st = LESSON_STEPS[i]; if (!st) return;
          st[l] = s.t; if (s.m) st[l + 'More'] = s.m;
          if (s.l) { st.moveLabel = st.moveLabel || {}; st.moveLabel[l] = s.l; }
        });
      });
      cb();
    }).catch(function () { cb(true); });
  }

  // 日本語・英語にない文章（題名・はじめの説明）を、言語ごとの要素として作る
  function ensureEls(l) {
    if (document.querySelector('.lang-element-' + l)) return;
    var d = data && data[l]; if (!d) return;
    var h = document.querySelector('h1.opening-title.lang-element-en');
    if (h) { var h2 = h.cloneNode(false); h2.className = 'opening-title lang-element-x lang-element-' + l; h2.textContent = d.title; h.parentNode.insertBefore(h2, h.nextSibling); }
    var p = document.querySelector('.opening-intro p.lang-element-en');
    if (p && d.intro) { var p2 = p.cloneNode(false); p2.className = 'lang-element-x lang-element-' + l; p2.innerHTML = d.intro; p.parentNode.insertBefore(p2, p.nextSibling); }
    var u = UI[l];
    document.querySelectorAll('nav .back-link.lang-element-en').forEach(function (a) {
      var a2 = a.cloneNode(false); a2.className = 'back-link lang-element-x lang-element-' + l;
      a2.textContent = a.getAttribute('href').indexOf('index') === 0 ? u.home : u.back; a.parentNode.insertBefore(a2, a.nextSibling);
    });
  }

  window.updateLanguageDisplay = function (lang) {
    if (lang !== 'ja' && lang !== 'en' && (langs.indexOf(lang) === -1 || !UI[lang])) lang = 'en';
    if (lang === 'ja' || lang === 'en') {
      extra = null;
      document.querySelectorAll('.lang-element-x').forEach(function (el) { el.style.display = 'none'; });
      document.documentElement.lang = lang; rtl(lang);
      origUpdate(lang); setBtn(); return;
    }
    load(function (err) {
      if (err || !data || !data[lang]) { extra = null; origUpdate('en'); setBtn(); return; }
      ensureEls(lang);
      origUpdate('en'); // 盤・ボタンなどは英語の状態にしてから、その言語に置きかえる
      extra = lang; currentLang = lang;
      document.documentElement.lang = lang; rtl(lang);
      document.querySelectorAll('.lang-element-ja, .lang-element-en, .lang-element-x').forEach(function (el) { el.style.display = 'none'; });
      document.querySelectorAll('.lang-element-' + lang).forEach(function (el) { el.style.display = 'block'; });
      document.querySelectorAll('nav .back-link.lang-element-' + lang).forEach(function (el) { el.style.display = 'inline'; });
      document.getElementById('btnPrev').textContent = UI[lang].prev;
      document.getElementById('btnNext').textContent = UI[lang].next;
      window.renderStep(); setBtn();
    });
  };
  window.renderStep = function () {
    origRender();
    if (!extra) return;
    var u = UI[extra];
    var sm = document.querySelector('#commentaryText details.more-detail summary'); if (sm) sm.textContent = u.more;
    var sb = document.getElementById('shareXBtn');
    if (sb && document.getElementById('shareRow').style.display !== 'none') {
      var n = (data[extra] && data[extra].title) || '';
      sb.textContent = u.share;
      sb.onclick = function () { shareOnX(u.shareMsg.replace('{n}', n)); };
      var ml = document.getElementById('matchCtaLink'); if (ml) ml.textContent = u.cta;
    }
  };

  // 🌐 言語ボタン：日本語 ⇔ English の切り替えから、言語を選ぶメニューにする
  var btn = null, menu = null;
  function cur() { return extra || currentLang; }
  function setBtn() { if (btn) btn.textContent = '🌐 ' + NAMES[cur()] + (langs.length > 2 ? ' ▾' : ''); }
  function setupBtn() {
  btn = document.getElementById('langToggle');
  if (btn && langs.length > 2) {
    var nb = btn.cloneNode(true); btn.parentNode.replaceChild(nb, btn); btn = nb; // ページ側の切り替え（日本語⇔英語）を外す
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (menu) { menu.remove(); menu = null; return; }
      menu = document.createElement('div');
      menu.style.cssText = 'position:absolute;right:8px;top:100%;z-index:9999;background:#fffaf0;color:#3b2a1a;border:2px solid var(--brown,#7a4a1e);border-radius:10px;padding:4px;box-shadow:0 4px 12px rgba(0,0,0,.2);min-width:150px;';
      langs.forEach(function (l) {
        var b = document.createElement('button');
        b.textContent = (l === cur() ? '✓ ' : '') + NAMES[l];
        b.style.cssText = 'display:block;width:100%;text-align:left;background:none;border:none;padding:8px 10px;font-size:0.95rem;cursor:pointer;color:inherit;font-family:inherit;';
        b.onclick = function () { menu.remove(); menu = null; store(l); window.updateLanguageDisplay(l); };
        menu.appendChild(b);
      });
      var host = btn.parentNode; if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
      host.appendChild(menu);
    });
    document.addEventListener('click', function () { if (menu) { menu.remove(); menu = null; } });
  }
  }

  // 最初の言語：URL の ?lang=〇〇 → 前に選んだ言語（対局ページと共通）→ ブラウザの言語
  document.addEventListener('DOMContentLoaded', function () {
    setupBtn(); // ページ側が言語ボタンに付けた切り替えのあとで、ボタンを置きかえる
    var q = new URLSearchParams(location.search).get('lang');
    var st = stored(), nav = (navigator.language || '').slice(0, 2);
    var pick = null;
    if (q && langs.indexOf(q) !== -1 && q !== 'en') pick = q;
    else if (st && langs.indexOf(st) > 1) pick = st;
    else if ((!q || q === 'en') && !st && langs.indexOf(nav) > 1) pick = nav; // 一覧の英語リンク（?lang=en）から来たドイツ語などの人にも、その言語で見せる
    if (pick && pick !== 'ja' && pick !== 'en') window.updateLanguageDisplay(pick);
    else setBtn();
  });
})();
