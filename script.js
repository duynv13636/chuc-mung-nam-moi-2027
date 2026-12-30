'use strict';

/* ======================================================================
   CONFIG: TẤT CẢ NỘI DUNG BẠN CẦN SỬA NẰM Ở ĐÂY
   Trong các câu chữ, bạn có thể dùng:
     {ten}     tên người yêu          {tenGui}  tên của bạn
     {em}/{Em} cách bạn gọi người ấy  {anh}/{Anh} cách bạn tự xưng
   Ví dụ bạn là "em" và người yêu là "anh": đặt goi: 'anh', xung: 'em'.
   ====================================================================== */
const CONFIG = {
  // --- Tên và cách xưng hô ---
  ten: 'người thương',      // TODO: tên người yêu
  tenGui: 'Người thương em', // TODO: tên của bạn (chữ ký cuối thư)
  goi: 'em',
  xung: 'anh',

  // --- Nhạc nền ---
  music: 'assets/music.mp3',
  volume: 0.55,             // 0 đến 1 (iPhone dùng nút âm lượng của máy)

  // --- Lời chúc hiện ra khi đã qua giao thừa ---
  newYearTitle: 'Chào 2027, cảm ơn vì đã có nhau!',

  // --- 6 tấm ảnh: title = chữ mặt trước, date + note = chữ mặt sau ---
  // Ghi chú nên dưới khoảng 75 ký tự để vừa khung trên điện thoại.
  photos: [
    { src: 'assets/photo1.jpg', title: 'Quán quen',       date: '14/02/2026', note: 'Hai ly cà phê nguội ngắt vì tụi mình mải nói chuyện.' },
    { src: 'assets/photo2.jpg', title: 'Đi biển',         date: '30/04/2026', note: 'Hoàng hôn đẹp lắm, mà {anh} chỉ nhớ lúc {em} cười.' },
    { src: 'assets/photo3.jpg', title: 'Đà Lạt',          date: '20/06/2026', note: 'Lạnh run mà vẫn đòi dậy sớm săn mây cho bằng được.' },
    { src: 'assets/photo4.jpg', title: 'Một chiều mưa',   date: '08/08/2026', note: 'Chung một chiếc ô, ướt mỗi người một bên vai.' },
    { src: 'assets/photo5.jpg', title: 'Trung thu',       date: '25/09/2026', note: 'Trăng tròn, đèn sáng, và tay {em} trong tay {anh}.' },
    { src: 'assets/photo6.jpg', title: 'Giáng sinh',      date: '24/12/2026', note: 'Món quà thích nhất năm nay là được ở cạnh {em}.' },
  ],

  // --- Bức thư: mỗi dòng trong mảng là một đoạn văn ---
  letter: [
    '{Em} thương,',
    'Vậy là tụi mình đã đi cùng nhau trọn một năm 2026. Có những ngày vui đến mức chỉ muốn giữ lại mãi, cũng có những ngày mệt, nhưng ngày nào có {em} thì {anh} cũng thấy nhẹ lòng hơn.',
    'Cảm ơn {em} vì đã kiên nhẫn, đã lắng nghe, và đã chọn ở lại. Những điều nhỏ xíu {em} làm, {anh} đều nhớ hết, dù không phải lúc nào cũng nói ra.',
    'Năm 2027, {anh} chúc {em} thật khỏe, ngủ thật ngon, làm được điều mình thích và cười nhiều hơn năm cũ. Còn chuyện yêu thương {em}, cứ để {anh} lo.',
    'Chúc mừng năm mới, {em} nhé!',
  ],

  // --- Voucher lì xì ---
  voucher: {
    title: 'Voucher Hẹn Hò Năm Mới',
    items: ['1 buổi đi ăn đồ nướng', '1 lần xem phim, {em} chọn phim', 'Ôm miễn phí không giới hạn'],
    sponsor: '{Anh} tài trợ 100%',
    note: 'Dùng được cả năm 2027. Chỉ cần nhắn {anh} một tiếng.',
    qr: '',                 // Muốn có mã QR: bỏ ảnh vào assets rồi đổi thành 'assets/qr.jpg'
  },
};

// 00:00:00 ngày 01/01/2027 giờ Việt Nam (GMT+7)
let NEW_YEAR = Date.parse('2027-01-01T00:00:00+07:00');

// Xem thử khoảnh khắc giao thừa: mở index.html?thu=10 (còn 10 giây) hoặc ?thu=0 (đã qua giao thừa)
const preview = new URLSearchParams(location.search).get('thu');
if (preview !== null) NEW_YEAR = Date.now() + (Number(preview) || 0) * 1000;

