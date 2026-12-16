/* 1. Чёрно-красная Матрица на фоне */
const mCvs = document.getElementById('matrix');
const mCtx = mCvs.getContext('2d');
const chars = '01KIAH1000-7ZXC';
let cols, drops;

function initMatrix() {
  mCvs.width = window.innerWidth;
  mCvs.height = window.innerHeight;
  cols = Math.floor(mCvs.width / 20);
  drops = Array(cols).fill(1);
}
window.addEventListener('resize', initMatrix);
initMatrix();

setInterval(() => {
  mCtx.fillStyle = 'rgba(4, 4, 6, 0.16)';
  mCtx.fillRect(0, 0, mCvs.width, mCvs.height);
  mCtx.font = '14px JetBrains Mono, monospace';
  for (let i = 0; i < drops.length; i++) {
    const ch = chars[Math.floor(Math.random() * chars.length)];
    mCtx.fillStyle = Math.random() > 0.85 ? '#ff1e1e' : 'rgba(255, 255, 255, 0.15)';
    mCtx.fillText(ch, i * 20, drops[i] * 20);
    if (drops[i] * 20 > mCvs.height && Math.random() > 0.975) drops[i] = 0;
    drops[i]++;
  }
}, 45);

/* 2. Навигация вкладок и копирование ID */
function openTab(id, btn) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + id).classList.add('active');
  btn.classList.add('active');
}

function copyId(btn) {
  navigator.clipboard.writeText(btn.dataset.id);
  const old = btn.textContent;
  btn.textContent = 'COPIED // #kiah';
  setTimeout(() => (btn.textContent = old), 1500);
}

