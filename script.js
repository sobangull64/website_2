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
const lines = ['ASRA IMTIAZ', 'CREATES', 'SOCIAL', 'CONTENT', 'FOR', 'HEALTHCARE', 'RETAIL', 'AND', 'NEWS', 'BRANDS'];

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
const words = $('words'), rings = all('.ring'), stage = $('room').parentNode;
words.innerHTML = lines.map(() => '<text font-size="66" lengthAdjust="spacingAndGlyphs"></text>'.repeat(2)).join('');
all('text', words).forEach((t, i) => { t.textContent = lines[i >> 1]; t.setAttribute('y', 62 + (i >> 1) * 63); });
// Two copies of the ring: the far half sits behind the words, the near half in front
rings.forEach((g, far) => { g.innerHTML = [...work, ...work].map((w, i) => `<img src="img/${w[0]}" alt="" style="transform:rotateY(${i * 360 / 14}deg) translateZ(var(--r)) rotateY(${far ? 0 : 180}deg)">`).join(''); });
let enter = 0; // the intro starts the camera deep in the room and pulls it back
let time = 0; // seconds of idle motion, stops with the Pause motion button
function hero(p) {
  const small = innerWidth <= 860, depth = small ? 103 : 62, z = clamp(p / .42), e = z * z * (3 - 2 * z);
  stage.style.setProperty('--z', `${depth * Math.min(1, e + enter)}vw`);
  stage.style.setProperty('--e', Math.min(1, e + enter)); // upright phones: words re-centre and the photo fades as the camera moves in
  $('hint').style.opacity = 1 - clamp(p * 12);
  words.setAttribute('viewBox', small ? '185 0 630 640' : '0 0 1000 640');
  words.setAttribute('preserveAspectRatio', small ? 'none' : 'xMidYMid meet');
  all('text', words).forEach((t, i) => {
    const row = i >> 1, full = 620 * (.3 + lines[row].length * .064), s = .5 + .3 * Math.sin(p * 11 + row * .38 + time * .9);
    t.setAttribute('textLength', full * (i % 2 ? 1 - s : s) - 5);
    t.setAttribute('x', 500 - full / 2 + (i % 2 ? full * s + 5 : 0));
  });
  const o = clamp((p - .45) / .15);
  rings.forEach(g => {
    g.style.opacity = o; g.style.visibility = o ? 'visible' : 'hidden';
    g.style.setProperty('--r', small ? '72vw' : '37vw');
    g.style.transform = `rotateZ(-9deg) rotateX(-8deg) scale3d(.72,.72,.72) rotateY(${p * 420 + time * 7}deg)`;
  });
}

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
$('show').innerHTML = work.map(w => `<figure><img src="img/${w[0]}" alt="${w[1]}: ${w[2]}"><figcaption><b>${w[1]}</b><span class="m">${w[2]}</span></figcaption></figure>`).join('');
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
  const b = e.target.closest('button'), s = $('work'); if (!b) return;
  scrollTo({ top: s.offsetTop + (s.offsetHeight - innerHeight) * (+b.dataset.i + .5) / work.length, behavior: calm ? 'auto' : 'smooth' });
};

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
const shuts = all('.shut'), gate = $('gate'), gateSvg = gate.querySelector('svg'), ribs = $('ribs');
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
  const r = ribs.getBoundingClientRect();
  if (near(r)) {
    const p = (vh - r.top) / (r.height + vh) - .5;
    ribs.children[0].style.transform = `translate(${p * -70}vw,-50%) rotate(-6deg)`;
    ribs.children[1].style.transform = `translate(${p * 70}vw,-50%) rotate(5deg)`;
  }
}

// ---------- One scroll loop ----------
const part = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };
let queued = false;
function draw() {
  queued = false;
  if (!calm) { if (scrollY < $('top').offsetHeight) hero(part($('top'))); } else hero(0);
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
const moving = () => !document.body.classList.contains('still') && !document.hidden;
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

  // Mouse: look around the room, tilt cards and the current post
  const eye = { x: 0, y: 0, tx: 0, ty: 0 };
  if (matchMedia('(hover:hover)').matches) {
    addEventListener('pointermove', e => { eye.tx = e.clientX / innerWidth - .5; eye.ty = e.clientY / innerHeight - .5; }, { passive: true });
    all('.edu article, .show img').forEach(el => {
      el.addEventListener('pointermove', e => {
        if (!moving()) return;
        const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
        el.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 12}deg) scale(1.02)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  // Idle loop: hero words and ring drift, big text bands speed up and lean with the scroll
  const bands = all('.marq div'), badge = document.querySelector('.mid b'), roomEl = $('room');
  let last = performance.now(), lastY = scrollY, speed = 0;
  const tick = t => {
    const dt = Math.min(50, t - last) / 1000; last = t;
    if (moving()) {
      speed += ((scrollY - lastY) - speed) * .12; const v = clamp(speed / 60, -1, 1);
      if (scrollY < $('top').offsetHeight) {
        time += dt; eye.x += (eye.tx - eye.x) * .07; eye.y += (eye.ty - eye.y) * .07;
        roomEl.style.perspectiveOrigin = `${50 + eye.x * 16}% ${50 + eye.y * 16}%`;
        hero(part($('top')));
      }
      bands.forEach(b => { const a = b.getAnimations()[0]; if (a) a.playbackRate = 1 + Math.abs(v) * 5; b.parentNode.style.setProperty('--lean', `${-v * 9}deg`); });
      badge.style.transform = `rotate(${v * 180}deg)`;
    }
    lastY = scrollY; requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// ---------- Intro screen: about two seconds, any click, key or scroll skips it ----------
function playIntro() {
  const el = document.createElement('div'), ease = 'cubic-bezier(.76,0,.2,1)'; let done = false;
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
    letters.forEach((c, i) => c.animate([{ transform: 'none' }, { transform: 'translateY(-115%)' }], { duration: 420, delay: i * 18, easing: ease, fill: 'forwards' }));
    [num, bar].forEach(x => x.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' }));
    all('.cols i', el).forEach((c, i) => c.animate([{ transform: 'none' }, { transform: `translateY(${i % 2 ? 101 : -101}%)` }], { duration: 800, delay: 300 + i * 60, easing: ease, fill: 'forwards' }));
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
