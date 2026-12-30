{
const $ = id => document.getElementById(id);
const all = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n));
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const EMAIL = 'asraimtiaz109@gmail.com';
const WHATSAPP = '923274131095'; // country code first, no + or spaces

// ---------- Content: edit these lists to change the site ----------
const roles = [
  { r: 'Social Media Manager', o: 'Leadership & Strategy', d: '2026 – Present', w: 'May 2026 – Present', i: 'portrait-cut.webp', me: 1,
    p: ['Plan and orchestrate comprehensive social media content calendars aligned with brand campaigns.', 'Schedule and publish high-converting reels, carousels, and stories on time.', 'Research current social trends and viral content ideas to maximize organic engagement.', 'Design social media posts using Canva and coordinate promotional reel shoots.'],
    k: 'Content Strategy / Canva Pro / Reel Direction / Trend Analytics' },
  { r: 'Graphic Designer', o: 'Rasheed Akhtar Memorial Hospital', d: '2026', w: 'Feb 2026 – Aug 2026', t: 'HOSPITAL',
    p: ['Created social media posts, doctor visiting schedules, and patient advisory flyers on Canva.', 'Maintained hospital brand integrity, clinical typography, and informative visual hierarchy.', 'Optimized layouts and text placement for clean and presentable healthcare graphics.', 'Delivered rapid turnaround remote design assignments with medical administration.'],
    k: 'Medical Posts / Hospital Branding / Clinical Layouts / Visual Design' },
  { r: 'Social Media Intern', o: 'Capital TV', d: '2024', w: 'August 2024', t: 'NEWS',
    p: ['Supported the digital team with breaking news social media posts and coverage.', 'Assisted in preparing and publishing news updates, reels, and video cuts.', 'Worked with content related to digital journalism and news media communication.', 'Gained practical experience handling fast-paced news content on digital platforms.'],
    k: 'Digital Journalism / Broadcast Publishing / News Reels / Editorial Desk' },
  { r: 'Social Media Intern', o: 'City 42 News Channel', d: '2023', w: 'June 2023', i: 'city42-news.jpg',
    p: ['Collaborated with newsroom editors to create and schedule digital video packages.', 'Managed audience engagement and tracked viral regional trends.', 'Contributed to social media content for live events and broadcast updates.', 'Gained deep understanding of audience behaviour and digital reach algorithms.'],
    k: 'Media Branding / Audience Behaviour / News Analytics / Content Curation' }
];
const work = [
  ['eyesential-summer.jpg', 'Shade of summer', 'Eyesential Eyewear, offer post'],
  ['city42-news.jpg', 'The price of power', 'City 42, Urdu news graphic'],
  ['queen-cover.jpg', 'If the Queen had Instagram', 'Concept series, cover'],
  ['eyesential-choice.jpg', 'Which one do you like?', 'Eyesential Eyewear, question post'],
  ['queen-quote.jpg', 'To be believed', 'Concept series, quote post'],
  ['eyesential-teaser.jpg', 'Coming soon', 'Eyesential Eyewear, launch teaser'],
  ['queen-palette.jpg', 'Royal colours', 'Concept series, colour palette']
];
const compare = [
  ['Brands that need to post regularly', 'Good for', 'A launch, event or single campaign'],
  ['Your brand details and goals', 'You provide', 'Your text, photos or clips'],
  ['Content calendar, posts, captions and scheduling', 'You get', 'Canva graphics and edited CapCut reels'],
  ['Meta Suite, Notion and Sheets', 'Tools', 'Canva Pro and CapCut'],
  ['Social media manager since May 2026', 'Experience', 'Graphic designer for a hospital brand']
];
const steps = [
  ['Research', 'Your audience, your competitors and what is trending.'],
  ['Plan', 'A content calendar with ideas and dates.'],
  ['Design', 'Canva graphics, CapCut reels and captions.'],
  ['Publish', 'Posts go out on time, then we look at the response.']
];
// The opening: these four posts form out of the squares when the visitor scrolls
const posts = ['eyesential-summer.jpg', 'city42-news.jpg', 'queen-cover.jpg', 'eyesential-choice.jpg'];

