// КАРМИОН: Telegram-бот (Supabase Edge Function).
// Секретов в этом файле нет: ключ бота лежит в секрете BOT_TOKEN,
// тексты расшифровываются ключом из таблицы calc_keys. Даты рождения не сохраняются.

const env = (k) => Deno.env.get(k) || '';
const TOKEN = env('BOT_TOKEN').trim();
const SB_URL = env('SUPABASE_URL');
const BASE = env('BOT_BASE') || 'https://star.karmion.net.ua';
const AUTHOR = 'Tasya_tsvir';

// ---------- Тексты бота ----------
const S = {
  ru: {
    hello: '✨ <b>Кармион – звезда вашей судьбы</b>\n\nНапишите дату рождения, и я построю вашу звезду и покажу часть расшифровки <b>бесплатно</b>.\n\nСначала выберите язык:',
    ask: '📅 Напишите дату рождения цифрами: день, месяц, год.\n\nНапример: 26.04.1984',
    bad: '🙂 Не получилось разобрать дату. Напишите её цифрами: день, месяц, год.\n\nНапример: 26.04.1984',
    star: 'Ваша звезда «Кармион»', free: 'Бесплатная часть', more: 'Что ещё скрыто в вашей звезде',
    locked: 'открывается в полной расшифровке',
    full: 'В полной расшифровке – все шесть Лучей целиком, родовая задача, СЖ и ОПВ, связки чисел и два вида прогностики. Её можно сохранить в PDF.',
    buy: '🔓 Хочу полную расшифровку', again: '📅 Другая дата', site: '🌐 Сайт',
    msg: (d) => `Добрый день! Хочу полную расшифровку «Кармион». Дата рождения: ${d}`,
    err: 'Что-то пошло не так. Попробуйте, пожалуйста, ещё раз через минуту.',
    task: 'Родовая задача', sj: 'СЖ – Сожаление прошлого воплощения', opv: 'ОПВ – Ошибка прошлого воплощения',
    rays: ['Луч 1 – Число Сознания','Луч 2 – Число Характера','Луч 3 – Число Судьбы','Луч 4 – Число Жизненного Пути','Луч 5 – Ядро Личной Силы','Луч 6 – Глобальный Вектор'],
    page: 'index.html', start: 'Начать', about: 'Звезда «Кармион» по дате рождения. Напишите дату, и бот бесплатно построит вашу звезду и покажет часть расшифровки.',
  },
  ua: {
    hello: '✨ <b>Карміон – зірка вашої долі</b>\n\nНапишіть дату народження, і я побудую вашу зірку та покажу частину розшифровки <b>безкоштовно</b>.\n\nСпочатку оберіть мову:',
    ask: '📅 Напишіть дату народження цифрами: день, місяць, рік.\n\nНаприклад: 26.04.1984',
    bad: '🙂 Не вдалося розібрати дату. Напишіть її цифрами: день, місяць, рік.\n\nНаприклад: 26.04.1984',
    star: 'Ваша зірка «Карміон»', free: 'Безкоштовна частина', more: 'Що ще приховано у вашій зірці',
    locked: 'відкривається в повній розшифровці',
    full: 'У повній розшифровці – усі шість Променів повністю, Місяць втілення, ЖЖ і ПМВ, зв’язки чисел і два види прогностики. Її можна зберегти в PDF.',
    buy: '🔓 Хочу повну розшифровку', again: '📅 Інша дата', site: '🌐 Сайт',
    msg: (d) => `Добрий день! Хочу повну розшифровку «Карміон». Дата народження: ${d}`,
    err: 'Щось пішло не так. Спробуйте, будь ласка, ще раз за хвилину.',
    task: 'Місяць втілення (МВ)', sj: 'ЖЖ – Жаль життя', opv: 'ПМВ – Помилка минулого втілення',
    rays: ['Промінь 1 – Число Свідомості','Промінь 2 – Число Характеру','Промінь 3 – Число Долі','Промінь 4 – Число Життєвого Шляху','Промінь 5 – Ядро Особистої Сили','Промінь 6 – Глобальний Вектор'],
    page: 'index-ua.html', start: 'Почати', about: 'Зірка «Карміон» за датою народження. Напишіть дату, і бот безкоштовно побудує вашу зірку та покаже частину розшифровки.',
  },
  en: {
    hello: '✨ <b>Karmion – your star of destiny</b>\n\nSend me a birth date, and I will build your star and show part of the reading <b>for free</b>.\n\nFirst, choose a language:',
    ask: '📅 Send a birth date in numbers: day, month, year.\n\nFor example: 26.04.1984',
    bad: '🙂 I could not read that date. Please write it in numbers: day, month, year.\n\nFor example: 26.04.1984 (26 April)',
    star: 'Your Star of Karmion', free: 'Free part', more: 'What else is hidden in your star',
    locked: 'opens in the full reading',
    full: 'The full reading includes all six Rays, the Month of Incarnation, RPI and MPI, the number combinations and two kinds of forecast. You can save it as a PDF.',
    buy: '🔓 I want the full reading', again: '📅 Another date', site: '🌐 Website',
    msg: (d) => `Hello! I would like the full Karmion reading. Birth date (day.month.year): ${d}`,
    err: 'Something went wrong. Please try again in a minute.',
    task: 'Month of Incarnation (MI)', sj: 'RPI – Regret of the Past Incarnation', opv: 'MPI – Mistake of the Past Incarnation',
    rays: ['Ray 1 – Consciousness Number','Ray 2 – Character Number','Ray 3 – Destiny Number','Ray 4 – Life Path Number','Ray 5 – Core of Personal Power','Ray 6 – Global Vector'],
    page: 'index-en.html', start: 'Start', about: 'Your Star of Karmion by birth date. Send a date, and the bot will build your star and show part of the reading for free.',
  },
};
const LANGS = ['ru', 'ua', 'en'];

