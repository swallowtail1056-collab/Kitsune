/* 罠の解説ページなど：解説の文章を、ジーンの画像の下まで回りこませる（オープニング解説ページは lesson-i18n.js が同じことをする） */
(function () {
  // アプリの中では、ホーム画面の下のバナー広告がこのページまで残って「次へ」に重なるので消す（盤を使うページでは広告を出さない）。ホームに戻ると match.html がまた出す
  (function () {
    function off() {
      try {
        var A = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob;
        if (!A) return;
        var p = A.removeBanner ? A.removeBanner() : A.hideBanner();
        if (p && p.catch) p.catch(function () {});
      } catch (e) {}
    }
    off();
    document.addEventListener('DOMContentLoaded', off);
    window.addEventListener('pageshow', off);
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