// ---------- Lettering stretched to fill its box ----------
const fit = s => {
  s.setAttribute('viewBox', '0 0 1000 100'); s.setAttribute('preserveAspectRatio', 'none');
  s.innerHTML = '<text x="0" y="99" font-size="114" textLength="1000" lengthAdjust="spacingAndGlyphs"></text>';
  s.firstChild.textContent = s.dataset.fit;
};
all('svg[data-fit]').forEach(fit);
all('.torn').forEach((s, n) => {
  let d = 'M0 40', up = s.classList.contains('up');
  for (let x = 0; x <= 1200; x += 6) d += `L${x} ${(10 + 7 * Math.sin(x * .021 + n) + 5 * Math.sin(x * .17) + 5 * Math.sin(x * 1.9)).toFixed(1)}`;
  s.setAttribute('viewBox', '0 0 1200 34'); s.setAttribute('preserveAspectRatio', 'none');
  s.innerHTML = `<path d="${d}L1200 40Z"/>`; if (!up) s.style.transform = 'scaleY(-1)';
});

// ---------- Hero ----------
// The photo is cut into a 46 x 67 grid of squares. They fly in to build it, scatter on scroll, then land again as four posts.
// Which grid squares contain the person (1 bit each); redo this if portrait-cut.webp is ever replaced
const COLS = 46, ROWS = 67, SIDE = 18;
const mask = '000000000000000000000000000001e00000000003f8000000000ffc000000001ffe000000001ffe000000003fff000000007fff000000007fff800000007fff800000007fff800000007fff80000000ffff80000000ffffc0000000ffffc0000000ffffc0000000ffffc0000000ffffc0000000ffffc0000000ffffc0000000ffffe0000003ffffe000001ffffff000001ffffffc00003fffffff00003fffffff80003fffffff80003fffffff80007fffffff80007fffffff80007fffffffc000ffffffffc000ffffffffc000ffffffffc000ffffffffe000ffffffffe001ffffffffe001ffffffffe001ffffffffe001ffffffffe001fffffffff003fffffffff003fffffffff003fffffffff003fffffffff803fffffffff801fffffffff801fffffffff0007ffffffff0003ffffffff0001ffffffff0000ffffffff0001fffffffe0001fffffffe0001fffffffc0003fffffffc0003fffffffc0007fffffff80007fffffff80007fffffff8000ffffffff8000ffffffff8001ffffffffc001ffffffffc000ffffffffc0003fffffff80';
const canvas = $('bits'), pen = canvas.getContext('2d'), upright = matchMedia('(max-width:860px) and (orientation:portrait)');
const tint = ['#ff2a3b', '#ff2a3b', '#e6e6e6', '#8c8c8c', '#3a3a3a'], rnd = Math.random, ease = k => k * k * (3 - 2 * k);
const mouse = { x: 0, y: 0, on: 0, to: 0 }; // squares move away from the mouse or finger
let enter = 0; // stays high while the intro covers the screen
let time = 0; // seconds of idle motion, stops with the Pause motion button
let build = 0; // 0 to 1 while the photo assembles
let L = null, ready = false; // sizes for this screen, and whether the pictures have loaded
const bits = [];
for (let r = 0; r < ROWS; r++) {
  const row = parseInt(mask.substr(r * 12, 12), 16);
  for (let c = 0; c < COLS; c++) if (Math.floor(row / 2 ** (COLS - 1 - c)) % 2) bits.push({ c, r, late: rnd() * .5 + (1 - r / ROWS) * .5, wait: rnd(), hue: tint[rnd() * 5 | 0], ang: rnd() * 6.28, sx: rnd(), sy: rnd(), big: .5 + rnd() * 1.3, spin: rnd() * 6.28, slot: -1 });
}
// Hand out the places in the four posts at random, so squares cross the screen to reach them
bits.map(b => b).sort(() => rnd() - .5).slice(0, 4 * SIDE * SIDE).forEach((b, n) => { b.slot = n; });
const dust = Array.from({ length: 46 }, () => ({ x: rnd(), y: rnd(), s: .3 + rnd() * .7, v: .03 + rnd() * .05, hue: tint[rnd() * 5 | 0], w: rnd() * 6.28 }));
const photo = new Image(), postPics = posts.map(() => new Image());
photo.src = 'img/portrait-cut.webp'; postPics.forEach((im, i) => { im.src = `img/${posts[i]}`; });
Promise.all([photo, ...postPics].map(im => im.decode().catch(() => {}))).then(() => { ready = true; ask(); });
// Pictures are drawn once at their exact size, then copied square by square: sharp and quick
function sheet(im, w, h) {
  const s = document.createElement('canvas'); s.width = w; s.height = h;
  const k = Math.max(w / im.naturalWidth, h / im.naturalHeight) || 0, g = s.getContext('2d'); g.imageSmoothingQuality = 'high';
  if (k) g.drawImage(im, (w - im.naturalWidth * k) / 2, 0, im.naturalWidth * k, im.naturalHeight * k);
  return s;
}
function layout() {
  const dpr = Math.min(2, devicePixelRatio || 1), W = Math.round(canvas.clientWidth * dpr), H = Math.round(canvas.clientHeight * dpr);
  if (L && L.W === W && L.H === H) return;
  canvas.width = W; canvas.height = H;
  const tall = upright.matches, cell = Math.max(2, Math.floor(Math.min(H * (tall ? .56 : .9) / ROWS, W * (tall ? .98 : .46) / COLS)));
  const px = Math.round(W * (tall ? .5 : .74) - cell * COLS / 2), py = H - cell * ROWS;
  const q = Math.max(2, Math.floor(Math.min(W * (tall ? .4 : .2), H * (tall ? .24 : .42)) / SIDE)), size = q * SIDE, gap = Math.round(W * (tall ? .04 : .02));
  const across = tall ? 2 : 4, down = 4 / across, ox = Math.round((W - across * size - (across - 1) * gap) / 2), oy = Math.round(H * (tall ? .67 : .66) - (down * size + (down - 1) * gap) / 2);
  L = { W, H, dpr, cell, px, py, q, size, spots: posts.map((_, i) => [ox + (i % across) * (size + gap), oy + Math.floor(i / across) * (size + gap)]), face: sheet(photo, cell * COLS, cell * ROWS), tiles: postPics.map(im => sheet(im, size, size)) };
}
function paint(out, back) {
  layout(); pen.clearRect(0, 0, L.W, L.H); if (!ready) { L = null; return; }
  const { W, H, dpr, cell, px, py, q, size, spots, face, tiles } = L, R = 105 * dpr, pushing = mouse.on > .01, mx = mouse.x * dpr, my = mouse.y * dpr;
  for (const d of dust) {
    const y = ((d.y - time * d.v) % 1 + 1) % 1, s = d.s * cell;
    pen.globalAlpha = Math.min(1, build * 2) * Math.sin(y * Math.PI) * .8; pen.fillStyle = d.hue; pen.fillRect(d.x * W + Math.sin(time * .8 + d.w) * 14 * dpr, y * H, s, s);
  }
  pen.globalAlpha = 1;
  if (!pushing && build >= 1 && out <= 0) { pen.drawImage(face, px, py); return; }
  if (!pushing && back >= 1) { tiles.forEach((t, i) => pen.drawImage(t, ...spots[i])); return; }
  for (const b of bits) {
    const inn = 1 - (1 - clamp(build * 1.7 - b.late * .7)) ** 3, go = ease(clamp(out * 1.6 - b.wait * .6)), land = ease(clamp(back * 1.6 - b.wait * .6));
    if (inn <= 0 || (b.slot < 0 && land >= 1)) continue;
    let x = px + b.c * cell, y = py + b.r * cell, s = cell, a = 1, src = face, u = b.c * cell, v = b.r * cell, n = cell;
    if (inn < 1) { const far = (1 - inn) * Math.max(W, H) * .75, t = b.ang + (1 - inn) * 1.6; x += Math.cos(t) * far; y += Math.sin(t) * far; s *= 1 + (1 - inn) * b.big; a = clamp((inn - .9) * 10); }
    if (go > 0) {
      const fx = b.sx * W + Math.sin(time * .7 + b.spin) * 16 * dpr, fy = b.sy * H + Math.cos(time * .6 + b.spin) * 16 * dpr;
      x += (fx - x) * go; y += (fy - y) * go; s += (cell * b.big - s) * go; a = Math.min(a, 1 - clamp(go * 5));
      if (land > 0 && b.slot >= 0) {
        const i = Math.floor(b.slot / (SIDE * SIDE)), k = b.slot % (SIDE * SIDE); u = (k % SIDE) * q; v = Math.floor(k / SIDE) * q; n = q; src = tiles[i];
        x += (spots[i][0] + u - x) * land; y += (spots[i][1] + v - y) * land; s += (q - s) * land; a = clamp((land - .85) / .15);
      }
    }
    if (pushing) { const dx = x + s / 2 - mx, dy = y + s / 2 - my, d = Math.hypot(dx, dy); if (d < R) { const f = (1 - d / R) ** 2 * 70 * dpr * mouse.on / (d || 1); x += dx * f; y += dy * f; } }
    // Square edges are rounded together so neighbours never leave a gap
    const x0 = Math.round(x), y0 = Math.round(y), z = Math.max(1, Math.round(s));
    if (a < 1) { pen.globalAlpha = b.slot < 0 ? 1 - land : 1; pen.fillStyle = b.hue; pen.fillRect(x0, y0, z, z); }
    if (a > 0) { pen.globalAlpha = a; pen.drawImage(src, u, v, n, n, x0, y0, z, z); }
  }
  pen.globalAlpha = 1;
}
function hero(p) {
  if (!moving()) build = 1; // paused or reduced motion: show the finished photo
  const out = clamp((p - .06) / .34), back = clamp((p - .4) / .36), away = ease(clamp((p - .06) / .26)), text = ease(clamp((p - .6) / .2)), grow = ease(clamp(build * 1.5));
  paint(out, back);
  $('disc').style.transform = `scale(${grow * (1 - away) * (1 + Math.sin(time * 1.1) * .015)})`;
  [...$('names').children].forEach((s, n) => { s.style.transform = `translateX(${-(away + (1 - ease(clamp(build * 2 - .3 - n * .25)))) * 115}vw)`; });
  core.style.opacity = text; core.style.transform = `translateY(${(1 - text) * 50}px)`;
  $('hint').style.opacity = Math.min(clamp(build * 4 - 3), 1 - clamp(p * 12));
}
const core = $('core');

