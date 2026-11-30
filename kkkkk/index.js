'use strict';
/* ====== TELEGRAM SOZLAMALARI ====== */
const BOT_TOKEN = '8725691747:AAEhslmb_B_Yv-VIky91SgUS0TcwXu8xHtw'; // BotFather bergan token
const CHAT_ID   = '-1005912534297';                                  // kanal ID

const COURSES = [
  {n:'Frontend', i:'🌐', d:'HTML, CSS va JavaScript yordamida zamonaviy va moslashuvchan saytlar yaratishni o\'rganasiz.', t:'Web dasturlash'},
  {n:'Python', i:'🐍', d:'Dasturlash asoslaridan boshlab amaliy loyihalargacha — Python tilida.', t:'Dasturlash'},
  {n:'Android', i:'📱', d:'Android ilovalarini noldan yaratish va ularni ishga tushirish.', t:'Mobil ilovalar'},
  {n:'PHP', i:'⚙️', d:'Server tomoni dasturlash: dinamik saytlar va ma\'lumotlar bazasi bilan ishlash.', t:'Backend'},
  {n:'Grafik dizayn', i:'🎨', d:'Logotip, banner va ijtimoiy tarmoq uchun zamonaviy dizayn yaratish.', t:'Dizayn'},
  {n:'3Ds Max', i:'🧊', d:'3D modellashtirish va vizualizatsiya asoslari.', t:'3D'},
  {n:'Kiber-xavfsizlik', i:'🛡️', d:'Axborot xavfsizligi asoslari va himoya usullari.', t:'13 yoshdan'},
  {n:'RoboTexnika', i:'🤖', d:'Bolalar robot yasashni o\'rganadi va texnikaga qiziqish orttiradi.', t:'6–12 yosh'}
];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---- Kurs kartalari va select ---- */
$('#courseGrid').innerHTML = COURSES.map(c => `
  <article class="glass course"><div class="ico">${c.i}</div><span class="tag">${c.t}</span>
  <h3>${c.n}</h3><p>${c.d}</p>
  <a href="#royxat" class="btn btn-ghost" data-link data-course="${c.n}">Yozilish</a></article>`).join('');
const sel = $('select[name=course]');
COURSES.forEach(c => sel.add(new Option(c.n, c.n)));

/* ---- Sahifalar (hash router) ---- */
const pages = $$('.page'), links = $$('nav a[data-link]');
function route() {
  const id = (location.hash || '#bosh').slice(1);
  const page = pages.find(p => p.id === id) || pages[0];
  pages.forEach(p => p.classList.toggle('show', p === page));
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + page.id));
  window.scrollTo({top: 0, behavior: 'smooth'});
  $('#menu').classList.remove('open'); burger.setAttribute('aria-expanded', 'false');
  if (page.id === 'bosh') runCounters();
}
const burger = $('.burger');
burger.onclick = () => { const o = $('#menu').classList.toggle('open'); burger.setAttribute('aria-expanded', o); };
addEventListener('hashchange', route);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-course]'); if (b) sel.value = b.dataset.course;
  const btn = e.target.closest('.btn'); if (!btn) return;
  const r = btn.getBoundingClientRect(), s = Math.max(r.width, r.height), el = document.createElement('span');
  el.className = 'ripple'; el.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
  btn.appendChild(el); setTimeout(() => el.remove(), 600);
});

/* ---- Hero: yozilayotgan kod ---- */
const snippet = `const maktab = "Meta IT School";\nconst shahar = "Andijon";\n\nmaktab.kurslar = [\n  "Frontend", "Python",\n  "Android", "PHP",\n  "Dizayn", "Kiber-xavfsizlik"\n];\n\nsen.yozil(maktab); // ✔ tayyor`;
(function type(i = 0) {
  const t = $('#typed'); if (!t) return;
  t.textContent = snippet.slice(0, i);
  if (i <= snippet.length) setTimeout(() => type(i + 1), 38);
})();