// ---------- Расчёт (тот же, что в калькуляторе) ----------
const digitSum = (n) => String(Math.abs(n)).split('').reduce((a, d) => a + Number(d), 0);
const reduceTo = (n, max) => { while (n > max) n = digitSum(n); return n; };
export function calc(day, month, year) {
  let dt = day; while (dt > 22) dt -= 22;
  const diff = Math.abs(dt - month);
  let sj = diff + dt; while (sj > 22) sj -= 22;
  const opv = diff === 0 ? 22 : diff;
  const luch1 = day <= 22 ? day : Math.floor(day / 10) + day % 10;
  const textKey1 = reduceTo(day, 9);
  const luch2 = month, luch3 = reduceTo(year, 22);
  const luch4 = reduceTo(luch1 + luch2 + luch3, 9);
  const luch5 = reduceTo(luch1 + luch2 + luch3 + luch4, 22);
  const luch6 = reduceTo(luch1 + luch2 + reduceTo(luch3, 9), 22);
  return { rodMonth: month, sj, opv, luch1, textKey1, luch2, luch3, luch4, luch5, luch6 };
}

export function parseDate(text) {
  const t = String(text).trim();
  let m = t.match(/^(\d{1,2})[\s.,\/\-]+(\d{1,2})[\s.,\/\-]+(\d{4})\D{0,3}$/), d, mo, y;
  if (m) [d, mo, y] = [+m[1], +m[2], +m[3]];
  else if ((m = t.match(/^(\d{4})-(\d{2})-(\d{2})$/))) [y, mo, d] = [+m[1], +m[2], +m[3]];
  else if ((m = t.match(/^(\d{2})(\d{2})(\d{4})$/))) [d, mo, y] = [+m[1], +m[2], +m[3]];
  else return null;
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (y < 1900 || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d || dt.getTime() > Date.now() + 864e5) return null;
  return { d, mo, y, s: `${String(d).padStart(2, '0')}.${String(mo).padStart(2, '0')}.${y}` };
}

