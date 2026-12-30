// ===================== КАРМИОН: РАСЧЁТНЫЙ ДВИЖОК =====================
// Точный перенос формул из авторского Python-скрипта системы «Кармион».

const arcName = (n) => T('arcana')[n-1];
const monthName = (n) => T('months')[n-1];

function digitSum(n){
  return String(Math.abs(n)).split('').reduce((a,d)=>a+parseInt(d,10),0);
}
function reduceUntil(n, max){
  let v = n;
  while (v > max){ v = digitSum(v); }
  return v;
}

function calcKarmion(day, month, year){
  // Родовая задача
  const rodMonth = month;

  // dt приведение
  let dt = day;
  while (dt > 22) dt -= 22;

  // СЖ
  const difference = Math.abs(dt - month);
  let sj = difference + dt;
  while (sj > 22) sj -= 22;

  // ОПВ
  let opv = Math.abs(dt - month);
  if (opv > 22) opv -= 22;
  if (opv === 0) opv = 22;

  // Луч 1
  let luch1;
  if (day <= 22) luch1 = day;
  else luch1 = Math.floor(day/10) + (day % 10);

  let textKey1;
  if (day === 11) textKey1 = 2;
  else if (day <= 9) textKey1 = day;
  else {
    let tempSum = Math.floor(day/10) + (day % 10);
    textKey1 = tempSum <= 9 ? tempSum : reduceUntil(tempSum, 9);
  }
  const dayKey = `day_${day}`;

  // Луч 2
  const luch2 = month;

  // Луч 3
  let luch3 = year;
  while (luch3 > 22) luch3 = digitSum(luch3);

  // Луч 4
  let luch4 = luch1 + luch2 + luch3;
  while (luch4 > 9) luch4 = digitSum(luch4);

  // Луч 5
  let luch5 = luch1 + luch2 + luch3 + luch4;
  while (luch5 > 22) luch5 = digitSum(luch5);

  // Луч 6
  let luch3Reduced = luch3;
  while (luch3Reduced > 9) luch3Reduced = digitSum(luch3Reduced);
  let luch6 = luch1 + luch2 + luch3Reduced;
  while (luch6 > 22) luch6 = digitSum(luch6);

  return { rodMonth, sj, opv, luch1, textKey1, dayKey, luch2, luch3, luch4, luch5, luch6 };
}

function calcProgn(day, month, year, age){
  const codeNumber = day * month * year;
  const targetAge = age;
  let workNum = targetAge <= 0 ? codeNumber : Math.trunc(codeNumber / targetAge);
  let workStr = String(Math.abs(workNum));
  if (workStr.length < 4) workStr = workStr + "0".repeat(4 - workStr.length);

  let luna = parseInt(workStr.slice(0,2), 10);
  if (luna > 22){ const s = String(luna); luna = parseInt(s[0],10)+parseInt(s[1],10); }
  if (luna === 0) luna = 22;

  let solnce = parseInt(workStr.slice(2,4), 10);
  if (solnce > 22){ const s = String(solnce); solnce = parseInt(s[0],10)+parseInt(s[1],10); }
  if (solnce === 0) solnce = 22;

  let rawItog = -luna + solnce;
  let itog = rawItog === 0 ? 22 : Math.abs(rawItog);
  if (itog > 22){ const s = String(itog); itog = parseInt(s[0],10)+parseInt(s[1],10); }
  if (luna === solnce) itog = 22;

  return { workStr, luna, solnce, itog };
}

// ---- Классификация ----
const KARMIC_SET = [8,20];
const MAGIC_SET = [15,16,17,18];
const FAMILY_SET = [3,4,5,6];
const LEADER_SET = [11,7,4,13];

// ---- Связки: явный перенос условий из Python ----
function evalCombos(allVectors){
  const has = (n)=>allVectors.includes(n);
  const countOf = (n)=>allVectors.filter(v=>v===n).length;
  const countMagic = allVectors.filter(v=>MAGIC_SET.includes(v)).length;
  const hasKarma = has(8) || has(20);
  const userHasMagic = allVectors.some(v=>MAGIC_SET.includes(v));
  const userHasFamily = allVectors.some(v=>FAMILY_SET.includes(v));
  const userHasLeaders = allVectors.some(v=>LEADER_SET.includes(v));
  const count10 = countOf(10);

  const checks = [
    has(9) && has(19),
    count10 === 2,
    count10 >= 3,
    has(11) && has(2),
    has(10) && userHasMagic,
    has(9) && userHasFamily,
    hasKarma && userHasLeaders,
    hasKarma && has(10),
    hasKarma && userHasFamily,
    hasKarma && userHasMagic,
    has(21) && userHasMagic,
    countMagic === 2,
    countOf(5) >= 3,
    has(21) && hasKarma,
    countOf(6) >= 3,
    countOf(7) >= 3,
    has(14),
    has(22),
    has(12),
    countOf(7) === 2,
    countOf(8) >= 3,
    has(15),
    has(16),
    has(17),
    has(18),
    has(20),
  ];

  const matched = [];
  checks.forEach((ok, i) => {
    if (ok) matched.push(D('combos', i, 'text'));
  });
  return matched;
}