/* 3. Замедленная 3D-рамка Steam с двусторонним потоком крови */
document.querySelectorAll('.blood-fx').forEach((cvs, idx) => {
  const ctx = cvs.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = cvs.getBoundingClientRect();
  cvs.width = rect.width * dpr;
  cvs.height = rect.height * dpr;
  ctx.scale(dpr, dpr);

  const w = rect.width, h = rect.height;
  const pad = w > 140 ? 20 : 11;
  const rx = pad, ry = pad, rw = w - pad * 2, rh = h - pad * 2;
  const bloodDrips = [];
  let t = idx * 0.28;

  function getPoint(p, dir) {
    const halfPerim = rw + rh;
    let d = p * halfPerim;
    const cx = rx + rw / 2;
    if (d < rw / 2) return { x: cx + dir * d, y: ry };
    d -= rw / 2;
    if (d < rh) return { x: dir > 0 ? rx + rw : rx, y: ry + d };
    d -= rh;
    return { x: (dir > 0 ? rx + rw : rx) - dir * d, y: ry + rh };
  }

  function renderFrame() {
    ctx.clearRect(0, 0, w, h);
    t += 0.0045;
    const cycle = t % 1;
    const flow = Math.min(cycle / 0.65, 1);
    const easeFlow = 1 - Math.pow(1 - flow, 2.1);
    const alpha = cycle < 0.12 ? cycle / 0.12 : cycle > 0.68 ? Math.max(0, 1 - (cycle - 0.68) / 0.26) : 1;

    if (alpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.lineCap = 'round';
      [-1, 1].forEach(dir => {
        const steps = 40;
        const maxSteps = Math.floor(steps * easeFlow);
        for (let i = 0; i < maxSteps; i++) {
          const p1 = i / steps, p2 = (i + 1.3) / steps;
          const pt1 = getPoint(p1, dir), pt2 = getPoint(p2, dir);
          const headFactor = 1 - Math.abs(p1 - easeFlow * 0.85);
          const thick = (w > 140 ? 6 : 3.5) * Math.max(0.25, headFactor);

          ctx.beginPath(); ctx.moveTo(pt1.x, pt1.y); ctx.lineTo(pt2.x, pt2.y);
          ctx.strokeStyle = '#4a0000'; ctx.lineWidth = thick + 2.2; ctx.stroke();

          ctx.beginPath(); ctx.moveTo(pt1.x, pt1.y); ctx.lineTo(pt2.x, pt2.y);
          ctx.strokeStyle = '#e60909'; ctx.lineWidth = thick; ctx.stroke();

          ctx.beginPath(); ctx.moveTo(pt1.x, pt1.y - 0.7); ctx.lineTo(pt2.x, pt2.y - 0.7);
          ctx.strokeStyle = 'rgba(255, 170, 170, 0.68)'; ctx.lineWidth = thick * 0.3; ctx.stroke();
        }
      });

      if (cycle > 0.60 && cycle < 0.65 && Math.random() > 0.65) {
        bloodDrips.push({
          x: rx + rw / 2 + (Math.random() - 0.5) * 12,
          y: ry + rh, vy: 0.45 + Math.random() * 0.45,
          size: w > 140 ? 3 : 1.8, life: 1
        });
      }
      ctx.restore();
    }

    for (let i = bloodDrips.length - 1; i >= 0; i--) {
      const d = bloodDrips[i];
      d.y += d.vy; d.vy += 0.03; d.life -= 0.02;
      if (d.life <= 0) { bloodDrips.splice(i, 1); continue; }
      ctx.save(); ctx.globalAlpha = d.life; ctx.fillStyle = '#b30000';
      ctx.beginPath(); ctx.ellipse(d.x, d.y, d.size * 0.75, d.size * 1.35, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(renderFrame);
  }
  renderFrame();
});
/* 4. Оригинальный VOID DODGE + Онлайн-база Supabase (Чат и Рекорды) */
const SB_URL = 'https://hkaotykchoxztktyshcg.supabase.co';
const SB_KEY = 'sb_publishable_dDOvUwNAFUhE0vzmM7deew_daVpP11h';


const cv = document.getElementById('cv'), cx = cv.getContext('2d');
let run = 0, t0 = 0, score = 0, best = +(localStorage.getItem('d2_dodge') || 0);
document.getElementById('bs').innerText = best;
let nick = localStorage.getItem('d2_nick') || '';

if (nick) document.getElementById('pname').value = nick;

function regUser(e) {
  e.preventDefault();
  const v = document.getElementById('reg-inp').value.trim();
  if (!v) return;
  nick = v; localStorage.setItem('d2_nick', nick);
  document.getElementById('pname').value = nick;
  document.getElementById('reg-ov').classList.remove('active');
  loadData();
}

function saveNick() {
  const v = document.getElementById('pname').value.trim();
  if (v) { nick = v; localStorage.setItem('d2_nick', nick); loadData(); }
}
function getNick() { return nick || 'Player'; }
const hdr = () => ({ 'apikey': SB_KEY, 'Content-Type': 'application/json' });

async function pushScore(sc, sec) {
  try {
    const n = getNick();
    const r = await fetch(`${SB_URL}/rest/v1/scores?name=eq.${encodeURIComponent(n)}`, { headers: hdr() });
    const old = await r.json();
    if (!old.length || sc > old[0].score) {
      if (old.length) await fetch(`${SB_URL}/rest/v1/scores?name=eq.${encodeURIComponent(n)}`, { method: 'DELETE', headers: hdr() });
      await fetch(`${SB_URL}/rest/v1/scores`, {
        method: 'POST', headers: hdr(),
        body: JSON.stringify({ name: n, score: sc, time: sec.toFixed(1) })
      });
    }
    loadData();
  } catch (e) {}
}

let godMode = false;

function toggleGod(state) {
  godMode = state;
  const bar = document.getElementById('godBar');
  if (bar) bar.style.display = godMode ? 'flex' : 'none';
  if (typeof playClick === 'function') playClick(godMode ? 'open' : 'close');
}

async function setGodRecord() {
  const val = parseInt(document.getElementById('godScoreInp').value, 10);
  if (isNaN(val) || val < 0) return;
  const fakeTime = val / 10;
  best = Math.max(best, val);
  localStorage.setItem('d2_dodge', best);
  document.getElementById('bs').innerText = best;
  await pushScore(val, fakeTime);
  document.getElementById('godScoreInp').value = '';
  if (typeof playClick === 'function') playClick('open');
}
async function clearTop() {
  if (!confirm('Точно снести все рекорды из таблицы лидеров?')) return;
  try {
    await fetch(`${SB_URL}/rest/v1/scores?name=neq.___empty___`, {
      method: 'DELETE',
      headers: hdr()
    });
    localStorage.removeItem('d2_dodge');
    best = 0;
    document.getElementById('bs').innerText = '0';
    loadData();
    if (typeof playClick === 'function') playClick('close');
  } catch (e) {}
}

async function clearChat() {
  if (!confirm('Точно очистить всю историю чата гильдии?')) return;
  try {
    await fetch(`${SB_URL}/rest/v1/chat?id=gt.0`, {
      method: 'DELETE',
      headers: hdr()
    });
    document.getElementById('cbox').innerHTML = '';
    loadData();
    if (typeof playClick === 'function') playClick('close');
  } catch (e) {}
}

async function sendMsg(e) {
  e.preventDefault();
  const inp = document.getElementById('cinp'), txt = inp.value.trim();
  if (!txt) return;

  // Секретный код в чат (не палится в базе!)
  if (txt.toLowerCase() === '/god 1000-7') {
    inp.value = '';
    toggleGod(true);
    return;
  }

  if (!nick) { document.getElementById('reg-ov').classList.add('active'); return; }
  inp.value = '';
  const tm = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  try {
    await fetch(`${SB_URL}/rest/v1/chat`, {
      method: 'POST', headers: hdr(),
      body: JSON.stringify({ name: getNick(), text: txt, time: tm })
    });
    loadData();
  } catch (e) {}
}


async function loadData() {
  const lb = document.getElementById('lb');
  try {
    const [sr, cr] = await Promise.all([
      fetch(`${SB_URL}/rest/v1/scores?select=*&order=score.desc&limit=10`, { headers: hdr() }),
      fetch(`${SB_URL}/rest/v1/chat?select=*&order=id.desc&limit=30`, { headers: hdr() })
    ]);
    if (!sr.ok) return;
    const sd = await sr.json(), cd = await cr.json();
    if (sd && sd.length) {
      lb.innerHTML = sd.map((u, i) => `<li class="lb-item ${i === 0 ? 'top1' : ''}"><span>#${i + 1} ${u.name}</span><span>${u.score} (${u.time}с)</span></li>`).join('');
    } else lb.innerHTML = '<li class="lb-item">Пока нет рекордов — стань первым!</li>';

    const cb = document.getElementById('cbox');
    if (cd && cd.length) {
      const atBot = cb.scrollTop + cb.clientHeight >= cb.scrollHeight - 20;
      cb.innerHTML = cd.reverse().map(m => `<div class="msg"><b>${m.name}:</b> ${m.text.replace(/</g, '&lt;')}<i>${m.time || ''}</i></div>`).join('');
      if (atBot) cb.scrollTop = cb.scrollHeight;
    }
  } catch (e) {}
}
loadData(); setInterval(loadData, 3500);

let p = { x: 360, y: 220, r: 14, cd: 0 }, tx = 360, ty = 220, keys = {}, hooks = [], suns = [], runes = [], raf = 0, last = 0, waitMove = 0;
function beginActive() { if (waitMove) { waitMove = 0; t0 = performance.now(); last = t0; } }

window.addEventListener('keydown', e => {
  if (document.activeElement.tagName === 'INPUT') return;
  if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
    keys[e.code] = 1; if (run && waitMove) beginActive();
  }
  if (e.code === 'Space' && document.getElementById('tab-game').classList.contains('active')) {
    e.preventDefault(); if (run && !waitMove) doBlink();
  }
});
window.addEventListener('keyup', e => (keys[e.code] = 0));

const setPos = e => {
  const r = cv.getBoundingClientRect(), pt = e.touches ? e.touches[0] : e;
  tx = (pt.clientX - r.left) * (720 / r.width); ty = (pt.clientY - r.top) * (440 / r.height);
  if (run && waitMove) beginActive();
};
cv.onmousedown = e => { if (run) setPos(e); };
cv.onmousemove = e => { if (run && !waitMove) setPos(e); };
cv.ontouchstart = e => { if (run) { e.preventDefault(); setPos(e); } };
cv.ontouchmove = e => { if (run) { e.preventDefault(); setPos(e); } };

function doBlink() {
  if (!run || waitMove || p.cd > 0) return;
  const dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy) || 1, dist = Math.min(135, d);
  p.x = Math.max(18, Math.min(702, p.x + (dx / d) * dist)); p.y = Math.max(18, Math.min(422, p.y + (dy / d) * dist));
  tx = p.x; ty = p.y; p.cd = 3.5;
}

