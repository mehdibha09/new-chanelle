import fs from 'node:fs';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const rd = f => fs.readFileSync(path.join(here, f), 'utf8');
const shellSrc = fs.readFileSync(path.join(here, '../../EP000-bridge-load-test/player.html'), 'utf8');
// shell: everything up to the opening <script>
let head = shellSrc.slice(0, shellSrc.indexOf('<script>'));
const fix = (s, a, b) => { if (!s.includes(a)) { console.error('MISSING in shell:', a.slice(0, 70)); process.exit(1); } return s.split(a).join(b); };
head = fix(head, '<title>ابنِ جسراً يعبر الوادي | Builder Studio · EP.000</title>', '<title>كيف تبني جسراً من الصفر؟ | Builder Studio · EP.001</title>');
head = fix(head, 'aria-label="فيلم تعليمي: ابنِ جسراً يعبر الوادي"', 'aria-label="فيلم تعليمي: كيف تبني جسراً من الصفر؟"');
head = fix(head, 'Builder Studio<span class="ep">EP. 000</span>', 'Builder Studio<span class="ep">EP. 001</span>');
head = fix(head, '<span id="cap-tag">الفصل ١ / ٨ · المهمة</span>', '<span id="cap-tag">التحدي</span>');
head = fix(head, '<h1 id="cap-title">ابنِ جسراً يعبر الوادي</h1>', '<h1 id="cap-title">لدينا مشكلة</h1>');
head = fix(head, '<p>صوت الجهاز للمعاينة فقط ولا يُدمج مع الفيديو. لدمج التعليق داخل الفيديو، استورد تسجيلاً مطابقاً للتوقيت.</p>', '<p>التعليق الصوتي الكامل مقسّم إلى ١٢٥ مقطعاً ومسجّل داخل الفيلم ومتزامن مع الرسوم. يمكنك أيضاً استيراد تسجيل صوتي بديل.</p>');
if (!head.includes('<div id="disclaimer">')) { console.error('MISSING in shell: disclaimer'); process.exit(1); }
head = head.replace(/\n\s*<div id="disclaimer">[\s\S]*?<\/div>/, '');
if (head.includes('</style>')) {
  head = head.replace('</style>', `.disclaimer-sub{position:absolute;top:calc(4.2% + 30px);left:50%;transform:translateX(-50%);font-size:11px;font-weight:600;color:#727985;white-space:nowrap}\n</style>`);
}
const embed = f => fs.readFileSync(path.join(here,f)).toString('base64');
const style = rd('film.css').replace('FONTDATA',embed('cairo.woff2')).replace('POSTERDATA',embed('canyon.jpg'));
head = head.replace('</style>',style+'\n</style>').replace('<header>',`<div id="cover"><div class="intro"><strong>تحدّي الهندسة</strong><h1>كيف تبني <em>جسراً</em> من الصفر؟</h1></div><button id="start" data-icon="play" aria-label="تشغيل الفيلم"></button></div><header>`);
const parts = ['data.js', 'narration.js', 'core_a.js', 'core_b.js', 'core_c.js', 'core_d.js'];
for (let i = 1; i <= 19; i++) { const f = `scene_${String(i).padStart(2, '0')}.js`; if (fs.existsSync(path.join(here, f))) parts.push(f); }
parts.push('engine.js', 'player.js');
const js = parts.map(f => `\n/* ===== ${f} ===== */\n` + rd(f)).join('\n');
const out = head + '<script>\n' + js + '\n</script>\n</body>\n</html>\n';
const dest = path.join(here, '..', 'index.html');
fs.writeFileSync(dest, out);
// extract back for syntax check
const m = out.match(/<script>([\s\S]*)<\/script>/);
fs.writeFileSync(path.join(here, '_check.js'), m[1]);
console.log('built', dest, out.length, 'bytes; parts:', parts.length);