// ===================== UI =====================

function populateDayOptions(){
  const sel = document.getElementById('in-day');
  sel.innerHTML = '';
  for (let d=1; d<=31; d++){
    const opt = document.createElement('option');
    opt.value = d; opt.textContent = d;
    sel.appendChild(opt);
  }
  sel.value = 14;
  document.getElementById('in-month').value = 3;
  document.getElementById('in-year').value = 1994;
}

function showError(msg){
  const el = document.getElementById('error-msg');
  el.textContent = msg;
  el.style.display = msg ? 'block' : 'none';
}

function formatBody(text){
  if (!text) return '';
  let html = String(text).replace(/###\s*([^\n]+)\n?/g, '<span class="luch-subhead">$1</span>');
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*\*/g, '');
  html = html.replace(/\n\s*—\s/g, '<br>— ').replace(/\n\s*\n+/g, '<br><br>').replace(/(<\/span>)(<br>)+/g, '$1').replace(/\n+/g, ' ').replace(/\s{2,}/g, ' ').trim();
  return html;
}

function cardHTML({label, num, arc, body}){
  return `<div class="card indicator-card">
    <div class="row1">
      <h3>${label}</h3>
      <div class="num">${num}${arc ? ` <span class="arcname">· ${arc}</span>` : ''}</div>
    </div>
    <div class="body">${formatBody(body) || '<span class="empty-note">'+T('noDesc')+'</span>'}</div>
  </div>`;
}

function classificationTags(value){
  const tags = [];
  if (KARMIC_SET.includes(value)) tags.push('<span class="tag tag-karma">'+T('tagKarma')+'</span>');
  if (MAGIC_SET.includes(value)) tags.push('<span class="tag tag-magic">'+T('tagMagic')+'</span>');
  if (FAMILY_SET.includes(value)) tags.push('<span class="tag tag-family">'+T('tagFamily')+'</span>');
  return tags.join('');
}

