// KitsuneChess 盤面カラーテーマ(全ページ共通)
// match.html の設定パネルで選んだ色を、サイト内のどのページでも自動的に反映する。
(function () {
  var css = [
    ':root, [data-board-theme="brown"] { --sq-light:#d4b87a; --sq-dark:#7a5230; --board-light:#d4b87a; --board-dark:#7a5230; }',
    '[data-board-theme="green"] { --sq-light:#eeeed2; --sq-dark:#769656; --board-light:#eeeed2; --board-dark:#769656; }',
    '[data-board-theme="blue"] { --sq-light:#dee3e6; --sq-dark:#4b7399; --board-light:#dee3e6; --board-dark:#4b7399; }',
    '[data-board-theme="purple"] { --sq-light:#e8e0f0; --sq-dark:#7a5c99; --board-light:#e8e0f0; --board-dark:#7a5c99; }',
    // 盤面を長押し・タップしても文字選択や「コピー」メニューが出ないようにする
    '.board-wrap, .board-wrap * { -webkit-user-select:none; user-select:none; -webkit-touch-callout:none; -webkit-tap-highlight-color:transparent; }'
  ].join('\n');
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var theme = localStorage.getItem('boardTheme') || 'brown';
  document.documentElement.setAttribute('data-board-theme', theme);
})();

// ふりがなボタン（furigana.js）も全ページで読み込む
(function () {
  if (window.kcFuriganaLoaded || document.querySelector('script[src*="furigana.js"]')) return;
  var cs = document.currentScript, s = document.createElement('script');
  s.src = (cs && cs.src ? cs.src.replace(/board-theme\.js.*$/, '') : '') + 'furigana.js';
  s.defer = true;
  (document.head || document.documentElement).appendChild(s);
})();
