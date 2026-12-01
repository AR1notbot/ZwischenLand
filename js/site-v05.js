'use strict';
const icons={book:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5c-3-2-7-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-3-1-7-1-10 1v15"/></svg>`,bed:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 19V5m18 14V9M3 15h18M3 11h18v6M6 11V8h5v3m2 0V8h5v3"/></svg>`,coffee:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h14v5a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8zm14 1h2a3 3 0 0 1 0 6h-2M2 21h18M8 3v2m4-2v2"/></svg>`};
const config=window.ZL_CONFIG, catalog=window.ZL_CATALOG, hotels=window.ZL_HOTELS;
const e=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const byId=id=>document.getElementById(id);
const showStatus=x=>x.status==='published'||(config.previewMode&&['draft','approved'].includes(x.status));
const newest=(a,b)=>(b.publication_date||'').localeCompare(a.publication_date||'')||a.id.localeCompare(b.id);
const issueFor=id=>catalog.issues.find(i=>i.id===id);
const current=issueFor(config.currentIssue);
const sorted=(id)=>catalog.articles.filter(a=>a.issue===id&&a.role!=='editorial'&&showStatus(a)).sort(newest);
const cafes=catalog.cafes.filter(showStatus).sort(newest);
const label=a=>a.issue?'01 / Journal · '+(issueFor(a.issue)?.label||a.issue):'03 / Kaffee & Wein';
const draftLabel=a=>a.status==='draft'?' · Entwurf':'';
function row(a){return '<a class="story" href="'+e(a.href)+'"><img class="thumb" src="'+e(a.cover)+'" alt="'+e(a.title)+'"><div><div class="eyebrow">'+e(label(a)+draftLabel(a))+'</div><h2>'+e(a.title)+'</h2><p>'+e(a.summary)+'</p></div><span class="arr" aria-hidden="true">↗</span></a>';}
function tile(num,icon,title,sub,href){return '<a class="tile" href="'+e(href)+'"><span class="tile-head"><span class="num">'+num+'</span>'+icons[icon]+'</span><strong>'+e(title)+'</strong><small>'+e(sub)+'</small></a>';}
const nav=()=>'<nav class="tiles" aria-label="Hauptbereiche">'+tile('01','book','Journal','Entdecken & Erleben',current?.href||'journal/archiv/index.html')+tile('02','bed','Übernachten','Ankommen & Bleiben','uebernachten/index.html')+tile('03','coffee','Kaffee & Wein','Verweilen & Nachdenken','kaffee-wein/index.html')+'</nav>';
const visibleHotels=hotels.filter(h=>h.active||(config.previewMode&&config.showDraftHotels));
const hotelCard=h=>'<a class="hotel" href="'+e(h.href)+'"><small>'+e(h.region)+'</small><h3>'+e(h.title)+'</h3><p>'+e(h.summary)+'</p></a>';
const cafeCard=a=>'<a class="cafe-card" href="'+e(a.href)+'"><img class="cafeart" src="'+e(a.cover)+'" alt="Illustration: Kaffee und Wein"><div class="card-copy"><div class="eyebrow">'+e(a.status==='draft'?'Musterbeitrag · Entwurf':'03 / Kaffee & Wein')+'</div><h3>'+e(a.title)+'</h3><p>'+e(a.summary)+'</p><span class="arr">Weiterlesen ↗</span></div></a>';
if(byId('feed')){const a=sorted(config.currentIssue).slice(0,3);const earlier=catalog.articles.filter(x=>x.issue&&x.issue<config.currentIssue&&x.role!=='editorial'&&showStatus(x)).sort((x,y)=>y.issue.localeCompare(x.issue)||newest(x,y));const previous=[...a.slice(1),...earlier].slice(0,2);byId('feed').innerHTML=(a[0]?row(a[0]):'')+nav()+previous.map(row).join('');if(current){const hero=document.querySelector('[data-issue-link]');hero.href=current.href;hero.setAttribute('aria-label','Journal '+current.label+' öffnen');const image=hero.querySelector('[data-hero-image]');image.src=current.hero_image||current.source_artwork||current.cover;image.alt=current.hero_alt||current.title;if(current.hero_width&&current.hero_height){image.width=current.hero_width;image.height=current.hero_height;}else{image.removeAttribute('width');image.removeAttribute('height');}const set=(selector,value)=>{const el=hero.querySelector(selector);el.textContent=value||'';el.hidden=!value;};set('[data-issue-label]',current.label);set('[data-hero-place]',current.hero_place);set('[data-hero-heading]',current.hero_heading);set('[data-issue-title]',current.hero_title||current.title);set('[data-issue-summary]',current.hero_summary);}}
if(byId('journal-feed'))byId('journal-feed').innerHTML=sorted(document.querySelector('[data-issue-id]').dataset.issueId).map(row).join('');
if(byId('archive-feed'))byId('archive-feed').innerHTML=catalog.issues.filter(showStatus).slice().sort((a,b)=>b.id.localeCompare(a.id)).map(i=>'<a href="'+e(i.href)+'"><small>'+e(i.number)+'</small><br><strong>'+e(i.label)+'</strong> · '+e(i.title)+' ↗</a>').join('');
if(byId('home-cafe-feed'))byId('home-cafe-feed').innerHTML=cafes[0]?cafeCard(cafes[0]):'';
if(byId('cafe-feed'))byId('cafe-feed').innerHTML=cafes.map(row).join('');
if(byId('partner-home'))byId('partner-home').hidden=!config.showPartnerHotels||!visibleHotels.length;
document.querySelectorAll('[data-hotels]').forEach(x=>x.innerHTML=visibleHotels.map(hotelCard).join(''));
document.querySelectorAll('[data-ad-for]').forEach(x=>{const a=catalog.articles.find(a=>a.id===x.dataset.adFor);const h=hotels.find(h=>h.active&&h.id===a?.hotel_id);if(config.showContextualAds&&h){x.innerHTML='<div class="eyebrow">Anzeige · Partnerhotel</div><h2>'+e(h.title)+'</h2><p>'+e(h.summary)+'</p><a href="'+e(h.href)+'">Hotel entdecken ↗</a>';x.hidden=false;}});
document.querySelectorAll('[data-related-hotel]').forEach(x=>{const h=hotels.find(h=>h.id===x.dataset.relatedHotel);const related=catalog.articles.filter(a=>showStatus(a)&&a.hotel_id===h?.id).sort(newest);if(config.showContextualAds&&h?.active&&related.length){x.innerHTML='<h2>Im Journal</h2>'+related.map(row).join('');x.hidden=false;}});