function renderStar(vals){
  // vals: {luch1..luch6, rodMonth(МВ), sj, opv}
  const svg = document.getElementById('star');
  const cx = 260, cy = 300, R = 190, r = 62;
  // Points of hexagram: top (Луч6), bottom (Луч2), and 4 side points
  const pointAngles = {
    top: -90, upperLeft: -150, upperRight: -30, lowerLeft: 150, lowerRight: 30, bottom: 90
  };
  function pt(angleDeg, radius){
    const a = angleDeg * Math.PI/180;
    return [cx + radius*Math.cos(a), cy + radius*Math.sin(a)];
  }
  const top = pt(pointAngles.top, R);
  const upperLeft = pt(pointAngles.upperLeft, R);
  const upperRight = pt(pointAngles.upperRight, R);
  const lowerLeft = pt(pointAngles.lowerLeft, R);
  const lowerRight = pt(pointAngles.lowerRight, R);
  const bottom = pt(pointAngles.bottom, R);

  const triUp = `${top[0]},${top[1]} ${lowerRight[0]},${lowerRight[1]} ${lowerLeft[0]},${lowerLeft[1]}`;
  const triDown = `${bottom[0]},${bottom[1]} ${upperLeft[0]},${upperLeft[1]} ${upperRight[0]},${upperRight[1]}`;

  function innerPt(angleDeg){ return pt(angleDeg, r); }
  const iTop = innerPt(-90), iLeft = innerPt(210), iRight = innerPt(-30);
  const triInner = `${iTop[0]},${iTop[1]} ${iRight[0]},${iRight[1]} ${iLeft[0]},${iLeft[1]}`;

  const side = LANG === 'ua' ? 30 : 44, up = LANG === 'ua' ? 54 : 34; // «ПРОМІНЬ» длиннее, чем «ЛУЧ»
  svg.innerHTML = `
    <polygon points="${triUp}" class="star-line"/>
    <polygon points="${triDown}" class="star-line"/>
    <polygon points="${triInner}" class="star-line"/>
    <text x="${top[0]}" y="${top[1]-38}" text-anchor="middle" class="star-num">${vals.luch6}</text>
    <text x="${top[0]}" y="${top[1]-86}" text-anchor="middle" class="star-label">${T('ray')} 6</text>

    <text x="${upperLeft[0]-8}" y="${upperLeft[1]-10}" text-anchor="middle" class="star-num">${vals.luch4}</text>
    <text x="${upperLeft[0]-side}" y="${upperLeft[1]-up}" text-anchor="middle" class="star-label">${T('ray')} 4</text>

    <text x="${upperRight[0]+8}" y="${upperRight[1]-10}" text-anchor="middle" class="star-num">${vals.luch5}</text>
    <text x="${upperRight[0]+side}" y="${upperRight[1]-up}" text-anchor="middle" class="star-label">${T('ray')} 5</text>

    <text x="${lowerLeft[0]-8}" y="${lowerLeft[1]+30}" text-anchor="middle" class="star-num">${vals.luch1}</text>
    <text x="${lowerLeft[0]-side}" y="${lowerLeft[1]+52}" text-anchor="middle" class="star-label">${T('ray')} 1</text>

    <text x="${lowerRight[0]+8}" y="${lowerRight[1]+30}" text-anchor="middle" class="star-num">${vals.luch3}</text>
    <text x="${lowerRight[0]+side}" y="${lowerRight[1]+52}" text-anchor="middle" class="star-label">${T('ray')} 3</text>

    <text x="${bottom[0]}" y="${bottom[1]+42}" text-anchor="middle" class="star-num">${vals.luch2}</text>
    <text x="${bottom[0]}" y="${bottom[1]+62}" text-anchor="middle" class="star-label">${T('ray')} 2</text>

    <text x="${iTop[0]}" y="${iTop[1]+6}" text-anchor="middle" class="star-num-karma">${vals.rodMonth}</text>
    <text x="${iTop[0]}" y="${iTop[1]+22}" text-anchor="middle" class="star-label">${T('mv')}</text>

    <text x="${iLeft[0]}" y="${iLeft[1]+30}" text-anchor="middle" class="star-num-karma">${vals.sj}</text>
    <text x="${iLeft[0]}" y="${iLeft[1]+46}" text-anchor="middle" class="star-label">${T('sj')}</text>

    <text x="${iRight[0]}" y="${iRight[1]+30}" text-anchor="middle" class="star-num-karma">${vals.opv}</text>
    <text x="${iRight[0]}" y="${iRight[1]+46}" text-anchor="middle" class="star-label">${T('opv')}</text>
  `;
}

let lastCalc = null;
let lastAge = null;
let lastClassic = null;

async function runCalculation(){
  if (!(await ensureTexts())) return;
  const day = parseInt(document.getElementById('in-day').value, 10);
  const month = parseInt(document.getElementById('in-month').value, 10);
  const year = parseInt(document.getElementById('in-year').value, 10);

  if (!year || year < 1900 || year > 2100){
    showError(T('errYear'));
    return;
  }

  lastCalc = { day, month, year };
  lastAge = null;
  lastClassic = null;
  document.getElementById('classic-result').style.display = 'none';
  document.getElementById('classic-error').textContent = '';
  renderResults(false);
}