/* ---- Raqamlar animatsiyasi ---- */
function runCounters() {
  $$('[data-count]').forEach(el => {
    const end = parseFloat(el.dataset.count), dec = end % 1 ? 1 : 0, t0 = performance.now();
    (function step(t) {
      const p = Math.min((t - t0) / 1200, 1);
      el.textContent = (end * (1 - Math.pow(1 - p, 3))).toFixed(dec) + (p === 1 ? el.dataset.suffix : '');
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  });
}

/* ---- Toast ---- */
let tt;
function toast(msg, type) {
  const t = $('#toast'); t.textContent = msg; t.className = 'show ' + type;
  clearTimeout(tt); tt = setTimeout(() => t.className = '', 4500);
}

/* ---- Telefon formati ---- */
const phone = $('input[name=phone]');
phone.addEventListener('input', () => {
  let d = phone.value.replace(/\D/g, '');
  if (d.startsWith('998')) d = d.slice(3);
  d = d.slice(0, 9);
  const p = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean);
  phone.value = '+998' + (p.length ? ' ' + p.join(' ') : '');
});
phone.addEventListener('focus', () => { if (!phone.value) phone.value = '+998 '; });

/* ---- Forma ---- */
const form = $('#regForm');
function setErr(input, msg) {
  const l = input.closest('label'); l.classList.toggle('err', !!msg); $('small', l).textContent = msg || '';
  return !msg;
}
function validate() {
  const f = form.elements;
  const name = f.name.value.trim().split(/\s+/);
  const age = +f.age.value;
  return [
    setErr(f.name, name.length >= 2 && name.every(x => x.length > 1) ? '' : 'Ism va familiyangizni to\'liq kiriting'),
    setErr(f.phone, f.phone.value.replace(/\D/g, '').length === 12 ? '' : 'Telefon raqamini to\'liq kiriting'),
    setErr(f.age, age >= 5 && age <= 70 ? '' : 'Yoshingizni to\'g\'ri kiriting (5–70)'),
    setErr(f.course, f.course.value ? '' : 'Yo\'nalishni tanlang')
  ].every(Boolean);
}
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (!validate()) return;
  const f = form.elements, btn = $('button[type=submit]', form);
  const esc = s => s.replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'}[c]));
  const text = `🎓 <b>Yangi o'quvchi arizasi</b>\n\n👤 <b>Ism familiya:</b> ${esc(f.name.value.trim())}\n📞 <b>Telefon:</b> ${esc(f.phone.value)}\n🎂 <b>Yoshi:</b> ${esc(f.age.value)}\n📚 <b>Yo'nalish:</b> ${esc(f.course.value)}\n🕒 ${new Date().toLocaleString('uz-UZ')}`;
  btn.classList.add('loading');
  try {
    const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({chat_id: CHAT_ID, text, parse_mode: 'HTML'})
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.description);
    form.reset(); toast('Arizangiz qabul qilindi! Tez orada siz bilan bog\'lanamiz.', 'ok');
  } catch (err) {
    console.error(err);
    const m = String(err.message || err);
    let why = 'Internetni tekshirib, qayta urinib ko\'ring (Telegram ochilmayotgan bo\'lsa, VPN yoqing).';
    if (/chat not found/i.test(m)) why = 'Kanal topilmadi: kanal ID noto\'g\'ri yoki bot kanalga qo\'shilmagan.';
    else if (/unauthorized|not found/i.test(m) && !/chat/i.test(m)) why = 'Bot tokeni noto\'g\'ri yoki bekor qilingan.';
    else if (/forbidden|not enough rights|administrator/i.test(m)) why = 'Botni kanalga administrator qilib, xabar yuborish huquqini bering.';
    toast('Yuborib bo\'lmadi: ' + why, 'bad');
  } finally { btn.classList.remove('loading'); }
});
$$('input,select', form).forEach(i => i.addEventListener('input', () => setErr(i, '')));

$('#yr').textContent = new Date().getFullYear();
route();