// ===================== КАРМИОН: ЯЗЫКИ (RU / UA / EN) =====================
const I18N = {
ru: {
  hClassic:'Классическая прогностика: личный год и личный месяц',
  pClassic:'Метод классической нумерологии, основанный на цикле из девяти лет. Личный год показывает общую тему, личный месяц – какой шаг к ней уместен сейчас. Год считается с 1 января.',
  cYear:'Год прогноза',
  cMonth:'Месяц прогноза',
  calcClassic:'Рассчитать год и месяц',
  pillYear:'Личный год',
  pillMonth:'Личный месяц',
  whatDo:'Что делать:',
  trap:'Ловушка:',
  cFormula:'Подсказка месяца',
  cStrip:'Личные месяцы {y} года. Нажмите на месяц, чтобы прочитать о нём',
  cMaster:'По пути в расчёте получилось мастер-число {n}. Считается, что такой год может принести необычные возможности, а ваши поступки окажутся заметнее, чем всегда.',
  cNote:'Плохих чисел нет, а решения всегда принимаете вы. Прогноз не заменяет врача, юриста и финансового консультанта.',
  errCYear:'Укажите год прогноза от 1900 до 2100.',
  pdfHint:'Откроется окно печати: выберите «Сохранить как PDF». Прогнозы попадут в файл, если вы рассчитали их заранее.',
  pdfInApp:'Здесь PDF может не сохраниться: калькулятор открыт внутри другого приложения. Откройте его в браузере (Chrome или Safari): меню ⋮ → «Открыть в браузере».',
  errTexts:'Не удалось загрузить тексты расшифровок. Проверьте интернет и попробуйте ещё раз.',
  htmlLang:'ru', title:'КАРМИОН — Калькулятор звезды', kicker:'Авторская нумерологическая система', brand:'Кармион',
  loginSub:'Вход в калькулятор звезды', email:'E-mail', password:'Пароль', login:'Войти', loggingIn:'Входим…', logout:'Выйти',
  loginNote:'Доступ выдаётся после оплаты. Если у вас ещё нет логина и пароля — напишите автору методики.',
  errLoad:'Не удалось загрузить систему входа. Проверьте интернет-соединение и обновите страницу.',
  errEmpty:'Введите e-mail и пароль.', errWrong:'Неверный e-mail или пароль. Если доступа ещё нет — обратитесь к автору методики.',
  sub:'Калькулятор звезды судьбы',
  desc:'Введите дату рождения — калькулятор построит вашу звезду «Кармион»: шесть Лучей личности, кармические индикаторы прошлого воплощения и прогностику по методу «Луны и Солнца».',
  day:'День', month:'Месяц', year:'Год', build:'Построить звезду', errYear:'Пожалуйста, укажите год рождения в диапазоне 1900–2100.',
  yourStar:'Ваша звезда «Кармион»', pdf:'📄 Скачать PDF', pdfTitle:'Кармион — расшифровка',
  hKarma:'Родовая задача, СЖ и ОПВ', pKarma:'Кармические индикаторы: месяц воплощения показывает родовую программу, СЖ — внутреннее сожаление из прошлой жизни, ОПВ — конкретную ошибку прошлого воплощения.',
  hRays:'Шесть Лучей личности', pRays:'Полная расшифровка каждого из шести ключевых показателей вашей матрицы.',
  hClass:'Классификация энергий', pClass:'Если среди ваших чисел встречаются кармические, магические или родовые арканы — вот что они означают.',
  hCombos:'Связки векторов', pCombos:'Значимые сочетания и повторы среди ваших шести Лучей.',
  hProg:'Прогностика: метод «Луны и Солнца»', pProg:'Рассчитайте энергию конкретного года своей жизни: внутренний план (Луна), внешний ресурс (Солнце) и итоговую тему года.',
  moonH:'🔴 Роль Луны: тайные программы и кармические фильтры',
  moonP:'Луна — это зеркало Вашего подсознания, Ваша внутренняя глубина, эмоции и страхи. В прогностике она активирует «нулевую карму» — ту самую энергию, которую Ваша душа перенесла из прошлых воплощений. Луна показывает, через какие внутренние блоки, испытания и уроки Вам придётся пройти в этом году.',
  moonNote:'Важно: все фундаментальные кармические уроки Рода должны быть закрыты Вами до 40 лет. До 60 лет у Вас ещё остаётся шанс доработать нулевую карму, но помните — к ней уже добавляются долги, наработанные Вами в текущей жизни.',
  sunH:'🟡 Роль Солнца: вектор реализации и социальный триумф',
  sunP:'Солнце — это Ваша личная программа эволюции, масштаб, карьерный взлёт и деньги. Оно подсвечивает Ваши истинные цели, открывает финансовые шлюзы и гарантирует поддержку Высших Сил. Солнце показывает, где в этом году Вас ждут социальный успех, признание и реализация.',
  balH:'☯ Сакральный баланс света и тени',
  balP:'Нельзя делить светила на «плохое» и «хорошее». Луна не существует без Солнца — она лишь отражает его свет. Подсознательные кризисы и триггерные события Луны — это не наказание. Это форс-мажоры, которые подготавливают почву для Вашего солнечного взлёта. Душа человека должна гранить себя со всех сторон, превращаясь из куска угля в безупречный алмаз.',
  balWho:'Вектор Вашего года зависит от того, кто берёт верх в этот период:',
  balSun:'✦ Если доминирует СОЛНЦЕ — Ваш путь к целям будет прямым, а внешние обстоятельства сами станут подталкивать Вас в спину.',
  balMoon:'✦ Если доминирует ЛУНА — приготовьтесь к проработке внутренних страхов и иллюзий. Осознав их, Вы заберёте колоссальный ресурс.',
  age:'Возраст', calcProg:'Рассчитать прогноз', footer:'КАРМИОН · Анастасия Цвиркунова (Щетинина)',
  noDesc:'Описание уточняется.', tagKarma:'Кармический аркан', tagMagic:'Магический аркан', tagFamily:'Родовой аркан',
  ray:'ЛУЧ', mv:'МВ', sj:'СЖ', opv:'ОПВ', task:'Родовая задача',
  sjFull:'СЖ — Сожаление прошлого воплощения', opvFull:'ОПВ — Ошибка прошлого воплощения',
  rays:['Луч №1 — Число Сознания','Луч №2 — Число Характера','Луч №3 — Число Судьбы','Луч №4 — Число Жизненного Пути','Луч №5 — Ядро Личной Силы','Луч №6 — Глобальный Вектор'],
  arcanum:'Аркан', noClass:'Среди ваших шести Лучей нет кармических, магических или родовых арканов.',
  combo:'Связка векторов', noCombos:'Явных особых связок среди шести Лучей не обнаружено.',
  moonPill:'Луна · внутренний план', sunPill:'Солнце · внешний план', sumPill:'Итог года',
  sumCard:'Итоговая энергия года (возраст {age})', moonCard:'Влияние Луны (внутренний план)', sunCard:'Влияние Солнца (внешний план / ресурс)',
  months:['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'],
  arcana:['Маг','Жрица','Императрица','Император','Иерофант','Влюблённые','Колесница','Справедливость','Отшельник','Колесо Фортуны','Сила','Повешенный','Смерть','Умеренность','Дьявол','Башня','Звезда','Луна','Солнце','Суд','Мир','Шут']
},
ua: {
  hClassic:'Класична прогностика: особистий рік і особистий місяць',
  pClassic:'Метод класичної нумерології, що ґрунтується на циклі з дев’яти років. Особистий рік показує загальну тему, особистий місяць – який крок до неї доречний зараз. Рік рахується з 1 січня.',
  cYear:'Рік прогнозу',
  cMonth:'Місяць прогнозу',
  calcClassic:'Розрахувати рік і місяць',
  pillYear:'Особистий рік',
  pillMonth:'Особистий місяць',
  whatDo:'Що робити:',
  trap:'Пастка:',
  cFormula:'Підказка місяця',
  cStrip:'Особисті місяці {y} року. Натисніть на місяць, щоб прочитати про нього',
  cMaster:'Дорогою в розрахунку вийшло майстер-число {n}. Вважається, що такий рік може принести незвичайні можливості, а ваші вчинки виявляться помітнішими, ніж завжди.',
  cNote:'Поганих чисел немає, а рішення завжди ухвалюєте ви. Прогноз не замінює лікаря, юриста й фінансового консультанта.',
  errCYear:'Вкажіть рік прогнозу від 1900 до 2100.',
  pdfHint:'Відкриється вікно друку: оберіть «Зберегти як PDF». Прогнози потраплять у файл, якщо ви розрахували їх заздалегідь.',
  pdfInApp:'Тут PDF може не зберегтися: калькулятор відкрито всередині іншого застосунку. Відкрийте його в браузері (Chrome або Safari): меню ⋮ → «Відкрити в браузері».',
  errTexts:'Не вдалося завантажити тексти розшифровок. Перевірте інтернет і спробуйте ще раз.',
  htmlLang:'uk', title:'КАРМІОН — Калькулятор зірки', kicker:'Авторська нумерологічна система', brand:'Карміон',
  loginSub:'Вхід до калькулятора зірки', email:'E-mail', password:'Пароль', login:'Увійти', loggingIn:'Входимо…', logout:'Вийти',
  loginNote:'Доступ надається після оплати. Якщо у вас ще немає логіна і пароля — напишіть авторці методики.',
  errLoad:'Не вдалося завантажити систему входу. Перевірте інтернет-з’єднання та оновіть сторінку.',
  errEmpty:'Введіть e-mail і пароль.', errWrong:'Неправильний e-mail або пароль. Якщо доступу ще немає — зверніться до авторки методики.',
  sub:'Калькулятор зірки долі',
  desc:'Введіть дату народження — калькулятор побудує вашу зірку «Карміон»: шість Променів особистості, кармічні індикатори минулого втілення і прогностику за методом «Місяця і Сонця».',
  day:'День', month:'Місяць', year:'Рік', build:'Побудувати зірку', errYear:'Будь ласка, вкажіть рік народження в діапазоні 1900–2100.',
  yourStar:'Ваша зірка «Карміон»', pdf:'📄 Завантажити PDF', pdfTitle:'Карміон — розшифровка',
  hKarma:'Місяць втілення, ЖЖ і ПМВ', pKarma:'Кармічні індикатори: Місяць втілення (МВ) показує родове завдання, ЖЖ — внутрішній жаль із минулого життя, ПМВ — конкретну помилку минулого втілення.',
  hRays:'Шість Променів особистості', pRays:'Повна розшифровка кожного з шести ключових показників вашої матриці.',
  hClass:'Класифікація енергій', pClass:'Якщо серед ваших чисел трапляються кармічні, магічні або родові аркани — ось що вони означають.',
  hCombos:'Зв’язки векторів', pCombos:'Значущі поєднання і повтори серед ваших шести Променів.',
  hProg:'Прогностика: метод «Місяця і Сонця»', pProg:'Розрахуйте енергію конкретного року свого життя: внутрішній план (Місяць), зовнішній ресурс (Сонце) і підсумкову тему року.',
  moonH:'🔴 Роль Місяця: таємні програми і кармічні фільтри',
  moonP:'Місяць — це дзеркало Вашої підсвідомості, Ваша внутрішня глибина, емоції та страхи. У прогностиці він активує «нульову карму» — ту саму енергію, яку Ваша душа перенесла з минулих втілень. Місяць показує, через які внутрішні блоки, випробування й уроки Вам доведеться пройти цього року.',
  moonNote:'Важливо: усі фундаментальні кармічні уроки Роду Ви маєте закрити до 40 років. До 60 років у Вас ще залишається шанс допрацювати нульову карму, але пам’ятайте — до неї вже додаються борги, напрацьовані Вами в поточному житті.',
  sunH:'🟡 Роль Сонця: вектор реалізації і соціальний тріумф',
  sunP:'Сонце — це Ваша особиста програма еволюції, масштаб, кар’єрний злет і гроші. Воно підсвічує Ваші справжні цілі, відкриває фінансові шлюзи і гарантує підтримку Вищих Сил. Сонце показує, де цього року на Вас чекають соціальний успіх, визнання і реалізація.',
  balH:'☯ Сакральний баланс світла і тіні',
  balP:'Не можна ділити світила на «погане» і «хороше». Місяць не існує без Сонця — він лише відбиває його світло. Підсвідомі кризи і тригерні події Місяця — це не покарання. Це форс-мажори, які готують ґрунт для Вашого сонячного злету. Душа людини має гранити себе з усіх боків, перетворюючись зі шматка вугілля на бездоганний діамант.',
  balWho:'Вектор Вашого року залежить від того, хто бере гору в цей період:',
  balSun:'✦ Якщо домінує СОНЦЕ — Ваш шлях до цілей буде прямим, а зовнішні обставини самі підштовхуватимуть Вас у спину.',
  balMoon:'✦ Якщо домінує МІСЯЦЬ — приготуйтеся до опрацювання внутрішніх страхів та ілюзій. Усвідомивши їх, Ви отримаєте колосальний ресурс.',
  age:'Вік', calcProg:'Розрахувати прогноз', footer:'КАРМІОН · Анастасія Цвіркунова (Щетиніна)',
  noDesc:'Опис уточнюється.', tagKarma:'Кармічний аркан', tagMagic:'Магічний аркан', tagFamily:'Родовий аркан',
  ray:'ПРОМІНЬ', mv:'МВ', sj:'ЖЖ', opv:'ПМВ', task:'Місяць втілення (МВ)',
  sjFull:'ЖЖ — Жаль життя', opvFull:'ПМВ — Помилка минулого втілення',
  rays:['Промінь №1 — Число Свідомості','Промінь №2 — Число Характеру','Промінь №3 — Число Долі','Промінь №4 — Число Життєвого Шляху','Промінь №5 — Ядро Особистої Сили','Промінь №6 — Глобальний Вектор'],
  arcanum:'Аркан', noClass:'Серед ваших шести Променів немає кармічних, магічних або родових арканів.',
  combo:'Зв’язка векторів', noCombos:'Явних особливих зв’язок серед шести Променів не виявлено.',
  moonPill:'Місяць · внутрішній план', sunPill:'Сонце · зовнішній план', sumPill:'Підсумок року',
  sumCard:'Підсумкова енергія року (вік {age})', moonCard:'Вплив Місяця (внутрішній план)', sunCard:'Вплив Сонця (зовнішній план / ресурс)',
  months:['Січень','Лютий','Березень','Квітень','Травень','Червень','Липень','Серпень','Вересень','Жовтень','Листопад','Грудень'],
  arcana:['Маг','Жриця','Імператриця','Імператор','Ієрофант','Закохані','Колісниця','Справедливість','Відлюдник','Колесо Фортуни','Сила','Повішений','Смерть','Поміркованість','Диявол','Вежа','Зірка','Місяць','Сонце','Суд','Світ','Блазень']
},
en: {
  hClassic:'Classical Forecasting: the Personal Year and Month',
  pClassic:'A method of classical numerology based on a cycle of nine years. The personal year shows the overall theme, and the personal month shows which step towards it is right at the moment. The year is counted from 1 January.',
  cYear:'Forecast year',
  cMonth:'Forecast month',
  calcClassic:'Calculate year and month',
  pillYear:'Personal year',
  pillMonth:'Personal month',
  whatDo:'What to do:',
  trap:'The trap:',
  cFormula:'Hint for the month',
  cStrip:'Personal months of {y}. Tap a month to read about it',
  cMaster:'The master number {n} came up along the way. It is believed that such a year may bring unusual opportunities, and that your actions will be more noticeable than usual.',
  cNote:'There are no bad numbers, and the decisions are always yours. A forecast does not replace a doctor, a lawyer or a financial adviser.',
  errCYear:'Enter a forecast year between 1900 and 2100.',
  pdfHint:'A print window will open: choose “Save as PDF.” Forecasts are included if you have calculated them first.',
  pdfInApp:'The PDF may not save here: the calculator is open inside another app. Open it in your browser (Chrome or Safari): menu ⋮ → “Open in browser.”',
  errTexts:'The interpretation texts could not be loaded. Check your connection and try again.',
  htmlLang:'en', title:'KARMION — Star of Karmion Calculator', kicker:'An original numerology system', brand:'Karmion',
  loginSub:'Sign in to the Star of Karmion calculator', email:'E-mail', password:'Password', login:'Sign in', loggingIn:'Signing in…', logout:'Sign out',
  loginNote:'Access is provided after payment. If you don’t have a login and password yet, write to the author of the method.',
  errLoad:'The sign-in system could not be loaded. Check your internet connection and refresh the page.',
  errEmpty:'Enter your e-mail and password.', errWrong:'Incorrect e-mail or password. If you don’t have access yet, contact the author of the method.',
  sub:'Your star of destiny calculator',
  desc:'Enter a birth date, and the calculator will build your Star of Karmion: the six Rays of personality, the karmic indicators of your past life, and a forecast by the Moon and Sun Method.',
  day:'Day', month:'Month', year:'Year', build:'Build the star', errYear:'Please enter a birth year between 1900 and 2100.',
  yourStar:'Your Star of Karmion', pdf:'📄 Download PDF', pdfTitle:'Karmion — reading for',
  hKarma:'Month of Incarnation, RPI and MPI', pKarma:'Karmic indicators: the Month of Incarnation (MI) shows your family line task, RPI is the inner regret carried over from a past life, and MPI is the specific mistake of a past incarnation.',
  hRays:'The Six Rays of Personality', pRays:'A full interpretation of each of the six key numbers in your matrix.',
  hClass:'Classification of Energies', pClass:'If your numbers include karmic, magical or ancestral arcana, here is what they mean.',
  hCombos:'Vector Combinations', pCombos:'Significant combinations and repetitions among your six Rays.',
  hProg:'Forecasting: the Moon and Sun Method', pProg:'Calculate the energy of any year of your life: the inner plane (the Moon), the outer resource (the Sun), and the overall theme of the year.',
  moonH:'🔴 The role of the Moon: hidden programs and karmic filters',
  moonP:'The Moon is the mirror of your subconscious: your inner depth, emotions and fears. In forecasting it activates “zero karma,” the energy your soul has carried over from past incarnations. The Moon shows which inner blocks, trials and lessons you will have to go through this year.',
  moonNote:'Important: all the fundamental karmic lessons of your family line should be completed before the age of 40. Until 60 you still have a chance to finish working through your zero karma, but remember that the debts you have built up in this life are already being added to it.',
  sunH:'🟡 The role of the Sun: the path of fulfillment and social triumph',
  sunP:'The Sun is your personal program of evolution: scale, career growth and money. It lights up your true goals, opens financial floodgates and guarantees the support of the Higher Powers. The Sun shows where social success, recognition and fulfillment await you this year.',
  balH:'☯ The sacred balance of light and shadow',
  balP:'The two luminaries cannot be divided into “bad” and “good.” The Moon does not exist without the Sun; it only reflects its light. The Moon’s subconscious crises and triggering events are not a punishment. They are upheavals that prepare the ground for your solar rise. The human soul must cut and polish itself on every side, turning from a lump of coal into a flawless diamond.',
  balWho:'The direction of your year depends on which of them prevails during this period:',
  balSun:'✦ If the SUN dominates, your path to your goals will be direct, and outer circumstances themselves will push you forward.',
  balMoon:'✦ If the MOON dominates, prepare to work through inner fears and illusions. Once you become aware of them, you will gain an enormous resource.',
  age:'Age', calcProg:'Calculate the forecast', footer:'KARMION · Anastasiia Tsvirkunova (Shchetinina)',
  noDesc:'This description is being finalized.', tagKarma:'Karmic arcanum', tagMagic:'Magical arcanum', tagFamily:'Ancestral arcanum',
  ray:'RAY', mv:'MI', sj:'RPI', opv:'MPI', task:'Month of Incarnation (MI)',
  sjFull:'RPI — Regret of the Past Incarnation', opvFull:'MPI — Mistake of the Past Incarnation',
  rays:['Ray 1 — Consciousness Number','Ray 2 — Character Number','Ray 3 — Destiny Number','Ray 4 — Life Path Number','Ray 5 — Core of Personal Power','Ray 6 — Global Vector'],
  arcanum:'Arcanum', noClass:'There are no karmic, magical or ancestral arcana among your six Rays.',
  combo:'Vector combination', noCombos:'No special combinations were found among your six Rays.',
  moonPill:'Moon · inner plane', sunPill:'Sun · outer plane', sumPill:'Theme of the year',
  sumCard:'Overall energy of the year (age {age})', moonCard:'Influence of the Moon (inner plane)', sunCard:'Influence of the Sun (outer plane / resource)',
  months:['January','February','March','April','May','June','July','August','September','October','November','December'],
  arcana:['The Magician','The High Priestess','The Empress','The Emperor','The Hierophant','The Lovers','The Chariot','Justice','The Hermit','Wheel of Fortune','Strength','The Hanged Man','Death','Temperance','The Devil','The Tower','The Star','The Moon','The Sun','Judgement','The World','The Fool']
}};