/* ====================================================================== */
/* TIỆN ÍCH                                                               */
/* ====================================================================== */
const $ = (id) => document.getElementById(id);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const rand = (a, b) => a + Math.random() * (b - a);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function fill(text) {
  const map = {
    ten: CONFIG.ten, tenGui: CONFIG.tenGui,
    em: CONFIG.goi, Em: capital(CONFIG.goi),
    anh: CONFIG.xung, Anh: capital(CONFIG.xung),
  };
  return text.replace(/\{(\w+)\}/g, (m, k) => map[k] ?? m).normalize('NFC');
}
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
document.querySelectorAll('[data-t]').forEach((n) => { n.textContent = fill(n.textContent); });

/* ====================================================================== */
/* CHUYỂN CẢNH                                                            */
/* ====================================================================== */
const scenes = [1, 2, 3, 4].map((n) => $('scene' + n));
let current = 1;

function goTo(n) {
  current = n;
  scenes.forEach((s, i) => {
    s.classList.toggle('active', i + 1 === n);
    s.classList.toggle('past', i + 1 < n);
    s.inert = i + 1 !== n;
  });
  const scene = scenes[n - 1];
  scene.scrollTop = 0;
  scene.querySelector('[tabindex="-1"]').focus({ preventScroll: true });
  $('backBtn').hidden = n === 1;
  if (n === 1) $('door').classList.remove('opening');
  nextAutoShot = 0.6;
}
document.querySelectorAll('[data-goto]').forEach((b) => b.addEventListener('click', () => goTo(Number(b.dataset.goto))));
$('backBtn').addEventListener('click', () => goTo(current - 1));

/* ====================================================================== */
/* NHẠC NỀN (thiếu file thì nút nhạc tự ẩn, trang vẫn chạy bình thường)   */
/* ====================================================================== */
const music = { audio: null, wanted: true };

function startMusic() {
  if (music.audio || !CONFIG.music) return;
  const audio = music.audio = new Audio();
  audio.loop = true;
  audio.volume = CONFIG.volume;
  audio.addEventListener('error', () => { $('musicBtn').hidden = true; });
  audio.src = CONFIG.music;
  $('musicBtn').hidden = false;
  playMusic();
}
function playMusic() {
  music.audio.play().catch(() => { if (!document.hidden) { music.wanted = false; showMusicState(); } });
}
function showMusicState() {
  $('musicBtn').classList.toggle('off', !music.wanted);
  $('musicBtn').setAttribute('aria-label', music.wanted ? 'Tắt nhạc' : 'Bật nhạc');
}
$('musicBtn').addEventListener('click', () => {
  music.wanted = !music.wanted;
  showMusicState();
  if (music.wanted) playMusic(); else music.audio.pause();
});
// Rời tab thì tạm dừng, quay lại thì phát tiếp
document.addEventListener('visibilitychange', () => {
  if (!music.audio || !music.wanted) return;
  if (document.hidden) music.audio.pause(); else playMusic();
});

/* ====================================================================== */
/* MÀN 1: ĐẾM NGƯỢC & CÁNH CỬA                                            */
/* ====================================================================== */
let isNewYear = false;

function tick() {
  const left = NEW_YEAR - Date.now();
  if (left <= 0) { enterNewYear(); return; }

  const s = Math.ceil(left / 1000);
  const two = (v) => String(v).padStart(2, '0');
  $('cdDays').textContent = two(Math.floor(s / 86400));
  $('cdHours').textContent = two(Math.floor(s / 3600) % 24);
  $('cdMinutes').textContent = two(Math.floor(s / 60) % 60);
  $('cdSeconds').textContent = two(s % 60);

  // Trong 24 giờ cuối, cửa hé dần từ 8 lên 26 độ
  const near = 1 - Math.min(s, 86400) / 86400;
  $('door').style.setProperty('--ajar', (8 + near * 18).toFixed(2) + 'deg');
  setTimeout(tick, (left % 1000) + 15);
}
function enterNewYear() {
  isNewYear = true;
  $('door').classList.add('is-2027');
  $('heroTitle').textContent = fill(CONFIG.newYearTitle).replace('cảm ơn', 'cảm\u00a0ơn');
  $('heroTitle').classList.add('is-2027-title');
}

$('openGift').addEventListener('click', async () => {
  if ($('door').classList.contains('opening')) return;
  startMusic();                       // phải gọi ngay trong sự kiện bấm để trình duyệt cho phát
  $('door').classList.add('opening');
  await wait(calm ? 0 : 950);
  goTo(2);
});

