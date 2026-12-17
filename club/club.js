(() => {
  'use strict';
  const by = id => document.getElementById(id);
  const modal = document.querySelector('dialog');
  const program = clubProgram;
  const hotels = program.stops.map(id => window.ZL_HOTELS.find(h => h.id === id));
  const hotel = id => hotels.find(h => h.id === id);
  const languages = ['de','uk','en'];
  const query = new URLSearchParams(location.search);
  const tour = document.body.dataset.page === 'tour';
  const key = 'zwischenland.club.demo.v1';
  const previous = 'zwischenland.reisepass.demo.v1';
  let temporary = false;
  function read(name) {
    try { return localStorage.getItem(name); }
    catch { temporary = true; return null; }
  }
  function save(name,value) {
    try { localStorage.setItem(name,value); }
    catch { temporary = true; }
  }

  function load() {
    try {
      const current = read(key);
      if (current) {
        const stored = JSON.parse(current);
        if (!Array.isArray(stored.events) || !stored.events.every(item =>
          Number.isSafeInteger(item.points) && (!item.hotel || hotel(item.hotel))
        )) throw Error('Invalid club data');
        return stored;
      }
      const old = JSON.parse(read(previous) || '[]');
      const events = old.map(s => recordStay(s.id,s.count,s.direct));
      
      const data = {events, migrated:events.length>0, number:crypto.getRandomValues(new Uint32Array(1))[0]%900000+100000};
      save(key,JSON.stringify(data));
      return data;
    } catch {
      temporary = true;
      return {events:[],number:100001};
    }
  }

  let data = load();
  let state = clubSummary(data.events);
  let selected = [query.get('hotel'),read(key+'.hotel'),program.stops[0]].find(id=>hotel(id));
  let lang = languages.indexOf([query.get('lang'),read(key+'.lang'),read(previous+'.lang'),document.documentElement.lang].find(l=>languages.includes(l)));
  const t = (id,n=program.perNight) => words[id][lang].replace('{n}',n);
  const idText = () => 'ZL · '+String(Number(data.number)).slice(0,3)+' '+String(Number(data.number)).slice(3);
  const options = () => hotels.map(h=>`<option value="${h.id}" ${h.id===selected?'selected':''}>${h.title} · ${h.place}</option>`).join('');
  const button = (action,text,style='btn') => `<button class="${style}" type="button" data-action="${action}">${text}</button>`;
  const joinButton = () => !state.joined && state.visited.size ? button('join',t('join')) : '';
  const count = () => state.visited.size+' / '+hotels.length;
  const current = page => page===tour?'aria-current="page"':'';
  const tourLink = 'grand-tour/index.html';
  const pointsText = value => value>0 ? '+'+value : String(value);
  let timer;
  function status(text) {
    clearTimeout(timer);
    by('status').textContent=text;
    timer=setTimeout(()=>{by('status').textContent='';},3500);
  }
  const earned = () => state.finished && state.joined;

  function historyItem(item) {
    let title;
    if(item.kind==='stay') title=hotel(item.hotel).title+' · '+t('nights')+' '+item.count+' · '+t(item.direct?'direct':'platform');
    if(item.kind==='reward') title=hotel(item.hotel).title+' · '+item.label[lang];
    if(item.kind==='join') title=t('joined');
    if(item.kind==='invite') title='Stammtisch · '+t('ticket');
    return `<li><span>${escapeText(title)}</span><b>${item.points ? pointsText(item.points) : '✓'}</b></li>`;
  }
  function escapeText(value) {
    const node=document.createElement('span');
    node.textContent=value;
    return node.innerHTML;
  }

  function benefits() {
    return offersFor(selected).map(offer=>{
      const difference = offer.cost-state.points;
      const available = state.joined && difference<=0;
      const label = !state.joined ? t('only') : difference>0 ? t('lack',difference) : t('spend');
      return `<li><strong>${offer.label[lang]}</strong><b>${offer.cost}</b>
        <button type="button" class="exchange" data-reward="${offer.id}" ${available?'':'disabled'}>${label}</button></li>`;
    }).join('');
  }

  function cardPage() {
    const pending = state.visited.size && !state.joined;
    const label = state.joined ? 'member' : pending ? 'inviteCard' : 'sample';
    return `<section class="intro">
      <div class="copy">
        <p class="eyeline">${t('proposal')}</p>
        <h1>ZwischenLand <em>Club</em></h1>
        <p class="leadtext">${pending?t('invited'):t(state.joined?'active':'lead')}</p>
        <div class="actions">${joinButton()}${button('stay',t(state.visited.size?'add':'first'),pending?'plain':'btn')}</div>
      </div>
      <article class="card" aria-label="${t('card')}">
        <div class="between"><b>ZwischenLand <i>Club</i></b><small>DEMO</small></div>
        <div class="account"><span>${t('points')}</span><strong>${state.points}</strong></div>
        <div class="between"><span>${t(label)}</span><span>${state.joined?idText():'ZL · ——— ———'}</span></div>
      </article>
    </section>
    <a class="featureTour" href="${tourLink}">
      <img src="grand-tour/poster.webp" alt="" width="1024" height="1536">
      <div><p class="eyeline">Grand Tour · ${count()}</p><h2>${t('tourLead')}</h2>
      <p>${t('tourText')}</p><strong class="plain">${t('discover')}</strong></div>
    </a>
    <section class="block">
      <div class="between"><h2>${t('benefits')}</h2>
      <select id="target" aria-label="${t('choose')}">${options()}</select></div>
      <ul id="benefits">${benefits()}</ul>
    </section>
    <section class="block">
      <div class="between"><h2>${t('history')}</h2>${data.events.length?button('reset',t('reset'),'plain'):''}</div>
      <ul class="ledger">${data.events.length?[...data.events].reverse().map(historyItem).join(''):'<li>'+t('blank')+'</li>'}</ul>
      <p class="muted">${data.migrated?t('migrated'):''} ${t(temporary?'noSave':'storage')}</p>
    </section>`;
  }

  function tourPage() {
    const stops = hotels.map((h,index)=>{
      const [heading,description]=places[h.id];
      const done = state.visited.has(h.id);
      return `<article class="stage ${done?'visited':''}">
        <span class="seal">${done?'✓':'0'+(index+1)}</span>
        <div><p class="eyeline">${h.place} · ${h.region}${done?' · '+t('visited'):''}</p>
        <h3>${heading[lang]}</h3><p>${description[lang]}</p>
        <div class="actions"><a class="plain" href="../${h.href}">${h.title}</a>
        <button data-stay="${h.id}" class="minor">${t('add')}</button></div></div>
      </article>`;
    }).join('');
    return `<div class="journey">
      <aside><a class="print" href="grand-tour/poster.webp" target="_blank" rel="noopener">
        <img src="grand-tour/poster.webp" width="1024" height="1536" alt="ZwischenLand Club · Grand Tour">
        <span class="plain">${t('poster')}</span></a></aside>
      <section>
        <p class="eyeline">${t('proposal')}</p><h1>Grand <em>Tour</em></h1>
        <h2>${t('tourLead')}</h2><p class="leadtext">${t('route')}</p>
        <div class="tracker"><div class="between"><b>${t(state.finished?'complete':'itinerary')}</b><b>${count()}</b></div>
        <progress value="${state.visited.size}" max="4" aria-label="Grand Tour"></progress><p>${t('rule3')}</p>
        ${joinButton()}</div>
        ${stops}
        <section class="invite"><p class="eyeline">Wein &amp; Kaffee · Stammtisch</p>
        <h2>${t(earned()?'ticket':'clubTable')}</h2>
        <p>${t('tableText')}</p>
        ${earned()?button('invite',t('claim')):'<b>'+count()+'</b>'}
        </section><a class="plain" href="index.html">${t('toCard')}</a>
      </section>
    </div>`;
  }

  function render() {
    document.documentElement.lang = languages[lang];
    for(const node of by('language').children) node.setAttribute('aria-pressed',String(node.lang===languages[lang]));
    by('language').setAttribute('aria-label',['Sprache','Мова','Language'][lang]);
    by('close').setAttribute('aria-label',t('close'));
    by('tabs').innerHTML = `<a href="index.html" ${current(false)}>${t('card')}</a><a href="${tourLink}" ${current(true)}>Grand Tour</a>${button('rules',t('rules'),'rules')}`;
    by('view').innerHTML = (tour?tourPage():cardPage())+`<p class="fine">${t('demo')}</p>`;
    if(!tour) by('target').onchange = e => {
      selected=e.target.value;
      save(key+'.hotel',selected);
      by('benefits').innerHTML = benefits();
    };
  }

  function commit(event, message) {
    const fresh = read(key);
    if(!temporary && fresh && fresh!==JSON.stringify(data)) {
      data=load();
      message=t('tryAgain');
    } else {
      if(event) data.events.push(event);
      else data={events:[],number:crypto.getRandomValues(new Uint32Array(1))[0]%900000+100000};
      save(key,JSON.stringify(data));
    }
    state=clubSummary(data.events);
    modal.close();
    render();
    status(message+(temporary?' '+t('noSave'):''));
  }

  function show(title,html,action,submit) {
    by('modalTitle').textContent=title;
    by('form').oninput=null;
    by('form').innerHTML=html+`<button class="btn">${action}</button>`;
    by('form').onsubmit=e=>{e.preventDefault();submit();};
    modal.showModal();
  }
  const paragraphs = keys => keys.map(k=>'<p>'+t(k)+'</p>').join('');
  const dismiss = () => modal.close();
  function showStay() {
    show(t('add'),`
      <label>${t('hotel')}<select id="hotel">${options()}</select></label>
      <label>${t('count')}<input type="number" inputmode="numeric" id="count" value="1" min="1" max="30" required></label>
      <label><input type="radio" name="channel" id="direct" checked> ${t('direct')}</label>
      <label><input type="radio" name="channel"> ${t('platform')}</label>
      <p id="estimate" aria-live="polite"></p>`,t('submit'),()=>{
        const event=readStay();
        selected=event.hotel;
        save(key+'.hotel',selected);
        commit(event,t('saved')+' · '+t('points')+' '+pointsText(event.points));
        if(!state.joined && state.visited.size) showJoin();
        else if(earned()&&!state.invited) showInvite();
      });
    const readStay = () => recordStay(by('hotel').value,by('count').valueAsNumber,by('direct').checked);
    const update = () => {
      if(!by('count').validity.valid) {by('estimate').textContent='';return;}
      const item=readStay();
      by('estimate').textContent=t('points')+' '+pointsText(item.points)+(state.visited.has(item.hotel)?'':' · '+t('stamp'));
    };
    by('form').oninput=update;
    update();
  }
  function showJoin(){
    if(state.joined || !state.visited.size) return;
    show(t('invited'),paragraphs(['rule1','demo']),t('join'),()=>{
      commit({kind:'join',points:0},t('joined'));
      if(earned() && !state.invited) showInvite();
    });
  }
  function showInvite(){
    if(!earned()) return;
    show(t('ticket'),`<p class="eyeline">Grand Tour · Stammtisch</p><p>${t('ready')} ${t('tableText')}</p><p>${idText()} · DEMO</p><p>${t('demo')}</p>`,
      t(state.invited?'close':'confirm'),()=>{
        if(state.invited) dismiss();
        else commit({kind:'invite',points:0},t('ticket'));
      });
  }
  function showReward(id){
    const offer=offersFor(selected).find(o=>o.id===id);
    if(!state.joined || !offer || state.points<offer.cost) return;
    show(offer.label[lang],`<p>${hotel(selected).title} · −${offer.cost}</p>
      <p>${t('after')} · ${state.points-offer.cost}</p><p>${t('demo')}</p>`,t('confirm'),()=>{
      commit({kind:'reward',hotel:selected,id:offer.id,label:offer.label,points:-offer.cost},offer.label[lang]+' · −'+offer.cost);
    });
  }

  by('close').onclick=dismiss;
  modal.addEventListener('close',()=>{if(!modal.open) by('form').oninput=null;});
  document.addEventListener('click',e=>{
    const node=e.target.closest('button');
    if(!node) return;
    if(node.lang) {
      lang=languages.indexOf(node.lang);
      save(key+'.lang',node.lang);
      status('');
      render();
    }
    if(node.dataset.stay) { selected=node.dataset.stay; showStay(); }
    if(node.dataset.reward) showReward(node.dataset.reward);
    switch(node.dataset.action){
      case 'rules': show(t('rules'),paragraphs(['rule1','rule2','rule3','demo']),t('close'),dismiss);break;
      case 'stay': showStay();break;
      case 'join': showJoin();break;
      case 'invite': showInvite();break;
      case 'reset': show(t('reset'),paragraphs(['clear']),t('confirm'),()=>commit(null,t('blank')));break;
    }
  });
  window.addEventListener('pageshow',event=>{
    if(event.persisted && !temporary) {
      data=load();
      state=clubSummary(data.events);
      render();
    }
  });
  render();
})();