// ---------- Experience ----------
$('rows').innerHTML = roles.map((x, i) => `<button data-i="${i}"><span class="m">0${i + 1}</span><b>${x.r}</b><span class="m o">${x.o}</span><span class="m">${x.d}</span></button>`).join('');
function role(i) {
  const x = roles[i];
  all('button', $('rows')).forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  $('card').innerHTML = `<p class="m">${x.w}</p><h3>${i ? x.o : x.r}</h3><div class="im ${x.me ? 'me' : ''}">${x.t ? `<svg data-fit="${x.t}" aria-hidden="true"></svg>` : `<img src="img/${x.i}" alt="${x.me ? 'Asra Imtiaz' : 'News graphic made for City 42'}">`}</div><ul>${x.p.map(t => `<li>${t}</li>`).join('')}</ul><p class="kw">${x.k}</p>`;
  all('svg', $('card')).forEach(fit);
  if (!calm && !document.body.classList.contains('still')) [...$('card').children].forEach((c, n) => c.animate([{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: n * 60, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
}
$('rows').onclick = e => { const b = e.target.closest('button'); if (b) role(+b.dataset.i); };
role(0);

// ---------- Work ----------
$('show').innerHTML = work.map(w => `<figure><button class="open" aria-label="Open ${w[1]} full screen"><img src="img/${w[0]}" alt="${w[1]}: ${w[2]}"></button><figcaption><b>${w[1]}</b><span class="m">${w[2]}</span><span class="m tap">Open full screen</span></figcaption></figure>`).join('');
$('sl').innerHTML = work.map((w, i) => `<button data-i="${i}" aria-label="Show ${w[1]}"><img src="img/${w[0]}" alt=""></button>`).join('');
$('sr').innerHTML = work.map(w => `<span><img src="img/${w[0]}" alt=""></span>`).join('');
let shown = -1;
function show(i) {
  if (i === shown) return; shown = i;
  all('figure', $('show')).forEach((f, n) => { f.className = n === i ? 'on' : n < i ? 'past' : ''; });
  for (const s of [$('sl'), $('sr')]) { [...s.children].forEach((c, n) => c.classList.toggle('on', n === i)); s.style.transform = `translateY(${-(i * 12 + 5.5)}vw)`; }
  $('count').textContent = `0${i + 1}/0${work.length}`;
}
$('sl').onclick = e => {
  const b = e.target.closest('button'); if (b) goTo(+b.dataset.i, calm ? 'instant' : 'smooth');
};
function goTo(i, behavior) { const s = $('work'); scrollTo({ top: s.offsetTop + (s.offsetHeight - innerHeight) * (i + .5) / work.length, behavior }); }

// ---------- Work, full screen: the post grows out of the page; swipe, arrow keys or buttons change it ----------
const viewer = $('viewer'), vImg = $('vImg'), vStage = $('vStage');
const quick = () => calm || document.body.classList.contains('still');
let vi = 0, busy = false, startX = null, dragX = 0;
function fill(i) {
  vi = (i + work.length) % work.length; const w = work[vi];
  vImg.src = `img/${w[0]}`; vImg.alt = `${w[1]}: ${w[2]}`;
  $('vName').textContent = w[1]; $('vText').textContent = w[2]; $('vCount').textContent = `0${vi + 1}/0${work.length}`;
  return vImg.decode().catch(() => {});
}
// Plays the picture between its place on the page and its place in the viewer
function grow(from, reverse) {
  const to = vImg.getBoundingClientRect(), opt = { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' };
  const small = { transformOrigin: '0 0', transform: `translate(${from.left - to.left}px,${from.top - to.top}px) scale(${from.width / to.width})` }, big = { transformOrigin: '0 0', transform: 'none' };
  const clear = { backgroundColor: '#0a0a0a00' }, solid = { backgroundColor: '#0a0a0a' }, rest = [...viewer.children].filter(c => c !== vStage);
  const run = [vImg.animate(reverse ? [big, small] : [small, big], opt), viewer.animate(reverse ? [solid, clear] : [clear, solid], opt),
    ...rest.map(c => c.animate(reverse ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: 0, offset: .4 }, { opacity: 1 }], { ...opt, duration: reverse ? 200 : 480 }))];
  return Promise.all(run.map(a => a.finished)).then(() => run);
}
async function openWork(i) {
  if (busy || viewer.open) return; busy = true;
  const thumb = $('show').children[i].querySelector('img'); thumb.style.transform = '';
  const from = thumb.getBoundingClientRect(), ready = fill(i);
  await ready; document.documentElement.style.overflow = 'hidden'; viewer.showModal();
  if (!quick()) { thumb.style.visibility = 'hidden'; (await grow(from)).forEach(a => a.cancel()); thumb.style.visibility = ''; }
  busy = false;
}
async function closeWork() {
  if (busy || !viewer.open) return; busy = true;
  $('show').classList.add('snap'); goTo(vi, 'instant'); show(vi); // the page is already on this post when it reappears
  const fig = $('show').children[vi], run = quick() ? [] : await grow(fig.querySelector('img').getBoundingClientRect(), true);
  viewer.close(); run.forEach(a => a.cancel()); document.documentElement.style.overflow = '';
  $('show').classList.remove('snap'); fig.querySelector('.open').focus({ preventScroll: true }); busy = false;
}
async function turn(dir, x = 0) {
  if (busy) return; busy = true;
  const far = Math.max(120, innerWidth * .3), at = (n, o) => ({ transform: `translateX(${n}px)`, opacity: o });
  if (!quick()) await vImg.animate([at(x, 1), at(-dir * far, 0)], { duration: 170, easing: 'ease-in', fill: 'both' }).finished;
  await fill(vi + dir); vImg.getAnimations().forEach(a => a.cancel()); vImg.style.transform = '';
  if (!quick()) vImg.animate([at(dir * far, 0), at(0, 1)], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
  busy = false;
}
$('show').onclick = e => { const b = e.target.closest('.open'); if (b) openWork([...$('show').children].indexOf(b.parentNode)); };
$('vClose').onclick = closeWork; $('vPrev').onclick = () => turn(-1); $('vNext').onclick = () => turn(1);
viewer.addEventListener('cancel', e => { e.preventDefault(); closeWork(); });
viewer.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') turn(-1); if (e.key === 'ArrowRight') turn(1); });
vStage.addEventListener('pointerdown', e => { if (e.isPrimary && !e.button && !busy) { startX = e.clientX; dragX = 0; } });
vStage.addEventListener('pointermove', e => { if (startX === null || !e.isPrimary) return; if (!dragX && e.pointerType === 'mouse') vStage.setPointerCapture(e.pointerId); dragX = e.clientX - startX; vImg.style.transform = `translateX(${dragX}px)`; });
const drop = ok => { if (startX === null) return; startX = null; if (ok && Math.abs(dragX) > 60) turn(dragX < 0 ? 1 : -1, dragX); else { if (dragX && !quick()) vImg.animate([{ transform: `translateX(${dragX}px)` }, { transform: 'none' }], { duration: 220, easing: 'ease-out' }); vImg.style.transform = ''; } };
vStage.addEventListener('pointerup', () => drop(true)); vStage.addEventListener('pointercancel', () => drop(false));

// ---------- Services and process ----------
$('cmp').innerHTML = compare.map(c => `<div><p class="p">${c[0]}</p><h4>${c[1]}</h4><p class="p">${c[2]}</p></div>`).join('');
$('steps').innerHTML = steps.map(s => `<li><b>${s[0]}</b><span>Wait</span><p>${s[1]}</p></li>`).join('');
function process(p) {
  const k = clamp(Math.floor(p * 6), 0, 4);
  $('num').textContent = '0' + (4 - k);
  all('li', $('steps')).forEach((l, i) => { l.classList.toggle('go', i < k); l.children[1].textContent = i < k ? 'Go' : 'Wait'; });
  $('state').textContent = k === 4 ? 'Posted' : 'Getting ready';
  const box = $('rocket').parentNode.offsetHeight + $('rocket').offsetHeight;
  $('rocket').style.transform = `translate(-50%,${-box * .56 * clamp((p - .45) / .45)}px)`;
}

// ---------- Transitions between sections ----------
const shuts = all('.shut'), gate = $('gate'), gateSvg = gate.querySelector('svg');
function transitions() {
  const vh = innerHeight, near = r => r.top < vh && r.bottom > 0;
  shuts.forEach(el => {
    const r = el.getBoundingClientRect(); if (!near(r)) return;
    const p = (vh - r.top) / (r.height + vh), word = el.querySelector('b');
    all('i', el).forEach((c, i) => {
      const into = clamp((p - .1 - i * .018) / .2), out = clamp((p - .56 - i * .018) / .2);
      c.style.transformOrigin = out ? 'top' : 'bottom'; c.style.transform = `scaleY(${out ? 1 - out : into})`;
    });
    const a = clamp((p - .36) / .08), b = clamp((p - .52) / .07);
    word.style.opacity = a * (1 - b); word.style.transform = `translateY(${(1 - a) * 40 - b * 40}%) scale(${1 + p * .25})`;
  });
  if (near(gate.getBoundingClientRect())) {
    // Fly into the stem of the K until its black fills the screen. Aim left, at the K:
    // zooming on the middle would crop the word to "KILL" on the way in
    const t = gateSvg.firstChild, full = t.getBBox(), letter = { x: t.getExtentOfChar(1).x, width: t.getExtentOfChar(2).width };
    const p = clamp(part(gate) * 1.15), k = p * p * (3 - 2 * p);
    const w0 = full.width * 1.12, w1 = letter.width * .3, w = w0 * (w1 / w0) ** k, h = w * vh / innerWidth;
    // browsers stop drawing text at extreme zoom, so a plain block inside the stem takes over
    const block = gateSvg.lastChild; block.setAttribute('x', letter.x + letter.width * .3); block.setAttribute('width', letter.width * .4);
    const mix = Math.sqrt(1 - (w - w1) / (w0 - w1)), cx = (full.x + full.width / 2) * (1 - mix) + (letter.x + letter.width / 2) * mix;
    gateSvg.setAttribute('viewBox', `${cx - w / 2} ${-43 - h / 2} ${w} ${h}`);
  }
}

// ---------- One scroll loop ----------
const moving = () => !calm && !document.body.classList.contains('still') && !document.hidden && !viewer.open;
const part = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };
let queued = false;
function draw() {
  queued = false;
  if (calm) hero(0); else if (!moving() && scrollY < $('top').offsetHeight) hero(part($('top'))); // while motion is on, the idle loop draws the hero
  show(Math.min(work.length - 1, Math.floor(part($('work')) * work.length)));
  process(part($('process')));
  if (!calm) transitions();
  $('bar').firstChild.style.transform = `scaleY(${scrollY / (document.documentElement.scrollHeight - innerHeight)})`;
}
const ask = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); addEventListener('load', ask); draw();

// ---------- Menu and motion ----------
const menu = $('menu'), mb = $('menuBtn');
function toggle(open) { menu.hidden = !open; mb.setAttribute('aria-expanded', open); mb.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); document.body.style.overflow = open ? 'hidden' : ''; }
mb.onclick = () => toggle(menu.hidden);
menu.onclick = e => { if (e.target.closest('a')) toggle(false); };
addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { toggle(false); mb.focus(); } });
function still(on) { document.body.classList.toggle('still', on); $('motion').textContent = on ? 'Play motion' : 'Pause motion'; }
$('motion').onclick = () => still(!document.body.classList.contains('still'));
still(calm);