/* ====================================================================== */
/* MÀN 2: POLAROID                                                        */
/* ====================================================================== */
// Góc nghiêng và độ lệch của từng ảnh: [nghiêng, lệch ngang, lệch dọc]
const LAYOUT = [[-4, 0, 6], [2.5, 4, -10], [5, 0, 12], [3, 8, 0], [-3, -6, 14], [-5, 2, -4]];

CONFIG.photos.forEach((p, i) => {
  const [tilt, dx, dy] = LAYOUT[i % LAYOUT.length];
  const li = el('li');
  li.style.setProperty('--dx', dx + 'px');
  li.style.setProperty('--dy', dy + 'px');

  const card = el('button', 'polaroid');
  card.type = 'button';
  card.style.setProperty('--tilt', tilt + 'deg');
  card.setAttribute('aria-pressed', 'false');

  const inner = el('span', 'polaroid-card');
  const front = el('span', 'face face-front');
  const photo = el('span', 'photo');
  const img = el('img');
  img.alt = fill(p.title);
  img.addEventListener('error', () => img.remove()); // thiếu ảnh: còn lại khung gradient
  img.src = p.src;
  photo.append(img);
  front.append(photo, el('span', 'face-title', fill(p.title)));

  const back = el('span', 'face face-back');
  back.append(el('span', '', fill(p.note)), el('time', '', p.date));

  inner.append(front, back);
  card.append(inner);
  li.append(card);
  $('gallery').append(li);

  // Chuột: CSS :hover lo việc lật. Chạm hoặc bàn phím: bấm để lật / lật lại.
  card.addEventListener('click', (e) => {
    if (e.pointerType === 'mouse' && matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const flip = !card.classList.contains('flipped');
    document.querySelectorAll('.polaroid.flipped').forEach((c) => {
      c.classList.remove('flipped');
      c.setAttribute('aria-pressed', 'false');
    });
    card.classList.toggle('flipped', flip);
    card.setAttribute('aria-pressed', String(flip));
  });
});

/* ====================================================================== */
/* CANVAS: BẦU TRỜI SAO + PHÁO HOA (một vòng lặp duy nhất)                */
/* ====================================================================== */
const sky = $('sky').getContext('2d');
const fx = $('fireworks').getContext('2d');
let W = 0, H = 0;
let stars = [];
const wishStars = [];                 // điều ước đã bay tới nơi, tọa độ theo tỉ lệ màn hình
let sparks = [], rockets = [];
let nextAutoShot = 1, shotCount = 0;
const MAX_SPARKS = 900;
const COLORS = ['245,208,138', '255,240,205', '242,167,184', '255,190,120', '190,200,255'];

function resize() {
  const changedWidth = innerWidth !== W;
  W = innerWidth; H = innerHeight;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  for (const c of [sky, fx]) {
    c.canvas.width = W * dpr;
    c.canvas.height = H * dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  if (changedWidth) {                 // bàn phím ảo chỉ đổi chiều cao: giữ nguyên sao
    const count = Math.min(220, Math.round(W * H / 5200));
    stars = Array.from({ length: count }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() ** 3 * 1.5 + 0.45,
      phase: rand(0, 6.28), speed: rand(0.5, 1.9), warm: Math.random() < 0.18,
    }));
  }
}

function drawSky(t, dt) {
  sky.clearRect(0, 0, W, H);
  for (const s of stars) {
    if (!calm) {
      s.x = (s.x + dt * 0.0011 * s.r) % 1;   // trôi rất chậm, sao to trôi nhanh hơn
      s.y = (s.y + dt * 0.0004 * s.r) % 1;
    }
    sky.globalAlpha = calm ? 0.7 : 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
    sky.fillStyle = s.warm ? '#F5D08A' : '#FFF8EB';
    sky.beginPath();
    sky.arc(s.x * W, s.y * H, s.r, 0, 6.29);
    sky.fill();
  }
  for (const s of wishStars) {
    const x = s.x * W, y = s.y * H;
    const size = 11 + (calm ? 0 : Math.sin(t * 1.6 + s.phase) * 3);
    sky.globalAlpha = Math.min(1, (t - s.born) / 1.2);
    const g = sky.createRadialGradient(x, y, 0, x, y, size);
    g.addColorStop(0, 'rgba(255,244,214,1)');
    g.addColorStop(0.2, 'rgba(245,208,138,.85)');
    g.addColorStop(1, 'rgba(245,208,138,0)');
    sky.fillStyle = g;
    sky.fillRect(x - size, y - size, size * 2, size * 2);
  }
  sky.globalAlpha = 1;
}