function start() {
  if (!nick) { document.getElementById('reg-ov').classList.add('active'); return; }
  document.getElementById('ov').style.display = 'none';
  p = { x: 360, y: 220, r: 14, cd: 0 }; tx = 360; ty = 220; hooks = []; suns = []; runes = []; score = 0;
  document.getElementById('sc').innerText = '0'; document.getElementById('tm').innerText = '0.0с';
  run = 1; waitMove = 1; last = performance.now(); raf = requestAnimationFrame(loop);
}

function over(why, el) {
  run = 0; waitMove = 0; cancelAnimationFrame(raf);
  if (score > best) { best = score; localStorage.setItem('d2_dodge', best); }
  document.getElementById('bs').innerText = best;
  pushScore(score, el);
  document.getElementById('ot').innerText = 'ТЕБЯ ПОЙМАЛИ!';
  document.getElementById('od').innerText = `${why} | Очки: ${score} (${el.toFixed(1)}с)`;
  document.getElementById('ov').style.display = 'flex';
}

function loop(now) {
  if (!run) return;
  const dt = (now - last) / 1000; last = now;
  cx.fillStyle = '#060407'; cx.fillRect(0, 0, 720, 440);
  cx.strokeStyle = 'rgba(255, 30, 30, 0.08)';
  for (let i = 0; i < 720; i += 40) { cx.beginPath(); cx.moveTo(i, 0); cx.lineTo(i, 440); cx.stroke(); }
  for (let j = 0; j < 440; j += 40) { cx.beginPath(); cx.moveTo(0, j); cx.lineTo(720, j); cx.stroke(); }

  if (waitMove) {
    cx.fillStyle = godMode ? '#ffd700' : '#ff1e1e';
    cx.shadowColor = godMode ? '#ffd700' : '#ff5252';
    cx.shadowBlur = 16;
    cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill(); cx.shadowBlur = 0;
    cx.fillStyle = '#fff'; cx.font = 'bold 15px JetBrains Mono, monospace'; cx.textAlign = 'center';
    cx.fillText('НАЖМИ WASD / СТРЕЛКИ ИЛИ КЛИКНИ ПО ПОЛЮ!', 360, 165);
    raf = requestAnimationFrame(loop); return;
  }

  const el = (now - t0) / 1000, lvl = 1 + el * 0.06, blk = document.getElementById('blk');
  score = Math.floor(el * 10) + runes.filter(r => r.got).length * 50;
  document.getElementById('sc').innerText = score; document.getElementById('tm').innerText = el.toFixed(1) + 'с';
  if (p.cd > 0) { p.cd = Math.max(0, p.cd - dt); blk.disabled = 1; blk.innerText = `⚡ CD: ${p.cd.toFixed(1)}с`; }
  else { blk.disabled = 0; blk.innerText = '⚡ BLINK [SPACE]'; }

  let vx = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0);
  let vy = (keys.KeyS || keys.ArrowDown ? 1 : 0) - (keys.KeyW || keys.ArrowUp ? 1 : 0);
  if (vx || vy) { p.x += vx * 260 * dt; p.y += vy * 260 * dt; tx = p.x; ty = p.y; }
  else { p.x += (tx - p.x) * Math.min(1, dt * 10); p.y += (ty - p.y) * Math.min(1, dt * 10); }
  p.x = Math.max(16, Math.min(704, p.x)); p.y = Math.max(16, Math.min(424, p.y));

  if (Math.random() < dt * 1.3 * lvl) {
    const s = Math.floor(Math.random() * 4), sp = 230 + lvl * 35; let x = 0, y = 0;
    if (s === 0) { x = Math.random() * 720; y = -10; } if (s === 1) { x = 730; y = Math.random() * 440; }
    if (s === 2) { x = Math.random() * 720; y = 450; } if (s === 3) { x = -10; y = Math.random() * 440; }
    const a = Math.atan2(p.y - y, p.x - x); hooks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp });
  }
  if (Math.random() < dt * 0.9 * lvl) suns.push({ x: 40 + Math.random() * 640, y: 40 + Math.random() * 360, t: 1.35 });
  if (runes.filter(r => !r.got).length < 2 && Math.random() < dt * 0.7) runes.push({ x: 40 + Math.random() * 640, y: 40 + Math.random() * 360, got: 0 });

  runes.forEach(r => { if (r.got) return; cx.fillStyle = '#ffd700'; cx.beginPath(); cx.arc(r.x, r.y, 10, 0, 7); cx.fill(); if (Math.hypot(p.x - r.x, p.y - r.y) < p.r + 10) r.got = 1; });

  for (let i = suns.length - 1; i >= 0; i--) {
    const s = suns[i]; s.t -= dt; cx.strokeStyle = '#ff1e1e'; cx.lineWidth = 2; cx.beginPath(); cx.arc(s.x, s.y, 46, 0, 7); cx.stroke();
    cx.fillStyle = `rgba(255,30,30,${0.15 + (1.35 - s.t) * 0.25})`; cx.beginPath(); cx.arc(s.x, s.y, 46 * (1 - s.t / 1.35), 0, 7); cx.fill();
    if (s.t <= 0) {
      if (!godMode && Math.hypot(p.x - s.x, p.y - s.y) < 34) return over('Тебя сжёг Sun Strike!', el);
      suns.splice(i, 1);
    }
  }

  for (let i = hooks.length - 1; i >= 0; i--) {
    const h = hooks[i]; h.x += h.vx * dt; h.y += h.vy * dt; cx.strokeStyle = '#a0a0ab'; cx.lineWidth = 4; cx.beginPath();
    cx.moveTo(h.x - h.vx * 0.06, h.y - h.vy * 0.06); cx.lineTo(h.x, h.y); cx.stroke();
    cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(h.x, h.y, 6, 0, 7); cx.fill();
    if (!godMode && Math.hypot(p.x - h.x, p.y - h.y) < 12) return over('Пудж поймал тебя на хук!', el);
    if (h.x < -50 || h.x > 770 || h.y < -50 || h.y > 490) hooks.splice(i, 1);
  }

  cx.fillStyle = godMode ? '#ffd700' : '#ff1e1e';
  cx.shadowColor = godMode ? '#ffd700' : '#ff5252';
  cx.shadowBlur = 16;
  cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill();
  cx.shadowBlur = 0;
  raf = requestAnimationFrame(loop);
}


