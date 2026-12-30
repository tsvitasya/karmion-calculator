// ===================== КАРМИОН: ТЕКСТЫ РАСШИФРОВОК =====================
// Тексты лежат в зашифрованных файлах texts-<язык>.enc. Ключ хранится в Supabase
// и выдаётся только после входа (таблица calc_keys, правило для authenticated).
const READY_LANGS = ['ru', 'ua', 'en'];          // языки, для которых готовы тексты
const TEXTS_VERSION = '7';           // увеличить после замены .enc, чтобы обновился кэш
const PACKS = {};
let textsKey = null, textsLocked = false;

async function fetchKey(){
  if (textsKey) return textsKey;
  const { data, error } = await supabaseClient.from('calc_keys').select('k').eq('id', 'texts').maybeSingle();
  if (error || !data) return null;
  const raw = Uint8Array.from(atob(data.k), c => c.charCodeAt(0));
  textsKey = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
  return textsKey;
}
async function loadPack(lang){
  if (PACKS[lang]) return;
  const key = await fetchKey();
  if (!key) throw new Error('no key');
  const res = await fetch(`texts-${lang}.enc?v=${TEXTS_VERSION}`);
  if (!res.ok) throw new Error('texts ' + res.status);
  const buf = new Uint8Array(await res.arrayBuffer());
  const plain = await crypto.subtle.decrypt({ name:'AES-GCM', iv: buf.slice(0,12) }, key, buf.slice(12));
  PACKS[lang] = JSON.parse(new TextDecoder().decode(plain));
  textsLocked = true;
  document.getElementById('lock-mark').hidden = !textsLocked;
}
async function ensureTexts(){
  const btn = document.getElementById('btn-calc');
  btn.disabled = true;
  try {
    await loadPack(LANG);
    showError('');
    return true;
  } catch(e){
    showError(T('errTexts'));
    return false;
  } finally { btn.disabled = false; }
}
function clearTexts(){ textsKey = null; Object.keys(PACKS).forEach(k => delete PACKS[k]); }

function D(...path){
  const get = (o) => path.reduce((a,k) => (a == null ? undefined : a[k]), o);
  return get(PACKS[LANG]) || get(PACKS.ru);
}
