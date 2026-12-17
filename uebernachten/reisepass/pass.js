(() => {
'use strict';
const words = {
  back:['Übernachten','Готелі','Hotels'],
  rules:['So funktioniert’s','Як це працює','How it works'],
  club:['Bonusprogramm','Бонусна програма','Rewards programme'],
  title:['Mein Reisepass','Мій паспорт','My travel pass'],
  pitch:['Für je 5 direkt gebuchte Nächte gibt es 20 € für die nächste Reise. Alle vier Hotels zählen mit.','За кожні 5 ночей із прямим бронюванням ви отримуєте 20 € на наступну подорож. Ночі в усіх чотирьох готелях додаються.','Earn €20 for every 5 nights booked directly. Nights at all four hotels count towards your next trip.'],
  add:['Aufenthalt testen','Додати проживання','Simulate a stay'],
  demo:['Demo','Демо','Demo'],
  note:['Keine echte Buchung oder Ermäßigung.','Без реальних бронювань і знижок.','No actual bookings or discounts.'],
  progress:['Direkt gebuchte Nächte','Ночі з прямим бронюванням','Nights booked directly'],
  balance:['Guthaben','Баланс','Credit'],
  next:['Für die nächste Reise','На наступну подорож','For your next trip'],
  hotels:['Hotels','готелів','hotels'],
  complete:['Alle vier Hotels besucht. Der einmalige Bonus von 10 € wurde gutgeschrieben.','Ви відвідали чотири готелі й отримали одноразовий бонус 10 €.','All four hotels visited. Your one-time €10 bonus has been added.'],
  tour:['Vier Hotels, vier Stempel. Für die vollständige Tour gibt es einmalig 10 € extra.','Зберіть чотири штампи, по одному в кожному готелі, і отримайте одноразовий бонус 10 €.','Collect a stamp from each of the four hotels for a one-time €10 bonus.'],
  stamped:['✓ Besucht','✓ Відвідано','✓ Visited'],
  open:['Noch offen','Ще не відвідано','Not yet visited'],
  history:['Meine Reisen','Мої подорожі','My trips'],
  reset:['Zurücksetzen','Скинути','Reset'],
  local:['Die Demo speichert nur Testaufenthalte und Sprache in diesem Browser.','У цьому браузері зберігаються лише тестові проживання та вибрана мова.','Only simulated stays and your language are saved in this browser.'],
  temporary:['Speicher nicht verfügbar. Änderungen gelten nur bis zum Neuladen.','Сховище недоступне. Зміни діятимуть до перезавантаження сторінки.','Storage unavailable. Changes last only until you reload.'],
  empty:['Noch keine Aufenthalte.','Ви ще не додавали проживань.','No stays yet.'],
  hotel:['Hotel','Готель','Hotel'],
  nights:['Nächte','Кількість ночей','Nights'],
  channel:['Buchungsweg','Спосіб бронювання','Booking method'],
  direct:['Direkt beim Hotel','Безпосередньо в готелі','Direct with the hotel'],
  portal:['Über ein Buchungsportal','Через платформу бронювання','Through a booking platform'],
  submit:['Testaufenthalt hinzufügen','Додати тестове проживання','Add simulated stay'],
  close:['Schließen','Закрити','Close'],
  less:['Eine Nacht weniger','На одну ніч менше','Remove one night'],
  more:['Eine Nacht mehr','На одну ніч більше','Add one night'],
  newMark:['Neuer Hotelstempel','Новий штамп готелю','New hotel stamp'],
  earned:['Nachtbonus','Бонус за ночі','Night bonus'],
  used:['Eingelöst','Використано','Redeemed'],
  redeem:['Guthaben einlösen','Використати бонус','Use credit'],
  minimum:['Einlösen ab 2 direkt gebuchten Nächten.','Списання доступне від 2 ночей із прямим бронюванням.','Spend credit on direct stays of 2 nights or more.'],
  stampOnly:['Portalbuchung zählt nur für die Grand Tour.','Бронювання через платформу враховується лише для Grand Tour.','Platform bookings count towards the Grand Tour only.'],
  invalid:['Bitte 1 bis 30 ganze Nächte wählen.','Виберіть від 1 до 30 цілих ночей.','Choose 1 to 30 whole nights.'],
  erase:['Alle Testaufenthalte, Stempel und das gesamte Demo-Guthaben in diesem Browser löschen?','Видалити всі тестові проживання, штампи й бонуси в цьому браузері?','Delete all simulated stays, stamps and credit in this browser?'],
  erased:['Reisepass zurückgesetzt.','Паспорт очищено.','Travel pass reset.'],
  saved:['Aufenthalt hinzugefügt.','Проживання додано.','Stay added.'],
  rule1:['Nach der Abreise zählt jede direkt beim Hotel gebuchte und bezahlte Nacht einmal pro Pass. Je 5 Nächte ergeben 20 €. Übrige Nächte bleiben erhalten.','Після виїзду кожна оплачена ніч, заброньована напряму, зараховується один раз на паспорт. Кожні 5 ночей дають 20 €. Залишок ночей переноситься.','After checkout, each paid night booked directly counts once per pass. Every 5 nights earn €20. Extra nights carry over.'],
  rule2:['Auch bei einer Portalbuchung gibt es beim ersten Aufenthalt pro Hotel einen Stempel. Vier verschiedene Stempel bringen einmalig 10 € extra.','Перше проживання в кожному готелі дає штамп, навіть якщо ви бронювали через платформу. Чотири різні штампи дають 10 € один раз.','Your first stay at each hotel earns a stamp, even through a booking platform. Four different stamps earn a one-time €10 bonus.'],
  rule3:['Bei einer späteren Direktbuchung ab 2 Nächten können Sie bis zu 20 € pro Aufenthalt in einem der vier Hotels einlösen. Der Rest bleibt auf dem Pass.','Під час наступного прямого бронювання від 2 ночей у будь-якому з чотирьох готелів можна використати до 20 € за проживання. Решта залишається в паспорті.','Use up to €20 per stay on a later direct booking of at least 2 nights at any of the four hotels. Remaining credit stays on the pass.'],
  rule4:['Dies ist ein unverbindlicher Entwurf. Die Hotels haben die Teilnahme noch nicht bestätigt. Testeinträge werden nicht an Hotels gesendet.','Це проєкт програми. Участь готелів ще не підтверджено. Тестові записи не надсилаються до готелів.','This is a proposal. Hotel participation is unconfirmed. Test entries are never sent to hotels.']
};
const by = id => document.getElementById(id);
const langs = ['de','uk','en'];
const params = new URLSearchParams(location.search);
const hotels = window.ZL_HOTELS.filter(h=>h.active);
const ids = hotels.map(h=>h.id);
const key = 'zwischenland.reisepass.demo.v1';
let savedLang, stays = [], memoryOnly = false;
try {
  savedLang = localStorage.getItem(key+'.lang');
  const stored = JSON.parse(localStorage.getItem(key) || '[]');
  calculatePass(stored,ids);
  stays = stored;
} catch { memoryOnly = true; }
const lang = [params.get('lang'),savedLang,document.documentElement.lang].find(x=>langs.includes(x));
let locale = langs.indexOf(lang);
let state = calculatePass(stays,ids);
const tr = token => words[token][locale];
const money = amount => locale===2?'€'+amount:amount+' €';
const nights = n => [n+(n===1?' Nacht':' Nächte'),n+(n%10===1 && n%100!==11?' ніч':n%10>=2 && n%10<=4 && (n%100<12 || n%100>14)?' ночі':' ночей'),n+(n===1?' night':' nights')][locale];
const remaining = n => ['Noch '+nights(n)+' bis 20 €','До наступних 20 € ще '+nights(n),nights(n)+' until €20'][locale];
const el = (tag,text) => {const node=document.createElement(tag);node.textContent=text;return node;};
const icons = {
  'sporthotel-schoenau':'M13 44 29 22 36 32 44 17 67 44Z M24 29 30 31 32 27 M36 32 42 29 48 32 51 26 M27 44 36 32 M21 50H58 M30 55H51',
  'jugend-hotel-nuernberg':'M18 53H62 M21 53V34H33V53 M19 34 27 19 35 34 M47 53V27H59V53 M45 27 53 15 61 27 M33 37 40 30 47 37 M33 39H47 M37 53V46Q40 41 43 46V53 M27 39V42 M53 32V35 M53 40V43',
  'bad-fuessing':'M16 42Q22 37 28 42T40 42T52 42T64 42 M16 49Q22 44 28 49T40 49T52 49T64 49 M23 56Q26 53 32 56T44 56T56 56 M29 34C22 27 36 25 29 18 M40 34C33 26 47 23 40 15 M51 34C44 27 58 25 51 18',
  'rhoener-land':'M14 48Q26 37 42 48T66 45 M19 54Q31 44 46 54 M24 42 32 31H27L35 19 43 31H38L46 42Z M35 42V45 M44 39 53 24 63 39Z M53 39V46'
};
function seal(id) {
  return '<svg class="seal" viewBox="0 0 80 80" aria-hidden="true" fill="none" stroke="currentColor"><circle cx="40" cy="40" r="37" stroke-width="2"/><circle cx="40" cy="40" r="33" stroke-dasharray="2 2"/><path d="'+(icons[id]||icons['sporthotel-schoenau'])+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"/><path d="M29 62h22 M36 66h8" stroke-width="1.5"/></svg>';
}
function change(entry) {
  return [entry.used && tr('used')+' −'+money(entry.used),entry.award && tr('earned')+' +'+money(entry.award),entry.tour && 'Grand Tour +'+money(entry.tour)].filter(Boolean).join(' · ');
}
function render() {
  document.documentElement.lang=langs[locale];
  document.title=tr('title')+' · ZwischenLand';
  document.querySelectorAll('[data-i]').forEach(node=>node.textContent=tr(node.dataset.i));
  by('languages').setAttribute('aria-label',['Sprache','Мова','Language'][locale]);
  for(const node of by('languages').children) node.setAttribute('aria-pressed',String(node.lang===langs[locale]));
  for(const id of ['less','more','close']) by(id).setAttribute('aria-label',tr(id));
  by('balance').textContent=money(state.balance);
  by('remaining').textContent=remaining(5-state.nights%5);
  by('marks').innerHTML=Array.from({length:5},(_,i)=>'<span class="mark '+(i<state.nights%5?'filled':'')+'"><svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M2 27 13 10 19 19 24 12 34 27Z M13 27 19 19 M10 15 14 17 16 15"/><circle cx="19" cy="8" r="2" fill="currentColor" stroke="none"/></svg></span>').join('');
  by('visited').textContent=locale===1?'Відвідано '+state.visited.size+' з 4':state.visited.size+' / 4 '+tr('hotels');
  by('tour-info').textContent=tr(state.visited.size===4?'complete':'tour');
  by('places').replaceChildren();
  for(const h of hotels){
    const done=state.visited.has(h.id);
    const link=document.createElement('a');
    link.href='../../'+h.href;
    link.className=done?'done':'';
    link.innerHTML=seal(h.id);
    const label=el('span','');
    label.append(el('strong',h.title==='Zentral-Hotel'?h.title+' · '+h.place:h.title),el('small',tr(done?'stamped':'open')));
    link.append(label);
    by('places').append(link);
  }
  by('list').replaceChildren();
  for(const entry of [...state.entries].reverse()){
    const item=el('li',''), name=el('div',hotels.find(h=>h.id===entry.id).title);
    name.append(el('small',nights(entry.count)+' · '+tr(entry.direct?'direct':'portal')));
    item.append(name,el('span',change(entry)||'—'));
    by('list').append(item);
  }
  if(!stays.length) by('list').append(el('li',tr('empty')));
  by('reset').hidden=!stays.length;
  by('local').textContent=tr(memoryOnly?'temporary':'local');
}
function persist(next, message){
  state=calculatePass(next,ids);
  stays=next;
  try {
    if(next.length) localStorage.setItem(key,JSON.stringify(next));
    else localStorage.removeItem(key);
    memoryOnly=false;
  } catch { memoryOnly=true; }
  render();
  by('status').textContent=message+(memoryOnly?' '+tr('temporary'):'');
  by('modal').close();
}
function stay(){
  return {id:by('hotel').value,count:by('count').valueAsNumber,direct:by('direct').checked,spend:by('spend').checked};
}
function preview(){
  const {count,direct,id}=stay();
  const valid=by('count').validity.valid;
  const eligible=valid && direct && count>=2 && state.balance>0;
  by('redeem').hidden=!eligible;
  if(!eligible) by('spend').checked=false;
  by('use').textContent=tr('redeem')+' · '+money(Math.min(20,state.balance));
  by('less').disabled=count<=1;
  by('more').disabled=count>=30;
  by('submit').disabled=!valid;
  if(!valid){by('forecast').textContent=tr('invalid');return;}
  const result=calculatePass([...stays,stay()],ids);
  by('forecast').textContent=[
    !direct && tr('stampOnly'),direct && count<2 && state.balance && tr('minimum'),
    !state.visited.has(id) && tr('newMark'),change(result.entries.at(-1)),
    direct && remaining(5-result.nights%5),tr('balance')+' · '+money(result.balance)
  ].filter(Boolean).join('\n');
}
function modal(mode){
  by('heading').textContent=tr(mode);
  by('form').hidden=mode!=='add';
  by('info').hidden=mode==='add';
  by('confirm').hidden=mode==='add';
  by('info').replaceChildren(...(mode==='rules'?['rule1','rule2','rule3','rule4','local']:['erase']).map(k=>el('p',tr(k))));
  by('confirm').textContent=tr(mode==='rules'?'close':'reset');
  by('confirm').onclick=()=>mode==='reset'?persist([],tr('erased')):by('modal').close();
  if(mode==='add'){
    by('count').value=1;
    by('direct').checked=true;
    by('spend').checked=false;
    preview();
  }
  by('modal').showModal();
}
for(const h of hotels) by('hotel').add(new Option(h.title+(h.id==='bad-fuessing'?' · '+h.place:''),h.id));
if(ids.includes(params.get('hotel'))) by('hotel').value=params.get('hotel');
for(const id of ['add','rules','reset']) by(id).onclick=()=>modal(id);
by('close').onclick=()=>by('modal').close();
by('form').oninput=preview;
by('less').onclick=()=>{by('count').stepDown();preview();};
by('more').onclick=()=>{by('count').stepUp();preview();};
by('form').onsubmit=e=>{
  e.preventDefault();
  const next=[...stays,stay()];
  persist(next,tr('saved')+' '+change(calculatePass(next,ids).entries.at(-1)));
};
for(const button of by('languages').children) button.onclick=()=>{
  locale=langs.indexOf(button.lang);
  try{localStorage.setItem(key+'.lang',button.lang);}catch{memoryOnly=true;}
  by('status').textContent='';
  render();
};
render();
})();