function explode(x, y) {
  shotCount++;
  const heart = shotCount % 4 === 0;  // cứ 4 quả có 1 quả hình trái tim
  const color = heart ? COLORS[2] : COLORS[Math.floor(Math.random() * COLORS.length)];
  const second = COLORS[Math.floor(Math.random() * COLORS.length)];
  const power = Math.min(W, H) * rand(0.34, 0.48) + 60;
  const count = Math.min(heart ? 64 : 84, MAX_SPARKS - sparks.length);
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    let vx, vy;
    if (heart) {
      vx = 16 * Math.sin(a) ** 3 / 17 * power;
      vy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 17 * power;
    } else {
      const v = power * (i % 3 === 0 ? rand(0.35, 0.6) : rand(0.85, 1.05));
      vx = Math.cos(a) * v; vy = Math.sin(a) * v;
    }
    const life = heart ? 1.9 : rand(1.3, 2.2);
    sparks.push({ x, y, vx, vy, life, max: life, color: !heart && i % 3 === 0 ? second : color });
  }
}
function launch() {
  const targetY = H * rand(0.14, 0.42);
  rockets.push({ x: W * rand(0.15, 0.85), y: H, targetY, vy: -Math.sqrt(2 * 260 * (H - targetY)) - 40 });
}

function drawFireworks(dt) {
  fx.clearRect(0, 0, W, H);

  const auto = current === 3 || (current === 1 && isNewYear);
  if (auto && !calm) {
    nextAutoShot -= dt;
    if (nextAutoShot <= 0) { launch(); nextAutoShot = rand(1.3, 2.6); }
  }
  if (!sparks.length && !rockets.length) return;

  fx.globalCompositeOperation = 'lighter';
  fx.lineCap = 'round';

  rockets = rockets.filter((r) => {
    r.vy += 260 * dt;
    r.y += r.vy * dt;
    const g = fx.createLinearGradient(0, r.y, 0, r.y + 46);
    g.addColorStop(0, 'rgba(255,232,180,.95)');
    g.addColorStop(1, 'rgba(255,232,180,0)');
    fx.strokeStyle = g;
    fx.lineWidth = 2.2;
    fx.beginPath(); fx.moveTo(r.x, r.y); fx.lineTo(r.x, r.y + 46); fx.stroke();
    if (r.y <= r.targetY || r.vy >= -30) { explode(r.x, r.y); return false; }
    return true;
  });

  const drag = Math.exp(-1.9 * dt);
  sparks = sparks.filter((p) => {
    p.life -= dt;
    if (p.life <= 0) return false;
    p.vx *= drag;
    p.vy = p.vy * drag + 62 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    const k = p.life / p.max;
    const flicker = k < 0.4 ? rand(0.4, 1) : 1;
    // Vệt sáng kéo theo hướng bay
    fx.strokeStyle = `rgba(${p.color},${(k * 0.55 * flicker).toFixed(3)})`;
    fx.lineWidth = 1.6;
    fx.beginPath(); fx.moveTo(p.x, p.y); fx.lineTo(p.x - p.vx * 0.13, p.y - p.vy * 0.13); fx.stroke();
    fx.fillStyle = `rgba(${p.color},${(Math.min(1, k * 1.5) * flicker).toFixed(3)})`;
    fx.beginPath(); fx.arc(p.x, p.y, 1.7, 0, 6.29); fx.fill();
    return true;
  });
  fx.globalCompositeOperation = 'source-over';
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min((now - lastFrame) / 1000, 0.05);
  lastFrame = now;
  drawSky(now / 1000, dt);
  drawFireworks(dt);
  requestAnimationFrame(frame);       // trình duyệt tự dừng khi ẩn tab
}

/* ====================================================================== */
/* MÀN 3: CHẠM ĐỂ BẮN PHÁO HOA & THẢ ĐÈN TRỜI                             */
/* ====================================================================== */
$('scene3').addEventListener('click', (e) => {
  if (e.target.closest('.wish-panel')) return;
  explode(e.clientX, e.clientY);
});

$('wishForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $('wishInput');
  const wish = input.value.trim();
  if (!wish) {
    $('wishStatus').textContent = 'Viết một điều ước trước đã nhé.';
    input.focus();
    return;
  }
  input.value = '';
  if (matchMedia('(pointer: coarse)').matches) input.blur(); // đóng bàn phím để thấy đèn bay
  $('wishStatus').textContent = 'Đèn đang bay lên. Tới nơi, điều ước sẽ thành một ngôi sao.';
  releaseLantern(wish);
});

