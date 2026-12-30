/* 罠の解説ページなど：解説の文章を、ジーンの画像の下まで回りこませる（オープニング解説ページは lesson-i18n.js が同じことをする） */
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
})();