// keep = true: перерисовка при смене языка, без прокрутки и сброса прогноза
function renderResults(keep){
  const { day, month, year } = lastCalc;
  const r = calcKarmion(day, month, year);

  document.getElementById('date-echo').textContent =
    LANG === 'en' ? `${monthName(month)} ${day}, ${year}`
      : `${String(day).padStart(2,'0')}.${String(month).padStart(2,'0')}.${year}`;

  renderStar({ luch1:r.luch1, luch2:r.luch2, luch3:r.luch3, luch4:r.luch4, luch5:r.luch5, luch6:r.luch6, rodMonth:r.rodMonth, sj:r.sj, opv:r.opv });

  // Родовая задача / СЖ / ОПВ
  const task = D('tasks', String(r.rodMonth));
  let karmaHTML = '';
  karmaHTML += cardHTML({
    label: `${T('task')} — ${monthName(r.rodMonth)}`,
    num: r.rodMonth,
    body: task ? task[1] : null
  });
  karmaHTML += cardHTML({
    label: T('sjFull'),
    num: r.sj,
    arc: arcName(r.sj),
    body: D('sj_texts', String(r.sj))
  });
  karmaHTML += cardHTML({
    label: T('opvFull'),
    num: r.opv,
    arc: arcName(r.opv),
    body: D('opv_texts', String(r.opv))
  });
  document.getElementById('karma-block').innerHTML = karmaHTML;

  // Лучи
  let raysHTML = '';
  let luch1Body = D('luch1_texts', String(r.textKey1)) || '';
  if (D('luch1_texts', r.dayKey)) luch1Body += `<br><br>${D('luch1_texts', r.dayKey)}`;
  raysHTML += cardHTML({
    label: T('rays')[0], num: r.luch1,
    body: luch1Body
  });
  raysHTML += cardHTML({
    label: T('rays')[1], num: r.luch2, arc: arcName(r.luch2),
    body: D('luch2_texts', String(r.luch2))
  });
  raysHTML += cardHTML({
    label: T('rays')[2], num: r.luch3, arc: arcName(r.luch3),
    body: D('luch3_texts', String(r.luch3))
  });
  raysHTML += cardHTML({
    label: T('rays')[3], num: r.luch4,
    body: D('luch4_texts', String(r.luch4))
  });
  raysHTML += cardHTML({
    label: T('rays')[4], num: r.luch5, arc: arcName(r.luch5),
    body: D('luch5_texts', String(r.luch5))
  });
  raysHTML += cardHTML({
    label: T('rays')[5], num: r.luch6, arc: arcName(r.luch6),
    body: D('luch6_texts', String(r.luch6))
  });
  document.getElementById('rays-block').innerHTML = raysHTML;

  // Классификация
  const allVectors = [r.luch1, r.luch2, r.luch3, r.luch4, r.luch5, r.luch6];
  let classHTML = '';
  const seen = new Set();
  allVectors.forEach(v=>{
    if (seen.has(v)) return;
    if (KARMIC_SET.includes(v) || MAGIC_SET.includes(v) || FAMILY_SET.includes(v)){
      seen.add(v);
      const order = KARMIC_SET.includes(v) ? ['karmic','family','magic']
        : MAGIC_SET.includes(v) ? ['magic','karmic','family'] : ['family','magic','karmic'];
      const desc = order.map(g => D(g + '_descriptions', String(v))).find(Boolean);
      classHTML += cardHTML({
        label: `${T('arcanum')} ${v} — ${arcName(v)}`,
        num: '',
        body: `${classificationTags(v)}<br><br>${desc||''}`
      });
    }
  });
  document.getElementById('classification-block').innerHTML =
    classHTML || '<p class="empty-note">'+T('noClass')+'</p>';

  // Связки
  const combos = evalCombos(allVectors);
  document.getElementById('combos-block').innerHTML = combos.length
    ? combos.map(t => {
        const m = t.match(/^\s*\[(.*?)\]\s*\n?([\s\S]*)$/);
        const title = m ? m[1] : T('combo');
        const body = (m ? m[2] : t).trim().replace(/\n/g,'<br>');
        return `<div class="card indicator-card"><h3 style="margin-bottom:10px;">${title}</h3><div class="body">${body}</div></div>`;
      }).join('')
    : '<p class="empty-note">'+T('noCombos')+'</p>';

  document.getElementById('results').style.display = 'block';
  if (keep) return;
  document.getElementById('results').scrollIntoView({behavior:'smooth'});

  // сброс прогноза
  document.getElementById('prognosis-result').style.display = 'none';
  document.getElementById('prognosis-result').innerHTML = '';

  // авто-возраст (с учётом того, был ли уже день рождения в этом году)
  const now = new Date();
  let age = now.getFullYear() - year;
  const nowMonth = now.getMonth() + 1, nowDay = now.getDate();
  if (nowMonth < month || (nowMonth === month && nowDay < day)) age -= 1;
  document.getElementById('in-age').value = age;
}

function runPrognosis(){
  if (!lastCalc) return;
  lastAge = parseInt(document.getElementById('in-age').value, 10) || 0;
  renderPrognosis();
  document.getElementById('prognosis-result').scrollIntoView({behavior:'smooth', block:'nearest'});
}

function renderPrognosis(){
  const { day, month, year } = lastCalc;
  const age = lastAge;
  const p = calcProgn(day, month, year, age);

  const html = `
    <div class="prognosis-triad">
      <div class="card pill"><div class="label">${T('moonPill')}</div><div class="val">${p.luna}</div></div>
      <div class="card pill"><div class="label">${T('sunPill')}</div><div class="val">${p.solnce}</div></div>
      <div class="card pill"><div class="label">${T('sumPill')}</div><div class="val">${p.itog}</div></div>
    </div>
    ${cardHTML({label:T('sumCard').replace('{age}', age), num:p.itog, arc:arcName(p.itog), body:D('prognosis', 'itog', String(p.itog))})}
    ${cardHTML({label:T('moonCard'), num:p.luna, arc:arcName(p.luna), body:D('prognosis', 'luna', String(p.luna))})}
    ${cardHTML({label:T('sunCard'), num:p.solnce, arc:arcName(p.solnce), body:D('prognosis', 'solnce', String(p.solnce))})}
  `;
  const el = document.getElementById('prognosis-result');
  el.innerHTML = html;
  el.style.display = 'block';
}

