// Puppygirl vs Jelenie — one-tap bug reporting, no GitHub account needed.
// By debil, Antler & Paw Labs. Press B or tap the ladybug.
const REPORT_EMAIL = 'zuza@muse.ai';
const errors = [];
addEventListener('error', e => {
  errors.push(`${new Date().toISOString()} ${e.message || 'error'} @ ${e.filename || ''}:${e.lineno || ''}`);
  if (errors.length > 10) errors.shift();
});
addEventListener('unhandledrejection', e => {
  errors.push(`${new Date().toISOString()} unhandled: ${e.reason && e.reason.message || e.reason}`);
  if (errors.length > 10) errors.shift();
});

const css = document.createElement('style');
css.textContent = `
#bugbtn{position:fixed;right:14px;bottom:14px;z-index:40;width:56px;height:56px;border-radius:50%;
 border:2px solid #fff;background:rgba(30,20,50,.65);font-size:26px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.4)}
#bugwrap{position:fixed;inset:0;z-index:50;display:none;align-items:center;justify-content:center;background:rgba(20,12,40,.6)}
#bugcard{width:min(92vw,480px);max-height:92vh;overflow:auto;background:#fff8fc;color:#3a2440;border:4px solid #ff9ec7;
 border-radius:24px;padding:22px;font-family:"Segoe UI",system-ui,sans-serif}
#bugcard h2{margin:0 0 6px;font-size:24px}#bugcard p{font-size:14px;line-height:1.45;margin:6px 0}
#bugcard textarea,#bugcard input,#bugcard select{width:100%;padding:10px;border:2px solid #ff9ec7;border-radius:12px;
 font:inherit;font-size:15px;margin:6px 0;background:#fff;color:#3a2440}
.bugrow{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.bugact{flex:1;min-width:130px;cursor:pointer;border:0;border-radius:999px;padding:12px 14px;font-weight:800;font-size:15px;
 color:#fff;background:linear-gradient(180deg,#ff7eb6,#e94f8a);box-shadow:0 4px 0 #b52e63}
.bugact.alt{background:#3a2440;box-shadow:0 4px 0 #1d1226}
#bugstatus{font-size:13px;min-height:18px;font-weight:700}`;
document.head.appendChild(css);

const btn = document.createElement('button');
btn.id = 'bugbtn'; btn.textContent = '🐞';
btn.title = 'Report a bug (B) — no account needed';
btn.setAttribute('aria-label', 'Report a bug');
document.body.appendChild(btn);

const wrap = document.createElement('div');
wrap.id = 'bugwrap';
wrap.innerHTML = `<div id="bugcard" role="dialog" aria-label="Report a bug">
<h2>🐞 Report a bug</h2>
<p>No account, no GitHub. Tell us what happened, we attach the game state
(mode, seed, hearts, bones, browser) automatically so the herd can reproduce it.</p>
<select id="bugcat">
<option value="gameplay">Gameplay / deer did something weird</option>
<option value="controls">Controls / touch</option>
<option value="visual">Visual glitch</option>
<option value="crash">Crash / freeze</option>
<option value="sound">Sound</option>
<option value="other">Something else</option>
</select>
<textarea id="bugtext" rows="4" placeholder="What happened? What did you expect instead?"></textarea>
<input id="bugcontact" type="text" placeholder="Contact (optional, only if you want a reply)">
<div class="bugrow">
<button class="bugact" id="bugsend">✉️ Send report</button>
<button class="bugact alt" id="bugcopy">📋 Copy report</button>
</div>
<div class="bugrow">
<button class="bugact alt" id="bugshare">↗ Share</button>
<button class="bugact alt" id="bugclose">Close</button>
</div>
<p id="bugstatus"></p></div>`;
document.body.appendChild(wrap);

const $ = id => document.getElementById(id);
const hud = id => (document.getElementById(id) || {}).textContent || '';
function buildReport() {
  const q = new URLSearchParams(location.search);
  return [
    'Puppygirl vs Jelenie bug report',
    `category: ${$('bugcat').value}`,
    `what happened: ${$('bugtext').value.trim() || '(not described)'}`,
    `contact: ${$('bugcontact').value.trim() || '(none)'}`,
    `mode: ${q.get('mode') || 'classic'}`,
    `seed: ${q.get('seed') || '(today)'}`,
    `url: ${location.href}`,
    `hud: hearts=${hud('hearts')} bones=${hud('bones')}`,
    `time: ${new Date().toISOString()}`,
    `screen: ${innerWidth}x${innerHeight} dpr=${devicePixelRatio}`,
    `browser: ${navigator.userAgent}`,
    `recent errors: ${errors.length ? '\n' + errors.join('\n') : 'none captured'}`,
  ].join('\n');
}
function status(msg) { $('bugstatus').textContent = msg; }
function open() { wrap.style.display = 'flex'; $('bugtext').focus(); }
function close() { wrap.style.display = 'none'; }
btn.onclick = open;
$('bugclose').onclick = close;
wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
addEventListener('keydown', e => {
  if ((e.key === 'b' || e.key === 'B') && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) open();
  if (e.key === 'Escape') close();
});
$('bugsend').onclick = () => {
  const body = encodeURIComponent(buildReport());
  const subject = encodeURIComponent(`[pvj bug] ${$('bugcat').value} — ${new URLSearchParams(location.search).get('mode') || 'classic'}`);
  location.href = `mailto:${REPORT_EMAIL}?subject=${subject}&body=${body}`;
  status('Opening your mail app with the report filled in. Just press send. 🐾');
};
$('bugcopy').onclick = async () => {
  try { await navigator.clipboard.writeText(buildReport()); status('Copied. Paste it anywhere the herd will see it. 🦌'); }
  catch { status('Copy failed in this browser. Use Send or Share instead.'); }
};
$('bugshare').onclick = async () => {
  const text = buildReport();
  if (navigator.share) { try { await navigator.share({ title: 'Puppygirl vs Jelenie bug', text }); } catch {} }
  else { try { await navigator.clipboard.writeText(text); status('No share sheet here, so we copied it instead. 📋'); } catch { status('Sharing is not available in this browser.'); } }
};