/* 5. Всплывающее окно сигнатурок (локальные .jpg + зеркало Steam + стильная заглушка) */
const MIRROR_CDN = 'https://steamstatic.com';
const SQUAD_SIGS = {
  tven:   { nick: 'TVEN', role: 'MIDLANER // POS 2', heroes: [['Shadow Fiend', 'nevermore'], ['Void Spirit', 'void_spirit'], ['Earthshaker', 'earthshaker']] },
  ilya:   { nick: 'ZXCИЛЬЮХАZXC', role: 'CARRY // POS 1', heroes: [['Invoker', 'invoker'], ['Ember Spirit', 'ember_spirit']] },
  nekita: { nick: 'фрукты', role: 'CARRY // POS 1', heroes: [['Tiny', 'tiny'], ['Axe', 'axe'], ['Shadow Fiend', 'nevermore']] },
  roma:   { nick: 'даже в тёмные', role: 'SEMI-CARRY // POS 4-5', heroes: [['Hoodwink', 'hoodwink'], ['Gyrocopter', 'gyrocopter'], ['Bex & Bog', 'bex_and_bog']] },
  igor:   { nick: 'Kenie_Suus', role: 'HARD SUPPORT // POS 5', heroes: [['Pudge', 'pudge'], ['Phantom Assassin', 'phantom_assassin']] }
};