const publishedPrevious=catalog.issues.filter(i=>i.status==='published'&&i.id!==config.currentIssue).sort((a,b)=>b.id.localeCompare(a.id));
function issueCard(i){return '<a href="'+e(i.href)+'"><img src="'+e(i.archive_cover||i.cover)+'" alt="'+e(i.label)+'"><span>'+e(i.label)+'</span></a>';}
if(byId('previous-issues')){const issueId=document.querySelector('[data-issue-id]').dataset.issueId;const prev=publishedPrevious.filter(i=>i.id<issueId).slice(0,3);if(prev.length){byId('previous-issues').hidden=false;byId('previous-issues').innerHTML='<h2>Vergangene Ausgaben</h2><div class="archive-grid">'+prev.map(issueCard).join('')+'</div>';}}
if(byId('current-issue')&&current)byId('current-issue').href=current.href;
if(byId('archive-library')){const years=[...new Set(publishedPrevious.map(i=>i.id.slice(0,4)))];byId('archive-library').innerHTML=years.length?years.map(y=>'<section><h2>'+e(y)+'</h2><div class="archive-grid">'+publishedPrevious.filter(i=>i.id.startsWith(y+'/')).map(issueCard).join('')+'</div></section>').join(''):'<p>Noch keine früheren Ausgaben veröffentlicht.</p>';}