// ---------- Тексты расшифровок ----------
const PACKS = {};
let cryptoKey = null;
function serviceKey() {
  if (env('SUPABASE_SERVICE_ROLE_KEY')) return env('SUPABASE_SERVICE_ROLE_KEY');
  try { return Object.values(JSON.parse(env('SUPABASE_SECRET_KEYS')))[0]; } catch { return ''; }
}
async function pack(lang) {
  if (PACKS[lang]) return PACKS[lang];
  if (!cryptoKey) {
    const k = serviceKey(), h = { apikey: k };
    if (k.startsWith('ey')) h.Authorization = `Bearer ${k}`;
    const r = await fetch(`${SB_URL}/rest/v1/calc_keys?id=eq.texts&select=k`, { headers: h });
    const j = await r.json();
    if (!r.ok || !j[0]) throw new Error('calc_keys: ' + r.status + ' ' + (j.message || 'пусто'));
    cryptoKey = await crypto.subtle.importKey('raw', Uint8Array.from(atob(j[0].k), (c) => c.charCodeAt(0)), 'AES-GCM', false, ['decrypt']);
  }
  const r = await fetch(`${BASE}/texts-${lang}.enc`);
  if (!r.ok) throw new Error('texts: ' + r.status);
  const b = new Uint8Array(await r.arrayBuffer());
  const p = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, cryptoKey, b.slice(12));
  return PACKS[lang] = JSON.parse(new TextDecoder().decode(p));
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Разметка калькулятора → абзацы Telegram
export function paras(text) {
  return String(text || '').replace(/###\s*([^\n]+)\n?/g, '\n\n**$1**\n\n').split(/\n\s*\n+/).map((p) =>
    esc(p.replace(/\n\s*—\s/g, '\u0001— ').replace(/\s*\n\s*/g, ' ').replace(/ {2,}/g, ' ').trim()).replace(/\u0001/g, '\n')
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\*\*/g, '')).filter(Boolean);
}
export function teaser(text, max = 230) {
  const t = String(text || '').replace(/###[^\n]*\n?/g, '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
  let out = '';
  for (const s of t.match(/[^.!?]+[.!?]+/g) || [t]) { if (out && (out + s).length > max) break; out += s; if (out.length > 120) break; }
  if (out.length > max + 60) out = out.slice(0, max).replace(/\s+\S*$/, '');
  return esc(out.trim().replace(/[.!?…]+$/, '')) + '…';
}
function chunks(ps, max = 3800) {
  const out = []; let cur = '';
  for (const p of ps) { if (cur && (cur + p).length + 2 > max) { out.push(cur); cur = ''; } cur += (cur ? '\n\n' : '') + p; }
  if (cur) out.push(cur);
  return out;
}

// ---------- Картинка звезды ----------
const ART = {};
const pipe = async (bytes, s) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(s)).arrayBuffer());
const crcT = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
function chunk(type, data) {
  const b = new Uint8Array(12 + data.length), v = new DataView(b.buffer);
  v.setUint32(0, data.length); for (let i = 0; i < 4; i++) b[4 + i] = type.charCodeAt(i); b.set(data, 8);
  let c = 0xffffffff; for (let i = 4; i < 8 + data.length; i++) c = crcT[(c ^ b[i]) & 255] ^ (c >>> 8);
  v.setUint32(8 + data.length, (c ^ 0xffffffff) >>> 0); return b;
}
export async function starPng(lang, r) {
  if (!ART.meta) {
    const res = await fetch(`${BASE}/bot/star.json`); if (!res.ok) throw new Error('star: ' + res.status);
    ART.meta = await res.json();
  }
  const M = ART.meta;
  if (!ART[lang]) {
    const res = await fetch(`${BASE}/bot/star-${lang}.bin`); if (!res.ok) throw new Error('star: ' + res.status);
    ART[lang] = await pipe(await res.arrayBuffer(), new DecompressionStream('deflate'));
  }
  const px = ART[lang].slice();
  for (const [k, [x, y]] of Object.entries(M.pos)) {
    const [w, h, b64] = M.glyphs[k.startsWith('luch') ? 'big' : 'small'][r[k] - 1];
    const g = await pipe(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)), new DecompressionStream('deflate'));
    const x0 = x - (w >> 1), y0 = y - (h >> 1);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (g[j * w + i]) px[(y0 + j) * M.w + x0 + i] = g[j * w + i];
  }
  const raw = new Uint8Array((M.w + 1) * M.h);
  for (let j = 0; j < M.h; j++) raw.set(px.subarray(j * M.w, (j + 1) * M.w), j * (M.w + 1) + 1);
  const hd = new Uint8Array(13), v = new DataView(hd.buffer);
  v.setUint32(0, M.w); v.setUint32(4, M.h); hd[8] = 8; hd[9] = 3;
  return new Blob([Uint8Array.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', hd), chunk('PLTE', Uint8Array.from(M.pal)),
    chunk('IDAT', await pipe(raw, new CompressionStream('deflate'))), chunk('IEND', new Uint8Array(0))], { type: 'image/png' });
}