function heroFallback(img, slug, name) {
  if (!img.dataset.triedCdn) {
    img.dataset.triedCdn = '1';
    img.src = `${MIRROR_CDN}${slug}.png`;
  } else {
    img.style.display = 'none';
    img.parentElement.classList.add('no-img');
  }
}

function openSigs(id) {
  const p = SQUAD_SIGS[id];
  if (!p) return;
  document.getElementById('mNick').textContent = p.nick;
  document.getElementById('mRole').textContent = p.role;
  document.getElementById('mHeroes').innerHTML = p.heroes.map(([name, slug]) => `
    <div class="mh-card">
      <img src="${slug}.jpg" alt="${name}" onerror="heroFallback(this, '${slug}', '${name}')">
      <b>${name}</b>
    </div>
  `).join('');
  document.getElementById('sigModal').classList.add('active');
}

function closeSigs() {
  document.getElementById('sigModal').classList.remove('active');
}
window.addEventListener('keydown', e => { if (e.key === 'Escape') closeSigs(); });

/* 6. Автозагрузка реального матча #9145933017 из OpenDota API */
const MATCH_ID = 9145933017;
const MY_ID = 1076199153;
const ITEM_CDN = 'https://steamstatic.com';

async function loadMatch9145933017(force = false) {
  const bodyEl = document.getElementById('sbBody');
  if (!bodyEl) return;

  try {
    let data = !force ? JSON.parse(localStorage.getItem('kiah_m_' + MATCH_ID) || 'null') : null;
    if (!data) {
      const [mRes, hRes, iRes] = await Promise.all([
        fetch(`https://opendota.com{MATCH_ID}`),
        fetch('https://opendota.com'),
        fetch('https://opendota.com')
      ]);
      if (!mRes.ok) throw new Error('Match not ready');
      const [match, heroes, items] = await Promise.all([mRes.json(), hRes.json(), iRes.json()]);

      const itemMap = {};
      Object.entries(items).forEach(([slug, obj]) => { if (obj && obj.id) itemMap[obj.id] = slug; });

      const me = (match.players || []).find(p => p.account_id === MY_ID) || match.players[0];
      const isRadiant = me ? me.player_slot < 128 : true;
      const team = (match.players || []).filter(p => (p.player_slot < 128) === isRadiant);
      const won = isRadiant ? match.radiant_win : !match.radiant_win;

      data = {
        won,
        score: isRadiant ? `${match.radiant_score} : ${match.dire_score}` : `${match.dire_score} : ${match.radiant_score}`,
        dur: `${Math.floor(match.duration / 60)}:${String(match.duration % 60).padStart(2, '0')}`,
        players: team.map(p => {
          const hObj = heroes[p.hero_id] || {};
          const slug = (hObj.name || 'npc_dota_hero_nevermore').replace('npc_dota_hero_', '');
          const slots = [p.item_0, p.item_1, p.item_2, p.item_3, p.item_4, p.item_5].map(id => itemMap[id] || '');
          return {
            nick: p.account_id === MY_ID ? 'TVEN' : (p.personaname || 'Игрок [#kiah]'),
            hero: hObj.localized_name || `Hero #${p.hero_id}`,
            slug, lvl: p.level,
            kda: `${p.kills} / ${p.deaths} / ${p.assists}`,
            net: ((p.net_worth || p.total_gold || 0) / 1000).toFixed(1) + 'k',
            slots
          };
        })
      };
      localStorage.setItem('kiah_m_' + MATCH_ID, JSON.stringify(data));
    }

    document.getElementById('sbMode').textContent = `MATCH #${MATCH_ID} // FULL PARTY 5x5`;
    document.getElementById('sbTitle').innerHTML = `${data.won ? 'ПОБЕДА' : 'ПОРАЖЕНИЕ'} ГИЛЬДИИ [#kiah] &nbsp;•&nbsp; <span>${data.score}</span>`;
    document.getElementById('sbDur').textContent = data.dur;

    bodyEl.innerHTML = data.players.map(pl => `
      <tr>
        <td class="sb-pl">
          <img src="${CDN}${pl.slug}.png" alt="${pl.hero}">
          <div><b>${pl.nick}</b><span>${pl.hero}</span></div>
        </td>
        <td>${pl.lvl}</td>
        <td class="kda">${pl.kda}</td>
        <td class="gold">${pl.net}</td>
        <td>
          <div class="slots-row">
            ${pl.slots.map(s => `<div class="item-slot">${s ? `<img src="${ITEM_CDN}${s}.png" alt="${s}">` : ''}</div>`).join('')}
          </div>
        </td>
      </tr>
    `).join('');
  } catch (e) {
    bodyEl.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--mut);padding:20px">Матч #${MATCH_ID} ещё парсится серверами OpenDota — нажми «↻ ОБНОВИТЬ» через минуту.</td></tr>`;
  }
}
loadMatch9145933017();
/* 7. Звуковые микро-клики интерфейса (Web Audio API без внешних файлов) */
let sfxOn = localStorage.getItem('kiah_sfx') !== '0';
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function updateSfxBtn() {
  const b = document.getElementById('sfxBtn');
  if (b) b.textContent = sfxOn ? '🔊 SFX: ON' : '🔇 SFX: OFF';
}
updateSfxBtn();

function toggleSfx() {
  sfxOn = !sfxOn;
  localStorage.setItem('kiah_sfx', sfxOn ? '1' : '0');
  updateSfxBtn();
  if (sfxOn) playClick('open');
}

function playClick(type = 'tap') {
  if (!sfxOn) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  if (type === 'open') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.07);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.start(now);
    osc.stop(now + 0.08);
  } else if (type === 'close') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.06);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.start(now);
    osc.stop(now + 0.07);
  } else {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(260, now + 0.035);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  osc.connect(gain);
  gain.connect(audioCtx.destination);
}

// Автоматический звук при клике на любую кнопку, вкладку или карточку
document.addEventListener('click', e => {
  if (e.target.closest('#sfxBtn')) return;
  if (e.target.closest('.sq-card')) playClick('open');
  else if (e.target.closest('.close-btn')) playClick('close');
  else if (e.target.closest('button, .build-card')) playClick('tap');
});