function rerender(){
  if (!lastCalc) return;
  renderResults(true);
  if (lastAge !== null) renderPrognosis();
  if (lastClassic) renderClassic();
}

// ---- Классическая прогностика: личный год и личный месяц ----
function calcPersonal(day, month, forYear){
  const master = [];
  const toDigit = (n) => { while (n > 9){ if (n === 11 || n === 22) master.push(n); n = digitSum(n); } return n; };
  const birth = toDigit(digitSum(day) + digitSum(month));
  const cal = toDigit(digitSum(forYear));
  const year = toDigit(birth + cal);
  const months = Array.from({length:12}, (_, i) => { let n = year + i + 1; while (n > 9) n = digitSum(n); return n; });
  return { year, months, master: [...new Set(master)] };
}

function runClassic(){
  if (!lastCalc) return;
  const y = parseInt(document.getElementById('in-cyear').value, 10);
  const err = document.getElementById('classic-error');
  if (!y || y < 1900 || y > 2100){ err.textContent = T('errCYear'); return; }
  err.textContent = '';
  lastClassic = { y, m: parseInt(document.getElementById('in-cmonth').value, 10) };
  renderClassic();
  document.getElementById('classic-result').scrollIntoView({behavior:'smooth', block:'nearest'});
}

function renderClassic(){
  const { y, m } = lastClassic;
  const r = calcPersonal(lastCalc.day, lastCalc.month, y);
  const py = String(r.year), pm = String(r.months[m-1]);
  const Y = D('classic', 'year', py), M = D('classic', 'month', pm);
  const yearBody = `${Y.text}\n\n**${T('whatDo')}** ${Y.do}\n\n**${T('trap')}** ${Y.trap}` +
    (r.master.length ? `\n\n${T('cMaster').replace('{n}', r.master.join(', '))}` : '');
  const el = document.getElementById('classic-result');
  el.innerHTML = `
    <div class="classic-pair">
      <div class="card"><div class="label">${T('pillYear')} · ${y}</div><div class="val">${py}</div><div class="sub">${Y.title}</div></div>
      <div class="card"><div class="label">${T('pillMonth')} · ${monthName(m)}</div><div class="val">${pm}</div><div class="sub">${M.title}</div></div>
    </div>
    ${cardHTML({label:`${T('pillYear')} ${py}. ${Y.title}`, num:'', body:yearBody})}
    <p class="strip-title">${T('cStrip').replace('{y}', y)}</p>
    <div class="month-strip">${r.months.map((n,i) => `<button type="button" data-m="${i+1}" class="${i+1===m?'on':''}" aria-pressed="${i+1===m}">${monthName(i+1).slice(0,3)}<b>${n}</b></button>`).join('')}</div>
    ${cardHTML({label:`${monthName(m)} ${y}: ${T('pillMonth').toLowerCase()} ${pm}. ${M.title}`, num:'', body:`${M.text}\n\n**${T('cFormula')}:** ${D('classic','act',pm)} + ${D('classic','area',py)}.`})}
    <p class="empty-note">${T('cNote')}</p>`;
  el.style.display = 'block';
  el.querySelectorAll('.month-strip button').forEach(b => b.addEventListener('click', () => {
    lastClassic.m = parseInt(b.dataset.m, 10);
    document.getElementById('in-cmonth').value = lastClassic.m;
    renderClassic();
  }));
}

function downloadPDF(){
  // Имя файла берётся из заголовка страницы. Секции без расчёта в PDF не попадают.
  document.title = `${T('pdfTitle')} ${document.getElementById('date-echo').textContent}`;
  document.getElementById('classic-block').classList.toggle('block-empty', !lastClassic);
  document.getElementById('prognosis-block').classList.toggle('block-empty', lastAge === null);
  window.print();
}

document.addEventListener('DOMContentLoaded', () => {
  populateDayOptions();
  document.getElementById('btn-calc').addEventListener('click', runCalculation);
  document.getElementById('btn-prognosis').addEventListener('click', runPrognosis);
  const now = new Date();
  document.getElementById('in-cyear').value = now.getFullYear();
  document.getElementById('in-cmonth').value = now.getMonth() + 1;
  document.getElementById('btn-classic').addEventListener('click', runClassic);
  document.getElementById('btn-pdf').addEventListener('click', downloadPDF);
});