// ---------- Telegram ----------
async function tg(method, body) {
  const form = body instanceof FormData;
  const r = await fetch(`https://api.telegram.org/bot${TOKEN}/${method}`, {
    method: 'POST', body: form ? body : JSON.stringify(body), headers: form ? {} : { 'Content-Type': 'application/json' } });
  const j = await r.json();
  if (!j.ok) throw new Error(method + ': ' + j.description);
  return j.result;
}
const say = (chat_id, text, extra = {}) => tg('sendMessage', { chat_id, text, parse_mode: 'HTML', link_preview_options: { is_disabled: true }, ...extra });
const langRow = (f) => [['Русский', 'ru'], ['Українська', 'ua'], ['English', 'en']].map(([t, l]) => ({ text: t, callback_data: f(l) }));
const guess = (u) => { const c = String(u?.language_code || '').slice(0, 2); return c === 'uk' ? 'ua' : ['ru', 'be', 'kk'].includes(c) ? 'ru' : c === 'en' ? 'en' : 'ua'; };
const ask = (chat, l, key = 'ask') => say(chat, S[l][key], { reply_markup: { force_reply: true, input_field_placeholder: '26.04.1984' } });
const langOfPrompt = (t) => t && LANGS.find((l) => t === S[l].ask || t === S[l].bad);

export async function sendReading(chat, l, date) {
  tg('sendChatAction', { chat_id: chat, action: 'upload_photo' }).catch(() => {});
  const P = await pack(l), t = S[l], r = calc(date.d, date.mo, date.y);
  const cap = `<b>${t.star}</b>\n${date.s}`;
  try {
    const f = new FormData();
    f.append('chat_id', String(chat)); f.append('caption', cap); f.append('parse_mode', 'HTML');
    f.append('photo', await starPng(l, r), 'karmion.png');
    await tg('sendPhoto', f);
  } catch (e) {
    console.error('photo', e.message);
    await say(chat, cap + '\n\n' + t.rays.map((n, i) => `${n}: <b>${r['luch' + (i + 1)]}</b>`).join('\n'));
  }
  // Луч 1: бесплатно и полностью
  const one = [`🎁 <b>${t.free}: ${t.rays[0]} (${r.luch1})</b>`, ...paras(P.luch1_texts[r.textKey1]), ...paras(P.luch1_texts['day_' + date.d])];
  for (const c of chunks(one)) await say(chat, c);
  // Остальное: начало текста
  const row = (n, v, txt) => `<b>${n}: ${v}</b>\n${txt}`;
  const rest = [`🔒 <b>${t.more}</b>`,
    row(t.task, r.rodMonth, teaser(P.tasks[r.rodMonth]?.[1])),
    row(t.sj, r.sj, teaser(P.sj_texts[r.sj])),
    row(t.opv, r.opv, `<i>${t.locked}</i>`),
    ...[2, 3, 4, 5, 6].map((n) => row(t.rays[n - 1], r['luch' + n], teaser(P[`luch${n}_texts`][r['luch' + n]]))),
    t.full];
  const cs = chunks(rest);
  for (let i = 0; i < cs.length; i++) await say(chat, cs[i], i < cs.length - 1 ? {} : { reply_markup: { inline_keyboard: [
    [{ text: t.buy, url: `https://t.me/${AUTHOR}?text=${encodeURIComponent(t.msg(date.s))}` }],
    [{ text: t.again, callback_data: 'n:' + l }, { text: t.site, url: 'https://karmion.net.ua/' + t.page }],
    langRow((x) => `d:${x}:${date.s}`).filter((b) => !b.callback_data.startsWith(`d:${l}:`)),
  ] } });
}