function releaseLantern(wish) {
  const lantern = el('div', 'lantern');
  const sway = el('div', 'lantern-sway');
  sway.append(el('div', 'lantern-body' + (wish.length > 32 ? ' long' : ''), wish));
  lantern.append(sway);

  const startX = W * rand(0.3, 0.7);
  const endX = W * rand(0.12, 0.88);
  const endY = H * rand(0.1, 0.32);
  lantern.style.left = startX + 'px';
  $('lanterns').append(lantern);

  const height = lantern.offsetHeight;
  const rise = endY - (H - height / 2);  // tâm đèn đi từ đáy màn hình tới endY
  const dx = endX - startX;
  const move = lantern.animate([
    { transform: `translate(0, ${height}px) scale(1)`, opacity: 0.6 },
    { transform: `translate(${dx * 0.12}px, ${rise * 0.38}px) scale(.96)`, opacity: 1, offset: 0.28 },
    { transform: `translate(${dx * 0.6}px, ${rise * 0.76}px) scale(.5)`, opacity: 1, offset: 0.68 },
    { transform: `translate(${dx}px, ${rise}px) scale(.07)`, opacity: 0.7 },
  ], { duration: calm ? 6000 : 15000, easing: 'linear', fill: 'both' });

  move.onfinish = () => {
    lantern.remove();
    wishStars.push({ x: endX / W, y: endY / H, phase: rand(0, 6.28), born: performance.now() / 1000 });
    if (wishStars.length > 40) wishStars.shift();
  };
}

/* ====================================================================== */
/* MÀN 4: PHONG BÌ, THƯ ĐÁNH MÁY, VOUCHER                                 */
/* ====================================================================== */
$('envelope').addEventListener('click', async () => {
  const env = $('envelope');
  if (env.classList.contains('open')) return;
  env.classList.add('open');
  await wait(calm ? 0 : 1700);
  env.classList.add('gone');
  await wait(calm ? 0 : 450);
  env.hidden = true;
  $('letterHead').hidden = true;
  $('letter').hidden = false;
  typeLetter();
});

async function typeLetter() {
  const body = $('letterBody');
  const scene = $('scene4');
  const caret = el('span', 'caret');
  let skip = calm, follow = true;

  // Dựng sẵn toàn bộ chữ ở dạng trong suốt để dòng không nhảy khi đang gõ
  const lines = [...CONFIG.letter, '{tenGui}'].map((text, i, all) => {
    const p = el('p', i === all.length - 1 ? 'sign' : '');
    const typed = el('span');
    const rest = el('span', 'untyped', fill(text));
    p.append(typed, rest);
    body.append(p);
    return { typed, rest, chars: Array.from(fill(text)) };
  });

  $('letter').addEventListener('click', () => { skip = true; }, { once: true });
  for (const type of ['wheel', 'touchmove']) {
    scene.addEventListener(type, () => { follow = false; }, { once: true, passive: true });
  }

  await wait(calm ? 0 : 800);
  for (const { typed, rest, chars } of lines) {
    typed.after(caret);
    for (let i = 0; i < chars.length && !skip; i++) {
      typed.textContent += chars[i];
      rest.textContent = chars.slice(i + 1).join('');
      if (follow) {                   // cuộn theo con trỏ trên màn hình nhỏ
        const over = caret.getBoundingClientRect().bottom - (innerHeight - 90);
        if (over > 0) scene.scrollBy({ top: over + 60, behavior: 'smooth' });
      }
      await wait('.!?'.includes(chars[i]) ? 380 : ',:'.includes(chars[i]) ? 170 : 38);
    }
    typed.textContent = chars.join('');
    rest.textContent = '';
    if (!skip) await wait(350);
  }

  $('letterHint').hidden = true;
  $('openVoucher').hidden = false;
  if (follow) $('openVoucher').scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
}

const voucher = $('voucher');
$('voucherTitle').textContent = fill(CONFIG.voucher.title);
$('voucherItems').append(...CONFIG.voucher.items.map((t) => el('li', '', fill(t))));
$('voucherSponsor').textContent = fill(CONFIG.voucher.sponsor);
$('voucherNote').textContent = fill(CONFIG.voucher.note);
if (CONFIG.voucher.qr) {
  const qr = $('voucherQr');
  qr.addEventListener('load', () => { qr.hidden = false; });
  qr.src = CONFIG.voucher.qr;
}
$('openVoucher').addEventListener('click', () => voucher.showModal());
$('closeVoucher').addEventListener('click', () => voucher.close());
voucher.addEventListener('click', (e) => { // bấm ra ngoài để đóng
  const r = voucher.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) voucher.close();
});

/* ====================================================================== */
/* KHỞI ĐỘNG                                                              */
/* ====================================================================== */
addEventListener('resize', resize);
resize();
tick();
requestAnimationFrame(frame);