// ---------- Animation ----------
if (!calm) {
  // Sections animate in once, the first time they are reached
  const groups = [
    ['.about h3, .side.a, .pic', 'fromLeft'], ['.about div, .side.z, #form', 'fromRight'], ['.giant', 'wipe'],
    ['.rows button, .edu article, .skills li, .cmp > div, .pills li, .reach p, .facts p, .eh, .mid, .foot', 'rise']
  ];
  const countUp = el => {
    const end = parseInt(el.textContent), tail = el.textContent.replace(/^\d+/, ''), t0 = performance.now();
    const step = t => { const k = clamp((t - t0) / 900); el.textContent = Math.round(end * (1 - (1 - k) ** 3)) + tail; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const seen = new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
    const el = e.target; seen.unobserve(el); el.classList.remove('pre');
    if (e.isIntersecting) all('.skills li b, .facts b').filter(b => el.contains(b)).forEach(countUp);
    setTimeout(() => el.classList.remove('rv', 'fromLeft', 'fromRight', 'wipe', 'rise'), 1500);
  }), { rootMargin: '0px 0px -8% 0px' });
  groups.forEach(([q, kind]) => all(q).forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.style.setProperty('--i', kind === 'rise' ? [...el.parentNode.children].indexOf(el) % 4 : 0);
    el.classList.add('rv', kind, 'pre'); seen.observe(el);
  }));

  // Squares in the opening move away from the mouse or finger, and return when it stops
  let quiet; const poke = e => { const top = $('top').getBoundingClientRect(); if (top.bottom < innerHeight) return; mouse.x = e.clientX; mouse.y = e.clientY; mouse.to = 1; clearTimeout(quiet); quiet = setTimeout(() => { mouse.to = 0; }, 700); };
  addEventListener('pointermove', poke, { passive: true }); addEventListener('pointerdown', poke, { passive: true });

  // Mouse: tilt cards and the current post
  if (matchMedia('(hover:hover)').matches) {
    all('.edu article, .show img').forEach(el => {
      el.addEventListener('pointermove', e => {
        if (!moving()) return;
        const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
        el.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 12}deg) scale(1.02)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  // Idle loop: the opening squares drift, big text bands speed up and lean with the scroll
  const bands = all('.marq div'), badge = document.querySelector('.mid b');
  // Anything off screen is left alone
  const onScreen = new Set(), watch = new IntersectionObserver(l => l.forEach(e => { onScreen[e.isIntersecting ? 'add' : 'delete'](e.target); e.target.classList.toggle('off', !e.isIntersecting); }));
  bands.forEach(b => watch.observe(b.parentNode)); watch.observe(badge.parentNode);
  let last = performance.now(), lastY = scrollY, speed = 0;
  const tick = t => {
    const dt = Math.min(50, t - last) / 1000; last = t;
    if (moving()) {
      speed += ((scrollY - lastY) - speed) * .12; const v = clamp(speed / 60, -1, 1);
      if (scrollY < $('top').offsetHeight) {
        time += dt; mouse.on += (mouse.to - mouse.on) * .1;
        if (ready && enter < .79) build = Math.min(1, build + dt / 2.4);
        hero(part($('top')));
      }
      bands.forEach(b => { if (!onScreen.has(b.parentNode)) return; const a = b.getAnimations()[0]; if (a) a.playbackRate = 1 + Math.abs(v) * 5; b.parentNode.style.setProperty('--lean', `${-v * 9}deg`); });
      if (onScreen.has(badge.parentNode)) badge.style.transform = `rotate(${v * 180}deg)`;
    }
    lastY = scrollY; requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// ---------- Intro screen: about two seconds, any click, key or scroll skips it ----------
function playIntro() {
  const el = document.createElement('div'), curve = 'cubic-bezier(.76,0,.2,1)'; let done = false;
  el.id = 'intro';
  const name = w => `<span>${[...w].map(c => `<em>${c}</em>`).join('')}</span>`;
  el.innerHTML = `<div class="cols" aria-hidden="true">${'<i></i>'.repeat(6)}</div><p aria-hidden="true">${name('Asra')}${name('Imtiaz')}</p><b aria-hidden="true">0</b><u></u><button type="button">Skip intro</button>`;
  document.body.append(el); document.documentElement.classList.remove('intro');
  const letters = all('em', el), num = el.querySelector('b'), bar = el.querySelector('u'), t0 = performance.now();
  letters.forEach((c, i) => { c.style.fontStyle = 'normal'; c.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 700, delay: i * 55, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }); });
  enter = .8;
  const skips = ['wheel', 'touchmove', 'keydown', 'click'];
  const leave = () => {
    if (done) return; done = true; skips.forEach(n => removeEventListener(n, leave));
    num.textContent = 100; el.style.pointerEvents = 'none'; el.querySelector('button').remove();
    letters.forEach((c, i) => c.animate([{ transform: 'none' }, { transform: 'translateY(-115%)' }], { duration: 420, delay: i * 18, easing: curve, fill: 'forwards' }));
    [num, bar].forEach(x => x.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' }));
    all('.cols i', el).forEach((c, i) => c.animate([{ transform: 'none' }, { transform: `translateY(${i % 2 ? 101 : -101}%)` }], { duration: 800, delay: 300 + i * 60, easing: curve, fill: 'forwards' }));
    const z0 = performance.now() + 350, pull = t => { const k = clamp((t - z0) / 1500); enter = .8 * (1 - k) ** 3; ask(); if (k < 1) requestAnimationFrame(pull); };
    requestAnimationFrame(pull); setTimeout(() => el.remove(), 1500);
  };
  skips.forEach(n => addEventListener(n, leave, { passive: true }));
  const step = t => { if (done) return; const k = clamp((t - t0) / 1700), v = 1 - (1 - k) ** 2; num.textContent = Math.round(v * 100); bar.style.transform = `scaleX(${v})`; if (k < 1) requestAnimationFrame(step); else leave(); };
  requestAnimationFrame(step);
  setTimeout(leave, 2600); // in case the tab is in the background and frames are paused
}
if (document.documentElement.classList.contains('intro')) { if (scrollY < 50) playIntro(); else document.documentElement.classList.remove('intro'); }

// ---------- Contact: opens the visitor's own WhatsApp or email with the message written ----------
const form = $('form'), note = $('note');
const count = () => { $('filled').textContent = `0${[$('name').value.trim(), form.elements.kind.value, $('msg').value.trim()].filter(Boolean).length}/03 filled`; };
form.addEventListener('input', e => { e.target.closest('.ln').classList.remove('bad'); count(); });
form.onsubmit = e => {
  e.preventDefault();
  const n = $('name'), m = $('msg'), bad = [n, m].filter(f => !f.value.trim());
  [n, m].forEach(f => { f.closest('.ln').classList.toggle('bad', bad.includes(f)); f.setAttribute('aria-invalid', bad.includes(f)); });
  if (bad.length) { note.textContent = `Please add your ${bad.map(f => f === n ? 'name' : 'message').join(' and ')}.`; bad[0].focus(); return; }
  const kind = form.elements.kind.value, text = `Hi Asra, I'm ${n.value.trim()}.${kind ? ` It's about: ${kind}.` : ''}\n\n${m.value.trim()}`;
  const mail = e.submitter?.value === 'mail', a = document.createElement('a');
  a.href = mail ? `mailto:${EMAIL}?subject=${encodeURIComponent('Portfolio enquiry from ' + n.value.trim())}&body=${encodeURIComponent(text)}` : `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  if (!mail) { a.target = '_blank'; a.rel = 'noopener'; }
  document.body.append(a); a.click(); a.remove();
  note.textContent = `Your message is ready in ${mail ? 'your email app' : 'WhatsApp'}. Press send there to finish.`;
};
$('copy').onclick = async () => { try { await navigator.clipboard.writeText(EMAIL); $('copy').textContent = 'Copied'; } catch { $('copy').textContent = 'Select to copy'; } setTimeout(() => $('copy').textContent = 'Copy email', 2000); };
}
