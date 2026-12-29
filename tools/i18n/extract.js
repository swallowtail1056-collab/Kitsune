// 使い方: node tools/i18n/extract.js <ページ名>
// ページの英語の文章（題名・はじめの説明・各手の解説・補足・手のラベル）を JSON で表示する。翻訳の元にする。
const fs = require('fs'), path = require('path');
const page = process.argv[2];
const s = fs.readFileSync(path.join(__dirname, '..', '..', page + '.html'), 'utf8');
const i = s.indexOf('const LESSON_STEPS = ['), j = s.indexOf('\n];', i) + 3;
const LESSON_STEPS = eval(s.slice(i + 'const LESSON_STEPS = '.length, j - 1));
const title = (s.match(/<h1 class="opening-title lang-element-en">([^<]*)<\/h1>/) || [])[1];
const intro = (s.match(/<div class="opening-intro">[\s\S]*?<p class="lang-element-en">([\s\S]*?)<\/p>/) || [])[1];
const out = { title, intro, steps: LESSON_STEPS.map(x => ({ l: (x.moveLabel || {}).en || '', t: x.en, m: x.enMore || undefined })) };
console.log(JSON.stringify(out, null, 1));