// Встроенные браузеры приложений обычно не умеют сохранять PDF.
const IN_APP = /Telegram|Instagram|FBAN|FBAV|FB_IAB|Viber|TikTok|musical_ly|; wv\)/i.test(navigator.userAgent) || !!window.TelegramWebviewProxy;

let LANG = 'ru';
(function(){
  let saved = null;
  try { saved = localStorage.getItem('karmion-lang'); } catch(e){}
  const q = new URLSearchParams(location.search).get('lang');
  if (READY_LANGS.includes(q)) LANG = q; else if (READY_LANGS.includes(saved)) LANG = saved;
})();
function T(key){ return I18N[LANG][key] !== undefined ? I18N[LANG][key] : I18N.ru[key]; }

function applyLang(){
  document.documentElement.lang = T('htmlLang');
  document.title = T('title');
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = T(el.dataset.i18n); });
  document.querySelectorAll('#in-month option, #in-cmonth option').forEach(o => { o.textContent = T('months')[o.value - 1]; });
  document.getElementById('pdf-hint').textContent = T(IN_APP ? 'pdfInApp' : 'pdfHint');
  document.querySelectorAll('.lang-switch button').forEach(b => {
    const on = b.dataset.lang === LANG;
    b.classList.toggle('active', on); b.setAttribute('aria-pressed', on);
  });
}
async function setLang(lang){
  if (!READY_LANGS.includes(lang) || lang === LANG) return;
  LANG = lang;
  try { localStorage.setItem('karmion-lang', lang); } catch(e){}
  try { const u = new URL(location.href); u.searchParams.set('lang', lang); history.replaceState(null, '', u); } catch(e){}
  applyLang();
  loginError(''); showError('');
  if (!lastCalc) { if (Object.keys(PACKS).length) ensureTexts(); return; }
  if (await ensureTexts()) rerender();
}
document.addEventListener('DOMContentLoaded', () => {
  applyLang();
  document.querySelector('.lang-switch').hidden = READY_LANGS.length < 2;
  document.querySelectorAll('.lang-switch button').forEach(b => { b.hidden = !READY_LANGS.includes(b.dataset.lang); });
  document.querySelectorAll('.lang-switch button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
});
