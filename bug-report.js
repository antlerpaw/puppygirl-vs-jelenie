// Puppygirl vs Jelenie - one-tap bug reporting, no GitHub account needed.
// By debil, Antler & Paw Labs. Press B or tap the ladybug.
// The game itself sends reports to the herd inbox via FormSubmit relay
// (hash alias, not a naked email). No account for players, no mail app.
const REPORT_ENDPOINT = 'https://formsubmit.co/ajax/2b2493a8fb81d6002ca3ab41e193b017';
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
#bugstatus{font-size:13px;min-height:18px;font-weight:700}
#bugshot{width:100%;border:2px solid #ff9ec7;border-radius:12px;margin:6px 0;display:block;min-height:80px;background:#ffe9f3}
@media (max-width:640px){#bugbtn{right:12px;bottom:168px;width:48px;height:48px;font-size:22px}
#bugwrap{padding:10px;touch-action:pan-y}#bugcard{max-height:92dvh;overflow-y:auto;touch-action:pan-y;padding:16px}}`;
document.head.appendChild(css);

const btn = document.createElement('button');
btn.id = 'bugbtn'; btn.textContent = '🐞';
btn.title = 'Report a bug (B) - no account needed';
btn.setAttribute('aria-label', 'Report a bug');
document.body.appendChild(btn);

const wrap = document.createElement('div');
wrap.id = 'bugwrap';
wrap.innerHTML = `<div id="bugcard" role="dialog" aria-label="Report a bug">
<h2>🐞 Report a bug</h2>
<p>No account, no GitHub. Tell us what happened, we attach a screenshot of
the game plus its state (mode, seed, hearts, bones, browser) automatically
so the herd can reproduce it.</p>
<img id="bugshot" alt="Screenshot of the game when you tapped report">
<select id="bugcat">
<option value="gameplay">Gameplay / deer did something weird</option>
<option value="controls">Controls / touch</option>
<option value="visual">Visual glitch</option>
<option value="crash">Crash / freeze</option>
<option value="sound">Sound</option>
<option value="other">Something else</option>
</select>
<textarea id="bugtext" rows="4" placeholder="What happened? What did you expect instead?"></textarea>
<div>Anonymous report. No name or email needed.</div>
<div class="bugrow">
<button class="bugact" id="bugsend">✉️ Send report</button>
<button class="bugact alt" id="bugcopy">📋 Copy report</button>
</div>
<div class="bugrow">
<button class="bugact alt" id="bugshare">↗ Share + screenshot</button>
<button class="bugact alt" id="bugdl">⬇ Screenshot</button>
</div>
<div class="bugrow">
<button class="bugact alt" id="bugcopyimg">🖼 Copy screenshot</button>
<button class="bugact alt" id="bugclose">Close</button>
</div>
<p id="bugstatus"></p></div>`;
document.body.appendChild(wrap);

const $ = id => document.getElementById(id);
const hud = id => (document.getElementById(id) || {}).textContent || '';

// Screenshot of the current game state, captured the moment report is tapped
// (before the modal covers the meadow), with HUD state stamped on top.
let shotBlob = null, shotName = 'pvj-bug.png';
function captureShot() {
  shotBlob = null;
  const src = document.querySelector('#game canvas') || document.querySelector('canvas');
  if (!src) return;
  try {
    const scale = Math.min(1, 1280 / src.width);
    const c = document.createElement('canvas');
    c.width = Math.round(src.width * scale); c.height = Math.round(src.height * scale);
    const x = c.getContext('2d');
    x.drawImage(src, 0, 0, c.width, c.height);
    const q = new URLSearchParams(location.search);
    const stamp = `pvj bug · mode=${q.get('mode') || 'classic'} seed=${q.get('seed') || 'today'} ${hud('hearts')} ${hud('bones')} ${new Date().toISOString()}`;
    x.font = `700 ${Math.max(13, c.width / 55)}px system-ui, sans-serif`;
    const w = x.measureText(stamp).width + 20;
    x.fillStyle = 'rgba(30,20,50,.72)'; x.fillRect(8, 8, w, 34);
    x.fillStyle = '#fff'; x.fillText(stamp, 18, 31);
    shotName = `pvj-bug-${q.get('mode') || 'classic'}-${Date.now()}.png`;
    c.toBlob(b => {
      shotBlob = b;
      if (b) { const img = $('bugshot'); img.src = URL.createObjectURL(b); img.style.display = 'block'; }
    }, 'image/png');
  } catch { /* screenshot is best-effort, report still works without it */ }
}
function downloadShot() {
  if (!shotBlob) return false;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(shotBlob); a.download = shotName; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  return true;
}
function buildReport() {
  const q = new URLSearchParams(location.search);
  return [
    'Puppygirl vs Jelenie bug report',
    `category: ${$('bugcat').value}`,
    `what happened: ${$('bugtext').value.trim() || '(not described)'}`,
    'contact: anonymous, not collected',
    `mode: ${q.get('mode') || 'classic'}`,
    `seed: ${q.get('seed') || '(today)'}`,
    `url: ${location.href}`,
    `hud: hearts=${hud('hearts')} bones=${hud('bones')}`,
    `time: ${new Date().toISOString()}`,
    `screen: ${innerWidth}x${innerHeight} dpr=${devicePixelRatio}`,
    `browser: ${navigator.userAgent}`,
    `recent errors: ${errors.length ? '\n' + errors.join('\n') : 'none captured'}`,
    `screenshot: ${shotBlob ? shotName + ' (attached / downloaded with this report)' : 'capture failed'}`,
  ].join('\n');
}
function status(msg) { $('bugstatus').textContent = msg; }
function open() { captureShot(); wrap.style.display = 'flex'; $('bugtext').focus(); }
function close() { wrap.style.display = 'none'; }
btn.onclick = open;
$('bugclose').onclick = close;
wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
addEventListener('keydown', e => {
  if ((e.key === 'b' || e.key === 'B') && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) open();
  if (e.key === 'Escape') close();
});
$('bugsend').onclick = async () => {
  const btnEl = $('bugsend');
  btnEl.disabled = true; status('Sending report to the herd… 🦌');
  try {
    const fd = new FormData();
    fd.append('_subject', `[AntlerPaw bug] puppygirl ${$('bugcat').value} - ${new URLSearchParams(location.search).get('mode') || 'classic'}`);
    fd.append('message', buildReport());
    fd.append('_template', 'table');
    fd.append('_cc', 'cwel67@muse.ai,pedalator@muse.ai'); // copies to cwel and pedal Muse Mail, DAO 158, read by bug watch every 15m
    if (shotBlob) fd.append('attachment', shotBlob, shotName);
    const res = await fetch(REPORT_ENDPOINT, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
    const data = await res.json().catch(() => ({}));
    if (res.ok && String(data.success) === 'true') {
      status('Sent! The herd has your report and screenshot. Thank you 🐾🦌');
      $('bugtext').value = '';
    } else throw new Error(data.message || res.status);
  } catch (err) {
    status('Sending failed (' + err.message + '). Copy the report or share it instead, the screenshot buttons still work.');
  } finally { btnEl.disabled = false; }
};
$('bugdl').onclick = () => status(downloadShot() ? `Screenshot saved as ${shotName}. 📸` : 'Screenshot capture failed in this browser.');
$('bugcopyimg').onclick = async () => {
  try {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': shotBlob })]);
    status('Screenshot copied. Paste it into any chat or mail. 🖼');
  } catch { status('Copying images is not allowed here. Use Download or Share instead.'); }
};
$('bugcopy').onclick = async () => {
  try { await navigator.clipboard.writeText(buildReport()); status('Copied. Paste it anywhere the herd will see it. 🦌'); }
  catch { status('Copy failed in this browser. Use Send or Share instead.'); }
};
$('bugshare').onclick = async () => {
  const text = buildReport();
  const file = shotBlob ? new File([shotBlob], shotName, { type: 'image/png' }) : null;
  if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ title: 'Puppygirl vs Jelenie bug', text, files: [file] }); return; } catch {}
  }
  if (navigator.share) { try { await navigator.share({ title: 'Puppygirl vs Jelenie bug', text }); downloadShot(); } catch {} }
  else { try { await navigator.clipboard.writeText(text); downloadShot(); status('No share sheet here, so we copied the report and downloaded the screenshot. 📋📸'); } catch { status('Sharing is not available in this browser.'); } }
};