export async function handle(u) {
  const q = u.callback_query, m = u.message;
  const chat = q ? q.message?.chat : m?.chat;
  if (!chat || chat.type !== 'private') return;
  let l = guess((q || m).from);
  try {
    if (q) {
      await tg('answerCallbackQuery', { callback_query_id: q.id }).catch(() => {});
      const [k, x, ds] = String(q.data).split(':');
      if (!LANGS.includes(x)) return;
      l = x;
      const date = k === 'd' && parseDate(ds);
      return date ? await sendReading(chat.id, l, date) : await ask(chat.id, l);
    }
    if (/^\/start/.test(m.text || '')) return await say(chat.id, S[l].hello, { reply_markup: { inline_keyboard: [langRow((x) => 'l:' + x)] } });
    l = langOfPrompt(m.reply_to_message?.text) || l;
    const date = parseDate(m.text || '');
    return date ? await sendReading(chat.id, l, date) : await ask(chat.id, l, 'bad');
  } catch (e) {
    console.error('update', e.message);
    await say(chat.id, S[l].err).catch(() => {});
  }
}

async function secret() {
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('karmion-webhook:' + TOKEN));
  return Array.from(new Uint8Array(h), (b) => b.toString(16).padStart(2, '0')).join('');
}

// Открыть адрес функции в браузере: бот сам себя подключает и пишет, всё ли в порядке
async function setup(req) {
  const out = [], step = async (name, f) => { try { const x = await f(); out.push(`OK   ${name}${x ? ': ' + x : ''}`); return true; } catch (e) { out.push(`НЕТ  ${name}: ${String(e.message).replaceAll(TOKEN || '\u0000', '***')}`); return false; } };
  const name = new URL(req.url).pathname.split('/').filter((x) => x && x !== 'functions' && x !== 'v1')[0];
  if (!TOKEN) out.push('НЕТ  ключ бота: добавьте секрет BOT_TOKEN');
  else if (await step('ключ бота', async () => '@' + (await tg('getMe', {})).username)) {
    for (const l of LANGS) await step('тексты ' + l, async () => { await pack(l); });
    await step('картинка звезды', async () => { await starPng('ru', calc(26, 4, 1984)); });
    await step('подключение к Telegram', async () => { await tg('setWebhook', { url: `${SB_URL}/functions/v1/${name}`, secret_token: await secret(), allowed_updates: ['message', 'callback_query'], max_connections: 20 }); });
    await step('описание', async () => {
      for (const [l, c] of [['ua', undefined], ['ru', 'ru'], ['ua', 'uk'], ['en', 'en']]) {
        const x = c ? { language_code: c } : {};
        await tg('setMyDescription', { description: S[l].about, ...x });
        await tg('setMyCommands', { commands: [{ command: 'start', description: S[l].start }], ...x });
      }
    });
  }
  const good = out.every((x) => x.startsWith('OK'));
  return new Response(`КАРМИОН БОТ\n\n${out.join('\n')}\n\n${good ? 'ВСЁ ГОТОВО. Откройте бота в Telegram и нажмите Start.' : 'Есть ошибка. Пришлите снимок этого экрана.'}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
}

export async function serve(req) {
  if (req.method === 'GET') return setup(req);
  if (!TOKEN || req.headers.get('x-telegram-bot-api-secret-token') !== await secret()) return new Response('no', { status: 401 });
  let u; try { u = await req.json(); } catch { return new Response('ok'); }
  const job = handle(u);
  if (globalThis.EdgeRuntime?.waitUntil) EdgeRuntime.waitUntil(job); else await job;
  return new Response('ok');
}
Deno.serve(serve);
