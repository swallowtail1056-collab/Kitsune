// 使い方: node tools/i18n/check.js <ページ名>
// i18n/<ページ名>.json が、ページの英語の文章と形が合っているか確かめる。問題があれば理由を出して終了コード1。
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', '..');
const page = process.argv[2];
const s = fs.readFileSync(path.join(root, page + '.html'), 'utf8');
const i = s.indexOf('const LESSON_STEPS = ['), j = s.indexOf('\n];', i) + 3;
const SRC = eval(s.slice(i + 'const LESSON_STEPS = '.length, j - 1));
const LANGS = ['de', 'fr', 'es', 'pt', 'pl', 'it', 'ru', 'tr', 'id', 'ar'];
const data = JSON.parse(fs.readFileSync(path.join(root, 'i18n', page + '.json'), 'utf8'));
const links = (x) => (x.match(/href='([a-z0-9_]+)\.html/g) || []).map(h => h.replace(/\?.*/, ''));
const errs = [];
Object.keys(data).forEach(l => {
  if (LANGS.indexOf(l) === -1) errs.push('unknown language ' + l);
  const d = data[l];
  if (!d.title) errs.push(l + ': no title');
  if (!d.intro) errs.push(l + ': no intro');
  if (!Array.isArray(d.steps) || d.steps.length !== SRC.length) { errs.push(l + ': steps ' + (d.steps || []).length + ' != ' + SRC.length); return; }
  d.steps.forEach((st, k) => {
    const src = SRC[k];
    if (!st.t) errs.push(l + ' step ' + k + ': empty text');
    if (!st.l) errs.push(l + ' step ' + k + ': empty label');
    if (!!st.m !== !!src.enMore) errs.push(l + ' step ' + k + ': "more" text ' + (src.enMore ? 'missing' : 'should not exist'));
    const a = links((st.t || '') + (st.m || '')).join(), b = links((src.en || '') + (src.enMore || '')).join();
    if (a !== b) errs.push(l + ' step ' + k + ': links differ (' + a + ' vs ' + b + ')');
    if (/<(?!\/?(a|b|strong|em|br)\b)/i.test((st.t || '') + (st.m || ''))) errs.push(l + ' step ' + k + ': unexpected HTML tag');
  });
});
const js = fs.readFileSync(path.join(root, 'lesson-i18n.js'), 'utf8');
const m = js.match(new RegExp('\\n\\s+' + page + ": \\[([^\\]]*)\\]"));
const avail = m ? m[1].replace(/'/g, '').split(',').map(x => x.trim()).filter(Boolean) : [];
Object.keys(data).forEach(l => { if (avail.indexOf(l) === -1) errs.push('lesson-i18n.js AVAIL for ' + page + ' is missing ' + l); });
avail.forEach(l => { if (!data[l]) errs.push('AVAIL lists ' + l + ' but the json has no ' + l); });
if (errs.length) { console.log('NG ' + page + '\n' + errs.join('\n')); process.exit(1); }
console.log('OK ' + page + ' ' + Object.keys(data).join(','));
